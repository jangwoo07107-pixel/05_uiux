# 헤더 · 푸터

> 코드: `components.css` 5·6번 · 견본: `showcase\index.html` 맨 위·맨 아래

## 헤더
```html
<a class="skip-link" href="#main">본문 바로가기</a>
<header class="site-header">
  <div class="container site-header__inner">
    <a class="site-header__logo" href="/">로고</a>
    <nav class="site-header__nav" aria-label="주 메뉴">
      <ul><li><a href="/about" aria-current="page">소개</a></li> … </ul>
    </nav>
    <div class="site-header__actions">
      <a class="btn btn--ghost btn--md btn--hide-mobile" href="/login">로그인</a>
      <a class="btn btn--solid btn--md" href="/apply">상담 신청</a>
      <button class="site-header__menu-btn" type="button" data-dialog-open="menu" aria-label="전체 메뉴 열기">☰</button>
    </div>
  </div>
</header>
<main id="main">…</main>
```

| 항목 | 값 | 출처 |
|---|---|---|
| 높이 | 모바일 56 / PC 64 | 토스 64 |
| 배경 | 흰색 90% + 흐림 효과, 아래 1px 구분선 | |
| 위치 | 스크롤해도 위에 고정 (`sticky`) | KRDS: 2줄 이하 헤더는 고정 가능 |
| 배치 순서 | 본문 바로가기 → 로고(왼쪽) → 메뉴 → 오른쪽 행동 | KRDS |
| 메뉴 | **5개 이내**, 14px / 600, 현재 페이지는 브랜드 색 (`aria-current="page"`) | 토스·Stripe 5개 |
| 오른쪽 | **주 버튼 하나** (`btn--solid btn--md`) + 로그인은 약하게 (`btn--ghost`) | 토스·Stripe |
| 모바일 (1024px 미만) | 메뉴 숨김 → 햄버거 버튼, 로그인 숨김, 주 버튼은 유지 | KRDS·토스 |

규칙
- 언어 선택에 국기를 쓰지 않습니다. "English", "한국어"처럼 글로 씁니다 (KRDS).
- 햄버거처럼 아이콘만 있는 버튼에는 `aria-label`을 넣습니다.
- 햄버거를 누르면 열리는 서랍 메뉴는 `interactive.md` "모바일 메뉴"를 씁니다.

## 푸터
```html
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <div class="site-footer__brand">로고 + <dl class="site-footer__contact">…</dl></div>
      <div class="site-footer__links">
        <div class="site-footer__group"><h3>교육 과정</h3><ul><li><a href="#">…</a></li></ul></div>
      </div>
    </div>
    <div class="site-footer__bottom">
      <ul class="site-footer__policy"><li><a class="is-privacy" href="#">개인정보 처리방침</a></li><li><a href="#">이용약관</a></li></ul>
      <p>© 2026 회사 이름</p>
    </div>
  </div>
</footer>
```

| 항목 | 값 | 출처 |
|---|---|---|
| 배경 | 연한 회색 (`--bg-subdued`) + 위 구분선 | Stripe, KRDS |
| 배치 순서 | 로고·연락처 → 링크 묶음 → 정책 링크 → 저작권 | KRDS |
| 연락처 | 항목 이름 굵게 (대표전화, 이메일, 주소, 사업자 번호) | KRDS |
| 링크 묶음 | 모바일 2열 / PC 3열, 묶음 이름 14px 진하게 | |
| 글자 | 14px, 보조색 | |

규칙
- **"개인정보 처리방침"은 반드시 이 이름으로, 다른 링크보다 굵게** (`is-privacy`) 표시합니다 (KRDS, 법적 요구).
- 결제를 받는 사이트는 이용약관과 사업자 정보(상호, 대표자, 사업자 번호, 통신판매업 신고 번호)를 꼭 넣습니다.
- 푸터 메뉴 이름은 헤더 메뉴와 같게 씁니다.
- 모바일에서 세로로 쌓여도 순서는 그대로입니다.
