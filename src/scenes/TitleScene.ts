import Phaser from 'phaser';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TitleScene' });
  }

  preload() {
    // 背景画像を読み込みます。キーとして 'background' を指定します。
    this.load.image('background', 'assets/back.jpg');
  }

  create() {
    // 背景画像を表示します。画面の中央に配置します。
    this.add.image(400, 300, 'background');

    this.add
      .text(400, 250, 'ブロック崩し', {
        fontFamily: '"M PLUS Rounded 1c"',
        fontSize: '64px',
        color: '#ffffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(400, 350, 'クリックでスタート', {
        fontFamily: '"M PLUS Rounded 1c"',
        fontSize: '32px',
        color: '#ffffffff',
      })
      .setOrigin(0.5);

    this.input.once('pointerdown', () => {
      this.scene.start('GameScene');
    });
  }
}
