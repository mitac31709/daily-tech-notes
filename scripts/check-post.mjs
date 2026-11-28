// 使い方: node scripts/check-post.mjs src/content/posts/YYYY-MM-DD.md
// 出典URLの到達確認と、本文中のリンクが sources に含まれているかの確認をする。
import fs from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/check-post.mjs <post.md>'); process.exit(2); }
const text = fs.readFileSync(file, 'utf8');
const fm = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!fm) { console.error('frontmatter が見つかりません'); process.exit(1); }
const [, head, body] = fm;
const sources = [...head.matchAll(/url:\s*"([^"]+)"/g)].map((m) => m[1]);
const bodyLinks = [...new Set([...body.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]))];
let bad = 0;

for (const l of bodyLinks) {
  if (!sources.includes(l)) { console.log(`WARN 本文のリンクが sources に無い: ${l}`); bad++; }
}
const items = (body.match(/^### /gm) || []).length;
console.log(`項目数: ${items}, sources: ${sources.length}, 本文リンク: ${bodyLinks.length}`);
if (items < 3) { console.log('WARN 項目が3本未満'); bad++; }

for (const u of sources) {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 daily-tech-notes-check' }, signal: AbortSignal.timeout(20000) });
    // X は未ログインだと 4xx を返すことがあるので警告のみ
    const soft = /(^|\.)x\.com$|twitter\.com$/.test(new URL(u).hostname);
    const ok = r.ok || (soft && r.status < 500) || r.status === 429 || r.status === 403; // 429/403 はボット対策の可能性があるので、WebFetchなどで別途確認する
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${r.status} ${u}`);
    if (!ok) bad++;
  } catch (e) {
    console.log(`FAIL ${e.message} ${u}`); bad++;
  }
}
process.exit(bad ? 1 : 0);
