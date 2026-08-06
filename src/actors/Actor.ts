/**
 * ゲーム内でupdateを受け取るオブジェクト
 */
export interface Actor{
    /**
     * @param delta 感覚時間ミリ秒
     * @returns これ以上更新が不要のときfalse
     */
    update(delta:number):boolean;
    destroy():void;
}