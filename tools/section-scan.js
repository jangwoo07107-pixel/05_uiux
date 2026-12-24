// 섹션 구성 분석 도구 (업종별 홈페이지·랜딩 분석용)
// 사용법 (프로젝트 폴더에서):
//   node tools\section-scan.js <저장폴더> <이름> <주소>
// 예:
//   node tools\section-scan.js references\sections\education 01_eduwill https://www.eduwill.net
//
// 하는 일
//   1. PC(1440)·모바일(390) 전체 캡처 + PC 섹션별 잘라 캡처 → <저장폴더>\screenshots\
//   2. 헤더 메뉴 구조 (1단계·2단계, 숨겨진 하위 메뉴 포함)
//   3. 섹션 순서: 위치, 높이, 배경색, 제목, 버튼, 이미지·카드 수, 입력칸 수
//   4. 색·글꼴: 많이 쓰인 글자색·배경색·버튼색, 본문·제목 글꼴
//   5. 푸터 필수 정보 여부 (사업자 정보, 개인정보 처리방침 등)
//   → <저장폴더>\raw\<이름>.json

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [outDir, name, url] = process.argv.slice(2);
if (!outDir || !name || !url) {
  console.log('사용법: node tools\\section-scan.js <저장폴더> <이름> <주소>');
  process.exit(1);
}
const shotDir = path.join(outDir, 'screenshots');
const rawDir = path.join(outDir, 'raw');
fs.mkdirSync(shotDir, { recursive: true });
fs.mkdirSync(rawDir, { recursive: true });

async function load(page) {
  try { await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
  catch (e) { console.log('  networkidle 대기 초과: 현재 상태로 진행'); }
  // 늦게 나타나는 요소까지 불러오기
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 200)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1000);
}

// 브라우저 안에서 실행
function analyze() {
  const hex = (c) => {
    const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const [r, g, b, a] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    if (a === 0) return null;
    return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') + (a !== undefined && a < 1 ? `(${a})` : '');
  };
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = hex(getComputedStyle(e).backgroundColor); if (c) return c; } return '#ffffff'; };
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const txt = (el, n = 60) => (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, n);
  const scrollY = window.scrollY;
  const absTop = (el) => Math.round(el.getBoundingClientRect().top + scrollY);

  // ---------- 헤더·메뉴 ----------
  const header = document.querySelector('header') || document.querySelector('[class*="header" i]') || document.querySelector('nav');
  let menu = [];
  if (header) {
    // 1단계 메뉴 후보: 헤더 안 목록의 직계 항목
    const lists = [...header.querySelectorAll('ul')].filter((ul) => !ul.parentElement.closest('ul'));
    const main = lists.sort((a, b) => b.children.length - a.children.length)[0];
    if (main) {
      menu = [...main.children].map((li) => {
        const top = li.querySelector('a, button');
        const subs = [...li.querySelectorAll('ul a')].map((a) => txt(a, 30)).filter(Boolean);
        return { label: top ? txt(top, 30) : txt(li, 30), sub: [...new Set(subs)].slice(0, 20) };
      }).filter((m) => m.label);
    }
  }
  const headerInfo = header ? {
    height: Math.round(header.getBoundingClientRect().height),
    position: getComputedStyle(header).position,
    buttons: [...header.querySelectorAll('a, button')].filter(visible).map((e) => ({ text: txt(e, 20), bg: hex(getComputedStyle(e).backgroundColor) }))
      .filter((b) => b.text && b.bg).slice(0, 6),
    visibleLinks: [...header.querySelectorAll('a, button')].filter(visible).map((e) => txt(e, 20)).filter(Boolean).slice(0, 25),
  } : null;

  // ---------- 섹션 ----------
  const isChrome = (b) => b.closest('header, footer, nav') || /header|footer|gnb|lnb/i.test(b.className || '') || /header|footer/i.test(b.id || '');
  const big = (els) => els.filter((b) => visible(b) && b.getBoundingClientRect().height > 120 && !isChrome(b));
  let blocks = big([...document.querySelectorAll('section')].filter((s) => !s.parentElement.closest('section')));
  if (blocks.length < 3) {
    // <section>이 없으면: 큰 상자를 따라 안쪽으로 들어가다가
    // 높이 120px 넘는 상자가 3개 이상 나란히 나오는 층을 섹션으로 본다
    // display:contents 상자(높이 0)는 건너뛰고 그 안의 자식을 직접 본다 (Next.js 등)
    const kidsOf = (el) => [...el.children].flatMap((c) => (getComputedStyle(c).display === 'contents' ? kidsOf(c) : [c]));
    let node = document.querySelector('main') || document.body;
    for (let depth = 0; depth < 14; depth++) {
      const kids = big(kidsOf(node));
      if (kids.length >= 3) { blocks = kids; break; }
      const tallest = kidsOf(node).filter(visible).sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0];
      if (!tallest) break;
      node = tallest;
    }
  }
  const sections = blocks.slice(0, 30).map((s, i) => {
    const heads = [...s.querySelectorAll('h1, h2, h3, h4, strong, p, div, span')]
      .filter((e) => visible(e) && e.children.length <= 2 && txt(e).length > 3)
      .map((e) => ({ e, size: parseFloat(getComputedStyle(e).fontSize) }))
      .sort((a, b) => b.size - a.size);
    const title = heads[0];
    const btns = [...s.querySelectorAll('a, button')].filter(visible).filter((e) => {
      const st = getComputedStyle(e); return hex(st.backgroundColor) || st.borderTopStyle !== 'none';
    }).map((e) => txt(e, 20)).filter(Boolean);
    // 카드: 같은 부모 아래 모양이 비슷한 형제가 3개 이상
    let cards = 0;
    for (const p of s.querySelectorAll('ul, ol, div')) {
      const kids = [...p.children].filter(visible);
      if (kids.length >= 3 && kids.every((k) => k.tagName === kids[0].tagName) && kids[0].getBoundingClientRect().height > 80) { cards = Math.max(cards, kids.length); }
    }
    return {
      order: i + 1,
      top: absTop(s),
      height: Math.round(s.getBoundingClientRect().height),
      bg: bgOf(s),
      title: title ? txt(title.e, 50) : '',
      titleSize: title ? Math.round(title.size) + 'px' : '',
      titleFont: title ? getComputedStyle(title.e).fontFamily.split(',')[0].replace(/"/g, '') : '',
      buttons: [...new Set(btns)].slice(0, 4),
      images: [...s.querySelectorAll('img, picture, video, svg[width]')].filter(visible).length,
      cards,
      inputs: s.querySelectorAll('input:not([type=hidden]), select, textarea').length,
    };
  });

  // ---------- 색·글꼴 ----------
  const count = {}; const add = (k, v) => { if (!v) return; (count[k] = count[k] || {})[v] = (count[k][v] || 0) + 1; };
  for (const el of document.querySelectorAll('body *')) {
    if (!visible(el)) continue;
    const st = getComputedStyle(el);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) { add('textColor', hex(st.color)); add('font', st.fontFamily.split(',')[0].replace(/"/g, '').trim()); add('fontSize', st.fontSize); }
    add('bgColor', hex(st.backgroundColor));
    if ((el.tagName === 'A' || el.tagName === 'BUTTON') && hex(st.backgroundColor)) add('buttonColor', hex(st.backgroundColor));
  }
  const top = (k, n = 8) => Object.entries(count[k] || {}).sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => `${v} ×${c}`);
  const h = document.querySelector('h1, h2');

  // ---------- 푸터 ----------
  const footer = document.querySelector('footer') || [...document.querySelectorAll('[class*="footer" i]')].pop();
  const ft = footer ? (footer.innerText || '') : '';
  const footerInfo = footer ? {
    height: Math.round(footer.getBoundingClientRect().height),
    bg: bgOf(footer),
    has: {
      사업자등록번호: /사업자\s*등록\s*번호|사업자번호/.test(ft),
      대표자: /대표(자|이사)?\s*[:：]?/.test(ft),
      주소: /주소|서울|경기|부산|대구|인천|광주|대전|울산|세종/.test(ft),
      전화: /\d{2,4}-\d{3,4}-\d{4}|1[5-8]\d{2}-\d{4}/.test(ft),
      개인정보처리방침: /개인정보\s*처리\s*방침/.test(ft),
      이용약관: /이용\s*약관/.test(ft),
      통신판매업: /통신판매/.test(ft),
      원격평생교육원: /원격평생교육|평생교육시설|학원\s*등록/.test(ft),
    },
    links: [...footer.querySelectorAll('a')].map((a) => txt(a, 20)).filter(Boolean).slice(0, 30),
  } : null;

  return {
    title: document.title,
    pageHeight: document.body.scrollHeight,
    header: headerInfo, menu, sections, footer: footerInfo,
    colors: { text: top('textColor'), bg: top('bgColor'), button: top('buttonColor') },
    fonts: { all: top('font', 5), heading: h ? getComputedStyle(h).fontFamily.split(',')[0].replace(/"/g, '') : null, bodySize: top('fontSize', 4) },
  };
}

(async () => {
  const browser = await chromium.launch();
  const result = { name, url, scannedAt: new Date().toISOString() };
  for (const vp of [{ w: 1440, h: 900, tag: '1440' }, { w: 390, h: 844, tag: '390', mobile: true }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: !!vp.mobile, hasTouch: !!vp.mobile, locale: 'ko-KR' });
    const page = await ctx.newPage();
    console.log(`열기: ${url} (${vp.tag}px)`);
    await load(page);
    await page.screenshot({ path: path.join(shotDir, `${name}_${vp.tag}.png`), fullPage: true });
    await page.screenshot({ path: path.join(shotDir, `${name}_${vp.tag}_first.png`) });   // 첫 화면
    result[vp.tag] = await page.evaluate(analyze);
    if (vp.tag === '1440') {
      // 섹션별 잘라 캡처 (최대 14개, 너무 길면 화면 2개 높이까지만)
      const secs = result['1440'].sections.slice(0, 14);
      for (const s of secs) {
        const clipH = Math.min(s.height, 1800);
        try {
          await page.screenshot({ path: path.join(shotDir, `${name}_s${String(s.order).padStart(2, '0')}.png`), fullPage: true, clip: { x: 0, y: s.top, width: 1440, height: clipH } });
        } catch (e) { /* 캡처 범위 밖: 건너뜀 */ }
      }
    }
    await ctx.close();
  }
  await browser.close();
  const out = path.join(rawDir, `${name}.json`);
  fs.writeFileSync(out, JSON.stringify(result, null, 2), 'utf8');
  const d = result['1440'];
  console.log(`\n완료: ${out}`);
  console.log(`메뉴 ${d.menu.length}개 · 섹션 ${d.sections.length}개 · 페이지 높이 ${d.pageHeight}px`);
})().catch((e) => { console.error('오류:', e.message); process.exit(1); });
