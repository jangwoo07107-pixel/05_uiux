// 색상 대비 검사 도구
// 사용법 (프로젝트 폴더에서):  node tools\check-contrast.js  [검사할 css 파일]
// 기본값: guide\tokens\tokens.css
//
// 검사 규칙 (흰 배경 #ffffff 기준)
//   - 500 단계: 3:1 이상   → 큰 글자, 아이콘, 입력창 테두리에 쓸 수 있음
//   - 600 단계 이상: 4.5:1 이상 → 본문 글자, 흰 글자를 올리는 버튼 배경에 쓸 수 있음
// 브랜드 색을 새로 만들었으면 이 도구로 꼭 확인한다.

const fs = require('fs');
const path = require('path');

const file = process.argv[2] || path.join(__dirname, '..', 'guide', 'tokens', 'tokens.css');
const css = fs.readFileSync(file, 'utf8');

const luminance = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// --color-이름-단계: #rrggbb; 형식만 읽는다
const palettes = {};
for (const m of css.matchAll(/--color-([a-z]+)-(\d{2,3})\s*:\s*(#[0-9a-fA-F]{6})/g)) {
  const [, name, step, hex] = m;
  (palettes[name] = palettes[name] || {})[step] = hex.toLowerCase();
}

let fail = 0;
console.log(`검사 파일: ${file}\n`);
for (const [name, steps] of Object.entries(palettes)) {
  const cells = Object.keys(steps).sort((a, b) => a - b).map((step) => {
    const ratio = contrast(steps[step], '#ffffff');
    const need = step >= 600 ? 4.5 : step == 500 ? 3 : 0;
    const ok = ratio >= need;
    if (!ok) fail++;
    return `${step}:${ratio.toFixed(2)}${need ? (ok ? ' ✓' : ' ✗') : ''}`;
  });
  console.log(`${name.padEnd(8)} ${cells.join('  ')}`);
}
// 어두운 배경(900) 위 글자 조합도 확인: 300(본문) 4.5:1, 400(보조) 4.5:1, 브랜드 300(머리글) 4.5:1
console.log('\n어두운 배경(900) 위 글자');
for (const [name, steps] of Object.entries(palettes)) {
  if (!steps['900'] || !steps['300']) continue;
  const r3 = contrast(steps['300'], steps['900']);
  const r4 = steps['400'] ? contrast(steps['400'], steps['900']) : 0;
  const bad = r3 < 4.5;
  if (bad) fail++;
  console.log(`${name.padEnd(8)} 300 on 900: ${r3.toFixed(2)}${bad ? ' ✗' : ' ✓'}   400 on 900: ${r4.toFixed(2)}${r4 >= 4.5 ? ' ✓' : ' (큰 글자만)'}`);
}
console.log(fail ? `\n✗ 기준 미달 ${fail}개. 해당 색을 조정하세요.` : '\n✓ 모든 색상표가 기준을 통과했습니다.');
process.exit(fail ? 1 : 0);
