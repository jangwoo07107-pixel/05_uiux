# 05_uiux: UIUX 디자인 레퍼런스 프로젝트

## 목적
UIUX 시스템이 잘 갖춰진 웹사이트를 분석해 디자인 시스템(색상·글꼴·간격·컴포넌트)을 추출하고,
웹개발에 바로 참고·적용할 수 있는 **나만의 디자인 가이드**를 만든다.

## 폴더 규칙
- `references\번호_이름\`: 사이트별 원재료(관찰 기록). 새 사이트는 `references\_template\`을 복사해서 시작한다.
  - 번호는 두 자리(`01_`, `02_` …), 이름은 영문 소문자.
- `guide\`: 여러 사이트를 비교해 확정한 **내 기준**. references와 섞지 않는다.
- `guide\admin\`: 관리자 가이드 (홈페이지 가이드와 토큰 공유).
- `references\admin\`: 관리자 디자인 시스템 분석, `references\sections\업종\`: 업종 섹션 관찰, `references\trends\`: 숏츠·SNS 요령 기록.
- `showcase\`: guide를 브라우저에서 보는 HTML 페이지 (index, colors, fonts, admin).
- `tools\`: 대비 검사(`check-contrast.js`), 섹션 분석(`section-scan.js`), 접근성 검사(`check-a11y.js`), 새 프로젝트(`new-project.js`).
- `docs\`: 진행 기록, 셋팅 방법, 작업 절차서, 사이트 목록.

## 작업 규칙
- 사이트 분석은 `docs\method.md`의 순서를 따른다.
- 값과 원리만 참고한다. 로고·이미지·글꼴 파일 등 저작물은 저장소에 넣지 않는다.
- 캡처(`screenshots\`)는 Git에 올리지 않는다.
- 커밋·푸시는 사용자가 cmd로 직접 한다. Claude는 명령만 안내한다.

- 사이트 분석은 프로젝트 스킬 `extract-design-system`을 사용한다.

## 현재 상태 (2026-12-24)
- **디자인 가이드 v1.1** (홈페이지 + 관리자, 동작 부품·섹션 패턴·시작 화면 포함). 입구는 `guide\README.md`, 관리자는 `guide\admin\README.md`.
- 진행 상황 요약·다음 할 일·다른 컴퓨터에서 이어 시작하는 법: **`docs\progress.md` 맨 위**를 먼저 읽는다.
- **가이드의 쓰임**: 01~04는 연습용 프로젝트(완성하지 않음). 이 가이드는 **앞으로의 새 프로젝트**에 적용한다.
- 다음 추천 (사용자 결정 대기): ① 직접 이해하기 → ② 가상 교육기관 랜딩 + 관리자를 가이드로 만들어 보기(부족한 부품은 그때 추가) → ③ GitHub Pages 공개 (시작 키트는 v1.1에서 완료).

## 확정된 결정 (요약)
- 참고 사이트: KRDS, 토스, Stripe → 비교·결정 근거 `references\03_stripe\notes.md`
- 브랜드 색: 바꿀 수 있는 구조. `data-brand` 6세트(blue 기본, green, purple, orange, teal, rose) = 브랜드 + 강조 + 회색 온도. 섹션 하나에만 붙여도 됨
- 다크 모드: 나중. 의미 이름만 쓰게 해서 연결만 바꾸면 되게 준비
- 글꼴: Pretendard 기본, 제목만 바꿀 땐 `--font-heading` (무료 글꼴 13종 `guide\foundations\fonts.md`)
- 업종 분류 6개: B2B·SaaS·전문서비스 / 커머스·사전예약·펀딩 / 의료·뷰티·웰니스 / 교육·강의·코칭 / 로컬매장·인테리어·F&B / 이벤트·세미나·전시. 교육(직무·취업 과정 중심), B2B·SaaS, 커머스, 의료·뷰티, 로컬·F&B, 이벤트·세미나는 v1.0 완료 (6개 업종 모두)
- 업종 분석: 미리 하지 않음. 교육 분석은 **방법 예시**이자 v1.0 기준. 새 프로젝트가 생기면 그 업종만 `tools\section-scan.js`로
- 관리자: Polaris·Carbon·Ant Design 분석(`references\admin\`), 기본 높이 36px, 사이드 메뉴 흰색, `<html data-app="admin">`, 촘촘함 `data-density`

- 랜딩 본문 배치도 업종마다 다르게 (`guide\patterns\README.md` "업종별 본문 배치")
- 히어로: 업종마다 **3안**, **업종끼리 가능한 한 겹치지 않게** (교육: 좌우 분할·가운데·풀스크린 / B2B: 벤토·대상 선택·스크롤 확장 / 커머스: 카드 그리드·카운트다운·슬라이드 / 의료·뷰티: 예약창·모자이크·인물 / 로컬·F&B: 움직이는 배경·벽돌식 갤러리·영업정보 / 이벤트: 대형 타이포·포스터·마퀴). 배정표 `guide\glossary\by-industry.md`

## 참고 자료 규칙
- 웹폰트는 라이선스(상업적 이용 가능 여부)와 출처 링크를 반드시 적는다.
- 숏츠·SNS·블로그 요령은 바로 가이드에 넣지 않는다. `references\trends\tips.md`에 기록하고 검증 기준(접근성, 근거, 범용성, 구현)을 통과한 것만 반영하며 출처를 남긴다.
- 영상·글 내용은 짧게 요약만 하고 원문을 통째로 옮기지 않는다.

## 가이드 코드 규칙
- 화면·컴포넌트 CSS에서는 2층 의미 이름(`--text-*`, `--bg-*`, `--border-*`, `--action-*`)만 쓴다. 색 코드나 1층(`--color-*`)을 직접 쓰지 않는다.
- 색상표를 고치거나 새 브랜드 색을 만들면 `node tools\check-contrast.js`로 검사한다 (500단계 3:1, 600단계 이상 4.5:1).
- 컴포넌트를 고치면 관련 견본(`showcase\index.html`, `admin.html` 등)을 Playwright로 1440px·390px에서 캡처해 확인한다.
- `display`를 정한 클래스에 `hidden`을 쓸 요소가 있으면 `[hidden] { display: none; }`도 함께 정한다 (2026-12-24 버그).
- 사이트 분석 결과 파일: meta.md, tokens.json, foundations.md, components.md, layout.md, notes.md, raw-extract.json
