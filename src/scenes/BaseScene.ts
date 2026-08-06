import Phaser from 'phaser';
import { GameStateManager } from "../system/GameStateManager";
import { SceneStateManager } from "./SceneStateManager";

export abstract class BaseScene extends Phaser.Scene {
    private sceneManager:SceneStateManager = SceneStateManager.getInstance();
    private _gameState!:GameStateManager;
    protected get gameState():GameStateManager{
        return this._gameState;
    };
    public create(data?: unknown): void {
        this.initialize();
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.dispose();
        });
        this._gameState = new GameStateManager(this.registry);
        this.onCreate(data);
    }
    protected transitionBy(input:string){
        const target = this.sceneManager.transition(input);
        this.scene.start(target);
    }
    private initialize(): void {
        // 全シーン共通初期化
        this.sceneManager.registerScene(this);
    }

    private dispose(): void {
        // 全シーン共通終了処理
        this.sceneManager.unregisterScene();
    }

    protected abstract onCreate(data?: unknown): void;
    protected abstract onDispose():void;
}