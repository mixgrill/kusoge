export class MaskVolumeSide{
    public readonly mask:number;
    public readonly volume:number;
    public readonly sideEffect:string;
    public constructor(mask:number, volume:number, sideEffect:string){
        this.mask = mask;
        this.volume = volume;
        this.sideEffect = sideEffect;
    }
}
