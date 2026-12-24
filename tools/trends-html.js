// references\trends\의 md를 브라우저에서 보는 html로 바꾼다 (md를 고친 뒤 다시 실행)
//   node tools\trends-html.js
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'references', 'trends');
const files = [['color-guide', '컬러 가이드'], ['motion-terms', '모션 용어 사전']];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, (m, c) => /^#[0-9a-fA-F]{6}$/.test(c)
    ? `<button type="button" class="chip" data-hex="${c}" title="눌러서 복사"><i style="background:${c}"></i>${c}</button>`
    : `<code>${c}</code>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));

function convert(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const toc = [];
  let out = '', i = 0, n = 0, t = 0;
  const take = (re) => { const a = []; while (i < lines.length && re.test(lines[i])) a.push(lines[i++]); return a; };
  while (i < lines.length) {
    const l = lines[i];
    const h = l.match(/^(#{1,3}) (.*)/);
    if (!l.trim()) i++;
    else if (h) {
      const level = h[1].length, id = `s${++n}`;
      if (level === 2) toc.push(`<a href="#${id}">${inline(h[2])}</a>`);
      out += `<h${level} id="${id}">${inline(h[2])}</h${level}>\n`; i++;
    } else if (l.startsWith('|')) {
      const [head, , ...rows] = take(/^\|/);
      out += `<div class="table" tabindex="0" role="region" aria-label="표 ${++t}"><table><thead><tr>${cells(head).map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>\n`;
    } else if (l.startsWith('>')) {
      const body = take(/^>/).map((x) => x.replace(/^> ?/, '')).join('\n').split(/\n\s*\n/);
      out += `<blockquote>${body.map((p) => `<p>${inline(p)}</p>`).join('')}</blockquote>\n`;
    } else if (l.startsWith('- ')) {
      out += `<ul>${take(/^- /).map((x) => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>\n`;
    } else out += `<p>${inline(take(/^(?![#|>]|- ).+/).join(' ') || lines[i++])}</p>\n`;
  }
  return { out, toc: toc.join('') };
}

const style = `
:root { --text: #1b1d21; --muted: #555b66; --line: #dfe2e7; --bg: #fff; --soft: #f5f6f8; --brand: #1d4ed8; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
body { margin: 0; font: 16px/1.7 Pretendard, "Malgun Gothic", sans-serif; color: var(--text); background: var(--bg); word-break: keep-all; overflow-wrap: anywhere; }
.wrap { max-width: 960px; margin: 0 auto; padding: 24px 16px 80px; }
a { color: var(--brand); }
.top { display: flex; flex-wrap: wrap; gap: 16px; }
.top [aria-current] { font-weight: 700; color: var(--text); }
h1 { font-size: 28px; line-height: 1.35; }
h2 { margin-top: 48px; font-size: 22px; scroll-margin-top: 76px; }
h3 { font-size: 18px; }
nav.toc { display: flex; flex-wrap: wrap; gap: 8px; }
nav.toc a { padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px; font-size: 14px; text-decoration: none; }
.search { position: sticky; top: 0; padding: 12px 0; background: var(--bg); }
.search input { width: 100%; height: 44px; padding: 0 14px; border: 1px solid #767d89; border-radius: 8px; font: inherit; }
.search p { margin: 4px 0 0; font-size: 14px; color: var(--muted); min-height: 1.7em; }
.table { overflow-x: auto; margin: 16px 0; }
table { width: 100%; min-width: 520px; border-collapse: collapse; font-size: 15px; }
th, td { padding: 10px 12px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
th { background: var(--soft); }
code { padding: 1px 5px; border-radius: 4px; background: var(--soft); font-size: 0.92em; }
blockquote { margin: 16px 0; padding: 4px 16px; border-left: 4px solid var(--brand); background: var(--soft); }
.chip { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 2px 8px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: inherit; font: 14px monospace; white-space: nowrap; cursor: pointer; }
.chip i { width: 20px; height: 20px; border: 1px solid #0003; border-radius: 4px; }
[hidden] { display: none !important; }`;

const script = `
const q = document.getElementById('q'), info = document.getElementById('info'), rows = [...document.querySelectorAll('tbody tr')];
q.addEventListener('input', () => {
  const w = q.value.trim().toLowerCase(); let n = 0;
  rows.forEach((r) => { r.hidden = !!w && !r.textContent.toLowerCase().includes(w); if (!r.hidden) n++; });
  document.querySelectorAll('.table').forEach((t) => { t.hidden = !t.querySelector('tbody tr:not([hidden])'); });
  info.textContent = w ? '표에서 ' + n + '개를 찾았습니다' : '';
});
document.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(b.dataset.hex).then(() => { info.textContent = b.dataset.hex + ' 복사했습니다'; });
}));`;

for (const [name, title] of files) {
  const { out, toc } = convert(fs.readFileSync(path.join(dir, name + '.md'), 'utf8'));
  const [first, ...rest] = out.split('<h2 ');
  const nav = files.concat([['motion-demos', '모션 예제']]).map(([f, t]) => `<a href="${f}.html"${f === name ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  fs.writeFileSync(path.join(dir, name + '.html'), `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<style>${style}
</style>
</head>
<body>
<div class="wrap">
<header class="top">${nav}</header>
<main>
${first}<nav class="toc" aria-label="목차">${toc}</nav>
<div class="search"><input id="q" type="search" placeholder="표 안에서 찾기" aria-label="표 안에서 찾기"><p id="info" role="status"></p></div>
<h2 ${rest.join('<h2 ')}</main>
</div>
<script>${script}
</script>
</body>
</html>
`);
  console.log('만듦:', path.join(dir, name + '.html'));
}
