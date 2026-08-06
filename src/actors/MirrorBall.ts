import { Area } from "../models/Area";
import { Attack } from "../models/Attack";
import { GeoAngle } from "../models/GeoAngle";
import { MaskDef } from "../models/MaskDef";
import { MaskVolumeSide } from "../models/MaskVolumeSide";
import { ShapeType } from "../models/ShapeType";
import { FloatingMovement } from "../parts/FloatingMovement";
import type { Movement } from "../parts/Movement";
import type { IGameService } from "../system/IGameService";
import { CollisionCalculator } from "../utils/CollisionCalulator";
import type { Actor } from "./Actor";
import type { Attackable } from "./Attackable";
import type { Damagable } from "./Damagable";

export class MirrorBall implements Actor,Attackable,Damagable{
    private readonly scene: Phaser.Scene;
    private readonly sprite: Phaser.GameObjects.Sprite;
    private readonly gameService: IGameService;
    private angle: number = 0;
    private entireArea:Area| null = null;
    //バリアエリア、弾丸を全部打ち消す
    private hitArea1:Area  = new Area(0,0,0,0);
    private hitArea2:Area  = new Area(0,0,0,0);
    private hitArea3:Area  = new Area(0,0,0,0);
    private lifeTime: number;
    private plugIns:Actor[] = [];
    private life:number = 10000;
    private needPurge: boolean = false;
    private floatingMoveMent : Movement<GeoAngle>;
    private modeSwitchFactor = 0;
    private mode = 1;
    private floatingSpeed = 100;
    private flipTime = 0;
    private  debugG : Phaser.GameObjects.Graphics | null = null;;
    update(delta: number): boolean {
        this.lifeTime+=delta;
        this.flipTime+=delta;
        if (this.flipTime > 300){
            this.sprite.setFlipX(!this.sprite.flipX)
            this.flipTime = 0;
        }
        // if (this.mode==1){
        //     const geoAngle = new GeoAngle(this.sprite.x, this.sprite.y, this.angle);
        //     const newGeoAngle = this.floatingMoveMent.update(geoAngle,delta);
        //     const playerPos = this.gameService.getLastPlayerPlace();
        //     const dir = Math.sign(playerPos.x - newGeoAngle.x);
        //     let newX = newGeoAngle.x ;
        //     if (Math.abs(newGeoAngle.x - playerPos.x)>=2){
        //         newX+= this.floatingSpeed*(delta/1000)*dir;
        //     }
        //     let newY = newGeoAngle.y;
        //     if (newGeoAngle.y < 90){
        //         newY++;
        //     } 
        //     this.sprite.setPosition(newX,newY);
        // }

        this.plugIns.forEach((p)=>{
            if (!p.update(delta)){
                p.destroy();
            }
        });
        if (this.sprite.x < -200|| this.sprite.y < -200 || this.sprite.x >800|| this.sprite.y > 1000){
            return false;
        }
        
        return !(this.needPurge);
    }
    destroy(): void {
        this.plugIns.forEach((p)=>{p.destroy();})
        this.gameService.removeAttackable(this);
        this.gameService.removeDamagable(this);
        this.sprite.isDestroyed || this.sprite.destroy();
    }
    private initActor:Actor = {
        update: (delta)=>{
            this.gameService.registerAttackable(this);
            this.gameService.registerDamagable(this);
            this.debugG = this.scene.add.graphics().setDepth(8);
            return false;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.initActor);
        }
    }
    private updateAreaActor: Actor = {
        update: (delta)=>{
            const rect =this.sprite.getBounds()
            this.entireArea = new Area(rect.left, rect.top, rect.right, rect.bottom);
            this.hitArea1 = new Area(this.entireArea.minX+25, this.entireArea.minY+15, this.entireArea.maxX-25,this.entireArea.maxY-75);
            this.hitArea2 = new Area(this.entireArea.minX+15, this.entireArea.minY+24, this.entireArea.maxX-15,this.entireArea.maxY-24);
            this.hitArea3 = new Area(this.entireArea.minX+25, this.entireArea.minY+75, this.entireArea.maxX-25,this.entireArea.maxY-13);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }
    private debugActor: Actor = {
        update: (delta)=>{
            // this.debugG?.clear();
            // if (this.entireArea){
            //     this.debugG?.lineStyle(2, 0xffffff)
            //     //全体のエリア
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.entireArea.minX, this.entireArea.minY);
            //     this.debugG?.lineTo(this.entireArea.maxX, this.entireArea.minY);
            //     this.debugG?.lineTo(this.entireArea.maxX, this.entireArea.maxY);
            //     this.debugG?.lineTo(this.entireArea.minX, this.entireArea.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //攻撃無効エリア1左下
            //     this.debugG?.lineStyle(2, 0xff0000)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.hitArea1.minX, this.hitArea1.minY);
            //     this.debugG?.lineTo(this.hitArea1.maxX, this.hitArea1.minY);
            //     this.debugG?.lineTo(this.hitArea1.maxX, this.hitArea1.maxY);
            //     this.debugG?.lineTo(this.hitArea1.minX, this.hitArea1.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //攻撃無効エリア2右下

            //     this.debugG?.lineStyle(2, 0xff0000)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.hitArea2.minX, this.hitArea2.minY);
            //     this.debugG?.lineTo(this.hitArea2.maxX, this.hitArea2.minY);
            //     this.debugG?.lineTo(this.hitArea2.maxX, this.hitArea2.maxY);
            //     this.debugG?.lineTo(this.hitArea2.minX, this.hitArea2.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //与えるダメージ領域１
            //     this.debugG?.lineStyle(2, 0xff0000)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.hitArea3.minX, this.hitArea3.minY);
            //     this.debugG?.lineTo(this.hitArea3.maxX, this.hitArea3.minY);
            //     this.debugG?.lineTo(this.hitArea3.maxX, this.hitArea3.maxY);
            //     this.debugG?.lineTo(this.hitArea3.minX, this.hitArea3.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();

            // }
            return true;
        },
        destroy:()=> {
            this.debugG?.destroy();
            this.plugIns = this.plugIns.filter((a)=>a !== this.debugActor);
        }
    }
    damage(attack: Attack): boolean {
        if (this.life <= 0){
            return false;
        }
        if ((attack.effect.mask & MaskDef.ENEMY)==0){
            return false;
        }
        if (this.entireArea == null){
            return false;
        }
        let hit:boolean = false;
        attack.shapes.forEach((s1)=>{
            [this.hitArea1, this.hitArea2, this.hitArea3].forEach((s2)=>{
                if (CollisionCalculator.intersect(s1, s2)){
                    let center1x = 0;
                    let center1y = 0;
                    if (s1.type == ShapeType.AREA){
                        center1x = (s1.minX + s1.maxX)/2;
                        center1y = (s1.minY + s1.maxY)/2;
                    }else if(s1.type == ShapeType.LINE){
                        center1x = (s1.startX + s1.endX)/2;
                        center1y = (s1.startY + s1.endY)/2;
                    }
                    const text = this.scene.add.text(
                        center1x,
                        center1y,
                        "Hit",
                        {
                            fontSize: "12px",
                            color: "#00ff00"
                        }
                    ).setDepth(10);

                    this.scene.tweens.add({
                        targets: text,
                        y: text.y,
                        alpha: 0,
                        duration: 300,
                        onComplete: () => {
                            text.destroy();
                        }
                    });
                    hit = true;
                }
            })
        });
      
        return hit;
    }
    getAttack(): Attack | null {
        if (this.life < 0){
            return null;
        }
        if (this.entireArea != null){
            return new Attack(
                [this.hitArea1,
                    this.hitArea2,
                    this.hitArea3], 
                    new MaskVolumeSide(MaskDef.PLAYER|MaskDef.PLAYER_BULLET, 30, `m,${this.sprite.x},${this.sprite.y}`));
        }
        return null;
    }
    hit(): void {
        // nothing to do
    }
       
    private constructor(scene:Phaser.Scene, 
                    sprite:Phaser.GameObjects.Sprite,
                    gameService:IGameService
                    ){
        this.scene = scene;
        this.sprite = sprite;
        this.gameService = gameService;
        this.lifeTime =0;
        this.plugIns.push(this.updateAreaActor);
        this.plugIns.push(this.initActor);
        this.plugIns.push(this.debugActor);
        this.floatingMoveMent = new FloatingMovement();
    } 
    public static create(scene:Phaser.Scene, 
        sprite:Phaser.GameObjects.Sprite,
        gameService:IGameService):MirrorBall{
        return new MirrorBall(scene,sprite,gameService); 
    }
}