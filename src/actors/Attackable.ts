import type { Attack } from "../models/Attack";

export interface Attackable{
    getAttack():Attack | null;
    hit():void;
}
