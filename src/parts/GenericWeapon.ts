import type { SpawnParam } from "../system/IGameService";
import type { Weapon } from "./Weapon";

export class GenericWeapon<T> implements Weapon<T>{
    public readonly coolDownTime:number;
    private _timeFromLastFired:number;
    public readonly generateFunc:(ctx:T)=>SpawnParam;
    update(context:T, delta:number): SpawnParam[] {
        const ret:SpawnParam[] = [];
        if (this._timeFromLastFired>=this.coolDownTime){
            ret.push(this.generateFunc(context));
            this._timeFromLastFired = 0;
        }
        this._timeFromLastFired += delta;
        return ret;
    }
    public constructor(coolDownTime:number,generateFunc:(ctx:T)=>SpawnParam){
        this.generateFunc = generateFunc;
        this.coolDownTime = coolDownTime;
        this._timeFromLastFired = coolDownTime;
    }
}