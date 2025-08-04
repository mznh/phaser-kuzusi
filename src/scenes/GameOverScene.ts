import Phaser from 'phaser';

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOverScene' });
  }

  create() {
    // 背景画像を表示します。
    this.add.image(400, 300, 'background');

    this.add
      .text(400, 250, 'ゲームオーバー', {
        fontFamily: '"M PLUS Rounded 1c"',
        fontSize: '64px',
        color: '#ff0000',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(400, 350, 'クリックでリトライ', {
        fontFamily: '"M PLUS Rounded 1c"',
        fontSize: '32px',
        color: '#ffffffff',
      })
      .setOrigin(0.5);

    this.input.once('pointerdown', () => {
      this.scene.start('TitleScene');
    });
  }
}
