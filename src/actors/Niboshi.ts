import { Area } from "../models/Area";
import { Attack } from "../models/Attack";
import { GeoAngle } from "../models/GeoAngle";
import { MaskDef } from "../models/MaskDef";
import { MaskVolumeSide } from "../models/MaskVolumeSide";
import type { ModifiableGravityMovement } from "../parts/ModifiableGravityMovement";
import type { IGameService } from "../system/IGameService";
import { CollisionCalculator } from "../utils/CollisionCalulator";
import type { Actor } from "./Actor";
import type { Attackable } from "./Attackable";
import type { Damagable } from "./Damagable";

export class Niboshi implements Actor,Attackable,Damagable{
    private readonly scene: Phaser.Scene;
    private readonly sprite: Phaser.GameObjects.Sprite;
    private readonly gameService: IGameService;
    private movement:ModifiableGravityMovement;
    private angle: number = 0;
    private hitArea:Area| null = null;
    private lifeTime: number;
    private plugIns:Actor[] = [];
    private life:number = 100;
    private needPurge: boolean = false;
    update(delta: number): boolean {
        this.lifeTime+=delta;
        const geoAngle = new GeoAngle(this.sprite.x, this.sprite.y, this.angle);
        const newGeoAngle = this.movement.update(geoAngle, delta);
        this.sprite.setPosition(newGeoAngle.x,newGeoAngle.y);
        this.plugIns.forEach((p)=>{
            if (!p.update(delta)){
                p.destroy();
            }
        });
        if (newGeoAngle.x < -10|| newGeoAngle.y < -100 || newGeoAngle.x >510|| newGeoAngle.y > 650){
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
            return false;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.initActor);
        }
    }
    private updateAreaActor: Actor = {
        update: (delta)=>{
            const rect =this.sprite.getBounds()
            this.hitArea = new Area(rect.left, rect.top, rect.right, rect.bottom);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }

    damage(attack: Attack): boolean {
        if (this.life <= 0){
            return false;
        }
        if ((attack.effect.mask & MaskDef.ENEMY)==0){
            return false;
        }
        if (this.hitArea == null){
            return false;
        }
        const hit = attack.shapes.some((s)=>CollisionCalculator.intersect(s, this.hitArea!));
        if (hit){
            this.life -= attack.effect.volume;
            if (this.life <=0){
                this.life = 0;
                
                const circle = this.scene.add.circle(this.sprite.x, this.sprite.y, 5, 0xcccccc).setDepth(9);
                this.scene.tweens.add({
                    targets: circle,
                    radius: 20,
                    alpha: 0,
                    duration: 200,
                    ease: "Cubic.Out",
                    onComplete: () => circle.destroy()
                });
                this.sprite.destroy();
                if (attack.effect.sideEffect!="noScore")
                    this.gameService.addScore(100);
                setTimeout(
                    ()=>{this.needPurge = true;},200
                )
            }
            return true;       
        }
        return false;
    }
    getAttack(): Attack | null {
        if (this.life < 0){
            return null;
        }
        if (this.hitArea != null){
            return new Attack([this.hitArea], new MaskVolumeSide(MaskDef.PLAYER, 30, ""));
        }
        return null;
    }
    hit(): void {
        // nothing to do
    }
       
    private constructor(scene:Phaser.Scene, 
                    sprite:Phaser.GameObjects.Sprite,
                    gameService:IGameService,
                    initialAngle:number,
                    dAngle:number,
                    movement:ModifiableGravityMovement,
                    ){
        this.scene = scene;
        this.sprite = sprite;
        this.movement = movement;
        this.gameService = gameService;
        this.lifeTime =0;
        this.plugIns.push(this.updateAreaActor);
        this.plugIns.push(this.initActor);
    } 
    public static create(scene:Phaser.Scene, 
        sprite:Phaser.GameObjects.Sprite,
        gameService:IGameService,
        initialAngle:number,
        dAngle:number,
        movement:ModifiableGravityMovement):Niboshi{
        return new Niboshi(scene,sprite,gameService,initialAngle,dAngle, movement); 
    }
}