# 나의 디자인 가이드 (v1.1, 2026-12-24)

KRDS(공공), 토스(국내 서비스), Stripe(해외 B2B)를 분석해서 만든 웹 디자인 기준입니다.
**값의 체계와 접근성은 KRDS, 한글 사용성은 토스, 랜딩 페이지 표현은 Stripe**에서 가져왔습니다.

- 결정 근거: `references\03_stripe\notes.md`의 "3개 사이트 비교와 결정 제안"
- 눈으로 보기: `showcase\index.html` (VS Code에서 Live Server로 열기)

## 용어 사전
화면·효과의 이름과 업종별 추천 조합: `glossary\README.md` · 움직임 부품: `components\motion.css`, `motion.js`

## 구조 (3층)

```
3층 패턴      섹션·업종별 페이지 구성        guide\patterns\
2층 컴포넌트  버튼, 입력창, 카드, 헤더…      guide\components\
1층 기초      색상, 글자, 여백, 모서리…      guide\foundations\
              └ 코드: guide\tokens\tokens.css
```

| 폴더 / 파일 | 내용 |
|---|---|
| `tokens\tokens.css` | 디자인 토큰 (CSS 변수). **가이드의 핵심** |
| `tokens\base.css` | HTML 요소 기본 모양, 글꼴, 레이아웃 도우미 |
| `components\components.css` | 버튼, 입력창, 카드, 섹션 제목, 헤더, 푸터 + 모달·서랍·탭·펼치기·알림·토스트·표·파일·페이지 나누기 |
| `components\components.js` | 모바일 메뉴, 모달, 탭, 토스트, 입력 검사 동작 (`components\interactive.md`) |
| `foundations\*.md` | 색상, **컬러 조합**, 글자, **무료 웹폰트**, 여백·레이아웃, 모서리·그림자 설명과 이유 |
| `components\*.md` | 컴포넌트별 사용 규칙과 HTML 예시 |
| `patterns\` | 섹션 22종(`sections\`, `sections.css`) + **홈페이지 유형별 구성**(`page-types.md`) + 업종 가이드(교육, B2B·SaaS, 커머스, 의료·뷰티, 로컬·F&B, 이벤트·세미나) |
| `starter\landing.html` | 새 프로젝트 시작 화면 (섹션을 모두 담은 랜딩) |
| `admin\` | **관리자 가이드**: 업무용 14px·36px 높이·촘촘함 3단계, `admin.css`, 화면 템플릿 7종 (`admin\README.md`) |

## 프로젝트에서 쓰는 법

### 0. 새 프로젝트를 바로 시작하기
```cmd
cd /d D:\MyStudio\01_Projects\05_uiux
node tools\new-project.js D:\MyStudio\01_Projects\새프로젝트
```
`guide\` 복사본과 시작 화면 `index.html`이 만들어집니다. 이미 있으면 덮어쓰지 않고 멈춥니다.
만든 뒤에는 `node tools\check-a11y.js <파일>`로 접근성·가로 넘침·오류를 검사합니다.

### 1. 파일을 순서대로 불러오기
```html
<link rel="stylesheet" href="guide/tokens/tokens.css">
<link rel="stylesheet" href="guide/tokens/base.css">
<link rel="stylesheet" href="guide/components/components.css">
<link rel="stylesheet" href="guide/patterns/sections.css">   <!-- 섹션 패턴을 쓸 때 -->
<link rel="stylesheet" href="css/my-project.css">  <!-- 내 프로젝트 CSS는 맨 마지막 -->
<script src="guide/components/components.js" defer></script>  <!-- 동작 부품을 쓸 때 -->
```
새 프로젝트에서 쓸 때는 `guide` 폴더를 그 프로젝트로 복사하는 것을 권합니다 (프로젝트마다 독립적으로 관리). 같은 컴퓨터에서 시험할 때는 상대 경로(`../05_uiux/guide/...`)로 연결해도 됩니다.
글꼴(Pretendard)은 인터넷으로 불러오므로 인터넷 연결이 필요합니다.

### 2. 값은 의미 이름으로 쓰기
```css
/* 좋음: 의미 이름 */
.price { color: var(--text-brand); margin-top: var(--space-4); }
/* 피함: 색 코드나 원재료 이름을 직접 */
.price { color: #2257db; margin-top: 16px; }
.price { color: var(--color-blue-600); }
```
의미 이름을 써야 브랜드 색을 바꾸거나 다크 모드를 만들 때 한 곳만 고치면 됩니다.

### 3. 브랜드 색 바꾸기 (B안)
방법 A. 미리 만든 세트 쓰기: `<html lang="ko" data-brand="teal">`
- 준비된 세트 6가지: blue(기본, 신뢰) · green(성장) · purple(혁신) · orange(활기) · teal(차분함) · rose(감성)
- 세트마다 강조색과 회색 온도가 함께 정해져 있습니다. 고르는 법: `foundations\color-combinations.md`, 견본: `showcase\colors.html`
- 섹션 하나에만 붙여도 됩니다: `<section data-brand="purple">`

방법 B. 새 색 만들기: 내 프로젝트 CSS에서 `--brand-50` ~ `--brand-900`을 덮어쓰기
```css
:root {
  --brand-50: #fff4ed; --brand-100: #ffe6d5; /* … */ --brand-600: #c2410c; /* … */ --brand-900: #6c2710;
}
```
새 색을 만들면 **반드시 대비 검사**를 합니다 (600단계는 흰 배경 4.5:1 이상).
```cmd
node tools\check-contrast.js css\my-project.css
```
주의: 방법 B로 `--brand-*`를 직접 덮어쓸 때는 `:root`에서 바꿉니다. 특정 요소 안에서만 바꾸려면 그 요소에 `data-brand` 속성을 붙여야 의미 이름(버튼 색 등)이 다시 계산됩니다.

### 4. 글꼴 바꾸기
기본은 Pretendard입니다. 제목만 바꾸려면 `--font-heading`, 전체를 바꾸려면 `--font-sans`를 덮어씁니다. 무료 글꼴 13종과 추천 조합은 `foundations\fonts.md`, 견본은 `showcase\fonts.html`에 있습니다.

### 5. 다크 모드 (B안: 나중에)
지금은 밝은 모드만 있습니다. 만들 때는 `tokens.css` 맨 아래 주석처럼 `:root[data-theme="dark"]`에서 2층 의미 이름의 연결만 바꿉니다. 컴포넌트 CSS는 고칠 필요가 없습니다.

## 핵심 값 한눈에

| 항목 | 값 |
|---|---|
| 글꼴 | Pretendard |
| 본문 | 16px / 400 / 줄간격 1.6 |
| 제목 (PC) | display 56 · h1 40 · h2 32 · h3 24 · h4 20 (굵기 700, 자간 -0.02em) |
| 주 색상 | 브랜드 600 (기본 파랑 #2257db, 대비 6.08) |
| 간격 | 4px 단위, `--space-N` = N × 4px |
| 버튼·입력창 높이 | 32 / 40 / **48** / 56 |
| 모서리 | 버튼·입력창 8 · 카드 12 · 모달 16 · 큰 이미지 24 |
| 그림자 | 남색 2겹, sm / md / lg / xl + 제품 그림용 |
| 콘텐츠 폭 | 1200px, 긴 글 65ch |
| 화면 폭 기준 | 768 / 1024 / 1280 (모바일부터 작성) |
| 섹션 간격 | 모바일 72 / PC 120 (브랜드 페이지 96 / 160) |
| 헤더 | 모바일 56 / PC 64 |

## 지킬 규칙 10가지
1. 색은 의미 이름으로 쓴다. 색 코드를 직접 쓰지 않는다.
2. 흰 배경 위 글자는 대비 4.5:1 이상 (`--text-subdued`까지 OK, `--text-quiet`는 플레이스홀더·큰 글자만).
3. 색만으로 상태를 알리지 않는다. 아이콘이나 글을 함께 쓴다.
4. 채운 버튼(`btn--solid`)은 한 화면에 하나.
5. 다른 페이지로 이동은 `<a>`, 동작 실행은 `<button>`.
6. 모든 입력창에 레이블. 플레이스홀더로 대신하지 않는다.
7. 입력창 글자는 16px 이상 (아이폰 확대 방지).
8. 기본 카드는 테두리만. 그림자는 떠 있는 요소에만.
9. 간격은 `--space-*`와 `--gap-*` 단계 안에서만 고른다.
10. 13px(caption)에는 중요한 정보를 넣지 않는다.
