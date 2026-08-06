import Phaser from "phaser";
import { GeoAngle } from "../models/GeoAngle";
import type { Actor } from "./Actor";
import type { Movement } from "../parts/Movement";
import { SpawnParam, type IGameService } from "../system/IGameService";
import type { Attackable } from "./Attackable";
import { Attack } from "../models/Attack";
import type { Damagable } from "./Damagable";
import { Area } from "../models/Area";
import { MaskDef } from "../models/MaskDef";
import { CollisionCalculator } from "../utils/CollisionCalulator";
import { MaskVolumeSide } from "../models/MaskVolumeSide";
import { MiscUtils } from "../utils/MiscUtils";

export class Bullet implements Actor, Attackable, Damagable{
    protected readonly scene: Phaser.Scene;
    protected readonly sprite: Phaser.GameObjects.Sprite;
    protected readonly movement: Movement<GeoAngle>;
    protected readonly gameService: IGameService;
    protected plugIns: Actor[] = [];
    protected life:number = 1;
    protected needPurge = false;
    protected hitArea:Area|null = null;
    protected vx = 0;
    protected vy = 0;
    update(delta: number): boolean {
        const newPos = this.movement.update(new GeoAngle(this.sprite.x, this.sprite.y, this.sprite.angle), delta);
        this.vx = (newPos.x - this.sprite.x)/(delta/1000);
        this.vy = (newPos.y - this.sprite.y)/(delta/1000);
        
        this.sprite.setPosition(newPos.x,newPos.y);
        this.sprite.setAngle(newPos.angle)
        if (newPos.x < -10|| newPos.y < -10 || newPos.x >510|| newPos.y > 650){
            return false;
        }
        this.plugIns.forEach((p)=>{
            if (!p.update(delta)){
                p.destroy();
            }
        });
        return !this.needPurge;
    }
    destroy(): void {
        this.sprite.isDestroyed || this.sprite.destroy();
        this.plugIns.forEach(
            (p)=>p.destroy()
        );
    }
    private initActor:Actor = {
        update: ()=>{
            this.gameService.registerAttackable(this);
            this.gameService.registerDamagable(this);
            return false;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.initActor);
        }
    }
    private updateAreaActor: Actor = {
        update: ()=>{
            const rect =this.sprite.getBounds()
            this.hitArea = new Area(rect.left+5, rect.top+6, rect.right-5, rect.bottom-36);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }
    
    public constructor(scene:Phaser.Scene,sprite:Phaser.GameObjects.Sprite, movement:Movement<GeoAngle>, gameService: IGameService){
        this.scene = scene;
        this.sprite = sprite;
        this.movement = movement;
        this.gameService = gameService;
        this.plugIns.push(this.initActor)
        this.plugIns.push(this.updateAreaActor)
    }
    private vanish():void{
        for (let i = 0; i < 12; i++) {
            const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
            const speed = Phaser.Math.Between(30, 120);

            const spark = this.scene.add.circle(this.sprite.x, this.sprite.y, 2, 0xffdd44);

            this.scene.tweens.add({
                targets: spark,
                x: this.sprite.x + Math.cos(angle) * speed,
                y: this.sprite.y + Math.sin(angle) * speed,
                alpha: 0,
                scale: 0.2,
                duration: 250,
                ease: "Quad.Out",
                onComplete: () => spark.destroy()
            });
        }
        setTimeout(()=>{this.needPurge = true},250);
    }
    damage(attack: Attack): boolean {
        if (this.life<=0){
            return false;
        }
        if ((attack.effect.mask & MaskDef.PLAYER_BULLET)==0){
            return false;
        }
        if (this.hitArea == null){
            return false;
        }
        const hit = attack.shapes.some((s)=>CollisionCalculator.intersect(s, this.hitArea!));
        const spx = this.sprite.x;
        const spy = this.sprite.y;
        if (hit){
            this.life-=attack.effect.volume;
            if (this.life <= 0) this.vanish();
            this.sprite.destroy();
        }
        if (hit && attack.effect.sideEffect && attack.effect.sideEffect!=""){
            const [, x , y] = attack.effect.sideEffect.split(",")
            const intx= Number.parseFloat(x);
            const inty =Number.parseFloat(y);
            const dx = intx - spx;
            const dy = inty - spy;
            const distance = Math.sqrt(dx * dx + dy * dy);
            let nx = 1/ Math.sqrt(2);
            let ny = 1/ Math.sqrt(2);
            if (distance != 0){
                nx = dx / distance;
                ny = dy / distance;
            }
            //const dot = this.vx * nx + this.vy * ny;
            // 法線方向ベクトル
            // const px = dot * nx;
            // const py = dot * ny;
            const param = new SpawnParam();
            // param.x = spx+100;
            // param.y = spy;
            param.texture='p.bullet';
            param.type='p.bullet';
            const angle=-Math.atan2(nx,ny)*180/Math.PI;
            const tmp=MiscUtils.getOffsetPosition(spx,spy, angle, 30);
            param.x = tmp.x;
            param.y = tmp.y;
            param.extraInfo={angle:angle,speed:600};
            this.gameService.spawn(param)
        }
        return hit;
    }
    getAttack(): Attack | null {
        if (this.life <=0){
            return null;
        }
        if (this.hitArea != null){
            return new Attack([this.hitArea], new MaskVolumeSide(MaskDef.ENEMY, 30, ""));
        }
        return null;
    }
    hit(): void {
        this.life=0;
        this.vanish();
        this.sprite.destroy();
    }
    

}