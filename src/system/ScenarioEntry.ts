export class ScenarioEntry{
    public readonly time:number;
    public readonly type:string;
    public readonly payload:unknown;
    public constructor(time:number,type:string,payload:unknown){
        this.time = time;
        this.type = type;
        this.payload = payload;
    }
}

