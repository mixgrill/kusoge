import type { Actor } from "../actors/Actor";
import type { Attackable } from "../actors/Attackable";
import type { Damagable } from "../actors/Damagable";
import { Player } from "../actors/Player";
import type { IGameService, SpawnParam } from "../system/IGameService";
import type { ScenarioRunner } from "../system/ScenarioRunner";
import { ScenarioRunnerImpl } from "../system/ScenarioRunnerImpl";
import { ScenarioRegistory } from "../system/ScenarioRegistory";
import { BaseScene } from "./BaseScene";
import { TapMovement } from "../parts/TapMovement";
import { GenericMovement } from "../parts/GenericMovement";
import { Bullet } from "../actors/Bullet";

import { ModifiableGravityMovement } from "../parts/ModifiableGravityMovement";
import { Niboshi } from "../actors/Niboshi";
import { Konbu } from "../actors/Konbu";
import { Jagaimo } from "../actors/Jagaimo";
import { Boss } from "../actors/Boss";
import { GeoAngle } from "../models/GeoAngle";
import { MirrorBall } from "../actors/MirrorBall";

export class StageScene extends BaseScene implements IGameService{
    private actors:Set<Actor>=new Set();;
    private attackers:Set<Attackable> = new Set();
    private damagers:Set<Damagable> = new Set();
    private spawnCatalog:Map<string, (param:SpawnParam)=>void> = new Map();
    private scenarioRunner!:ScenarioRunner;
    private bg!:Phaser.GameObjects.TileSprite;
    private timeText!:Phaser.GameObjects.Text;
    private scoreText!:Phaser.GameObjects.Text;
    private debugText!:Phaser.GameObjects.Text;
    private hpBar!: Phaser.GameObjects.Graphics;
    private completed = false;
    //最後のプレイヤー位置保管。
    // （自プレイヤーの位置を敵がしらないと攻撃が単調になりすぎるため）
    private lastPlayerX: number = 0;
    private lastPlayerY: number = 0;
    private lastPlayerAngle: number = 0;
    preload():void{
        console.log(import.meta.env.BASE_URL);
        const BASE =import.meta.env.BASE_URL;
        this.load.svg("player", `${BASE}assets/00.me.svg`);
        this.load.svg("jagaimo", `${BASE}assets/01.jaga.svg`);
        this.load.svg("p.bullet", `${BASE}assets/02.playerbullet.svg`);

        this.load.image("niboshi1", `${BASE}assets/03.niboshi1.png`);
        this.load.image("niboshi2", `${BASE}assets/04.niboshi2.png`);
        this.load.image("boss", `${BASE}assets/06.boss.png`);
        this.load.image("konbu", `${BASE}assets/05.konbu.png`);
        this.load.image("tile", `${BASE}assets/99.tile.svg`);
        this.load.image("mirror", `${BASE}assets/07.mirrorball.png`);
    }
    private initSpawnCatalog():void{
        //プレイヤーのスポーン
        this.spawnCatalog.set('player',(param:SpawnParam)=>{
            const playerSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(10);
            this.cameras.main.startFollow(playerSprite);
            const tapMovement = new TapMovement(this.input.activePointer, 400);
            const player = Player.create(this, playerSprite, this,tapMovement);
            this.actors.add(player);
        });
        //弾丸のスポーン
        this.spawnCatalog.set('p.bullet',(param:SpawnParam)=>{
            //console.log(param);
            const bulletSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(10);
            const movement = new GenericMovement(param.extraInfo.speed, param.extraInfo.angle, 1.1, 700);
            //const movement = new GravityMovement(100, 45, 1.1, 700,200);
            const bullet = new Bullet(this,bulletSprite,movement,this);
            this.actors.add(bullet);
        });
        //煮干しのスポーン
        this.spawnCatalog.set('e.niboshi',(param:SpawnParam)=>{
            //console.log(param);
            const extraInfo = param.extraInfo;
            const niboshiSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(9);
            if(extraInfo.angle){
                niboshiSprite.angle = extraInfo.angle;
            }
            if(extraInfo.flipX){
                niboshiSprite.setFlipX(extraInfo.flipX);
            }
            if(extraInfo.flipY){
                niboshiSprite.setFlipY(extraInfo.flipY);
            }
            const moveAngle = extraInfo.moveAngle??180;
            const speed = extraInfo.speed ?? -2;
            const movement = new ModifiableGravityMovement(speed, moveAngle, 1, 700, 200);
            const niboshi = Niboshi.create(this,niboshiSprite,this, 0, 1, movement);
            this.actors.add(niboshi);
        });
        //じゃがいものスポーン
        this.spawnCatalog.set('e.jaga',(param:SpawnParam)=>{
            //console.log(param);
            const extraInfo = param.extraInfo;
            const jagaimoSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(9);
            if(extraInfo.angle){
                jagaimoSprite.angle = extraInfo.angle;
            }
            if(extraInfo.flipX){
                jagaimoSprite.setFlipX(extraInfo.flipX);
            }
            if(extraInfo.flipY){
                jagaimoSprite.setFlipY(extraInfo.flipY);
            }
            const moveAngle = extraInfo.moveAngle??180;
            const speed = extraInfo.speed ?? -2;
            const movement = new ModifiableGravityMovement(speed, moveAngle, 1, 700, 0);
            const jagaimo = Jagaimo.create(this,jagaimoSprite,this, movement);
            this.actors.add(jagaimo);
        });
        //昆布のスポーン
        this.spawnCatalog.set('e.konbu',(param:SpawnParam)=>{
            //console.log(param);
            const konbuSprite = this.add.sprite(param.x, param.y, param.texture).setDepth(9);
            const konbu = Konbu.create(this,konbuSprite,this);
            this.actors.add(konbu);
        });
        //ボスのスポーン
        this.spawnCatalog.set('e.boss',(param:SpawnParam)=>{
            //console.log(param);
            const bossSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(9);
            const boss = Boss.create(this,bossSprite,this);
            this.actors.add(boss);
        });
        //ミラーボールのスポーン
        this.spawnCatalog.set('e.mirror',(param:SpawnParam)=>{
            //console.log(param);
            const mirrorSprite = this.add.sprite(param.x, param.y, param.texture ).setDepth(8);
            const mirror = MirrorBall.create(this,mirrorSprite,this);
            this.actors.add(mirror);
        });
    }
    private resetStage():void{
        this.actors.clear();
        this.attackers.clear();
        this.damagers.clear();
        const stageNo = this.gameState.stageNo;
        const scenario = ScenarioRegistory.getInstance().getScenario(stageNo);
        this.scenarioRunner = new ScenarioRunnerImpl(this, scenario||[]);
        this.cameras.main.setBounds(0, 0, 500, 640);
        this.bg = this.add.tileSprite(
            0,
            0,
            700,
            this.cameras.main.height,
            'tile'
        ).setOrigin(0);
        this.gameState.time = 0;
        this.completed = false;
    }
    // private changeStage(stageNo:number):void{
    //     this.gameState.stageNo = stageNo;
    //     this.scene.restart();
    // }
    protected onCreate(/*data?: unknown*/): void {
        this.initSpawnCatalog();
        this.resetStage();
        this.debugText = this.add.text(100, 100, "", {
            fontSize: "24px",
            color: "lightgreen"
        });
        // 経過時間（中央上）
        this.timeText = this.add.text(100, 10, "00:00", {
            fontSize: "24px",
            color: "lightgreen"
        });
        this.timeText.setOrigin(1, 0);
        this.timeText.setScrollFactor(0);
        this.scoreText = this.add.text(300, 10, Number(0).toLocaleString()
            ,{fontSize: "24px"
            , color: "lightgreen"});
        this.scoreText.setOrigin(1, 0);
        this.scoreText.setScrollFactor(0);
        this.hpBar = this.add.graphics();
        this.hpBar.setScrollFactor(0);
        this.hpBar.setDepth(1000);
        this.hpBar.lineStyle(1, 0xcccccc, 0.7);
        this.hpBar.strokeRect(243, 610, 101, 10);
        this.hpBar.fillStyle(0xffff00);
        this.hpBar.fillRect(244, 611, 100, 9);
        // const g = this.scene.add.graphics();
        // g.fillStyle(0x00ff00, 1);
        // g.lineStyle(2, 0xff0000, 1); // 太さ2、赤、アルファ1
        // g.strokeRect(
        //     bounds.left+5,
        //     bounds.top+6,
        //     bounds.width-10,
        //     bounds.height-30
        // );
        // setTimeout(()=>{
        //     this.addLife(-50);
        // },5000);
    }
    protected onDispose(): void {
        this.actors.clear();
        this.attackers.clear();
        this.damagers.clear();
    }
    public constructor(){
        super("StageScene")
    }
    missionCompleted(): void {
        this.completed = true;
    }
    setLastPlayerPlace(place: GeoAngle): void {
        this.lastPlayerX = place.x;
        this.lastPlayerY = place.y;
        this.lastPlayerAngle = place.angle;
    }
    getLastPlayerPlace(): GeoAngle {
        return new GeoAngle(this.lastPlayerX, this.lastPlayerY, this.lastPlayerAngle);
    }
    private transStartLife:number = 0;
    private animatingLife:number = 100;
    addLife(point: number): number {
        this.transStartLife = this.animatingLife;
        this.gameState.life += point;
        if (this.gameState.life < 0){
            this.gameState.life = 0;
        }else if(this.gameState.life > 100){
            this.gameState.life = 100;
        }
        this.registerLifeMeterUpdater()
        return this.gameState.life;
    }
    addScore(diffScore: number): number {
        this.gameState.score += diffScore;
        return this.gameState.score;
    }
    spawn(payload: SpawnParam): void {
        const f = this.spawnCatalog.get(payload.type);
        f && f(payload)
    }
    registerDamagable(damageSrc: Damagable): void {
        this.damagers.add(damageSrc);
    }
    removeDamagable(damageSrc: Damagable): void {
        this.damagers.delete(damageSrc);
    }
    registerAttackable(attackSrc: Attackable): void {
        this.attackers.add(attackSrc);
    }
    removeAttackable(attackSrc: Attackable): void {
        this.attackers.delete(attackSrc);
    }
    private formatTime(ms: number): string {
        const totalSeconds = Math.floor(ms / 1000);

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
    private lastSecond = -1;
    private lastScore = -1;
    update(_unused_time: number, delta: number): void {
        if (this.completed){
            this.transitionBy("completed")
        }
        const newTime = this.gameState.time += delta;
        const second = Math.floor(newTime / 1000);
        if (second !== this.lastSecond) {
            this.lastSecond = second;
            this.timeText.setText(this.formatTime(newTime));
        }
        this.gameState.time = newTime;
        const score = this.gameState.score;
        if (score !== this.lastScore) {
            this.lastScore = score;
            this.scoreText.setText(score.toLocaleString());
        }
        this.attackers.forEach((atk)=>{
            const atack = atk.getAttack();
            if (!atack){return;}
            this.damagers.forEach((dmg)=>{
                const hit = dmg.damage(atack);
                if (hit){
                    atk.hit();
                }
            })
        })
        this.bg.tilePositionY -= 120*(delta/1000);
        this.scenarioRunner.tick(newTime);
        const removeActors:Actor[] = [];
        this.actors.forEach((a)=>{
            const keep = a.update(delta);
            if (!keep){
                a.destroy();
                removeActors.push(a);
            }
        });
        removeActors.forEach((a)=>{
            this.actors.delete(a);  
        })
        if (this.gameState.life == 0 && this.animatingLife == 0){
            this.transitionBy("gameover")
        }
    }
    private lifeUpdateActor:Actor = {
        update:(delta)=>{
            const dl = (this.transStartLife - this.gameState.life)/0.3;
            const dt = delta / 1000;
            this.animatingLife = this.animatingLife - dl * dt;
            if (dl > 0 && this.gameState.life > this.animatingLife){
                this.animatingLife = this.gameState.life;
            }else if(dl < 0 && this.gameState.life < this.animatingLife){
                this.animatingLife = this.gameState.life;
            }else if (dl==0){
                this.animatingLife = this.gameState.life;
            }
            //this.debugText.setText(this.animatingLife.toString())
            this.hpBar.fillStyle(0xffff00);
            this.hpBar.fillRect(244, 611, this.animatingLife, 9);
            const redWidth = 100 - this.animatingLife;
            if (redWidth > 0){
                this.hpBar.fillStyle(0xff0000);
                this.hpBar.fillRect(244+this.animatingLife, 611, redWidth, 9);
            }
            return (this.animatingLife != this.gameState.life);
        },destroy:()=>{
            this.actors.delete(this.lifeUpdateActor);
        }
    }
    private registerLifeMeterUpdater():void{
        if (!this.actors.has(this.lifeUpdateActor))
            this.actors.add(this.lifeUpdateActor);
    }
}
