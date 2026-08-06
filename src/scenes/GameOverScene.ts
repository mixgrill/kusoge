import { BaseScene } from "./BaseScene";

export class GameOverScene extends BaseScene {
    private count:number = 9999;
    private countText = "";
    private countDown!:Phaser.GameObjects.Text;
    protected onCreate(data?: unknown): void {
        this.add.text(70, 180, "Game over", {
            fontSize: "40px",
            color: "#ffffff"
        });
        this.add.text(190, 320, "Continue?", {
            fontSize: "32px",
            color: "#ffffff"
        }).setOrigin(0.5);
        const continueButton = this.add.rectangle(
            190,   // 中心X
            320,   // 中心Y
            240,   // 幅
            80,    // 高さ
            0xffffcc,
            0      // 完全透明
        );
        // const g = this.add.graphics();
        // g.fillStyle(0xffffff,0.3);
        // g.fillRect(70,280,240,80);
        this.countDown = this.add.text(70, 420, Math.round(this.count/1000).toString(), {
            fontSize: "40px",
            color: "#ffffff"
        }).setOrigin(0.5);
        continueButton.setInteractive();
        this.count =9999;
        continueButton.on("pointerdown", () => {
            this.transitionBy("continue");
        });
    }
    update(time:number,delta:number){
        this.count -= Math.min(delta, 60);
        const newText = Math.round(this.count/1000).toString();
        if (newText=="-1"){
            this.transitionBy("timeout")
            return;
        }
        if (newText != this.countText){
            this.countDown.setText(newText);
            this.countDown.setColor("#ffffff")
            this.countText = newText;
        }
        // const wk = ("0"+(Math.round(this.count /10) % 1000).toString(16)).substring(-2);
        // this.countDown.setColor("#"+wk+wk+wk)
    }
    protected onDispose(): void {
        //nothing to do
    }
    constructor() {
        super("GameOverScene");
    }
}