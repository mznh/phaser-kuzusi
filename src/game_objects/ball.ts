// Phaserライブラリをインポートします。
import Phaser from "phaser";

export enum BallMode {
  NORMAL = "normal",
  SMASH = "smash",
  POWER_UP = "power_up",
  POWER_DOWN = "power_down",
};
export enum BallColor {
  NORMAL = 0xff0000, // 赤色
  SMASH = 0xffff00, // 黄色
  POWER_UP = 0x00ff00, // 緑色
  POWER_DOWN = 0x0000ff, // 青色
};
/**
 * ボールを表すクラスです。
 * Phaser.GameObjects.Ellipseを継承して、円形のゲームオブジェクトとして定義します。
 */
export class Ball extends Phaser.GameObjects.Ellipse {
  private defaultColor: number = 0xff0000; // デフォルトの色（赤色）
  private mode: BallMode = BallMode.NORMAL; // ボールのモード（通常はNORMAL）

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    radius: number,
    color: number
  ) {
    // 親クラス(Ellipse)のコンストラクタを呼び出します。Ellipseは幅と高さを取るため、半径の2倍を渡します。
    super(scene, x, y, radius * 2, radius * 2, color);
    this.defaultColor = color; // デフォルトの色を設定
    // このオブジェクトをシーンの表示リストに追加します。
    scene.add.existing(this);
    // このオブジェクトに物理ボディを追加し、物理演算の対象にします。
    scene.physics.add.existing(this);
    // オブジェクトの原点を中心(0.5, 0.5)に設定します。
    this.setOrigin(0.5, 0.5);
    // 図形の枠線を設定します。太さ2ピクセル、黒色(0x000000)の線を描画します。
    this.setStrokeStyle(2, 0x000000);
    // 図形の塗りつぶし色を設定します。
    this.setFillStyle(color);
  }

  // モードを変更し、それに合わせて色を変えるメソッド
  public setMode(newMode: BallMode) {
    this.mode = newMode;
    this.updateColor();
  }

  // 現在のモードに基づいて色を更新する
  private updateColor() {
    if (this.mode === BallMode.NORMAL ) {
      this.setFillStyle(BallColor.NORMAL); // 赤色
    } else if (this.mode === BallMode.SMASH) {
      this.setFillStyle(BallColor.SMASH); // 黄色
    }
  }

  /**
   * ボールの位置を設定するメソッド
   * @param x - 新しいX座標
   * @param y - 新しいY座標
   */
  public setPos(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}