# 05_uiux: UIUX 디자인 레퍼런스 프로젝트

## 목적
UIUX 시스템이 잘 갖춰진 웹사이트를 분석해 디자인 시스템(색상·글꼴·간격·컴포넌트)을 추출하고,
웹개발에 바로 참고·적용할 수 있는 **나만의 디자인 가이드**를 만든다.

## 폴더 규칙
- `references\번호_이름\`: 사이트별 원재료(관찰 기록). 새 사이트는 `references\_template\`을 복사해서 시작한다.
  - 번호는 두 자리(`01_`, `02_` …), 이름은 영문 소문자.
- `guide\`: 여러 사이트를 비교해 확정한 **내 기준**. references와 섞지 않는다.
- `showcase\`: guide를 브라우저에서 보는 HTML 페이지.
- `tools\`: Playwright 추출 스크립트.
- `docs\`: 진행 기록, 셋팅 방법, 작업 절차서, 사이트 목록.

## 작업 규칙
- 사이트 분석은 `docs\method.md`의 순서를 따른다.
- 값과 원리만 참고한다. 로고·이미지·글꼴 파일 등 저작물은 저장소에 넣지 않는다.
- 캡처(`screenshots\`)는 Git에 올리지 않는다.
- 커밋·푸시는 사용자가 cmd로 직접 한다. Claude는 명령만 안내한다.

- 사이트 분석은 프로젝트 스킬 `extract-design-system`을 사용한다.

## 현재 상태
- 1~4단계 완료. 참고 사이트 확정: 01 KRDS, 02 토스, 03 Stripe (`docs\site-list.md`).
- 5단계 완료: 01 KRDS, 02 토스, 03 Stripe 세부 분석. 비교·결정 근거: `references\03_stripe\notes.md`.
- 6단계 완료 (가이드 v1.0): `guide\README.md`가 입구. 코드는 `guide\tokens\tokens.css`, `base.css`, `guide\components\components.css`. 견본 `showcase\index.html`.
- 결정: 브랜드 색은 바꿀 수 있는 구조(B안, `--brand-*`), 다크 모드는 나중(B안).
- 가이드 범위 확장 결정: 업종별 홈페이지(메뉴·섹션)·랜딩(섹션) 구성, 컬러 조합, 무료 웹폰트 추가. 숏츠·SNS 요령은 `references\trends\`에서 검증 후 반영.
- 무료 웹폰트 완료 (`guide\foundations\fonts.md`, 견본 `showcase\fonts.html`). 제목 글꼴은 `--font-heading`으로 바꾼다.
- 컬러 조합 완료 (`guide\foundations\color-combinations.md`, 견본 `showcase\colors.html`). 브랜드 세트 6가지 = `data-brand` (blue, green, purple, orange, teal, rose). 세트 = 브랜드 + 강조 + 회색 온도.
- **가이드의 쓰임**: 01~04는 연습용 프로젝트(완성하지 않음). 이 가이드는 **앞으로의 새 프로젝트**에 적용한다.
- 업종 분석은 미리 하지 않는다. 교육 분석(`guide\patterns\industries\education-*.md`, `references\sections\education\`)은 **방법 예시**로 남김. 새 프로젝트가 생기면 그 업종만 `tools\section-scan.js`로 분석.
- **관리자 가이드 v1.0 완료** (`guide\admin\README.md`, `admin.css`, `components.md`, `patterns\screens.md`, 견본 `showcase\admin.html`). 결정: 기본 높이 36px, 사이드 메뉴 흰색. 관리자 페이지는 `<html data-app="admin">`, 촘촘함은 `data-density`.
- 다음: 새 프로젝트가 생기면 적용 (그 업종 분석 포함). 필요해지면 날짜 선택·파일 올리기·서랍·차트, 다크 모드.

## 참고 자료 규칙
- 웹폰트는 라이선스(상업적 이용 가능 여부)와 출처 링크를 반드시 적는다.
- 숏츠·SNS·블로그 요령은 바로 가이드에 넣지 않는다. `references\trends\tips.md`에 기록하고 검증 기준(접근성, 근거, 범용성, 구현)을 통과한 것만 반영하며 출처를 남긴다.
- 영상·글 내용은 짧게 요약만 하고 원문을 통째로 옮기지 않는다.

## 가이드 코드 규칙
- 화면·컴포넌트 CSS에서는 2층 의미 이름(`--text-*`, `--bg-*`, `--border-*`, `--action-*`)만 쓴다. 색 코드나 1층(`--color-*`)을 직접 쓰지 않는다.
- 색상표를 고치거나 새 브랜드 색을 만들면 `node tools\check-contrast.js`로 검사한다 (500단계 3:1, 600단계 이상 4.5:1).
- 컴포넌트를 고치면 `showcase\index.html`을 Playwright로 1440px·390px에서 캡처해 확인한다.
- 업종별 섹션 구성은 가이드 3층(`guide\patterns\`)으로 넣기로 결정. 3개 사이트 분석과 guide 1~2층 확정 뒤 시작.
- 사이트 분석 결과 파일: meta.md, tokens.json, foundations.md, components.md, layout.md, notes.md, raw-extract.json
