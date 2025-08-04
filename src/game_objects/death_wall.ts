import Phaser from "phaser";

export class DeathWall extends Phaser.GameObjects.Rectangle {
  constructor(scene: Phaser.Scene, x: number, y: number, width: number, height: number) {
    super(scene, x, y, width, height, 0xAA0000); // 壁の色を赤に設定
    scene.add.existing(this); // シーンに追加
    scene.physics.add.existing(this, true); // 物理エンジンに静的オブジェクトとして追加
  }
}  