---
name: daily-it-tech-session
description: daily-it-tech の毎日の作業を始めるとき・終えるときに使う。復習→Claude機能紹介→Plan Modeで開発→ユーザーが一部を手で修正してpush→Qiita記事→Trello両ボード更新→progress.md更新。
---

# 毎日の作業フロー（daily-it-tech）

## 前提
- ユーザー：Unity(C#)経験のみの初心者。会話は中国語、専門用語は中国語＋日本語。
- 操作案内は「1回に1ステップ」。完了の返事を待ってから次へ。
- Unityの概念や生活の例えで説明する（例：git = 宅配 add=箱詰め / commit=封をして伝票 / push=発送）。
- 最初に docs/progress.md を読み、前回の状況と「次回の復習」を確認する。

## 開始時
1. 復習：docs/progress.md の「次回の復習」から3〜5問出題（前回忘れたものを優先）。
2. Claude / Claude Code の機能を1つ紹介：progress.md の「紹介済み」と重複しないもの。その日の作業に関係するもの。必ずWebで最新情報を確認。
3. Trello（claude.ai Trello コネクタ）で今日のカードを中国語版・日本語版の両方「🔨進行中」へ移動。

## 開発
1. Plan Mode（Shift+Tab）で計画 → ユーザーが計画を読んで承認。
2. 小さく作る。既存のやり方に合わせる。勝手にコミットしない。
3. iPhone（Expo Go）で動作確認。
4. ユーザーが自分でコードを1か所修正 → 自分で `!git status` → `!git add .` → `!git commit -m "..."` → `!git push`。

## 終了時（必須）
1. Trello：中国語版と日本語版の両ボードで、今日のタスクを1項目ずつ完了確認。完了→「✅完了」へ移動＋完了マーク＋今日やったことをコメント。未完了→日程を後ろへずらす。週カードも更新。
2. Qiita（C:\dev\qiita-articles、push で自動公開）：1テーマ1記事、日本語、初心者でも分かる例え、`private: false`（全体公開）。その日の「AI活用Tips」を入れる。面接関連は public/interview-qa.md（限定共有）にだけ追記。
3. docs/progress.md に今日の記録と「次回の復習」を追記。

## ルール
- コミットメッセージ・コード内コメントは日本語のみ。PR/Summaryは日本語か英語。
- トークン・パスワードはチャットに貼らない。
- Obsidianのノートは書かない。
