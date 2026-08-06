import { Area } from "../models/Area";
import { Attack } from "../models/Attack";
import { MaskDef } from "../models/MaskDef";
import { MaskVolumeSide } from "../models/MaskVolumeSide";
import type { IGameService } from "../system/IGameService";
import type { Actor } from "./Actor";
import type { Attackable } from "./Attackable";
import type { Damagable } from "./Damagable";

export class Konbu implements Actor,Attackable,Damagable{

    private readonly scene: Phaser.Scene;    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    private readonly sprite: Phaser.GameObjects.Sprite;
    private readonly gameService: IGameService;
    private hitArea:Area| null = null;
    private life:number = Infinity;
    private plugIns:Actor[] = [];

    update(delta: number): boolean {
        this.sprite.y += 120 * (delta/1000);
        this.plugIns.forEach((p)=>{
            if (!p.update(delta)){
                p.destroy();
            }
        });
        if (this.sprite.x < -10|| this.sprite.y < -800 || this.sprite.x >510|| this.sprite.y > 750){
            return false;
        }
        return true;
    }
    destroy(): void {
        this.gameService.removeAttackable(this);
        this.gameService.removeDamagable(this);
        this.sprite.isDestroyed || this.sprite.destroy();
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
            this.hitArea = new Area(rect.left+2, rect.top+2, rect.right-2, rect.bottom-2);
            return true;
        },
        destroy:()=> {
            this.plugIns = this.plugIns.filter((a)=>a !== this.updateAreaActor);
        }
    }

    damage(): boolean {
        //音声エフェクト等ができる可能性があるためのこしているだけ
        //基本的に昆布クラスはダメージ受けない。
        return false;
    }
    getAttack(): Attack | null {
        if (this.life < 0){
            return null;
        }
        if (this.hitArea != null){
            return new Attack([this.hitArea], new MaskVolumeSide(MaskDef.ALL, Infinity, "noScore"));
        }
        return null;
    }
    hit(): void {
        // nothing to do
    }
       
    private constructor(scene:Phaser.Scene, 
                    sprite:Phaser.GameObjects.Sprite,
                    gameService:IGameService,
                    ){
        this.scene = scene;
        this.sprite = sprite;
        this.gameService = gameService;
        this.plugIns.push(this.updateAreaActor);
        this.plugIns.push(this.initActor);
    } 
    public static create(scene:Phaser.Scene, 
        sprite:Phaser.GameObjects.Sprite,
        gameService:IGameService):Konbu{
        return new Konbu(scene,sprite,gameService); 
    }
}