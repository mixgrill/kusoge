import type { Attackable } from "../actors/Attackable";
import type { Damagable } from "../actors/Damagable";
import type { GeoAngle } from "../models/GeoAngle";
export class SpawnParam{
    type: string = "";
    x: number = 0;
    y: number = 0;
    texture: string = "";
    extraInfo:any;
}
export interface IGameService {
    spawn(payload:SpawnParam): void;
    registerDamagable(damageSrc: Damagable): void;
    removeDamagable(damageSrc:Damagable):void;
    registerAttackable(attackSrc: Attackable): void;
    removeAttackable(attackSrc:Attackable):void;
    addScore(diffScore:number):number;
    addLife(point:number):number;
    setLastPlayerPlace(place:GeoAngle):void;
    getLastPlayerPlace():GeoAngle;
    missionCompleted():void;
}