/* ==========================================================================
   움직임 (motion.js)  ·  <script src="guide/components/motion.js" defer></script>
     data-reveal / data-reveal="stagger"  화면에 들어올 때 등장
     data-countup                         숫자가 올라감 (HTML에는 최종 값을 적는다)
     .tabs                                선택 밑줄이 옮겨 감
     data-progress                        헤더에 붙이면 진행 선
     .page-nav                            보고 있는 구역의 링크에 aria-current
     data-show-after="선택자"             그 요소가 화면에서 벗어난 뒤에 나타남
     data-motion-toggle                   효과 켜고 끄기 버튼
   ========================================================================== */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('[data-motion-toggle]');
  const setMotion = (on) => {
    root.classList.toggle('motion-on', on);
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(on));
      toggle.textContent = on ? '효과 켜짐' : '효과 꺼짐';
    }
  };
  if (!('IntersectionObserver' in window)) { if (toggle) toggle.hidden = true; return; }
  setMotion(!reduce.matches);
  if (toggle) toggle.addEventListener('click', () => setMotion(!root.classList.contains('motion-on')));
  reduce.addEventListener('change', (m) => setMotion(!m.matches));

  /* 등장 · 숫자 */
  const countUp = (el) => {
    const final = el.textContent;
    const m = final.match(/\d+(\.\d+)?/);
    if (!m || !root.classList.contains('motion-on')) return;
    const to = Number(m[0]), digits = (m[1] || '.').length - 1, start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 800);
      el.textContent = t < 1 ? final.replace(m[0], (to * (1 - (1 - t) ** 3)).toFixed(digits)) : final;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    if (e.target.hasAttribute('data-countup')) countUp(e.target);
    else e.target.classList.add('is-in');
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal="stagger"]').forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 5))));
  document.querySelectorAll('[data-reveal], [data-countup]').forEach((el) => seen.observe(el));

  /* 탭 밑줄: 선택된 탭 아래로 옮긴다 */
  document.querySelectorAll('.tabs').forEach((list) => {
    const ink = list.appendChild(Object.assign(document.createElement('span'), { className: 'tabs__ink' }));
    ink.setAttribute('aria-hidden', 'true');
    const move = () => {
      const t = list.querySelector('[aria-selected="true"]');
      if (!t) return;
      ink.style.width = t.offsetWidth + 'px';
      ink.style.transform = 'translateX(' + t.offsetLeft + 'px)';
    };
    new MutationObserver(move).observe(list, { subtree: true, attributeFilter: ['aria-selected'] });
    window.addEventListener('resize', move);
    if (document.fonts) document.fonts.ready.then(move);
    move();
  });

  /* 진행 선 · 현재 위치 · 늦게 나타나는 띠 (스크롤할 때 한 번에) */
  const header = document.querySelector('[data-progress]');
  const bar = header && header.appendChild(Object.assign(document.createElement('span'), { className: 'scroll-progress' }));
  if (bar) bar.setAttribute('aria-hidden', 'true');
  const nav = document.querySelector('.page-nav');
  const links = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
  const late = [...document.querySelectorAll('[data-show-after]')];
  let queued = false;
  let shown = null;
  const update = () => {
    queued = false;
    const max = root.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    if (nav) {
      const line = nav.getBoundingClientRect().bottom + 8;
      let current = null;
      links.forEach((a) => {
        const t = document.getElementById(a.hash.slice(1));
        if (t && t.getBoundingClientRect().top <= line) current = a;
      });
      links.forEach((a) => (a === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
      // 좁은 화면: 현재 항목이 메뉴 밖이면 메뉴만 옆으로 민다
      if (current && current !== shown) {
        const list = current.closest('ul'), c = current.getBoundingClientRect(), l = list.getBoundingClientRect();
        if (c.right > l.right) list.scrollLeft += c.right - l.right;
        else if (c.left < l.left) list.scrollLeft -= l.left - c.left;
      }
      shown = current;
    }
    late.forEach((el) => {
      const t = document.querySelector(el.dataset.showAfter);
      el.classList.toggle('is-away', !!t && t.getBoundingClientRect().bottom > 0);
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();
