# 컴포넌트 분석: Stripe

> 출처: stripe.com 첫 화면·가격·문의 페이지 실측(`hds-button`, `hds-textinput` 클래스), CSS 변수, 마우스 올림·포커스 상태 측정 · 수집일 2026-12-24

---

## 1. 버튼

### 1-1. 크기
| 크기 | 높이 | 위 / 아래 여백 | 좌우 여백 | 모서리 | 글자 |
|---|---|---|---|---|---|
| 기본 | **48px** | 15.5 / 16.5px | **24px** | **4px** | 16px / 400 |
| compact | 40px | 11.5 / 12.5px | 24px | 4px | 16px / 400 |
| 헤더용 | 40px | 10.5 / 11.5px | 20px | 4px | 14px / 400 |
| 작은 (쿠키 안내) | 38px | | 24px | 4px | 14px / 400 |

- **위 여백이 아래보다 1px 작습니다** (15.5 / 16.5). 글꼴의 글자가 살짝 아래로 치우쳐 보이는 것을 바로잡아 **눈으로 볼 때 정확히 가운데**에 오게 한 것입니다. 세심한 부분입니다.
- 글자 굵기 400. 본문(300)보다 한 단계 굵습니다.
- 버튼 글자 뒤에 **작은 `>` 화살표**가 붙습니다 ("Get started >", "Contact sales >"). 누르면 다음으로 넘어간다는 신호입니다.

### 1-2. 종류와 상태
| 종류 | 평소 | 마우스 올림 | 쓰는 곳 |
|---|---|---|---|
| **primary** | 배경 #533afd / 글자 흰색 | 배경 **#4032c8** (한 단계 진하게) | 주 행동 "Get started", "Contact sales" |
| **secondary** | 배경 흰색 65% / 글자 #533afd / 테두리 1px #b9b9f9 | 글자 **#2e2b8c**, 테두리 **#4032c8** (배경은 그대로) | 보조 행동 "Sign up with Google", "Learn more" |
| secondary-on-quiet | 테두리 #d6d9fc / 글자 #533afd | | 헤더 "Sign in" |
| transparent | 배경 없음 / 글자 #061b31 | | 헤더 메뉴 "Products ▾" |
| quiet (연한 채움) | 배경 #e8e9ff | #d6d9fc | (토큰으로 확인) |
| 비활성 | 배경 rgba(168,195,222,.3) / 글자 #95a4ba | | |

- 변화 속도: 색 0.24초, 부드러운 곡선(`cubic-bezier(.45,.05,.55,.95)`)
- 포커스: **3px 보라 테두리를 3px 띄워서** 그립니다 (`outline: 3px solid rgba(84,82,251,.75); outline-offset: 3px`). 버튼과 테두리 사이에 틈이 있어 깔끔합니다.
- 버튼 짝: 첫 화면, 가격, 마지막 CTA 모두 **primary + secondary 두 개를 나란히** 놓습니다. 버튼 사이 8px.

### 1-3. 내 코드로 옮기면
```css
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  height: 48px; padding: 0 24px; border-radius: 4px;
  font-size: 16px; font-weight: 400; border: 1px solid transparent;
  transition: color .24s, background-color .24s, border-color .24s;
}
.btn--primary { background: #533afd; color: #fff; }
.btn--primary:hover { background: #4032c8; }
.btn--secondary { background: rgba(255,255,255,.65); color: #533afd; border-color: #b9b9f9; }
.btn--secondary:hover { color: #2e2b8c; border-color: #4032c8; }
.btn:focus-visible { outline: 3px solid rgba(84,82,251,.75); outline-offset: 3px; }
.btn .arrow { width: 10px; transition: transform .2s; }
.btn:hover .arrow { transform: translateX(2px); }
```

---

## 2. 입력창

### 2-1. 웹사이트 입력창 (`hds-textinput`, 문의 페이지)
| 항목 | 값 |
|---|---|
| 높이 | 48px (버튼과 같음: `space-input-minHeight = space-button-height`) |
| 안쪽 여백 | 위아래 12px (실측 15.5/16.5), 좌우 16px (크기별 16 / 13 / 10px) |
| 모서리 | 4px |
| 테두리 | 1px rgba(212,222,233,.75) (#d4dee9 75%) |
| 포커스 테두리 | 1px **#665efd** + 바깥 **3px 연보라 링** rgba(163,167,255,.25) |
| 배경 | 흰색 25% (뒤 배경이 살짝 비침) |
| 입력 글자 | 16px / 300 / #061b31 |
| 레이블 | 14px / 400 / #061b31, 칸 위 8px |
| 오류 메시지 | 칸 아래 4px |

### 2-2. 셀렉트 (나라 선택)
높이 48px, 좌우 16px, 모서리 4px, 테두리 #d4dee9 75%, 글자 16px / 400 / #273951. **입력창과 모양이 같습니다.**

### 2-3. 레이블을 옆에 두는 배치 (layered)
넓은 화면에서는 **레이블을 왼쪽, 입력칸을 오른쪽**에 둡니다.
- 레이블 폭 120~196px, 입력칸 폭 300~360px, 사이 24px
- 짧은 양식을 한눈에 보이게 하는 방법입니다.

### 2-4. 대시보드 로그인 입력창 (다른 디자인 시스템)
같은 회사지만 로그인 화면은 **앱용 시스템(Sail)** 을 씁니다.
| 항목 | 웹사이트 (hds) | 대시보드 (Sail) |
|---|---|---|
| 높이 | 48px | 44px |
| 모서리 | 4px | **6px** |
| 주 색상 | #533afd | #635bff / #675dff |
| 포커스 | 테두리 + 3px 링 | 테두리 1px #a497fc + **4px 연보라 링 #e0d9fb** |
| 버튼 글자 | 400 | 500 |

토스(TDS와 toss.im)처럼 **마케팅 웹과 제품 화면을 다른 체계로 관리**합니다.

### 2-5. 내 코드로 옮기면
```css
.field { display: flex; flex-direction: column; gap: 8px; }
.field__label { font-size: 14px; font-weight: 400; color: #061b31; }
.field__input {
  height: 48px; padding: 0 16px; border-radius: 4px;
  border: 1px solid rgba(212,222,233,.75); background: #fff;
  font-size: 16px; color: #061b31;
}
.field__input:focus { outline: none; border-color: #665efd; box-shadow: 0 0 0 3px rgba(163,167,255,.25); }
.field__error { margin-top: -4px; font-size: 14px; color: #d8351e; }
```
주의: 평소 테두리 #d4dee9는 흰 배경 대비 1.36:1로 **아주 연합니다**. 접근성을 지키려면 더 진한 테두리(대비 3:1, 예: #7d8ba4)를 씁니다.

---

## 3. 카드

### 3-1. 기능 카드 (첫 화면 "벤토" 격자)
- 배경 흰색, **테두리 1px #e5edf5, 모서리 6px**, 그림자 없음
- 위에 **제목 26px / 300** (두 가지 색 문단), 오른쪽 위에 확대 버튼(작은 연보라 네모)
- 아래 절반은 **제품 화면 그림** (결제창, 단말기, 차트). 그림 뒤에 그라데이션
- 크기가 다른 카드를 섞어 배치 (큰 카드 2:1, 작은 카드 3개). 이런 배치를 **벤토(도시락) 격자**라고 부릅니다

### 3-2. 고객 사례 카드
- 사진 위 + 회사 로고 + 한 줄 성과 + "Read the story" 버튼 (40px, 윤곽선)

### 3-3. 가격 카드 (pricing)
- 연회색 배경(#f8fafd) 위에 카드, 왼쪽에 **분홍 → 보라 세로 강조선 12px**
- 제품 이름 → 설명 → "Start now" 버튼 / 오른쪽에 가격과 "Pricing details >"

### 3-4. 숫자 카드 (stats)
- "135+", "$1.9T", "99.999%", "200M+" 큰 숫자(48px 이상, 300) + 작은 설명
- 숫자를 그라데이션 글자로 강조하기도 함

---

## 4. 헤더 메뉴
- 메뉴 항목은 **transparent 버튼** (14px / 400 / #061b31, 높이 40px). 누르면 큰 드롭다운 패널이 열림
- 드롭다운 패널 그림자는 lg 단계
