import { GravityMovement } from "./GravityMovement";

export class ModifiableGravityMovement extends GravityMovement{
    addVelocity(dvx:number,dvy:number){
        this.vx+=dvx;
        this.vy+=dvy;
    }
}