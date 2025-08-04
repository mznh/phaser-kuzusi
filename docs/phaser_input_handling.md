# [Phaser] 入力処理 (マウス & キーボード)

このドキュメントでは、Phaser 3でプレイヤーからの入力を受け取るための基本的な方法を、マウス（ポインター）とキーボードに分けて解説します。

Phaserの入力システムは非常によくできており、マウスとタッチ操作を「ポインター」という概念で統一しているため、同じコードで両方に対応できます。

## 1. キーボード入力

キーボード入力の扱い方には、主に2つの方法があります。

### 方法1: キーの状態を監視する (ポーリング)

`update`ループ内で、特定のキーが「現在押されているか」を毎フレームチェックする方法です。キャラクターの連続的な移動などに向いています。

**手順:**
1.  **`create()`でキーオブジェクトを作成:**
    `this.input.keyboard.addKey()`を使って、監視したいキーのオブジェクトをあらかじめ作成しておきます。

    ```typescript
    // GameScene.ts のプロパティとして宣言
    private keyA!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;

    // create() メソッド内
    if (this.input.keyboard) {
      this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    }
    ```

2.  **`update()`で`isDown`プロパティをチェック:**
    作成したキーオブジェクトの`isDown`プロパティが`true`かどうかで、キーが押されているかを判断します。

    ```typescript
    // update() メソッド内
    if (this.keyA.isDown) {
      // 'A'キーが押されている間、左に移動
      playerBody.setVelocityX(-350);
    } else if (this.keyD.isDown) {
      // 'D'キーが押されている間、右に移動
      playerBody.setVelocityX(350);
    } else {
      // 何も押されていなければ停止
      playerBody.setVelocityX(0);
    }
    ```
    *このプロジェクトでは、一時期この方法でプレイヤーを操作していました。*

### 方法2: キーイベントを購読する (イベントリスナー)

キーが「押された瞬間」や「離された瞬間」に一度だけ処理を実行したい場合に使います。ジャンプや弾の発射、UIの決定操作などに適しています。

```typescript
// create() メソッド内
if (this.input.keyboard) {
  // 'SPACE'キーが押された瞬間に一度だけ呼ばれる
  this.input.keyboard.on('keydown-SPACE', () => {
    console.log('Space bar pressed!');
    // 例: 弾を発射する処理
  });

  // いずれかのキーが離された瞬間に呼ばれる
  this.input.keyboard.on('keyup', (event) => {
    console.log(`Key released: ${event.key}`);
  });
}
```

---

## 2. マウス (ポインター) 入力

Phaserではマウスカーソルやタッチ操作を「ポインター (`Pointer`)」として扱います。

### グローバルなポインターイベント

ゲーム画面全体のどこかでポインター操作があった場合にイベントを受け取ります。

**このプロジェクトでの使用例:**
`GameScene`で、マウスカーソルの動きに合わせてプレイヤーのパドルを追従させるために使われています。

```typescript
// create() メソッド内
this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
  // ポインターのX座標に合わせてプレイヤーのX座標を更新
  this.player.setPos(pointer.x, this.player.y);
  
  // ポインターのX方向の速度も記録しておく
  this.pointerVelocityX = pointer.velocity.x;
});
```

`TitleScene`や`GameOverScene`では、画面がクリックされたらシーンを遷移するために`pointerdown`イベントを一度だけ購読しています。

```typescript
// create() メソッド内
// 'once'を使うと、イベントが一度発生した後に自動的にリスナーが解除される
this.input.once('pointerdown', () => {
  this.scene.start('NextScene');
});
```

### 特定のオブジェクトに対するポインターイベント

スプライトなどのゲームオブジェクトをボタンのように使いたい場合に利用します。

1.  **オブジェクトをインタラクティブにする:**
    `gameObject.setInteractive()`を呼び出すことで、そのオブジェクトが入力イベントを受け取れるようになります。

2.  **オブジェクトのイベントを購読:**
    オブジェクト自身が発するイベント (`on(...)`) を購読します。

    ```typescript
    // ボタンとして使いたい画像を作成
    const startButton = this.add.image(400, 300, 'start-button').setInteractive();

    // マウスカーソルがボタンの上に乗った時の処理
    startButton.on('pointerover', () => {
      startButton.setTint(0xcccccc); // 少し明るくしてフィードバック
    });

    // マウスカーソルがボタンから離れた時の処理
    startButton.on('pointerout', () => {
      startButton.clearTint(); // 色を元に戻す
    });

    // ボタンがクリックされた時の処理
    startButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });
    ```

---

## 3. まとめ

-   **連続的な入力** (移動など) には、`update()`内でキーの状態をチェックする**ポーリング**が適しています。
-   **単発的な入力** (ジャンプ、決定など) には、**イベントリスナー** (`on`や`once`) を使うのが効率的です。
-   Phaserの**ポインター**システムのおかげで、マウスとタッチ操作を同じコードでシンプルに扱えます。
