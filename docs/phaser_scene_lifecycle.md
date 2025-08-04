# [Phaser] シーン (`Scene`) とそのライフサイクル

このドキュメントでは、Phaser 3におけるゲーム構造の最も基本的な単位である「シーン (`Scene`)」と、その動作の核となる「ライフサイクル」について解説します。

## 1. シーンとは？

シーンは、ゲームの**独立した一つの画面や場面**を表すオブジェクトです。例えば、以下のような要素はそれぞれ別のシーンとして作成するのが一般的です。

-   タイトル画面 (`TitleScene`)
-   メインのゲームプレイ画面 (`GameScene`)
-   ゲームオーバー画面 (`GameOverScene`)
-   ゲームクリア画面 (`GameClearScene`)
-   設定画面
-   ステージ選択画面

ゲーム全体は、これらのシーンが決められた順序で遷移していくことで成り立っています。シーンを分けることで、各画面のロジックが完全に分離され、コードの見通しが良く、管理しやすくなります。

---

## 2. シーンのライフサイクル

Phaserのシーンには「ライフサイクル」と呼ばれる、あらかじめ決められた順序で自動的に呼び出される一連のメソッドが存在します。これらのメソッドをオーバーライドして独自の処理を記述することで、ゲームを構築していきます。

以下に、主要なライフサイクルメソッドを、実行される順に示します。

### ① `constructor()`

-   **タイミング:** シーンのインスタンスが生成されるときに、最初に一度だけ呼ばれます。
-   **主な役割:** `super({ key: 'SceneKey' })`を呼び出して、このシーンを識別するためのユニークなキーをPhaserに登録します。

    ```typescript
    constructor() {
      // 'GameScene'というキーでこのシーンを登録
      super({ key: 'GameScene' });
    }
    ```

### ② `init(data)` (任意)

-   **タイミング:** `constructor`の直後、`preload`の直前に呼ばれます。
-   **主な役割:** 他のシーンからデータを受け取ります。例えば、ステージレベルやプレイヤーの残りライフなどを、次のシーンに引き継ぐために使われます。

    ```typescript
    // GameSceneからライフ情報を引き継いでGameOverSceneを開始する例
    // this.scene.start('GameOverScene', { remainingLives: 2 });

    // GameOverScene.ts
    init(data) {
      const lives = data.remainingLives || 0; // データがなければ0
      console.log(`You started with ${lives} lives.`);
    }
    ```

### ③ `preload()`

-   **タイミング:** `init`の後、`create`の前に一度だけ呼ばれます。
-   **主な役割:** このシーンで使う**すべてのアセット（画像、音声、スプライトシートなど）を読み込む**ための場所です。Phaserは、ここで登録されたアセットがすべて読み込み終わるのを待ってから、次の`create`メソッドを呼び出します。

    ```typescript
    preload() {
      // 'background'というキーで画像を読み込む
      this.load.image('background', 'assets/back.jpg');
      // 'player-sprite'というキーでスプライトシートを読み込む
      this.load.spritesheet('player-sprite', 'assets/player.png', { frameWidth: 32, frameHeight: 48 });
    }
    ```

### ④ `create(data)`

-   **タイミング:** `preload`が完了した後に、一度だけ呼ばれます。
-   **主な役割:** **ゲームオブジェクトの生成と初期設定**を行います。`preload`で読み込んだアセットを使って、プレイヤーや敵を画面に配置したり、テキストを表示したり、物理エンジンの設定（衝突判定など）を行ったりします。ゲームの「舞台準備」はすべてここで行います。

    ```typescript
    create() {
      // 背景画像を表示
      this.add.image(400, 300, 'background');
      // プレイヤーオブジェクトを生成
      this.player = new Player(this, 100, 450);
      // 衝突判定を設定
      this.physics.add.collider(this.player, this.ground);
    }
    ```

### ⑤ `update(time, delta)`

-   **タイミング:** `create`が完了した後、**ゲームの各フレーム（通常は1秒間に約60回）で繰り返し**呼ばれ続けます。
-   **主な役割:** ゲームの心臓部（ゲームループ）です。プレイヤーの入力状態のチェック、キャラクターの移動、ゲームのクリア条件やゲームオーバー条件の判定など、**動的な状態更新**に関するロジックをここに記述します。

    ```typescript
    update() {
      // キー入力に応じてプレイヤーを動かす
      if (this.cursors.left.isDown) {
        this.player.setVelocityX(-160);
      }
      // ボールが画面外に出たらゲームオーバー
      if (this.ball.y > 600) {
        this.scene.start('GameOverScene');
      }
    }
    ```

---

## 3. シーンの遷移

シーンから別のシーンへ移るには`this.scene`マネージャーを使用します。

-   `this.scene.start('SceneKey')`: 現在のシーンをシャットダウンし、指定したキーのシーンを新たに開始します。
-   `this.scene.stop('SceneKey')`: 指定したシーンを停止します。
-   `this.scene.launch('SceneKey')`: 現在のシーンを動かしたまま、別のシーンを**並行して**開始します（例: UIシーン）。
-   `this.scene.pause()` / `this.scene.resume()`: シーンを一時停止/再開します。

このプロジェクトでは、主に`this.scene.start()`を使って画面を切り替えています。
