import type { Attackable } from "../actors/Attackable";
import type { Damagable } from "../actors/Damagable";
import type { GeoAngle } from "../models/GeoAngle";
import type { IGameService, SpawnParam } from "./IGameService";

export class GameService implements IGameService{
    setLastPlayerPlace(place: GeoAngle): void {
        throw new Error("Method not implemented.");
    }
    getLastPlayerPlace(): GeoAngle {
        throw new Error("Method not implemented.");
    }
    missionCompleted(): void {
        throw new Error("Method not implemented.");
    }
    addScore(point: number): number {
        throw new Error("Method not implemented.");
    }
    addLife(point:number):number{
        throw new Error("Method not implemented.");
    }
    spawn(payload:SpawnParam): void {
        throw new Error("Method not im plemented.");
    }
    registerDamagable(damageSrc: Damagable): void {
        throw new Error("Method not implemented.");
    }
    removeDamagable(damageSrc: Damagable): void {
        throw new Error("Method not implemented.");
    }
    registerAttackable(attackSrc: Attackable): void {
        throw new Error("Method not implemented.");
    }
    removeAttackable(attackSrc: Attackable): void {
        throw new Error("Method not implemented.");
    }
    
}