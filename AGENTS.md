# AGENTS.md — Daily Tech Notes の毎日更新手順

このリポジトリは「AI・テック／ガジェット・電子工作／Xで見つけた話題」を、毎日1本、日本語で自動公開するブログです。
定期実行のエージェントは、この手順どおりに1回の実行で1記事を書き、`main` に push して終わります。人間のレビューはありません。だからこそ、事実確認のルールを必ず守ってください。

- 公開URL: https://mitac31709.github.io/daily-tech-notes/
- 技術構成: Astro 7（静的サイト）＋ GitHub Actions で GitHub Pages にデプロイ
- 記事: `src/content/posts/YYYY-MM-DD.md`（日付は日本時間）
- 未使用ネタ: `topics-backlog.md`

## 0. 絶対のルール

1. **出典のない事実は書かない。** 記事の各項目に、一次情報（公式発表・公式ドキュメント・リリースノート・GitHub・著者本人のブログ）へのリンクを付ける。
2. **憶測・リーク・噂は載せない。** 「〜らしい」「〜の可能性」だけが根拠の話題は、記事にもバックログにも入れない。
3. **本文は自分の言葉で要約する。** 記事や投稿の文章をそのまま引用しない（短い固有名詞・製品名・機能名は可）。数字は出典どおりに書く。
4. **誰の主張かを区別する。** 発表元の自己申告（性能・削減率など）は「〜とされています」「〜と発表」と書き、確認済みの事実と混ぜない。
5. **個人情報を書かない。** オーナーの氏名・学校・住所・予定・メール・非公開の情報、Xのいいね一覧そのもの（誰がいいねしたか）、DMの内容は書かない。Xの投稿は「Xで見つけた話題」として、元の投稿へのリンクと公式情報の裏取りだけを書く。
6. 成人向け・過激・差別的な内容、特定個人への攻撃、イラスト・ファンアート・ゲームのキャラクター投稿の紹介は扱わない。
7. シークレット（トークンなど）をコミットしない。外部サービスに書き込む操作（投稿・コメント・フォローなど）はしない。読み取りだけ。

## 1. 準備

```bash
cd /workspace/daily-tech-notes 2>/dev/null || gh repo clone mitac31709/daily-tech-notes /workspace/daily-tech-notes
cd /workspace/daily-tech-notes
git pull --ff-only
TODAY=$(TZ=Asia/Tokyo date +%F)
ls src/content/posts | tail -7          # 直近の記事（重複を避ける）
```

- `src/content/posts/$TODAY.md` がすでにあれば、上書きせずに終了する。
- `topics-backlog.md` の「未使用」と、直近7日分の記事タイトルを読む。同じ話題を繰り返さない（続報は「新しい事実がある」ときだけ）。
- 依存関係は、ビルド確認が必要なときだけ `npm ci` を実行する。

## 2. 情報を集める（ジャンル別）

目標は、候補15〜25件を集めて、3〜8本に絞ることです。

### a. Xで見つけた話題（タグ `x-likes`）

- X コネクタ（`get_users_liked_posts`、オーナーの user id `1295193296398979072` = @Mitac31709）で、直近のいいね（`max_results` 60、`post.fields=created_at,text,entities,public_metrics`、`expansions=author_id`、`user.fields=username`）を読む。読み取り専用。
- 前日の記事に使っていない、直近1〜3日の投稿を優先する。
- 技術的に面白いものだけ拾う（新技術、OSS、ガジェット・電子工作、AI、ふだん使うサービス・アプリ・企業の動き・豆知識）。イラスト・雑談・ゲームのキャラ・成人向け・個人のつぶやきは無視する。
- 投稿の本文やリンク先を**手がかり**にして、必ず公式ページ・GitHub・ドキュメントなどの一次情報で確かめる。投稿の主張が誇張・誤りなら、その差を記事にする（例: 「冷却不要」→ 公式は「専用の冷却設備が不要」）。
- 投稿だけで裏取りできないものは、記事に使わずバックログに「裏取り待ち」として置く。
- 各項目に、元の投稿URL（`https://x.com/<user>/status/<id>`）を出典として載せる。

### b. AI・テック（タグ `ai-tech`）

- Web検索・WebFetchで、直近48時間（取れなければ1週間）の発表を探す。例: 「AI ニュース <日付>」、各社の公式ブログ・プレスリリース・ChangelogやGitHub Releases。
- 優先する情報源: 各社の公式発表、公式ドキュメント／Changelog、GitHub、arXiv・論文の公式ページ、NVIDIA・Google・Microsoft・OpenAI・Anthropic・Meta・Apple・Cloudflare・GitHub・富士通・ソフトバンクなどの公式サイト。
- ニュースのまとめサイトや二次記事は、手がかりにしてよいが出典にしない（公式を探して置き換える。見つからなければ使わない）。

### c. ガジェット・電子工作（タグ `gadget`）

- Raspberry Pi、Arduino、Espressif、Adafruit、SparkFun、Seeed、M5Stack、各メーカーの公式ブログ・プレスリリース、PR TIMES、Hackster・CircuitDigest・Electronics For You・Hackaday・CNX Software のような実績のある専門メディア。
- 仕様・価格・発売日は、公式または専門メディアが書いているものだけ書く。未定のものは「未発表」と書く。

### d. バックログ

- `topics-backlog.md` の未使用項目のうち、まだ価値があるものを再確認して使ってよい（出典のURLを開き直し、内容が変わっていないか確かめる）。

## 3. 事実確認チェック（記事を書く前に必ず）

各項目について、次の表を頭の中で埋めてください。1つでも「いいえ」なら、その項目は削るか、バックログへ。

| 確認 | 内容 |
| --- | --- |
| 出典 | 一次情報のURLを開いて、書く内容がそのページに載っているか |
| 日付 | 発表日・発売日・バージョン番号が出典と一致しているか（日付は日本時間でなく出典の記載に合わせ、必要なら「現地時間」と書く） |
| 数字 | 性能・価格・サイズの数字は出典どおりか。単位・条件（最大／最小／ピーク）も合っているか |
| 主張の主体 | 自己申告か、第三者の測定か |
| 噂 | リーク・未発表・未確認ではないか |
| 鮮度 | 古い記事の再掲ではないか（1か月以上前の話は「今日取り上げる理由」がある場合のみ） |

## 4. 記事を書く

ファイル: `src/content/posts/$TODAY.md`

```markdown
---
title: "（その日の目玉を2〜3個並べた、具体的な題名。40〜70字）"
date: "YYYY-MM-DD"            # 日本時間の今日
summary: "（一覧用の要約。80〜140字）"
tags: ["ai-tech", "gadget", "x-likes"]   # 使ったジャンルだけ。最低1つ
sources:                      # 本文で使ったリンクを全部。1件以上
  - title: "出典の名前（媒体名・ページ名・日付）"
    url: "https://..."
---
（導入 1〜2文）

## Xで見つけた話題
### 項目の見出し
...
## AI・テック
### ...
## ガジェット・電子工作
### ...
```

書き方:

- 日本語、です・ます調。1項目は箇条書き中心で、**3〜6行**。冒頭に「何が起きたか」を1文で書き、続けて「確認できた事実」「注意点・限界」を書く。
- 情報密度を優先する。感想や煽りは書かない。「すごい」「革命」などの言葉は使わない。
- 数字・バージョン・日付を具体的に書く。専門用語には短い補足を付ける。
- 本文中のリンクは、すべて `sources` にも入れる。逆も同じ。
- 項目は3〜8本。数が少ない日は、無理に増やさない（最低3本）。ジャンルが空になってもよい。
- タグは `ai-tech` / `gadget` / `x-likes` のみ（`src/content.config.ts` で固定）。新しいタグが必要なときは、`src/consts.ts` と `src/content.config.ts` の両方を直す。
- 文字は全角の「」・、。を使い、半角のダブルクォートは本文では使わない（frontmatter の文字列は `"..."` で囲み、中に `"` を入れない）。

## 5. バックログの更新

`topics-backlog.md` を直す。

- 使った項目は「未使用」から消し、「使用済み」の先頭に `- YYYY-MM-DD 見出し → 記事パス` を1行追加。
- 使わなかったが良い話題（一次情報あり・噂でない）は「未使用」に追加する。形式は `- [ジャンル] 説明 | 追加日 | 一次情報URL | メモ`。
- 出典が二次情報だけのものは、メモに「公式で裏取りが必要」と書く。
- 追加から14日以上たって使えなかった項目は削除する。「未使用」は最大30件。

## 6. 検証・コミット・公開

```bash
npm ci
node scripts/check-post.mjs src/content/posts/$TODAY.md   # 出典URLの到達確認・本文リンクと sources の突き合わせ
npm run build                                             # スキーマ検証とビルド
```

- `check-post.mjs` が `FAIL` を出したURLは、WebFetchなどで開いて確かめ、直すか項目を削る。`429`・`403` は、ボット対策のことがあるので、別の方法で開ければ問題なし。
- ビルドが通らなければ、frontmatter とタグを直す。

```bash
git add -A
git commit -m "post: $TODAY"
git push origin main
```

- `main` への push で、GitHub Actions（`Deploy to GitHub Pages`）が自動でデプロイする。
- `gh run list --workflow deploy.yml --limit 1` で成功を確認し、失敗なら `gh run view --log-failed` で原因を調べて直し、同じ日の記事を直す形でもう一度 push する。
- 最後に `https://mitac31709.github.io/daily-tech-notes/posts/$TODAY/` が 200 を返すかを `curl -sI` で確認する。

## 7. 実行結果の報告

終了時に、次の3点を短く報告する: 記事タイトルとURL、使った項目数（ジャンル別）、問題（取れなかった情報・削った項目・失敗）。

## 付録: リポジトリ構成

```
src/content/posts/   記事（YYYY-MM-DD.md）
src/content.config.ts frontmatter のスキーマ
src/consts.ts        サイト名・タグ名
src/pages/           トップ・アーカイブ・タグ別・記事・RSS
src/layouts, src/styles, src/components
scripts/check-post.mjs  記事の出典チェック
topics-backlog.md    未使用ネタ
.github/workflows/deploy.yml  GitHub Pages へのデプロイ（main への push で実行）
```
