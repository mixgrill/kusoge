import Phaser from "phaser";
import { TitleScene } from "./scenes/TitleScene";
import { StageScene } from "./scenes/StageScene";
import { GameOverScene } from "./scenes/GameOverScene";

// class TitleScene extends Phaser.Scene {
//     constructor() {
//         super("TitleScene");
//     }

//     create() {
//         this.add.text(70, 180, "My Game", {
//             fontSize: "40px",
//             color: "#ffffff"
//         });

//         this.add.text(60, 300, "Tap to Start", {
//             fontSize: "28px",
//             color: "#ffff00"
//         });

//         this.input.once("pointerdown", () => {
//             this.scene.start("CursorMonitorScene");
//         });
//     }
// }

class CursorMonitorScene extends Phaser.Scene {

    private info!: Phaser.GameObjects.Text;
    private player!: Phaser.GameObjects.Sprite;
    private bg!:Phaser.GameObjects.TileSprite;
    private speed = 400; // px/秒

    constructor() {
        super("CursorMonitorScene");
        
    }
    preload(){
       this.load.svg("player", "/assets/00.me.svg");
       this.load.image('tile', '/assets/99.tile.svg');
    }
    create() {
     // 1. マップとキャラクターの配置
        this.player = this.add.sprite(100, 300, 'player').setDepth(10);
        this.cameras.main.startFollow(this.player);
        // マップ全体のピクセルサイズを指定（例: 幅2000px, 高さ1500px）
        this.cameras.main.setBounds(0, 0, 500, 640);
        // 3. 【重要】画面がタップされたときの「端の判定」と「移動計算」

        this.bg = this.add.tileSprite(
        0,
        0,
        700,
        this.cameras.main.height,
        'tile'
        ).setOrigin(0);
        // GameScene の create() 内に追加
        const gridSize = 36; // グリッドの1マスのサイズ（ピクセル）
        const mapWidth = 2000;  // マップ全体の幅
        const mapHeight = 1500; // マップ全体の高さ

        // // 描画用のグラフィックオブジェクトを作成
        // const gridGraphics = this.add.graphics();
        // gridGraphics.lineStyle(1, 0xFFFFFF, 0.8); // 線の太さ(1px), 色(ダークグレー), 不透明度(0.8)

        // // 縦線を引く
        // for (let x = 0; x <= mapWidth; x += gridSize) {
        //     gridGraphics.moveTo(x, 0);
        //     gridGraphics.lineTo(x, mapHeight);
        // }

        // // 横線を引く
        // for (let y = 0; y <= mapHeight; y += gridSize) {
        //     gridGraphics.moveTo(0, y);
        //     gridGraphics.lineTo(mapWidth, y);
        // }

        // gridGraphics.strokePath();

        // // キャラクターより後ろ（奥）に表示されるように深度を低くする
        // gridGraphics.setDepth(0);
        // 2. カメラがプレイヤーを追従するように設定
        this.add.text(30, 30, "Cursor Monitor", {
            fontSize: "28px",
            color: "#ffffff"
        });

        this.info = this.add.text(20, 80, "", {
            fontSize: "20px",
            color: "#00ff00"
        });

        // this.input.on("pointermove", (pointer: Phaser.Input.Pointer) => {
        //     this.cursor.setPosition(pointer.x, pointer.y);
        //     this.info.setText(`x=${Math.floor(pointer.x)}  y=${Math.floor(pointer.y)}`);
        // });

        // this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
        //     this.cursor.setPosition(pointer.x, pointer.y);
        //     this.info.setText(`TAP!\nx=${Math.floor(pointer.x)}  y=${Math.floor(pointer.y)}`);

        //     // もう一度タップしたらエンディングへ
        //     // this.input.once("pointerdown", () => {
        //     //     this.scene.start("EndingScene");
        //     // });
        // });
    }
update(time: number, delta: number): void {
    this.bg.tilePositionY -= 2;
    const pointer = this.input.activePointer;
    let newPlayerX : number = this.player.x;
    let newPlayerY : number = this.player.y;
    if(pointer.isDown){
        const dt = delta / 1000; // 秒
        const destY = pointer.worldY -45;
        const dx = pointer.worldX - this.player.x;
        const dy = destY - this.player.y;
    
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 1){
            return;
        }
        // このフレームで進む距離
        const move = this.speed * dt;
        const mx = dx / distance * move;
        const my = dy / distance * move;
                this.info.setText(`${delta}\n,${dx},${dy}\n${mx},${my}`)
  
       if (Math.abs(mx)>Math.abs(dx)){
            newPlayerX += dx;
       }else{
            newPlayerX += mx;
       }
       if (Math.abs(my)>Math.abs(dy)){
            newPlayerY += dy;
       }else{
            newPlayerY += my;
       }
    } 
    // this.player.x = newPlayerX;
    // this.player.y = newPlayerY;
    this.player.setPosition(newPlayerX, newPlayerY);
}
    private movePlayer(targetX: number, targetY: number) {
        // プレイヤーを移動させるTweenやVelocity設定
        this.tweens.add({
            targets: this.player,
            x: targetX,
            y: targetY,
            duration: 300
        });
    }
}

class EndingScene extends Phaser.Scene {
    constructor() {
        super("EndingScene");
    }

    create() {
        this.add.text(90, 280, "おしまい。\nScore:"+this.registry.get("score"), {
            fontSize: "40px",
            color: "#ffffff"
        });
    }
}

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 360,
    height: 640,
    backgroundColor: "#2d2d2d",
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [
        TitleScene,
        StageScene,
        GameOverScene,
        CursorMonitorScene,
        EndingScene
    ]
};

new Phaser.Game(config);
