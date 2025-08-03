// Phaserライブラリをインポートします。
import Phaser from "phaser";

/**
 * ボールを表すクラスです。
 * Phaser.GameObjects.Ellipseを継承して、円形のゲームオブジェクトとして定義します。
 */
export class Ball extends Phaser.GameObjects.Ellipse {
  /**
   * Ballオブジェクトのコンストラクタ
   * @param scene - このオブジェクトが所属するシーン
   * @param x - X座標
   * @param y - Y座標
   * @param radius - 半径
   * @param color - 塗りつぶしの色（16進数）
   */
  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    radius: number,
    color: number
  ) {
    // 親クラス(Ellipse)のコンストラクタを呼び出します。Ellipseは幅と高さを取るため、半径の2倍を渡します。
    super(scene, x, y, radius * 2, radius * 2, color);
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