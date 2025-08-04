import Phaser from 'phaser';

/**
 * ゲームクリア画面のシーンです。
 */
export class GameClearScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameClearScene' });
  }

  /**
   * シーンのライフサイクルメソッド。アセットのプリロードを行います。
   */
  preload() {
    // 背景画像を読み込みます
    this.load.image('background', 'assets/back.jpg');
  }

  /**
   * シーンのライフサイクルメソッド。シーンが作成されるときに呼び出されます。
   */
  create() {
    // 背景画像を表示します
    this.add.image(400, 300, 'background');

    // 「Game Clear!」のテキストを画面中央に表示します
    this.add.text(400, 250, 'Game Clear!', {
      fontSize: '64px',
      color: '#00ff00', // 明るい緑色
      stroke: '#000',
      strokeThickness: 8
    }).setOrigin(0.5);

    // クリックしてタイトルに戻るよう促すテキストを表示します
    this.add.text(400, 400, 'Click to Title', {
      fontSize: '32px',
      color: '#fff',
      stroke: '#000',
      strokeThickness: 6
    }).setOrigin(0.5);

    // 画面がクリックされたら、一度だけ TitleScene に遷移するイベントリスナーを設定します
    this.input.once('pointerdown', () => {
      this.scene.start('TitleScene');
    });
  }
}
