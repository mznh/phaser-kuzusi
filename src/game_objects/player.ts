// Phaserライブラリをインポートします。
import Phaser from "phaser";

/**
 * プレイヤー（パドル）を表すクラスです。
 * Phaser.GameObjects.Rectangleを継承して、長方形のゲームオブジェクトとして定義します。
 */
export class Player extends Phaser.GameObjects.Rectangle {
  /**
   * Playerオブジェクトのコンストラクタ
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
    // このオブジェクトをシーンの表示リストに追加します。これにより画面に描画されるようになります。
    scene.add.existing(this);
    // このオブジェクトに物理ボディを追加し、物理演算の対象にします。
    scene.physics.add.existing(this);
    // オブジェクトの原点を中心(0.5, 0.5)に設定します。これにより、座標の基準が図形の中心になります。
    this.setOrigin(0.5, 0.5);
  }

  /**
   * プレイヤーの位置を設定するメソッド
   * @param x - 新しいX座標
   * @param y - 新しいY座標
   */
  public setPos(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}