// GitHub Pages에 올릴 파일만 _site\ 에 모은다. 사용: node tools\build-pages.js
// 분석 기록(references), 문서(docs)는 넣지 않는다. _site\.git 은 남겨 둔다.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, '_site');
const pages = ['start', 'education-landing', 'b2b-landing', 'commerce-landing', 'clinic-landing', 'bakery-landing', 'seminar-landing', 'colors'];

fs.mkdirSync(out, { recursive: true });
for (const d of ['showcase', 'guide']) fs.rmSync(path.join(out, d), { recursive: true, force: true });

const copy = (rel) => {
  fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
  fs.copyFileSync(path.join(root, rel), path.join(out, rel));
};
for (const p of pages) copy(`showcase/${p}.html`);
for (const f of fs.readdirSync(path.join(root, 'showcase'))) if (f.endsWith('.svg')) copy(`showcase/${f}`);
for (const d of ['guide/tokens', 'guide/components', 'guide/patterns'])
  for (const f of fs.readdirSync(path.join(root, d))) if (/\.(css|js)$/.test(f)) copy(`${d}/${f}`);

fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=showcase/start.html"><title>예시 화면</title><a href="showcase/start.html">예시 화면 보기</a>\n');
fs.writeFileSync(path.join(out, '.nojekyll'), '');

// 연결이 끊긴 파일 검사 (showcase/images 사진은 올리지 않으며, 없으면 화면에서 숨겨진다)
let missing = 0;
for (const p of pages) {
  const html = fs.readFileSync(path.join(out, 'showcase', p + '.html'), 'utf8');
  for (const [, ref] of html.matchAll(/(?:src|href)="([^"#?:]+\.[a-z0-9]+)(?:[?#][^"]*)?"/g)) {
    if (ref.startsWith('images/')) continue;
    if (!fs.existsSync(path.join(out, 'showcase', ref))) { console.log('없음:', p, '->', ref); missing++; }
  }
}
console.log(`_site 생성 완료. 끊긴 연결 ${missing}건`);
process.exitCode = missing ? 1 : 0;
