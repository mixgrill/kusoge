import type { GeoAngle } from "../models/GeoAngle";

export interface Movement<T>{
    update(previousData:T,delta:number):GeoAngle;
}