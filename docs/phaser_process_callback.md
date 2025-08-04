# [Phaser] processCallbackによる動的な衝突制御

このドキュメントでは、PhaserのArcade Physicsエンジンが提供する`processCallback`機能について、その役割と具体的な使用例を解説します。

## 1. `processCallback`とは？

`processCallback`は、`this.physics.add.collider()`や`this.physics.add.overlap()`の4番目の引数として渡すことができるコールバック関数です。

この関数の最大の役割は、**物理的な衝突処理（反発など）や、衝突イベント（`overlap`）が発生する直前に呼び出され、その衝突を有効にするか無効にするかを動的に決定する**ことです。

`processCallback`は必ず`boolean`型（`true`または`false`）の値を返す必要があり、その返り値によってPhaserの挙動が変わります。

-   `true` **を返した場合:**
    衝突は通常通り処理されます。`collider`であればオブジェクトは反発し、`overlap`であれば重なりが検出されます。その後、5番目の引数で指定された`collideCallback`（または`overlapCallback`）が呼び出されます。

-   `false` **を返した場合:**
    そのフレームでの衝突処理は**すべてキャンセル**されます。オブジェクトは反発せずにすり抜け、`collideCallback`も呼び出されません。

### `collideCallback`との違い

-   **`processCallback`:** 衝突**するかどうか**を決める「門番」。
-   **`collideCallback`:** 衝突**した後に何をするか**を決める「処理役」。

---

## 2. 基本的な構文

```typescript
this.physics.add.collider(
  object1,          // 対象オブジェクト1
  object2,          // 対象オブジェクト2
  collideCallback,  // 衝突後に実行される関数 (任意)
  processCallback,  // 衝突前に実行され、booleanを返す関数 (任意)
  context           // コールバック関数内での`this`の参照先 (任意)
);
```

---

## 3. 実践的な使用例

### ケース1: 特定の条件下で衝突を無効化する（今回のプロジェクトの例）

**やりたいこと:** ボールが「SMASHモード」の時だけ、ブロックに当たっても反発せず貫通させたい。

**実装:**
`processCallback`内でボールのモードをチェックします。

```typescript
// GameScene.ts

// colliderの設定
this.physics.add.collider(
  this.ball, 
  this.blocks, 
  this.hitBlock,      // 通常時に呼ばれる
  this.canHitBlock,   // 毎回呼ばれるprocessCallback
  this
);

// processCallbackの実装
private canHitBlock(ballObject, blockObject): boolean {
  const ball = ballObject as Ball;
  
  if (ball.mode === BallMode.SMASH) {
    // SMASHモードの場合
    blockObject.destroy(); // ブロックは手動で破壊
    return false;          // falseを返して物理的な衝突(反発)をキャンセル
  }
  
  // 通常モードの場合は衝突を許可
  return true;
}

// collideCallbackの実装
private hitBlock(ballObject, blockObject) {
  // canHitBlockがtrueを返した場合（通常モード時）のみ、ここが実行される
  blockObject.destroy();
}
```
このように、`processCallback`を使うことで、オブジェクトの状態に応じて物理法則をリアルタイムで変更するような複雑なロジックを実現できます。

### ケース2: 一方通行の床

**やりたいこと:** プレイヤーは下からジャンプで通り抜けられるが、上から乗ることができる床を作りたい。

**実装:**
`processCallback`内でプレイヤーのY方向の速度をチェックします。

```typescript
this.physics.add.collider(
  this.player,
  this.oneWayPlatforms,
  null, // 衝突後の追加処理は不要
  (player, platform) => {
    // プレイヤーが下降中(Y速度が0以上)の場合のみ衝突を許可する
    return player.body.velocity.y >= 0;
  },
  this
);
```
プレイヤーが上昇中（`velocity.y < 0`）は`false`が返されるため、プラットフォームをすり抜けることができます。

### ケース3: 無敵時間

**やりたいこと:** プレイヤーがダメージを受けた後、数秒間だけ敵と衝突しないようにしたい。

**実装:**
`processCallback`内でプレイヤーの「無敵フラグ」をチェックします。

```typescript
// プレイヤーがダメージを受けた時に isInvincible = true にしておく

this.physics.add.collider(
  this.player,
  this.enemies,
  this.takeDamage, // ダメージ処理
  (player, enemy) => {
    // プレイヤーが無敵状態(isInvincibleがtrue)でなければ衝突を許可する
    return !player.isInvincible;
  },
  this
);
```
これにより、`player.isInvincible`が`true`の間は`takeDamage`が呼ばれなくなり、無敵状態が実現できます。

---

## 4. まとめ

`processCallback`は、Phaserの物理エンジンをより高度に、そして柔軟に活用するための鍵となる機能です。
単純な衝突判定だけでは実現が難しい、以下のような動的なゲームロジックを実装する際に非常に役立ちます。

-   オブジェクトの状態に応じた衝突の有効/無効の切り替え
-   特定の方向からのみ有効な衝突
-   パフォーマンスチューニング（不要な衝突判定のスキップ）
