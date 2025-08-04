// Phaserライブラリをインポートします。
import Phaser from "phaser";

/**
 * プレイヤー（パドル）を表すクラスです。
 * Phaser.GameObjects.Rectangleを継承して、長方形のゲームオブジェクトとして定義します。
 */
export class Player extends Phaser.GameObjects.Container  {
  private coreHitPart: number = 0.2; // プレイヤーの中心部分のヒットボックスの割合（0.5は中央20%）
  public coreHitDiff: number;
  private preX: number = 0; // 前回のX座標を保持するためのプロパティ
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
    super(scene, x, y);
    // プレイヤーの本体となるRectangle
    const mainRect = scene.add.rectangle(0, 0, width, height, color);
    mainRect.setOrigin(0.5);
    // コアヒット用rect
    const corePart = scene.add.rectangle(0, 0, width*this.coreHitPart, height, 0x3333FF);
    corePart.setOrigin(0.5);

    // 作成したRectangleをコンテナに追加
    this.add([mainRect, corePart]);
    // コンテナの物理ボディを有効化
    scene.physics.add.existing(this);    
    // コンテナのサイズを設定
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(width , height);
    body.setOffset(-width / 2, -height / 2); // オフセットを設定して、コンテナの中心に合わせる
    body.setCollideWorldBounds(true);

    this.coreHitDiff = width * this.coreHitPart / 2; // コアヒット判定用の値
    // シーンにコンテナを追加
    scene.add.existing(this)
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
  
  public setPreX(x: number) {
    this.preX = x;
  }
  public getNowVelocity() {//setPosで位置を変えるためPhysicsのVelocityは使わない
    return this.preX - this.x;
  }

  public setCoreHitPart(part: number) {
    this.coreHitPart = part;
    this.coreHitDiff = this.width * this.coreHitPart / 2; // コアヒット判定用の値を再計算
  } 
}