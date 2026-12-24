# 진행 기록

## 현재 단계
5단계(사이트별 분석)를 마쳤습니다. KRDS(10개 페이지), 토스(9개 페이지), Stripe(8개 페이지). 다음은 6단계(세 곳 비교 → `guide\` 1~2층 확정)입니다. 결정 제안은 `references\03_stripe\notes.md`의 "3개 사이트 비교와 결정 제안" 표에 있습니다.

## 지금까지 정한 것
- `references`(관찰 기록)와 `guide`(내 기준)를 나눈다.
- 사이트 폴더 이름은 `번호_영문이름` 형식이다 (예: `01_toss`).
- 캡처는 Git에 올리지 않는다.
- 추출 도구는 Playwright(1.66.1)를 쓴다.

## 파일 위치
| 무엇 | 어디 |
|---|---|
| 사이트 분석 양식 | `references\_template\` |
| 작업 절차 | `docs\method.md` |
| 사이트 후보 | `docs\site-list.md` |
| 추출 스킬 | `.claude\skills\extract-design-system\SKILL.md` |
| 추출 스크립트 | `.claude\skills\extract-design-system\scripts\extract.js` |

## 다음 할 일
1. 결정 제안 표 검토 (사용자) → 남은 결정: 주 색상, 다크 모드 여부
2. `guide\` 1층(foundations)·2층(components) 확정 문서와 `guide\tokens\tokens.css` 작성
3. `showcase\` 페이지로 눈으로 확인
4. 업종별 섹션 분석 시작 (`guide\patterns\README.md`의 순서: 교육 → 창업 → B2B)
5. 세 사이트 결과를 F12로 직접 확인해 보기

## 지금까지 정한 것 (추가)
- 업종별 섹션 구성은 디자인 가이드 3층(패턴)으로 넣는다. 3개 사이트 분석과 1~2층 확정 뒤에 시작한다 (2026-12-24)
- 섹션 관찰 기록은 `references\sections\업종\`, 확정 기준은 `guide\patterns\`

## 변경 기록
### 2026-12-24 (Stripe 세부 분석)
- `references\03_stripe\` 작성 (첫 화면, 가격, 결제 제품, 고객 사례, 영업 문의, 회사소개, 대시보드 로그인, 개발자 문서)
  - CSS 변수 `--hds-*`에서 3층 토큰 구조 확인. 주 색상 #533afd(대비 6.19), 회색 neutral 25~990, 본문 16px/300, 모서리 버튼 4·카드 6px, 그림자 5단계(남색), 콘텐츠 1264px, 12칼럼, 화면 폭 640/940 (모바일 우선)
  - notes.md에 **3개 사이트 비교와 결정 제안** 표 작성 (버튼 모서리 8px, 카드 12px·테두리, 본문 16px/400/1.6, 콘텐츠 1200px 등)
- 추출 스크립트: 페이지 이름이 겹치면 하위 도메인을 앞에 붙이도록 수정 (stripe.com과 docs.stripe.com 캡처 덮어쓰기 문제)
- SKILL.md: 구간 캡처, 상태(hover/focus) 측정, 대비 계산 방법 추가

### 2026-12-24 (토스 세부 분석, 섹션 패턴 자리 마련)
- 섹션 패턴 자리와 양식 생성
  - `guide\patterns\README.md` (섹션 13종·업종 순서), `guide\patterns\sections\_template.md`, `guide\patterns\industries\_template.md`
  - `references\sections\README.md`, `references\sections\_template.md`
  - `.gitignore`에 `references/sections/*/screenshots/` 추가, method.md에 "업종별 섹션 분석" 절차 추가
- `references\02_toss\` 작성 (toss.im 홈·회사소개·채용 + TDS 색상·타이포·버튼·텍스트버튼·입력창·상단영역)
  - 주 색상 #3182f6, 회색 grey50~900 + 반투명 회색, 글자 11~30px 1px 단위, 버튼 32/38/48/56 (기본 56, 글자 600), 모서리 높이의 약 1/4, 섹션 간격 240px, 콘텐츠 폭 1224px
  - notes.md에 KRDS와 비교표 작성, 내 가이드 잠정 방향 기록
### 2026-12-24 (KRDS 세부 분석)
- KRDS 9개 페이지 추가 분석: 색상, 타이포그래피, 형태, 레이아웃, 엘리베이션, 버튼, 텍스트 입력 필드, 헤더, 푸터
- `references\01_krds\`에 새 파일 추가: `foundations.md`(값과 이유), `layout.md`(격자·영역별 구성). components.md, tokens.json, notes.md, meta.md 보강
- `_template`에 `foundations.md`, `layout.md` 양식 추가
- 추출 스크립트 개선: 여러 번 실행하면 결과를 이어 붙임, 캡처 이름을 주소 마지막 부분으로, 컴포넌트 견본을 본문 우선·중복 제거로 수집
- SKILL.md에 "2-1. 세부 분석" 순서 추가, method.md에 3-1 추가
- 토스 디자인 시스템 문서 위치 확인: https://tossmini-docs.toss.im/tds-mobile/ (Colors, Typography, Button, TextField, Top 등)
### 2026-12-24 (KRDS 분석)
- 참고 사이트 3곳 확정: 01 KRDS → 02 토스 → 03 Stripe
- `references\01_krds\` 작성: tokens.json, components.md, notes.md, meta.md, raw-extract.json
  - 주 색상 #256ef4, 글꼴 Pretendard GOV, 본문 17px·줄간격 1.5, 간격 8px 기준, 화면 폭 기준 768·1024px
- 추출 스크립트 개선: CSS 변수의 최종 값을 브라우저에 직접 물어 계산하도록 변경 (변수가 다른 변수를 가리키는 구조에서도 실제 색상 값을 얻음). 변수 저장 개수 제한 제거, `rootFontSize` 추가. SKILL.md에 결과 파일 구조 설명 추가
### 2026-12-24 (스킬)
- 프로젝트 스킬 `extract-design-system` 생성
  - `extract.js`: PC 1440px·모바일 390px 캡처, 색상·글꼴·간격·모서리·그림자 사용 빈도, 버튼·입력창·제목 견본, CSS 변수, @media 화면 폭 기준을 `raw-extract.json`으로 저장
  - 시험 실행: KRDS 첫 화면에서 정상 동작 확인 (글꼴 Pretendard GOV, 본문 17px, CSS 변수 2,109개, 기준 폭 767px·1023px). 시험 결과는 임시 폴더에만 저장함

### 2026-12-24
- 폴더 구조 생성: docs, references(_template 포함), guide(foundations/components/patterns/tokens), showcase, tools
- 문서 생성: CLAUDE.md, README.md, .gitignore, docs 4종
- Playwright 1.66.1 및 Chromium 설치 확인 (사용자가 직접 설치)
