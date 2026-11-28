# Daily Tech Notes

AI・テック、ガジェット・電子工作、Xで見つけた話題を、毎日1本、出典つきでまとめる日本語ブログです。記事は自動で書かれ、自動で公開されます。

- サイト: https://mitac31709.github.io/daily-tech-notes/
- RSS: https://mitac31709.github.io/daily-tech-notes/rss.xml
- アーカイブ: https://mitac31709.github.io/daily-tech-notes/archive/

## 仕組み

- [Astro](https://astro.build/) の静的サイト。記事は `src/content/posts/YYYY-MM-DD.md`（frontmatter: `title` `date` `summary` `tags` `sources`）。
- `main` に push すると GitHub Actions が GitHub Pages にデプロイします。
- 毎日の更新手順（情報源・書式・事実確認ルール・バックログの扱い・コミット方法）は [AGENTS.md](./AGENTS.md) にあります。
- 使わなかった話題は [topics-backlog.md](./topics-backlog.md) に置いて、後日の記事に回します。

## ローカルで試す

```bash
npm ci
npm run dev      # http://localhost:4321/daily-tech-notes/
npm run build
```

内容に誤りがあれば Issues へお願いします。
