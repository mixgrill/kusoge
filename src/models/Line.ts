import { ShapeType } from "./ShapeType";
export class Line{
    public readonly type = ShapeType.LINE;
    public readonly startX:number;
    public readonly startY:number;
    public readonly endX:number;
    public readonly endY:number;
    public constructor(startX:number,startY:number,endX:number,endY:number){
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.endY = endY;
    }
}
