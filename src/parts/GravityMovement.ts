import { GeoAngle } from "../models/GeoAngle";
import type { Movement } from "./Movement";

export class GravityMovement implements Movement<GeoAngle> {
    protected vx: number;
    protected vy: number;
    protected accel:number;
    protected maxSpeed: number = Infinity;
    protected gravity: number = 0;
    constructor(
        speed: number,
        angle: number,
        accel: number,
        maxSpeed: number,
        gravity: number
    ) {
        const rad = angle * Math.PI / 180;
        this.vx = Math.sin(rad) * speed;
        this.vy = -Math.cos(rad) * speed;
        this.accel = accel;
        this.maxSpeed = maxSpeed;
        this.gravity = gravity;
    }

    update(previousData: GeoAngle, delta: number): GeoAngle {
        const dt = delta / 1000;

        const speed = Math.sqrt(
            this.vx * this.vx +
            this.vy * this.vy
        );

        const accel = Math.min(
            speed + this.accel * dt,
            this.maxSpeed
        );
        
        if(speed != 0){
            const ratio = accel / speed;

            this.vx *= ratio;
            this.vy *= ratio;

            // 重力
            this.vy += this.gravity * dt;

        }

        return new GeoAngle(
            previousData.x + this.vx * dt,
            previousData.y + this.vy * dt,
            Math.atan2(this.vx, -this.vy) * 180 / Math.PI
        );
    }
}