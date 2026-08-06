import type { MaskVolumeSide } from "./MaskVolumeSide";
import type { Shape } from "./Shape";

export class Attack{
    public readonly shapes:Shape[];
    public readonly effect: MaskVolumeSide;
    public constructor(shapes:Shape[], effect:MaskVolumeSide){
        this.shapes = shapes;
        this.effect = effect;
    }
}