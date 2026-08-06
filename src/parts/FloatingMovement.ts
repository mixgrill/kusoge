import { GeoAngle } from "../models/GeoAngle";
import type { Movement } from "./Movement";

export class FloatingMovement implements Movement<GeoAngle>{
    private time:number = 0;
    update(previousData:GeoAngle,delta:number):GeoAngle{
        this.time+=delta;
        const y = previousData.y + Math.sin(this.time * 0.005) * 3
                + Math.sin(this.time * 0.013) * 0.25;
        return new GeoAngle(previousData.x, y, previousData.angle);
    }
}