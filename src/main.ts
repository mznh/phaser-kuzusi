// Phaserライブラリ本体と、各シーンをインポートします。
import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';
import { TitleScene } from './scenes/TitleScene';
import { GameOverScene } from './scenes/GameOverScene';
import { GameClearScene } from './scenes/GameClearScene';

// Phaserゲーム全体の設定を行うオブジェクトです。
const config: Phaser.Types.Core.GameConfig = {
  // レンダリングのタイプを指定します。'Phaser.AUTO'は、ブラウザが対応していればWebGLを、そうでなければCanvasを自動で選択します。
  type: Phaser.AUTO,
  // ゲーム画面の幅をピクセルで指定します。
  width: 800,
  // ゲーム画面の高さをピクセルで指定します。
  height: 600,
  // ゲームの背景色を16進数のカラーコードで指定します。
  backgroundColor: '#b0cdffff',
  // ゲームに使用するシーンの配列です。ここで指定したシーンがPhaserに登録されます。
  // 配列の最初に指定したシーンが、ゲーム起動時に最初に表示されます。
  scene: [TitleScene, GameScene, GameOverScene, GameClearScene],
  // ゲームキャンバスを配置するHTML要素のIDを指定します。'index.html'内の<div id="app"></div>に対応します。
  parent: 'app',
  // ゲームに物理エンジンを設定します。
  physics: {
    // デフォルトの物理エンジンとして'arcade'を選択します。Arcade Physicsは、高速でシンプルな物理演算を提供します。
    default: 'arcade',
    arcade: {
      // Arcade Physicsエンジンの重力設定です。
      gravity: { y: 0 }, // y方向の重力を0に設定し、オブジェクトが下に落ちないようにします。
    },
  },
};

// 上記の`config`設定を使って、新しいPhaser.Gameインスタンスを生成し、ゲームを開始します。
new Phaser.Game(config);
