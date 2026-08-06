import Phaser from "phaser";
export class MiscUtils{
    /**
     * x,y位置からangle方向にstartDiffだけ離れた座標を取得する
     * @param x 
     * @param y 
     * @param angle 
     * @param startDiff 
     * @returns x,y位置からangle方向にstartDiffだけ離れた座標
     */
    public static getOffsetPosition(
        x: number,
        y: number,
        angle: number,
        startDiff: number
    ): { x: number; y: number } {

        const rad = Phaser.Math.DegToRad(angle -90);

        return {
            x: x + Math.cos(rad) * startDiff,
            y: y + Math.sin(rad) * startDiff
        };
    }
}