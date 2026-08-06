import type { SpawnParam } from "../system/IGameService";
import type { Weapon } from "./Weapon";

export class MultipleWeapon<T> implements Weapon<T>{
    private weapons:Set<Weapon<T>> = new Set();
    update(context:T, delta: number): SpawnParam[] {
        return [...this.weapons].flatMap(w=>{return w.update(context,delta)});
    }
    clear():void{
        this.weapons.clear();
    }
    add(w:Weapon<T>){
        this.weapons.add(w);
    }
    constructor(initialWeapons:Set<Weapon<T>>){
        initialWeapons.forEach(
            (w)=>{
                this.weapons.add(w);
            }
        );
    }
}