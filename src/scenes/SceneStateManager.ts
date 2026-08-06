import type { BaseScene } from "./BaseScene";

export class SceneStateManager{
    private static instance: SceneStateManager | null = null;
    private _state:string;
    private _continueState:string = "";
    private _scene: BaseScene | null = null;    
    public static readonly TITLE:string = "TitleScene";
    public static readonly STAGE:string = "StageScene";
    public static readonly GAME_OVER:string = "GameOverScene";
    public static readonly ENDING:string = "EndingScene";
    public static readonly ERROR:string = "ErrorScene";
 
    public get state():string{
        return this._state;
    };
    public transition(input:string):string{
        if (this.state == SceneStateManager.TITLE){
            this._scene?.registry.set("stageNo", 1);
            this._scene?.registry.set("score", 0)
            this._scene?.registry.set("life", 100);
            this._state = SceneStateManager.STAGE;
        } else if (this.state == SceneStateManager.STAGE){
            if (input == "gameover"){
                this._continueState = this._state;
                this._state = SceneStateManager.GAME_OVER;
            } else if (input == "completed"){
                this._state = SceneStateManager.ENDING;
            } else if (input == "error"){
                this._state = SceneStateManager.ERROR;
            } else {
                this._scene?.registry.set("errorMsg", `unknown input ${input}`);
                this._state = SceneStateManager.ERROR;
            }
        } else if (this.state == SceneStateManager.GAME_OVER){
            if (input == "continue"){
                if (this._continueState != ""){
                    this._state = this._continueState;
                    this._scene?.registry.set("score", 0);
                    this._scene?.registry.set("life", 100);
                    this._scene?.registry.set("time", 0);
                    this._continueState = "";
                } else {
                    this._scene?.registry.set("errorMsg", `continueState is empty.`);
                    this._state = SceneStateManager.ERROR;
                }
            }else if (input == "timeout"){
                this._state = SceneStateManager.TITLE;
            }else {
                this._scene?.registry.set("errorMsg", `unknown input ${input}`);
                this._state = SceneStateManager.ERROR;
            }
        } else if (this.state == SceneStateManager.ENDING){
            this._state = SceneStateManager.TITLE;
        } else if (this.state == SceneStateManager.ERROR){
            this._state == SceneStateManager.TITLE;
        }
        return this._state;
    }
    private constructor(initialState:string){
        this._state = initialState;
    }
    public static getInstance(): SceneStateManager {
        if (this.instance === null) {
            this.instance = new SceneStateManager(SceneStateManager.TITLE);
        }
        return this.instance;
    }
    public registerScene(scene:BaseScene){
        this._scene = scene;
    }
    public unregisterScene(){
        this._scene = null;
    }
}