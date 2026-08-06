import { GeoAngle } from "../models/GeoAngle";
import type { Movement } from "./Movement";
import { MiscUtils } from "../utils/MiscUtils";
export class GenericMovement implements Movement<GeoAngle>{
    protected curSpeed:number;
    protected readonly speed:number;
    protected readonly angle:number;
    protected readonly accel:number;
    protected readonly maxSpeed:number;
    update(previousData: GeoAngle, delta: number): GeoAngle {
        const dt = delta / 1000;
        const newPos = MiscUtils.getOffsetPosition(previousData.x, previousData.y, previousData.angle, this.curSpeed * dt);
        this.curSpeed += this.speed * this.accel * dt;
        if (this.curSpeed > this.maxSpeed){
            this.curSpeed = this.maxSpeed;
        }
        return new GeoAngle(newPos.x,newPos.y, this.angle)
    } 
    constructor(speed:number, angle:number, accel: number, maxSpeed:number = Infinity){
        this.curSpeed = speed;
        this.speed = speed;
        this.angle = angle;
        this.accel = accel;
        this.maxSpeed = maxSpeed;
    }
}