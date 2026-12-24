/* ==========================================================================
   모바일 메뉴 (mobile-menu.js)  ·  components.js 다음에
   <html data-mmenu="slide|full|dropdown|accordion|drill|tabbar|combined">
   마크업: dialog.mmenu (mmenu__head, mmenu__groups) + nav.tabbar. 설명: guide/components/mobile-menu.md
     data-only="tabbar" / "combined"  그 모양에서만 보이는 탭
     data-mmenu-select                모양 바꾸는 <select> (비교용)
   ========================================================================== */
(function () {
  'use strict';
  const root = document.documentElement;
  const menu = document.querySelector('dialog.mmenu');
  if (!menu) return;
  const items = [...menu.querySelectorAll('.mmenu__groups > li')];
  const back = menu.querySelector('[data-mmenu-back]');
  const title = menu.querySelector('.mmenu__title');
  const baseTitle = title.textContent;
  const groupOf = (li) => li.querySelector('.mmenu__group');
  const subOf = (li) => li.querySelector('.mmenu__sub');
  const mode = () => root.dataset.mmenu;

  const reset = () => {
    title.textContent = baseTitle;
    back.hidden = true;
    items.forEach((li) => {
      const g = groupOf(li), s = subOf(li), m = mode();
      li.hidden = false;
      g.hidden = false;
      g.disabled = m !== 'accordion' && m !== 'drill';   // 그 밖의 모양에서는 소제목
      s.hidden = m === 'accordion' || m === 'drill';
      if (m === 'accordion') g.setAttribute('aria-expanded', 'false');
      else g.removeAttribute('aria-expanded');
    });
  };

  menu.addEventListener('click', (e) => {
    const g = e.target.closest('.mmenu__group');
    if (g) {
      const li = g.parentElement, s = subOf(li);
      if (mode() === 'accordion') {
        s.hidden = !s.hidden;
        g.setAttribute('aria-expanded', String(!s.hidden));
      } else if (mode() === 'drill') {                     // 한 단계 안으로
        items.forEach((x) => { x.hidden = x !== li; });
        g.hidden = true;
        s.hidden = false;
        title.textContent = g.textContent;
        back.hidden = false;
        back.dataset.from = items.indexOf(li);
        back.focus();
      }
      return;
    }
    if (e.target.closest('[data-mmenu-back]')) {
      const li = items[back.dataset.from];
      reset();
      groupOf(li).focus();
      return;
    }
    // 링크를 누르면 닫고 그 위치로
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      e.preventDefault();
      menu.close();
      document.getElementById(link.hash.slice(1)).scrollIntoView();
      history.replaceState(null, '', link.hash);
    }
  });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-dialog-open="' + menu.id + '"]')) reset(); }, true);
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches && menu.open) menu.close(); });

  /* 현재 위치 표시 */
  const links = [...document.querySelectorAll('.mmenu a[href^="#"], .tabbar a[href^="#"]')];
  const mark = () => {
    let current = '';
    let best = -Infinity;
    links.forEach((a) => {
      const t = document.getElementById(a.hash.slice(1));
      const top = t ? t.getBoundingClientRect().top : Infinity;
      if (top <= window.innerHeight * 0.4 && top > best) { best = top; current = a.hash; }
    });
    links.forEach((a) => (a.hash === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  };
  window.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });

  /* 모양 바꾸기 */
  const select = document.querySelector('[data-mmenu-select]');
  const apply = (name) => {
    root.dataset.mmenu = name;
    document.querySelectorAll('.tabbar [data-only]').forEach((el) => { el.hidden = el.dataset.only !== name; });
    if (select) select.value = name;
    reset();
  };
  if (select) select.addEventListener('change', () => apply(select.value));
  const asked = new URLSearchParams(location.search).get('menu');
  apply(asked && (!select || [...select.options].some((o) => o.value === asked)) ? asked : mode() || 'slide');
  root.classList.add('has-mmenu');
  mark();
})();
