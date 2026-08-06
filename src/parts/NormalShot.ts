import { SpawnParam } from "../system/IGameService";
import { MiscUtils } from "../utils/MiscUtils";
import { GenericWeapon } from "./GenericWeapon";
import type { GeoAngle } from "../models/GeoAngle";
import Phaser from "phaser";
export class NormalShot extends GenericWeapon<GeoAngle>{
    constructor(coolDownTime:number, speed:number, angle:number){
        const generateFunc = (ctx:GeoAngle)=>{
            const sp = new SpawnParam();
            sp.type="p.bullet";
            sp.texture="p.bullet";
            const littleForwardPos = MiscUtils.getOffsetPosition(ctx.x, ctx.y, ctx.angle, 30);
            sp.x = littleForwardPos.x;
            sp.y = littleForwardPos.y;
            
            sp.extraInfo = {
                angle:Phaser.Math.Angle.WrapDegrees(angle+ctx.angle),
                speed:speed
            }
            return sp;
        }
        super(coolDownTime,generateFunc);
    }   
}