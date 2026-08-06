import type { IGameService } from "./IGameService";
import type { ScenarioEntry } from "./ScenarioEntry";

export class ScenarioRunner{
    protected readonly gameService:IGameService;
    private scenario:ScenarioEntry[];
    private scenarioBackup:ScenarioEntry[];
    protected readonly dispatch:Map<string, (payload:any) => void> = new Map();
    private run(entry:ScenarioEntry):void{
        const f = this.dispatch.get(entry.type);
        f && f(entry.payload);
    }
    public tick(time:number):boolean{
        if (this.scenario.length <= 0){
            return true;
        }
        while (this.scenario.length > 0 && this.scenario[0].time <= time){
            const firstItem = this.scenario.shift();
            if (firstItem){
                this.run(firstItem);
            }
        }
        return false;
    }
    public reset():void{
        this.scenario = this.scenarioBackup.slice();
    }
    public constructor(gameService:IGameService, scenario: ScenarioEntry[]){
        this.gameService = gameService;
        this.scenario = scenario.slice().sort((a,b)=>a.time - b.time);
        this.scenarioBackup = this.scenario.slice();
    }
}