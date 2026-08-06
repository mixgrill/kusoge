export class GameStateManager {
    private registry: Phaser.Data.DataManager;
    constructor(
        registry: Phaser.Data.DataManager
    ) {this.registry = registry}
    get score(): number {
        return this.registry.get("score") ?? 0;
    }
    set score(value: number) {
        this.registry.set("score", value);
    }
    get life(): number {
        return this.registry.get("life") ?? 100;
    }
    set life(value: number) {
        this.registry.set("life", value);
    }
    get errorMsg():string{
        return this.registry.get("errorMsg")??"";
    }
    set errorMsg(value:string){
        this.registry.set("errorMsg", value)
    }
    get stageNo():number{
        return this.registry.get("stageNo")??0;
    }
    set stageNo(value:number){
        this.registry.set("stageNo", value);
    }
    get time():number{
        return this.registry.get("time")??0;
    }
    set time(value:number){
        this.registry.set("time",value)
    }
}