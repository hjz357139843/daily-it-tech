# 開発の進捗と復習メモ

## 現在の状況（2026-12-19）
- MVP機能：今日の技術（日替わり）、詳細画面、過去一覧、後で学ぶ（お気に入り）、学習記録（読んだ・連続日数）すべて実装済み
- マイルストーン：M2（MVP完成）目標 12/19〜12/20
- 次の予定：12/19 PC/iOSテスト＋バグ修正＋README → M2 ／ 12/20 週次振り返り＋第3週計画＋説明練習＋開発ログ（週報）第1回

## 紹介済みのClaude機能
/code-review、!コマンドモード、Remote Control、Plan Mode、Checkpoint（Esc2回 / /rewind）、@ファイル参照、/context・/clear

## 次回の復習（12/19）
- origin / ahead の意味（ahead = 封をした箱がまだ発送されていない）
- 最小権限の原則（ハウスキーパーには台所の鍵だけ渡す）
- AsyncStorage ≒ Unity の PlayerPrefs、JSON.stringify（文字に潰す）/ JSON.parse（水で戻す）
- toISOString は UTC（日本時間の朝9時前は「前日」になる）
- 純粋関数（pure function）とは
- git add . の「.」、Untracked

## 日別ログ
### 12/18 学習記録
- src/utils/streak.ts（toDateKey・calcStreak）、src/hooks/use-learning-log.ts、詳細画面「読んだ！」、ホームに連続日数
- ユーザーが自分で🔥→📚に変更し push（dbfbce3）
