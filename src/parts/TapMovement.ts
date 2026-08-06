import { GeoAngle } from "../models/GeoAngle";
import type { Movement } from "./Movement";

export class TapMovement implements Movement<GeoAngle>{
    private speed:number;
    private pointer:Phaser.Input.Pointer;
    update(previousGeoAngle:GeoAngle, delta: number): GeoAngle {
        if (!this.pointer.isDown){
            return previousGeoAngle;
        }
        let newPlayerX : number = previousGeoAngle.x;
        let newPlayerY : number = previousGeoAngle.y;
        const dt = delta / 1000; // 秒
        const destY = this.pointer.worldY -45;
        const dx = this.pointer.worldX - newPlayerX;
        const dy = destY - newPlayerY;
    
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 1){
            return previousGeoAngle;
        }
        // このフレームで進む距離
        const move = this.speed * dt;
        const mx = dx / distance * move;
        const my = dy / distance * move;

        if (Math.abs(mx)>Math.abs(dx)){
                newPlayerX += dx;
        }else{
                newPlayerX += mx;
        }
        if (Math.abs(my)>Math.abs(dy)){
                newPlayerY += dy;
        }else{
                newPlayerY += my;
        }
        return new GeoAngle(newPlayerX, newPlayerY, previousGeoAngle.angle);
    }
    public constructor(pointer:Phaser.Input.Pointer,speed:number){
        this.pointer = pointer;
        this.speed = speed;
    }
}
