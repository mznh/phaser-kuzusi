// Phaser本体、およびゲーム内で使用する各カスタムクラス（Block, Player, Ball）をインポートします。
import Phaser from 'phaser';
import {Ball, BallMode, Block, DeathWall, Player} from '../game_objects';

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
  private deathWall!: DeathWall;

  private latestPointerX: number = 0; // 最新のポインターのX座標を保持するためのプロパティ 
  private latestPointerY: number = 0; // 最新のポインターのY座標を保持するためのプロパティ
  private pointerVelocityX: number = 0; // ポインターのX方向の速度を保持するためのプロパティ
  private prePlayerX: number = 0; // 前回のポインターのX座標を保持するためのプロパティ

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
    this.player = new Player(this, 400, 550, 100, 20, 0x0000ff); // Playerクラスのインスタンスを生成し、画面下部に配置します。
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    playerBody.setImmovable(true);// setImmovable(true)で、ボールと衝突しても動かないように設定します。
    playerBody.setCollideWorldBounds(true);    // プレイヤーも画面の境界と衝突するように設定


    // --- ボールの作成 ---
    this.ball = new Ball(this, 400, 500, 10, 0xff0000); // Ballクラスのインスタンスを生成し、プレイヤーの少し上に配置します。
    const ballBody = this.ball.body as Phaser.Physics.Arcade.Body;
    ballBody.setCollideWorldBounds(true);// setCollideWorldBounds(true)で、ボールが画面の境界と衝突するように設定します。
    ballBody.setBounce(1, 1);// setBounce(1, 1)で、跳ね返りの強さを設定します。1はエネルギーが減衰しない完全な反射を意味します。
    ballBody.setVelocity(200, -200);// setVelocityで、ボールの初速をX方向200, Y方向-200（右上方向）に設定します。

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
    // ゲームオーバーを判定するための、画面下部の見えない壁を作成します。
    this.deathWall = new DeathWall(this,
      Number(this.sys.game.config.width) / 2, // 画面の幅の中心
      Number(this.sys.game.config.height) , // 画面の高さの下に配置 
      Number(this.sys.game.config.width), // 画面の幅と同じ
      20// 壁の高さ
    );
    this.physics.add.existing(this.deathWall, true); // 物理エンジンに静的オブジェクトとして追加

    // --- 衝突判定の設定 ---
    // ボール(this.ball)とプレイヤー(this.player)の間に衝突判定を追加します。
    this.physics.add.collider(this.ball, this.player, this.hitPlayer, undefined, this);
    // ボール(this.ball)とブロック群(this.blocks)の間に衝突判定を追加します。
    // canHitBlockをprocessCallbackとして渡し、衝突を動的に制御します。
    this.physics.add.collider(this.ball, this.blocks, this.hitBlock, this.canHitBlock, this);
    // ボールと死の壁の衝突判定
    this.physics.add.collider(this.ball, this.deathWall, this.hitDeathWall, undefined, this);


    // --- 入力処理の設定 ---
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.latestPointerX = pointer.x; // ポインターのX座標を更新
      this.latestPointerY = pointer.y; // ポインターのY座標を更新
      this.pointerVelocityX = pointer.velocity.x;
      this.player.setPos(this.latestPointerX, this.player.y); // プレイヤーの位置をポインターのX座標に合わせる
    });


    // // 'A'キーと'D'キーを監視対象として追加します。
    // if (this.input.keyboard) {
    //   this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    //   this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    // }
  }

  /**
   * ボールとブロックの衝突を処理するかどうかを決定するプロセス関数。
   * @param ballObject 衝突したボール
   * @param blockObject 衝突したブロック
   * @returns {boolean} 衝突を処理する場合はtrue、無視する場合はfalse
   */
  private canHitBlock(
    ballObject: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    blockObject: Phaser.Types.Physics.Arcade.GameObjectWithBody
  ): boolean {
    const ball = ballObject as Ball;
    
    if (ball.mode === BallMode.SMASH) {
      // SMASHモードの場合、ブロックを破壊し、物理的な衝突（反転）は行わない
      blockObject.destroy();
      return false; // falseを返すと衝突がキャンセルされる
    }
    
    // 通常モードの場合は、物理的な衝突を許可する
    return true;
  }

  /**
   * ボールがブロックに衝突したときに呼び出されるコールバック関数。(通常モード時のみ)
   * @param ballObject - 衝突したボールオブジェクト
   * @param blockObject - 衝突したブロックオブジェクト
   */
  private hitBlock(
    ballObject: Phaser.Types.Physics.Arcade.GameObjectWithBody, 
    blockObject: Phaser.Types.Physics.Arcade.GameObjectWithBody
  ) {
    // canHitBlockで衝突が許可された場合（＝通常モードの場合）のみ、この関数が呼ばれる。
    // ブロックを破壊する。
    blockObject.destroy();
  }

  /**
   * ボールがプレイヤーに衝突したときに呼び出されるコールバック関数。
   * @param ballObject - 衝突したボールオブジェクト
   * @param playerObject - 衝突したプレイヤーオブジェクト
   */
  private hitPlayer(
    ballObject: Phaser.Types.Physics.Arcade.GameObjectWithBody, 
    playerObject: Phaser.Types.Physics.Arcade.GameObjectWithBody
  ) {
    // 引数を具体的なクラスに型アサーション（型変換）する
    const ball = ballObject as Ball;
    const player = playerObject as Player;

    // これで、ballとplayerのプロパティやメソッドに安全にアクセスできる
    const ballBody = ball.body as Phaser.Physics.Arcade.Body;
    const playerBody = player.body as Phaser.Physics.Arcade.Body;
    const ballVelocity = ballBody.velocity;

    // プレイヤーの動き（速度）をボールの反射に少し加える
    ballBody.setVelocityX(ballBody.velocity.x + this.player.getNowVelocity());

    // パドルの中心からどれだけ離れているかに応じて、X方向の反射角を調整
    //ballBody.setVelocityX(ballBody.velocity.x + diff * 4);
    
    // ボールの中心とプレイヤーの中心のX座標の差分を計算
    const diff = ball.x - player.x;
    // プレイヤーのヒット位置によりボールのモードを変更
    console.log('diff', diff, 'coreHitDiff', player.coreHitDiff);
    if (Math.abs(diff) < player.coreHitDiff) {
      // プレイヤーの中心部分に当たった場合
      ball.setMode(BallMode.SMASH); // スマッシュモード
    } else {
      // プレイヤーの端に近い部分に当たった場合
      ball.setMode(BallMode.NORMAL); // 通常モード
    }
  }

  private hitDeathWall(ball: Phaser.Types.Physics.Arcade.GameObjectWithBody, deathWall: Phaser.Types.Physics.Arcade.GameObjectWithBody) {
    // ボールが死の壁に衝突した場合、ゲームオーバー
    // GameOverSceneに遷移します。
    this.scene.start('GameOverScene');
  }
  /**
   * Phaserのシーンライフサイクルの一つ。
   * ゲームの各フレームで連続して呼び出され、ゲームの状態更新やチェックを行います。
   */
  update() {
    ///console.log('player velocity', this.player.getNowVelocity());
    // アクティブなブロックの数を数え、0になったら（すべてのブロックを破壊したら）
    if (this.blocks.countActive(true) === 0) {
      // GameClearSceneに遷移します。
      this.scene.start('GameClearScene');
    }
    //フレーム毎の後処理
    this.player.setPreX(this.player.x); // プレイヤーの位置を更新
  }
}
