import { BaseScene } from "./BaseScene";

export class TitleScene extends BaseScene {
    protected onCreate(data?: unknown): void {
        this.add.text(70, 180, "Shooting \nGame", {
            fontSize: "40px",
            color: "#ffffff"
        });

        this.add.text(60, 300, "Tap to Start", {
            fontSize: "28px",
            color: "#ffff00"
        });

        this.input.once("pointerdown", () => {
            this.transitionBy("");
        });
    }
    protected onDispose(): void {
        //nothing to do
    }
    constructor() {
        super("TitleScene");
    }
}