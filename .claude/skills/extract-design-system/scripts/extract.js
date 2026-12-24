// 디자인 시스템 추출 스크립트
// 사용법 (프로젝트 폴더에서):
//   node .claude\skills\extract-design-system\scripts\extract.js <저장폴더> <주소1> [주소2 ...]
// 예:
//   node .claude\skills\extract-design-system\scripts\extract.js references\01_toss https://toss.im
//
// 하는 일:
//   1. 주소마다 PC(1440px)·모바일(390px) 전체 화면 캡처 → <저장폴더>\screenshots\
//   2. 화면에 보이는 요소들의 색상·글꼴·간격·모서리·그림자 값을 모아 많이 쓰인 순으로 정리
//   3. CSS 파일에서 CSS 변수(--이름)와 화면 폭 기준(@media) 수집
//   4. 결과를 <저장폴더>\raw-extract.json 에 저장

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844, isMobile: true },
];

function pageName(url) {
  const u = new URL(url);
  // 주소의 마지막 부분을 이름으로 사용 (예: /html/site/style/style_02.html → style_02)
  const last = u.pathname.split('/').filter(Boolean).pop() || '';
  const p = last.replace(/\.(html?|php|aspx?)$/i, '').replace(/^index$/i, '');
  return p ? p.replace(/[^a-zA-Z0-9_]+/g, '-').slice(0, 40) : 'home';
}

// 브라우저 안에서 실행되는 함수: 보이는 요소의 계산된 스타일을 모은다
function collectInPage() {
  const toHex = (c) => {
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return c;
    const [r, g, b, a] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (a === 0) return null; // 투명은 제외
    const hex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
    return a !== undefined && a < 1 ? `${hex} (투명도 ${a})` : hex;
  };
  const count = {};
  const add = (key, val) => {
    if (val === null || val === undefined || val === '' || val === 'none' || val === 'normal' || val === '0px') return;
    count[key] = count[key] || {};
    count[key][val] = (count[key][val] || 0) + 1;
  };

  const visible = [...document.querySelectorAll('body *')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });

  for (const el of visible) {
    const s = getComputedStyle(el);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      add('textColor', toHex(s.color));
      add('fontFamily', s.fontFamily);
      add('fontSize', s.fontSize);
      add('fontWeight', s.fontWeight);
      add('lineHeight', s.lineHeight);
      add('typeCombo', `${s.fontSize} / ${s.fontWeight} / ${s.lineHeight}`);
    }
    add('backgroundColor', toHex(s.backgroundColor));
    if (s.borderTopStyle !== 'none' && s.borderTopWidth !== '0px') add('borderColor', toHex(s.borderTopColor));
    add('borderRadius', s.borderRadius);
    add('boxShadow', s.boxShadow);
    for (const p of ['paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) add('spacing', s[p]);
  }

  // 주요 컴포넌트 견본: 종류별 앞의 몇 개만
  // 컴포넌트 견본: 본문(header·nav·footer 밖) 요소를 먼저, 모양이 같은 것은 하나만 남긴다
  const inChrome = (el) => !!el.closest('header, nav, footer, [role="banner"], [role="navigation"], [role="contentinfo"]');
  const sample = (selector, limit = 6) => {
    const els = [...document.querySelectorAll(selector)].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    });
    const ordered = [...els.filter((el) => !inChrome(el)), ...els.filter(inChrome)];
    const seen = new Set();
    const out = [];
    for (const el of ordered) {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const item = {
        text: (el.innerText || el.value || el.placeholder || el.getAttribute('aria-label') || '').trim().slice(0, 30),
        class: (typeof el.className === 'string' ? el.className : '').trim().slice(0, 60) || undefined,
        where: inChrome(el) ? 'header/nav/footer' : 'body',
        height: Math.round(r.height) + 'px',
        padding: s.padding,
        background: toHex(s.backgroundColor),
        color: toHex(s.color),
        border: s.borderTopStyle === 'none' ? undefined : `${s.borderTopWidth} ${toHex(s.borderTopColor)}`,
        radius: s.borderRadius,
        font: `${s.fontSize} / ${s.fontWeight}`,
        shadow: s.boxShadow === 'none' ? undefined : s.boxShadow,
      };
      const key = [item.height, item.padding, item.background, item.color, item.border, item.radius, item.font].join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
      if (out.length >= limit) break;
    }
    return out;
  };

  const top = (obj, n = 15) =>
    Object.entries(obj || {}).sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, uses]) => ({ value, uses }));
  const result = {};
  for (const k of Object.keys(count)) result[k] = top(count[k], k === 'spacing' ? 25 : 15);

  return {
    title: document.title,
    frequency: result,
    components: {
      buttons: sample('button, [role="button"], a[class*="btn" i], a[class*="button" i]', 15),
      inputs: sample('input:not([type="hidden"]), textarea, select', 10),
      headings: ['h1', 'h2', 'h3'].map((h) => ({ tag: h, items: sample(h, 3) })),
      links: sample('a', 5),
      header: sample('header, nav', 2),
    },
  };
}

// CSS 파일 내용에서 CSS 변수와 @media 화면 폭 기준을 뽑는다
// CSS 파일 내용에서 CSS 변수 이름과 정의(원래 적힌 값), @media 화면 폭 기준을 뽑는다
function parseCss(cssTexts) {
  const defs = {};
  const breakpoints = {};
  for (const css of cssTexts) {
    for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) {
      if (!defs[m[1]]) defs[m[1]] = m[2].trim().slice(0, 160);
    }
    for (const m of css.matchAll(/@media[^{]*?(min|max)-width\s*:\s*([\d.]+(px|em|rem))/g)) {
      const key = `${m[1]}-width: ${m[2]}`;
      breakpoints[key] = (breakpoints[key] || 0) + 1;
    }
  }
  return {
    defs,
    breakpoints: Object.entries(breakpoints).sort((a, b) => b[1] - a[1]).map(([value, uses]) => ({ value, uses })),
  };
}

// 브라우저 안에서 실행: 변수 이름 목록을 받아 html 요소 기준 최종 값을 계산한다
// (변수가 다른 변수를 가리켜도 브라우저가 끝까지 따라가서 실제 값을 알려 줌)
function resolveVarsInPage(names) {
  const found = new Set(names);
  // 같은 출처 스타일시트에서 이름 더 찾기 (media 안쪽 규칙 포함)
  const walk = (rules) => {
    for (const r of rules) {
      if (r.style) for (const p of r.style) if (p.startsWith('--')) found.add(p);
      if (r.cssRules) walk(r.cssRules);
    }
  };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch (e) { /* 다른 출처: 건너뜀 */ } }
  const s = getComputedStyle(document.documentElement);
  const out = {};
  for (const n of [...found].sort()) {
    const v = s.getPropertyValue(n).trim();
    if (v) out[n] = v;
  }
  return {
    rootFontSize: s.fontSize, // rem 기준 크기 (보통 16px, 62.5%면 10px)
    vars: out,
  };
}

async function main() {
  const [outDir, ...urls] = process.argv.slice(2);
  if (!outDir || urls.length === 0) {
    console.log('사용법: node extract.js <저장폴더> <주소1> [주소2 ...]');
    process.exit(1);
  }
  const shotDir = path.join(outDir, 'screenshots');
  fs.mkdirSync(shotDir, { recursive: true });

  const browser = await chromium.launch();
  const output = { extractedAt: new Date().toISOString(), pages: [] };

  // 이미 쓰인 이름(이전 실행 결과 포함)과 겹치면 앞에 하위 도메인을 붙인다
  // 예: stripe.com → home, docs.stripe.com → docs_home
  const prevFile = path.join(outDir, 'raw-extract.json');
  const used = new Map(); // 이름 → 주소
  if (fs.existsSync(prevFile)) {
    try { for (const p of JSON.parse(fs.readFileSync(prevFile, 'utf8')).pages || []) used.set(p.name, p.url); } catch (e) { /* 무시 */ }
  }
  const uniqueName = (url) => {
    let name = pageName(url);
    if (used.has(name) && used.get(name) !== url) {
      const sub = new URL(url).hostname.replace(/^www\./, '').split('.')[0];
      name = `${sub}_${name}`;
      for (let i = 2; used.has(name) && used.get(name) !== url; i++) name = `${sub}_${pageName(url)}_${i}`;
    }
    used.set(name, url);
    return name;
  };

  for (const url of urls) {
    const name = uniqueName(url);
    const pageResult = { url, name, viewports: {} };

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: !!vp.isMobile,
        hasTouch: !!vp.isMobile,
        locale: 'ko-KR',
      });
      const page = await context.newPage();
      const css = [];
      page.on('response', async (res) => {
        try {
          if ((res.headers()['content-type'] || '').includes('text/css')) css.push(await res.text());
        } catch (e) { /* 일부 응답은 읽을 수 없음: 무시 */ }
      });

      console.log(`열기: ${url} (${vp.name}px)`);
      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      } catch (e) {
        console.log(`  networkidle 대기 시간 초과: 지금 상태로 계속 진행합니다`);
      }
      // 스크롤해서 늦게 나타나는 요소까지 불러오기
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 150));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);

      const file = path.join(shotDir, `${name}_${vp.name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`  캡처 저장: ${file}`);

      // <style> 태그 안의 CSS도 포함
      css.push(...(await page.$$eval('style', (els) => els.map((e) => e.textContent))));
      if (vp.name === '1440') {
        const parsed = parseCss(css);
        const resolved = await page.evaluate(resolveVarsInPage, Object.keys(parsed.defs));
        // 원래 적힌 값이 var(--...)면 '별칭(다른 변수를 가리킴)', 아니면 '기본값'
        // html 요소에서 값을 계산하지 못한 변수(컴포넌트 안에서만 정의된 것)도 원래 식을 남긴다
        const variables = {};
        const allNames = [...new Set([...Object.keys(resolved.vars), ...Object.keys(parsed.defs)])].sort();
        for (const n of allNames) {
          const value = resolved.vars[n];
          const def = parsed.defs[n];
          const entry = {};
          if (value !== undefined) entry.value = value;
          if (def && (value === undefined || def.startsWith('var('))) entry.from = def;
          variables[n] = entry;
        }
        pageResult.css = {
          rootFontSize: resolved.rootFontSize,
          cssVariableCount: Object.keys(variables).length,
          breakpoints: parsed.breakpoints,
          variables,
        };
      }

      pageResult.viewports[vp.name] = await page.evaluate(collectInPage);
      await context.close();
    }
    output.pages.push(pageResult);
  }

  await browser.close();
  const outFile = path.join(outDir, 'raw-extract.json');
  // 기존 결과가 있으면 이어 붙인다 (같은 주소는 새 결과로 교체)
  if (fs.existsSync(outFile)) {
    try {
      const prev = JSON.parse(fs.readFileSync(outFile, 'utf8'));
      const newUrls = new Set(output.pages.map((p) => p.url));
      output.pages = [...(prev.pages || []).filter((p) => !newUrls.has(p.url)), ...output.pages];
    } catch (e) {
      console.log('기존 raw-extract.json을 읽지 못해 새로 만듭니다');
    }
  }
  fs.writeFileSync(outFile, JSON.stringify(output, null, 2), 'utf8');
  console.log(`\n완료: ${outFile}`);
}

main().catch((e) => {
  console.error('오류:', e.message);
  process.exit(1);
});
