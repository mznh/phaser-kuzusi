// Phaserライブラリをインポートします。
import Phaser from "phaser";

/**
 * ブロックを表すクラスです。
 * Phaser.GameObjects.Rectangleを継承して、長方形のゲームオブジェクトとして定義します。
 */
export class Block extends Phaser.GameObjects.Rectangle {
  /**
   * Blockオブジェクトのコンストラクタ
   * @param scene - このオブジェクトが所属するシーン
   * @param x - X座標
   * @param y - Y座標
   * @param width - 幅
   * @param height - 高さ
   * @param color - 塗りつぶしの色（16進数）
   */
  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number
  ) {
    // 親クラス(Rectangle)のコンストラクタを呼び出します。
    super(scene, x, y, width, height, color);
    // このオブジェクトをシーンの表示リストに追加します。
    scene.add.existing(this);
    // このオブジェクトに物理ボディを追加します。第二引数に`true`を指定することで、静的な(static)物理ボディになります。
    // 静的なボディは、他のオブジェクトから力を受けても動かない特性を持ちます。ブロックに適しています。
    scene.physics.add.existing(this, true);
    // オブジェクトの原点を中心(0.5, 0.5)に設定します。
    this.setOrigin(0.5, 0.5);
    // 図形の枠線を設定します。太さ2ピクセル、黒色(0x000000)の線を描画します。
    this.setStrokeStyle(2, 0x000000);
    // 図形の塗りつぶし色を設定します。
    this.setFillStyle(color);
  }

  /**
   * ブロックの位置を設定するメソッド（現在は未使用ですが、将来的な拡張のために残しておいても良いでしょう）
   * @param x - 新しいX座標
   * @param y - 新しいY座標
   */
  public setPos(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}