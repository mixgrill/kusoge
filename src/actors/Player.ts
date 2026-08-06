import { Area } from "../models/Area";
import { Attack } from "../models/Attack";
import { GeoAngle } from "../models/GeoAngle";
import { MaskDef } from "../models/MaskDef";
import { MaskVolumeSide } from "../models/MaskVolumeSide";
import { NormalShot } from "../parts/NormalShot";
import { TapMovement } from "../parts/TapMovement";
import type { Weapon } from "../parts/Weapon";
import type { IGameService } from "../system/IGameService";
import { CollisionCalculator } from "../utils/CollisionCalulator";
import type { Actor } from "./Actor";
import type { Attackable } from "./Attackable";
import type { Damagable } from "./Damagable";

export class Player implements Actor,Attackable,Damagable{
    private readonly scene: Phaser.Scene;
    private readonly sprite: Phaser.GameObjects.Sprite;
    private readonly gameService: IGameService;
    private readonly movement:TapMovement;
    private readonly primaryWeapon:Weapon<GeoAngle>;
    private hitArea:Area| null = null;
    private weaponDelta:number = 0;
    public invincibleTime: number = 0;
    private blinkTween:Phaser.Tweens.Tween|null = null;
    private lifeTime: number;
    public type: string = 'player';
    private plugIns:Actor[] = [];
    update(delta: number): boolean {
        this.lifeTime+=delta;
        const geoAngle = new GeoAngle(this.sprite.x, this.sprite.y, this.sprite.angle);
        const newGeoAngle = this.movement.update(geoAngle, delta);
        //const bounds = this.sprite.getBounds()
        // const g = this.scene.add.graphics();
        // g.fillStyle(0x00ff00, 1);
        // g.lineStyle(2, 0xff0000, 1); // 太さ2、赤、アルファ1
        // g.strokeRect(
        //     bounds.left+5,
        //     bounds.top+6,
        //     bounds.width-10,
        //     bounds.height-30
        // );
        //g.setDepth(11);
        this.sprite.setPosition(newGeoAngle.x,newGeoAngle.y);
        this.sprite.setAngle(newGeoAngle.angle);
        this.weaponDelta = delta;
        //タップされている場合は弾丸発射
        if(this.scene.input.activePointer.isDown){
            const spawnParams = this.primaryWeapon.update(newGeoAngle,this.weaponDelta);
            spawnParams.forEach(sp=>{
                this.gameService.spawn(sp);
            })
            this.weaponDelta = 0;
        }
        this.plugIns.forEach((p)=>{
            if (!p.update(delta)){
                p.destroy();
            }
        });
        this.gameService.setLastPlayerPlace(newGeoAngle);
        return true;
    }
    destroy(): void {
        this.gameService.removeAttackable(this);
        this.gameService.removeDamagable(this);
        this.sprite.isDestroyed || this.sprite.destroy();
    }
    private isInvincible(){
        return this.invincibleTime != 0;;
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
            this.hitArea = new Area(rect.left+5, rect.top+6, rect.right-5, rect.bottom-36);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }

    private invincibleActor: Actor = {
            update: (delta)=>{
                if (this.invincibleTime != -1){
                    this.invincibleTime -= delta;
                    if (this.invincibleTime < 0){
                        this.invincibleTime = 0;
                    }
                }    
                return this.isInvincible();
            },
            destroy:()=> {
                this.plugIns = this.plugIns.filter((a)=>a !== this.invincibleActor);
            }
        }
    private makeInvincible(time:number){
        this.invincibleTime = time;
        this.blinkTween = this.scene.tweens.add({
            targets: this.sprite,
            alpha: 0.3,
            duration: 100,
            yoyo: true,
            repeat: -1
        });
        if (time > 0){
            let interval = setInterval(()=>{
                if (this.sprite.y > 560){
                    this.sprite.setY(this.sprite.y - 400 * 16/1000)
                }
            },16);
            setTimeout(()=>{
                this.blinkTween?.remove();
                this.blinkTween = null;
                clearInterval(interval);
                this.sprite.setAlpha(1);
            }, time)
        }
        this.plugIns.push(this.invincibleActor);
    }
    private constructor(scene:Phaser.Scene, 
                    sprite:Phaser.GameObjects.Sprite,
                    gameService:IGameService,
                    movement:TapMovement,
                    primaryWeapon:Weapon<GeoAngle>
                    ){
        this.scene = scene;
        this.sprite = sprite;
        this.movement = movement;
        this.gameService = gameService;
        this.makeInvincible(2000);
        this.primaryWeapon = primaryWeapon;
        this.lifeTime =0;
        this.plugIns.push(this.updateAreaActor);
        this.plugIns.push(this.initActor);
    } 
    damage(attack: Attack): boolean {
        if (this.isInvincible()){
            return false;
        }
        if ((attack.effect.mask & MaskDef.PLAYER)==0){
            return false;
        }
        if (this.hitArea == null){
            return false;
        }
        const hit = attack.shapes.some((s)=>CollisionCalculator.intersect(s, this.hitArea!));
        
        if (hit){
            this.gameService.addLife(-attack.effect.volume);
            if (attack.effect.volume > 0){
                this.sprite.setTint(0xffaaaa);
                this.scene.tweens.add({
                    targets: this.sprite,
                    alpha: 0,
                    duration: 50,
                    yoyo: true,
                    repeat: 2,
                    onComplete: () => {
                        this.sprite.clearTint();
                        this.sprite.setAlpha(1);
                    }
                });
            }
            this.invincibleTime = 1000;
            this.plugIns.push(this.invincibleActor)
            return true;       
        }
        return false;
    }
    getAttack(): Attack | null {
        if (this.hitArea != null && !this.isInvincible() ){
            return new Attack([this.hitArea], new MaskVolumeSide(MaskDef.ENEMY, 30, ""));
        }
        return null;
    }
    hit(): void {
        // nothing to do
    }
    public static create(scene:Phaser.Scene, 
        sprite:Phaser.GameObjects.Sprite,
        gameService:IGameService,
        movement:TapMovement):Player
    {
        const primaryWeapon = new NormalShot(100,600,0);//100msecに１発くらい
        return new Player(scene,sprite,gameService, movement, primaryWeapon); 
    }
}