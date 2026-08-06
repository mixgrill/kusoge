import { ShapeType } from "./ShapeType";

export class Area {
    public readonly type = ShapeType.AREA;

    public readonly minX: number;
    public readonly minY: number;
    public readonly maxX: number;
    public readonly maxY: number;

    public constructor(
            minX: number,
            minY: number,
            maxX: number,
            maxY: number
            ) {
        this.minX = minX;
        this.minY = minY;
        this.maxX = maxX;
        this.maxY = maxY;
    }
}
