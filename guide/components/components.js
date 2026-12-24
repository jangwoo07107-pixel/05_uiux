/* ==========================================================================
   컴포넌트 동작 (components.js)  ·  <script src="guide/components/components.js" defer></script>
   HTML 속성만 붙이면 동작한다. 설명: guide/components/interactive.md
     data-dialog-open="id"   누르면 <dialog id="id">(모달·서랍) 열기
     data-dialog-close       가장 가까운 dialog 닫기
     data-dismissable        dialog에 붙이면 바깥(어두운 배경)을 눌러도 닫힘
     role="tablist"          탭: 각 탭에 aria-controls="패널 id"
     data-toast="문구"       누르면 토스트 (코드에서는 guideToast('문구'))
     form[data-validate]     칸을 벗어날 때와 제출할 때 입력 검사
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 모달·서랍 ---------- */
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-dialog-open]');
    if (opener) {
      const dialog = document.getElementById(opener.dataset.dialogOpen);
      if (dialog && !dialog.open) dialog.showModal();
      return;
    }
    const dialog = e.target.closest('dialog');
    if (!dialog) return;
    const closer = e.target.closest('[data-dialog-close]');
    const link = dialog.classList.contains('drawer') && e.target.closest('a[href]');
    if (closer || link) dialog.close();
  });

  // 바깥 누르기: 누르기 시작한 곳도 바깥일 때만 닫는다 (안에서 글자를 끌다가 닫히지 않게)
  let pressedOutside = null;
  const isOutside = (e) => {
    const r = e.target.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.addEventListener('pointerdown', (e) => {
    pressedOutside = e.target.matches('dialog[data-dismissable]') && isOutside(e) ? e.target : null;
  });
  document.addEventListener('pointerup', (e) => {
    if (pressedOutside && e.target === pressedOutside && isOutside(e)) pressedOutside.close();
    pressedOutside = null;
  });

  // 화면이 넓어져 햄버거 버튼이 사라지면 열려 있던 서랍도 닫는다
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => {
    if (m.matches) document.querySelectorAll('dialog.drawer[open]').forEach((d) => d.close());
  });

  /* ---------- 탭 (화살표·Home·End 키) ---------- */
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"][aria-controls]')];
    if (!tabs.length) return;
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    list.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tabs.includes(tab)) select(tab);
    });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(e.target);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- 토스트 (3초, 짧은 완료 확인. 오류에는 쓰지 않는다) ---------- */
  let region = document.querySelector('.toast-region');
  if (!region) {
    region = document.createElement('div');
    region.className = 'toast-region';
    document.body.append(region);
  }
  region.setAttribute('role', 'status');   // 처음부터 있어야 화면 낭독기가 읽는다
  window.guideToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = '✓ ' + message;
    region.append(toast);
    setTimeout(() => toast.remove(), 3000);
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toast]');
    if (t) window.guideToast(t.dataset.toast);
  });

  /* ---------- 입력 검사 ----------
     칸 규칙은 HTML(required, type, pattern, minlength)에 적고,
     문구는 data-error="…", 오류 자리는 <p class="field__error" id="칸id-err" hidden> */
  const errorOf = (el) => document.getElementById(el.id + '-err');
  const check = (el) => {
    const box = errorOf(el);
    if (!box) return true;
    const ok = el.validity.valid;
    box.hidden = ok;
    if (ok) {
      el.removeAttribute('aria-invalid');
    } else {
      el.setAttribute('aria-invalid', 'true');
      box.textContent = el.dataset.error || el.validationMessage;
    }
    const ids = new Set((el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
    if (ok) ids.delete(box.id); else ids.add(box.id);
    if (ids.size) el.setAttribute('aria-describedby', [...ids].join(' '));
    else el.removeAttribute('aria-describedby');
    return ok;
  };
  document.querySelectorAll('form[data-validate]').forEach((form) => {
    form.noValidate = true;   // 브라우저 말풍선 대신 칸 아래 문구
    const fields = () => [...form.elements].filter((el) => el.willValidate);
    form.addEventListener('focusout', (e) => {
      // 아직 아무것도 안 쓴 칸을 지나치기만 했으면 조용히 둔다
      if (e.target.willValidate && (e.target.value || e.target.hasAttribute('aria-invalid'))) check(e.target);
    });
    // 고치는 즉시 오류를 지운다 (새 오류는 입력 중에 띄우지 않음)
    const recheck = (e) => { if (e.target.hasAttribute('aria-invalid')) check(e.target); };
    form.addEventListener('input', recheck);
    form.addEventListener('change', recheck);
    form.addEventListener('submit', (e) => {
      const invalid = fields().filter((el) => !check(el));
      if (invalid.length) {
        e.preventDefault();
        e.stopImmediatePropagation();   // 프로젝트의 전송 코드는 통과했을 때만 실행
        invalid[0].focus();
      }
    });
  });
})();

/* 넘기는 배너: <div data-carousel> 안에 .carousel__track, [data-slide="-1|1"], [data-slide-now]. 자동 넘김 없음 */
document.querySelectorAll('[data-carousel]').forEach((root) => {
  const track = root.querySelector('.carousel__track');
  const now = root.querySelector('[data-slide-now]');
  const index = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
  root.querySelectorAll('[data-slide]').forEach((b) => b.addEventListener('click', () => {
    const n = track.children.length;
    const next = (index() + Number(b.dataset.slide) + n) % n;
    track.scrollTo({ left: next * (track.clientWidth + parseFloat(getComputedStyle(track).columnGap || 0)) });
  }));
  track.addEventListener('scroll', () => { if (now) now.textContent = Math.min(index() + 1, track.children.length); }, { passive: true });
});

/* 마감까지 남은 날: <span data-countdown="2027-01-31">. HTML에는 날짜를 적어 둔다 */
document.querySelectorAll('[data-countdown]').forEach((el) => {
  const [y, m, d] = el.dataset.countdown.split('-').map(Number);
  const today = new Date();
  const left = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  el.textContent = left > 0 ? 'D-' + left : left === 0 ? '오늘 마감' : '마감';
});
