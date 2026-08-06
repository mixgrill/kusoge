import type { SpawnParam } from "../system/IGameService";

export interface Weapon<T>{
    update(context:T, delta:number):SpawnParam[];
}