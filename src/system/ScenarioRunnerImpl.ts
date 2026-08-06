import type { IGameService, SpawnParam } from "./IGameService";
import type { ScenarioEntry } from "./ScenarioEntry";
import { ScenarioRunner } from "./ScenarioRunner";

export class ScenarioRunnerImpl extends ScenarioRunner{
    public constructor(gameService:IGameService, scenario: ScenarioEntry[]){
        super(gameService, scenario);
        this.dispatch.set('spawn',(payload:unknown)=>{
            this.gameService.spawn(payload as SpawnParam);
        });
    }
}