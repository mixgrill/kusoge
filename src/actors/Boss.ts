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
import Phaser from "phaser";
export class Boss implements Actor,Attackable,Damagable{
    private readonly scene: Phaser.Scene;
    private readonly sprite: Phaser.GameObjects.Sprite;
    private readonly gameService: IGameService;
    private angle: number = 0;
    private entireArea:Area| null = null;
    //バリアエリア、弾丸を全部打ち消す
    private barrierArea1:Area  = new Area(0,0,0,0);
    private barrierArea2:Area  = new Area(0,0,0,0);
    private attackOnlyArea:Area  = new Area(0,0,0,0);
    private damageArea1:Area  = new Area(0,0,0,0);
    private damageArea2:Area  = new Area(0,0,0,0);
    private lifeTime: number;
    private plugIns:Actor[] = [];
    private life:number = 1000;
    private needPurge: boolean = false;
    private floatingMoveMent : Movement<GeoAngle>;
    private exploding = false;
    private mode = 1;
    private floatingSpeed = 100;
    private  debugG : Phaser.GameObjects.Graphics | null = null;
    private debugT: Phaser.GameObjects.Text | null = null;
    update(delta: number): boolean {
        this.lifeTime+=delta;
        if (this.life <= 0){
            if (this.exploding){
                //nothing to do
            }else{
                this.gameService.addScore(1000);
                this.exploding = true;
                this.explodeBoss(this.sprite);
                setTimeout(()=>{
                    this.needPurge = true;
                    this.gameService.missionCompleted();
                },5000)
            }
        }else{
            if (this.mode==1){
                const geoAngle = new GeoAngle(this.sprite.x, this.sprite.y, this.angle);
                const newGeoAngle = this.floatingMoveMent.update(geoAngle,delta);
                const playerPos = this.gameService.getLastPlayerPlace();
                const dir = Math.sign(playerPos.x - newGeoAngle.x);
                let newX = newGeoAngle.x ;
                if (Math.abs(newGeoAngle.x - playerPos.x)>=2){
                    newX+= this.floatingSpeed*(delta/1000)*dir;
                }
                let newY = newGeoAngle.y;
                if (newGeoAngle.y < 90){
                    newY++;
                } 
                this.sprite.setPosition(newX,newY);
            }

            this.plugIns.forEach((p)=>{
                if (!p.update(delta)){
                    p.destroy();
                }
            });
            if (this.sprite.x < -200|| this.sprite.y < -200 || this.sprite.x >800|| this.sprite.y > 1000){
                return false;
            }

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
        update: ()=>{
            this.gameService.registerAttackable(this);
            this.gameService.registerDamagable(this);
            this.debugG = this.scene.add.graphics().setDepth(8);
            this.debugT = this.scene.add.text(200,300,"");
            return false;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.initActor);
        }
    }
    private updateAreaActor: Actor = {
        update: ()=>{
            const rect =this.sprite.getBounds()
            this.entireArea = new Area(rect.left, rect.top, rect.right, rect.bottom);
            this.barrierArea1 = new Area(this.entireArea.minX, this.entireArea.minY+124, this.entireArea.maxX-115,this.entireArea.maxY-28);
            this.barrierArea2 = new Area(this.entireArea.minX+115, this.entireArea.minY+124, this.entireArea.maxX,this.entireArea.maxY);
            this.attackOnlyArea = new Area(this.entireArea.minX+25, this.entireArea.minY+104, this.entireArea.maxX-25,this.entireArea.maxY-32);
            this.damageArea1 = new Area(this.entireArea.minX+157, this.entireArea.minY+10, this.entireArea.maxX-35,this.entireArea.maxY-120);
            this.damageArea2 = new Area(this.entireArea.minX+60, this.entireArea.minY+10, this.entireArea.maxX-135,this.entireArea.maxY-120);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }
    public explodeBoss(sprite: Phaser.GameObjects.Sprite): void {

        // カメラシェイク
        this.scene.cameras.main.shake(10, 0.015);

        // // 白フラッシュ
        this.scene.cameras.main.flash(110, 99, 99, 99);
        const flash = this.scene.add.rectangle(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            this.scene.scale.width,
            this.scene.scale.height,
            0xffffff
        )
        .setScrollFactor(0)
        .setDepth(99999)
        .setAlpha(0);

        this.scene.tweens.add({
            targets: flash,
            alpha: { from: 0, to: 0.7 },
            duration: 50,
            yoyo: true,
            ease: "Sine.easeInOut",
            onComplete: () => flash.destroy()
        });
        // // ボス本体
        this.scene.tweens.add({
            targets: this.sprite,

            scaleX: 2.5,
            scaleY: 2.5,

            angle: {
                from: -20,
                to: 20
            },

            alpha: 0,

            duration: 700,
            ease: "Cubic.easeOut",

            onComplete: () => sprite.destroy()
        });

        // 火花30個
        for (let i = 0; i < 1; i++) {

            const p = this.scene.add.rectangle(
                sprite.x,
                sprite.y,
                Phaser.Math.Between(3, 7),
                Phaser.Math.Between(3, 7),
                0xffff00
            );

            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const dist = Phaser.Math.Between(60, 180);

            this.scene.tweens.add({
                targets: p,

                x: p.x + Math.cos(angle) * dist,
                y: p.y + Math.sin(angle) * dist,

                angle: Phaser.Math.Between(-720, 720),

                scaleX: 0,
                scaleY: 0,

                alpha: 0,

                duration: Phaser.Math.Between(500, 900),

                ease: "Quad.easeOut",

                onComplete: () => p.destroy()
            });
        }

        // // 爆発リング
        // const ring = this.scene.add.circle(
        //     sprite.x,
        //     sprite.y,
        //     sprite.displayWidth * 0.4,
        //     0xffffff
        // );

        // ring.setStrokeStyle(6, 0xffffff);
        // ring.setFillStyle(0xffffff, 0);

        // this.scene.tweens.add({
        //     targets: ring,

        //     scale: 6,
        //     alpha: 0,

        //     duration: 500,

        //     ease: "Cubic.easeOut",

        //     onComplete: () => ring.destroy()
        // });
    }
    private debugActor: Actor = {
        update: ()=>{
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
            //     this.debugG?.moveTo(this.barrierArea1.minX, this.barrierArea1.minY);
            //     this.debugG?.lineTo(this.barrierArea1.maxX, this.barrierArea1.minY);
            //     this.debugG?.lineTo(this.barrierArea1.maxX, this.barrierArea1.maxY);
            //     this.debugG?.lineTo(this.barrierArea1.minX, this.barrierArea1.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //攻撃無効エリア2右下

            //     this.debugG?.lineStyle(2, 0xff0000)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.barrierArea2.minX, this.barrierArea2.minY);
            //     this.debugG?.lineTo(this.barrierArea2.maxX, this.barrierArea2.minY);
            //     this.debugG?.lineTo(this.barrierArea2.maxX, this.barrierArea2.maxY);
            //     this.debugG?.lineTo(this.barrierArea2.minX, this.barrierArea2.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //与えるダメージ領域１
            //     this.debugG?.lineStyle(2, 0x00ff00)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.attackOnlyArea.minX, this.attackOnlyArea.minY);
            //     this.debugG?.lineTo(this.attackOnlyArea.maxX, this.attackOnlyArea.minY);
            //     this.debugG?.lineTo(this.attackOnlyArea.maxX, this.attackOnlyArea.maxY);
            //     this.debugG?.lineTo(this.attackOnlyArea.minX, this.attackOnlyArea.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //被ダメージ、与えるダメージ１右の人;
            //     this.debugG?.lineStyle(2, 0x0000ff)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.damageArea1.minX, this.damageArea1.minY);
            //     this.debugG?.lineTo(this.damageArea1.maxX, this.damageArea1.minY);
            //     this.debugG?.lineTo(this.damageArea1.maxX, this.damageArea1.maxY);
            //     this.debugG?.lineTo(this.damageArea1.minX, this.damageArea1.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     //被ダメージ、夜ダメージ１右の人
            //     this.debugG?.lineStyle(2, 0x0000ff)
            //     this.debugG?.beginPath();
            //     this.debugG?.moveTo(this.damageArea2.minX, this.damageArea2.minY);
            //     this.debugG?.lineTo(this.damageArea2.maxX, this.damageArea2.minY);
            //     this.debugG?.lineTo(this.damageArea2.maxX, this.damageArea2.maxY);
            //     this.debugG?.lineTo(this.damageArea2.minX, this.damageArea2.maxY);
            //     this.debugG?.closePath();
            //     this.debugG?.strokePath();
            //     this.debugT?.setText(this.life.toString())
            // }
            return true;
        },
        destroy:()=> {
            this.debugG?.destroy();
            this.debugT?.destroy();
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
            [this.barrierArea1, this.barrierArea2].forEach((s2)=>{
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
                        "バーカ",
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
        if (hit){
            return true;
        }
        this.lifeTime > 5000 && attack.shapes.forEach((s1)=>{
            [this.damageArea1, this.damageArea2].forEach((s2)=>{
                if (CollisionCalculator.intersect(s1, s2)){
                    this.life -= attack.effect.volume;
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
                        "イテッ",
                        {
                            fontSize: "12px",
                            color: "#ff0000"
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
        // const hit = attack.shapes.some((s)=>CollisionCalculator.intersect(s, this.entireArea!));

        // if (hit){
        //     this.life -= attack.effect.volume;
        //     if (this.life <=0){
        //         this.life = 0;
                
        //         const circle = this.scene.add.circle(this.sprite.x, this.sprite.y, 5, 0xcccccc).setDepth(9);
        //         this.scene.tweens.add({
        //             targets: circle,
        //             radius: 20,
        //             alpha: 0,
        //             duration: 200,
        //             ease: "Cubic.Out",
        //             onComplete: () => circle.destroy()
        //         });
        //         this.sprite.destroy();
        //         if (attack.effect.sideEffect!="noScore")
        //             this.gameService.addScore(100);
        //         setTimeout(
        //             ()=>{this.needPurge = true;},200
        //         )
        //     }
        //     return true;       
        // }
        // return false;
    }
    getAttack(): Attack | null {
        if (this.life < 0){
            return null;
        }
        if (this.entireArea != null){
            return new Attack(
                [this.barrierArea1,
                    this.barrierArea2,
                    this.attackOnlyArea,
                    this.damageArea1,
                    this.damageArea2], 
                    new MaskVolumeSide(MaskDef.PLAYER, 50, ""));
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
        this.life=1000;
        this.plugIns.push(this.updateAreaActor);
        this.plugIns.push(this.initActor);
        this.plugIns.push(this.debugActor);
        this.floatingMoveMent = new FloatingMovement();
    } 
    public static create(scene:Phaser.Scene, 
        sprite:Phaser.GameObjects.Sprite,
        gameService:IGameService):Boss{
        return new Boss(scene,sprite,gameService); 
    }
}