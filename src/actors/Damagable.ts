import type { Attack } from "../models/Attack";

export interface Damagable{
    damage(attack:Attack):boolean;    
}
