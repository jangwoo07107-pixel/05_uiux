// 접근성 자동 검사 (axe-core) + 가로 넘침 + 콘솔 오류
//   node tools\check-a11y.js <HTML 파일 또는 주소> [...]
// PC 1440px 과 모바일 390px 에서 본다.
// 자동 검사는 일부만 찾는다. 키보드로 직접 눌러 보는 확인은 따로 해야 한다.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const targets = process.argv.slice(2);
if (!targets.length) {
  console.error('사용법: node tools\\check-a11y.js <HTML 파일 또는 주소> [...]');
  process.exit(1);
}
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const target of targets) {
    let url = target;
    if (!/^(https?|file):/.test(target)) {
      const [file, hash] = target.split('#');
      url = pathToFileURL(path.resolve(file)).href + (hash ? '#' + hash : '');
    }
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.addScriptTag({ content: axe });
      const { violations } = await page.evaluate(() =>
        window.axe.run(document, { preload: false,   // file:// 에서 CSS를 다시 받으려다 나는 오류 방지
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      console.log(`\n${target} (${width}px)`);
      for (const v of violations) {
        console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
        v.nodes.slice(0, 3).forEach((n) => console.log(`      ${n.target.join(' ')}`));
        if (v.nodes.length > 3) console.log(`      … 외 ${v.nodes.length - 3}곳`);
      }
      if (overflow > 0) console.log(`  [넘침] 화면보다 ${overflow}px 넓음`);
      errors.forEach((e) => console.log(`  [콘솔 오류] ${e}`));
      const count = violations.length + (overflow > 0 ? 1 : 0) + errors.length;
      if (!count) console.log('  문제 없음');
      problems += count;
      await page.close();
    }
  }
  await browser.close();
  console.log(`\n합계: ${problems}건`);
  process.exitCode = problems ? 1 : 0;
})();
