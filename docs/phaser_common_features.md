# Phaser.jsの便利な機能

`phaser_basics.md`で解説した基本概念に加えて、ゲームをより豊かにするために頻繁に使われるPhaserの機能を紹介します。

### 1. 衝突判定 (`Collider`)

`Arcade Physics`エンジンにおける最も重要な機能の一つです。`this.physics.add.collider()`を使って、2つのオブジェクト（またはグループ）が衝突したときの物理的な挙動や、追加のロジックを定義します。

-   **基本的な衝突:**
    `this.physics.add.collider(this.ball, this.player);`
    ボールとプレイヤーが衝突した際に、物理法則に従って互いに跳ね返ります。これだけで、プレイヤーがボールを打ち返すという基本的な動作が実現できます。

-   **衝突とコールバック関数:**
    `this.physics.add.collider(this.ball, this.blocks, this.hitBlock, undefined, this);`
    ボールがブロック群(`this.blocks`)のいずれかと衝突した際に、跳ね返るだけでなく、指定されたコールバック関数`this.hitBlock`を呼び出します。
    `hitBlock`メソッド内では、衝突したブロックを`destroy()`で消去する処理を記述しています。これにより「ブロックを壊す」というゲームの核となるロジックを実現しています。

-   **衝突とインライン処理:**
    ```typescript
    this.physics.add.collider(this.ball, deathWall, () => {
      this.scene.start('GameOverScene'); // 衝突したらゲームオーバー
    });
    ```
    ボールが画面下の「死の壁」(`deathWall`)に衝突した際に、新しい関数を定義する代わりにアロー関数を用いたインライン処理で、直接ゲームオーバーシーン(`GameOverScene`)に遷移させています。短い処理であれば、このように書くと簡潔です。

### 2. グループ (`Group` / `StaticGroup`)

同じ種類のゲームオブジェクトを複数まとめて管理するための仕組みです。

-   **利点:**
    -   **一括処理:** グループ内の全オブジェクトに対して、一度に同じ処理（例：`this.physics.add.collider(ball, blocks)`)を行えます。
    -   **効率化:** `StaticGroup`は物理演算の負荷が低く、動かないオブジェクト（地面、壁、このゲームのブロックなど）に最適です。

-   **例:**
    このプロジェクトでは、`this.physics.add.staticGroup()`を使って、すべてのブロックをまとめて管理し、ボールとの衝突判定を一行で設定しています。`this.blocks.countActive(true)`のように、グループ内のアクティブなオブジェクト数を簡単に数えることもでき、クリア条件の判定に利用しています。

### 3. 入力処理 (`Input`)

プレイヤーからの操作（マウス、キーボード、タッチ）を受け取ります。

-   **ポインターイベント:**
    `this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => { ... });`
    マウスカーソルやタッチ操作での指の動きを検知するイベントリスナーです。`pointer`オブジェクトから現在の座標（`pointer.x`, `pointer.y`）などを取得できます。
    このプロジェクトでは、`pointer.x`をプレイヤーのX座標に設定することで、マウスの横移動に合わせてパドルが追従するようにしています。

### 4. シーン管理 (`SceneManager`)

ゲームの各画面（シーン）を管理し、それらの間を遷移させる機能です。

-   **シーン遷移:**
    `this.scene.start('SceneKey');`
    現在のシーンを停止し、指定したキーを持つシーンを開始します。
    -   ゲームオーバー時: `this.scene.start('GameOverScene');`
    -   ゲームクリア時: `this.scene.start('TitleScene');` (クリア画面の代わり)

### 5. テキストオブジェクト (`Text`)

スコア、残り時間、"Game Over"などのメッセージを画面に表示するために使います。

-   **作成:** `this.add.text(x, y, '初期テキスト', { ... })`
-   **更新:** `myText.setText('更新後のテキスト')`

`TitleScene`や`GameOverScene`で、ゲームのタイトルやメッセージを表示するために使われています。フォントサイズ、色、スタイルなどを細かく設定できます。