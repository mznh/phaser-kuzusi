// Phaser本体、およびゲーム内で使用する各カスタムクラス（Block, Player, Ball）をインポートします。
import Phaser from 'phaser';
import { Block } from '../game_objects/block';
import { Player } from '../game_objects/player';
import { Ball } from '../game_objects/ball';

/**
 * ゲームのメインシーンを定義するクラスです。
 * Phaser.Sceneを継承しており、ゲームのライフサイクル（preload, create, update）を管理します。
 */
export class GameScene extends Phaser.Scene {
  // privateプロパティとして、プレイヤー、ボール、ブロック群を宣言します。
  // '!'は、コンストラクタで初期化されなくても、createメソッドで必ず初期化されることをTypeScriptに伝えます。
  private player!: Player;
  private ball!: Ball;
  private blocks!: Phaser.Physics.Arcade.StaticGroup;

  /**
   * シーンのコンストラクタ。
   * シーンを識別するためのユニークなキーをPhaserに登録します。
   */
  constructor() {
    super({ key: 'GameScene' });
  }

  /**
   * Phaserのシーンライフサイクルの一つ。
   * ゲームが開始される前に、アセット（画像、音声など）を読み込むために呼び出されます。
   * 今回はアセットがないため、中身は空です。
   */
  preload() {
    // No assets to load for now
  }

  /**
   * Phaserのシーンライフサイクルの一つ。
   * preload完了後に一度だけ呼び出され、ゲームオブジェクトの作成や設定を行います。
   */
  create() {
    // 背景画像を表示します。
    this.add.image(400, 300, 'background');

    // --- プレイヤーの作成 ---
    // Playerクラスのインスタンスを生成し、画面下部に配置します。
    this.player = new Player(this, 400, 550, 100, 20, 0x0000ff); // 青色
    // プレイヤーの物理ボディを取得します。
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    // setImmovable(true)で、ボールと衝突しても動かないように設定します。
    playerBody.setImmovable(true);


    // --- ボールの作成 ---
    // Ballクラスのインスタンスを生成し、プレイヤーの少し上に配置します。
    this.ball = new Ball(this, 400, 500, 10, 0xff0000); // 赤色
    // ボールの物理ボディを取得します。
    const ballBody = this.ball.body as Phaser.Physics.Arcade.Body;
    // setCollideWorldBounds(true)で、ボールが画面の境界と衝突するように設定します。
    ballBody.setCollideWorldBounds(true);
    // setBounce(1, 1)で、跳ね返りの強さを設定します。1はエネルギーが減衰しない完全な反射を意味します。
    ballBody.setBounce(1, 1);
    // setVelocityで、ボールの初速をX方向200, Y方向-200（右上方向）に設定します。
    ballBody.setVelocity(200, -200);

    // --- ブロックの作成 ---
    // 静的な物理オブジェクトをまとめるためのグループを作成します。
    this.blocks = this.physics.add.staticGroup();
    // 2重のforループで、ブロックを格子状に配置します。
    for (let i = 0; i < 5; i++) { // 5行
      for (let j = 0; j < 10; j++) { // 10列
        // Blockクラスのインスタンスを生成し、位置とサイズ、色を指定します。
        const block = new Block(this, 110 + j * 64, 100 + i * 32, 60, 20, 0x00ff00); // 緑色
        // 作成したブロックをstaticGroupに追加します。
        this.blocks.add(block);
      }
    }

    // --- 衝突判定の設定 ---
    // ボール(this.ball)とプレイヤー(this.player)の間に衝突判定を追加します。
    this.physics.add.collider(this.ball, this.player);
    // ボール(this.ball)とブロック群(this.blocks)の間に衝突判定を追加します。
    // 衝突が発生すると、`hitBlock`メソッドが呼び出されます。
    this.physics.add.collider(this.ball, this.blocks, this.hitBlock, undefined, this);

    // --- 画面下に見えない壁を作成 ---
    // ゲームオーバーを判定するための、画面下部の見えない壁を作成します。
    const deathWall = this.add.rectangle(
      Number(this.sys.game.config.width) / 2, // 画面の幅の中心
      Number(this.sys.game.config.height) +5, // 画面の下端より1ピクセル上
      Number(this.sys.game.config.width), // 画面の幅と同じ
      20, // 壁の高さ
      0xAA0000 // 壁の色（黒）
    );
    this.physics.add.existing(deathWall, true); // 物理エンジンに静的オブジェクトとして追加

    // ボールと死の壁の衝突判定
    this.physics.add.collider(this.ball, deathWall, () => {
      this.scene.start('GameOverScene'); // 衝突したらゲームオーバー
    });


    // --- 入力処理の設定 ---
    // マウス（またはタッチ）のポインターが動いたときのイベントリスナーを設定します。
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      // ポインターのX座標に合わせてプレイヤーのX座標を更新します。Y座標は変更しません。
      this.player.setPos(pointer.x, this.player.y);
    });
  }

  /**
   * ボールがブロックに衝突したときに呼び出されるコールバック関数。
   * @param ball - 衝突したボールオブジェクト（型アノテーションで明確化）
   * @param block - 衝突したブロックオブジェクト（型アノテーションで明確化）
   */
  hitBlock(ball: Phaser.Types.Physics.Arcade.GameObject, block: Phaser.Types.Physics.Arcade.GameObject) {
    // 衝突したブロックを破壊（非表示にし、物理演算を無効化）します。
    block.destroy();
    // ここにスコア加算などのロジックを追加できます。
  }

  /**
   * Phaserのシーンライフサイクルの一つ。
   * ゲームの各フレームで連続して呼び出され、ゲームの状態更新やチェックを行います。
   */
  update() {
    // アクティブなブロックの数を数え、0になったら（すべてのブロックを破壊したら）
    if (this.blocks.countActive(true) === 0) {
      console.log('You Win!');
      // TitleSceneに遷移します。（クリア画面の代わり）
      this.scene.start('TitleScene');
    }
  }
}
