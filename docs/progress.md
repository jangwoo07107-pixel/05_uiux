# 진행 기록

## 현재 상태 (2026-12-24, 다른 컴퓨터로 옮기기 전 정리)
**디자인 가이드 v1.1** (v1.0에 공통 부품·섹션 패턴·시작 화면·검사 도구 추가). 홈페이지용과 관리자용 기준, 코드, 견본 페이지까지 갖춤.

| 무엇 | 어디 | 상태 |
|---|---|---|
| 가이드 입구 (사용법, 핵심 값, 규칙 10가지) | `guide\README.md` | ✅ |
| 디자인 토큰 (색·글자·간격·브랜드 세트 6종·관리자 값) | `guide\tokens\tokens.css`, `base.css` | ✅ |
| 홈페이지 부품 (버튼, 입력창, 카드, 섹션 제목, 헤더, 푸터) | `guide\components\` | ✅ |
| 기초 문서 (색상, 컬러 조합, 글자, 무료 웹폰트 13종, 여백, 모서리·그림자) | `guide\foundations\` | ✅ |
| 섹션 원칙 + 업종 분석 예시(교육) | `guide\patterns\` | ✅ (예시) |
| 관리자 가이드 (14px·36px, 촘촘함 3단계, 화면 7종) | `guide\admin\` | ✅ |
| 견본 페이지 | `showcase\index.html`, `colors.html`, `fonts.html`, `admin.html` | ✅ |
| 분석 원자료 | `references\` (KRDS·토스·Stripe, 관리자 3곳, 교육 6곳, 트렌드 기록표) | ✅ |
| 도구 | `tools\check-contrast.js`, `tools\section-scan.js`, 스킬 `extract-design-system` | ✅ |

## 다른 컴퓨터에서 이어서 시작하기
1. `docs\setup-guide.md` "2. 프로젝트 받기"대로 clone(처음) 또는 `git pull`(이미 있으면) → `npm install` → `npx playwright install chromium`
2. Claude Code를 이 폴더에서 열기. `CLAUDE.md`가 자동으로 읽혀서 규칙과 현재 상태를 압니다.
3. 첫 마디 예: "docs\progress.md 읽고 다음 할 일 이어서 하자"
4. 캡처 이미지는 Git에 없습니다. 필요하면 다시 캡처합니다 (setup-guide "Git에 없는 파일").

## 다음 할 일 (추천 순서, 2026-12-24 제안)
1. **직접 이해하기** (1~2일): 견본 4개를 Live Server로 열고 F12로 보기, `tokens.css` 값을 바꿔 보기, 결정 근거 문서(`references\03_stripe\notes.md`, `references\admin\03_antd\notes.md`) 읽기
2. **연습 프로젝트 하나로 처음부터 끝까지 써 보기** ← 핵심: 예) 가상 교육기관 랜딩 + 상담 신청 양식 + 관리자(신청 목록·상세). 만들면서 없는 부품을 가이드에 추가
3. **다시 쓰기 쉽게 정리**: 새 프로젝트용 시작 키트, GitHub Pages로 견본 공개(포트폴리오), 가이드 버전 기록
4. 필요할 때 채우기: 드롭다운 메뉴 / 날짜 범위 선택·단계 표시·차트 / Figma 템플릿 구현 과제 / 다크 모드
5. 상시: 숏츠·SNS 요령 기록·검증 (`references\trends\tips.md`)

## 지난 계획 (완료·변경된 것, 기록용)
1. ~~무료 웹폰트 정리~~ (완료, `guide\foundations\fonts.md`)
2. ~~컬러 조합~~ (완료, `guide\foundations\color-combinations.md`, 견본 `showcase\colors.html`)
3. ~~업종별 분석~~: 교육 **v1.0** 완료. 다른 업종은 새 프로젝트가 생길 때 그 업종만 분석
4. ~~관리자(Admin) 가이드~~ (v1.0 완료: `guide\admin\`, `showcase\admin.html`)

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

## 지금까지 정한 것 (가이드의 쓰임, 2026-12-24)
- 01~04 프로젝트는 **연습용**이며 완성하지 않는다. 이 디자인 가이드는 **앞으로 진행할 새 프로젝트**에 적용한다.
- 그래서 업종별 분석은 미리 하지 않고, 새 프로젝트가 생기면 그 업종만 분석한다. 교육 분석은 지우지 않고 **방법을 보여 주는 예시**로 남긴다 (업종과 상관없는 원칙은 `guide\patterns\README.md`에 정리).
- 관리자 가이드는 특정 프로젝트가 아닌 **공통 화면 묶음**(로그인, 대시보드, 목록, 상세, 양식, 설정, 오류)으로 만든다.

## 지금까지 정한 것 (가이드 범위 확장, 2026-12-24)
- 가이드에 추가: 업종별 **홈페이지** 메뉴·섹션 구성, 업종별 **랜딩페이지** 섹션 구성, **컬러 조합**, **무료 웹폰트**
- 홈페이지와 랜딩페이지는 따로 정리한다 (목표·메뉴·섹션 순서 원리가 다름)
- 숏츠·SNS 요령은 **조건부**: `references\trends\`에 기록 → 접근성·근거·범용성·구현 기준으로 검증 → 통과한 것만 반영. Claude는 영상을 직접 볼 수 없어 제목·설명·자막 글과 사용자 요약으로 검증한다
- ~~업종은 3개(교육, 창업, B2B), 업종당 3~5곳으로 시작~~ → 같은 날 변경: 교육만 예시로, 나머지는 새 프로젝트가 생길 때

## 지금까지 정한 것 (6단계, 2026-12-24)
- 주 색상: **B안** 바꿀 수 있는 구조 (`--brand-*`). 기본 파랑 #2257db, 예시 green·purple
- 다크 모드: **B안** 나중에. 의미 이름(2층)만 쓰도록 해서 연결만 바꾸면 되게 준비
- 핵심 값: Pretendard, 본문 16/400/1.6, 버튼·입력 8px·카드 12px, 높이 32/40/48/56, 콘텐츠 1200px, 화면 폭 768/1024/1280 (모바일 우선), 섹션 간격 72/120
- 색상 규칙: 500단계 3:1 이상, 600단계 이상 4.5:1 이상 (`tools\check-contrast.js`로 검사)

## 지금까지 정한 것 (추가)
- 업종별 섹션 구성은 디자인 가이드 3층(패턴)으로 넣는다. 3개 사이트 분석과 1~2층 확정 뒤에 시작한다 (2026-12-24)
- 섹션 관찰 기록은 `references\sections\업종\`, 확정 기준은 `guide\patterns\`

## 변경 기록

### 2026-12-24 (GitHub Pages 준비)

- 첫 페이지 `showcase\start.html`, `tools\build-pages.js`(화면 파일만 `_site\`에 모음), 방법 `docs\github-pages.md`. 공개는 아직 하지 않음

### 2026-12-24 (이벤트 · 세미나 업종 v1.0, 6개 업종 완료)

- 관찰 5곳: 서울리빙디자인페어, 서울디자인페스티벌, 우아콘, FEConf, 서울국제도서전
- `event-homepage.md`·`-landing.md`, 가상 세미나 `showcase\seminar-landing.html`, `ink` 색 세트
- 히어로 `hero--type`·`--poster`·`--marquee`, 부품 `session-list`·`tickets`·`speakers`
- 남은 것: 접수·결제 흐름, 실제 휴대폰·Safari 확인

### 2026-12-24 (로컬매장 · F&B 업종 v1.0)

- 관찰 5곳: 성심당, 프릳츠, 선비꼬마김밥, 아파트멘터리, 집닥
- `local-fnb-homepage.md`·`-landing.md`, 가상 베이커리 `showcase\bakery-landing.html`, `wine` 색 세트
- 히어로 `hero--motion`·`--masonry`·`--store`, 부품 `menu-board`·`order`
- 남은 것: 작은 가게, 인테리어 랜딩 예시

### 2026-12-24 (의료 · 뷰티 · 웰니스 업종 v1.0)

- 관찰 5곳: 더힐피부과, 라피엘한의원, 아젤라힐, 어반베리어, 밀리레이어
- `medical-beauty-homepage.md`·`-landing.md`, 가상 클리닉 `showcase\clinic-landing.html`, `plum` 색 세트
- 히어로 `hero--booking`·`--mosaic`·`--person`
- 남은 것: 웰니스, 예약 화면 관찰

### 2026-12-24 (커머스 색, 업종별 배치)

- `references\trends\color-guide.md`(사용자 정리) 검토. `rust` 세트 추가, 업종별 팔레트 표를 `color-combinations.md`에
- 커머스 랜딩: 제품 고르기·크기 다른 칸·장면 모음으로 재배치. B2B 랜딩: 글·화면 번갈아 배치로 재구성(탭 제거)

### 2026-12-24 (커머스 · 사전예약 · 펀딩 업종 v1.0)

- 관찰 5곳(메인 화면): 29CM, 탬버린즈, 발뮤다, 콤미니, 칼로커트
- `commerce-homepage.md`, `commerce-landing.md`, 가상 사전예약 랜딩 `showcase\commerce-landing.html`
- 히어로 `hero--shelf`, `hero--countdown`, `hero--slide`. `components.js`에 `data-carousel`(자동 넘김 없음), `data-countdown`
- 남은 것: 사전예약·펀딩 페이지, 상품 상세·결제 화면 관찰

### 2026-12-24 (아이콘)

- `guide\foundations\icons.md`, `.icon`·`.icon-tile` 추가. B2B 랜딩의 섹션 제목, 탭, 카드에 적용

### 2026-12-24 (B2B 히어로 교체, 모션 용어 반영)

- B2B 히어로를 교육과 겹치지 않는 3안으로: `hero--bento`, `hero--paths`, `hero--expand`. 업종끼리 겹치지 않게 하기로 결정
- `references\trends\motion-terms.md`(사용자 정리)에서 골라 `motion.css`·`motion.js`에 추가: 탭 밑줄 이동, 막대 늘어나기, 스크롤 확장, 카드 떠오름(`data-cards="lift"`)

### 2026-12-24 (B2B · SaaS · 전문 서비스 업종 v1.0)

- 관찰 5곳: 채널톡, 모두싸인, 클로브, 세이프유, 아이코어 (`references\sections\b2b-saas\`)
- `guide\patterns\industries\b2b-saas-homepage.md`·`b2b-saas-landing.md`
- 가상 서비스 랜딩 `showcase\b2b-landing.html` (화면 그림 `b2b-app.svg`, 히어로 3안, 모바일 메뉴 7가지)
- 풀스크린 히어로에는 제품 화면 그림을 배경으로 쓰지 않음 (제목과 겹침)
- 남은 것: 컨설팅·세무사무소 같은 전문 서비스 관찰
### 2026-12-24 (모바일 메뉴 7가지)
- `guide\components\mobile-menu.css`·`.js`·`.md`: 슬라이드(기본), 풀스크린, 드롭다운, 아코디언, 드릴, 하단 탭바, 복합형
- 모바일에서 `page-nav`의 가로 스크롤 대신 사용. 교육 랜딩 예시에서 목록으로 골라 비교

### 2026-12-24 (예시 사진 자리와 무료 이미지 출처)
- `guide\foundations\images.md`: GDWEB 무료 이미지 조건 (사용대상만 상업 이용, 재배포 금지, 로그인 후 내려받기)
- 교육 랜딩 예시에 사진 자리 2곳. 파일은 `showcase\images\`에 직접 저장 (Git 제외, `README.md` 참고). 아직 사진은 넣지 않음

### 2026-12-24 (히어로 스타일 3가지)
- `sections.css`에 `hero--center`, `hero--full` 추가. 교육 랜딩 예시에서 버튼으로 비교
- 앞으로 업종 히어로는 3안으로 진행. 업종별 우선순위는 `guide\glossary\by-industry.md` (권장안)

### 2026-12-24 (용어 사전과 움직임 부품)
- `guide\glossary\`: 화면 이동·상단 메뉴, 첫 화면·레이아웃, 부품·창, 움직임(전환 12종 + UX in Motion 원칙 12), 업종별 추천 조합
- `guide\components\motion.css`·`motion.js`: 등장, 시차, 숫자, 진행 선, 현재 위치, 늦게 나타나는 띠. 교육 랜딩 예시에 적용 ("효과 켜짐" 버튼으로 비교)
- 용어 설명과 업종별 조합은 일반 원칙 (관찰 근거는 교육만)

### 2026-12-24 (교육 랜딩 적용 예시)
- `showcase\education-landing.html`: 가상 교육기관의 재직자 야간 과정. 랜딩 기준 v1.0 순서대로 만듦 (orange 세트)
- 만들며 보완: 페이지 안 고정 메뉴 `.page-nav`, 모바일 히어로 버튼이 폭을 채우지 않던 것 수정 (`sections.css`)

### 2026-12-24 (교육 업종 가이드 v1.0)
- 관찰 5곳 추가: `references\sections\education\` 07 서울디지털대 입학, 08 멋쟁이사자처럼, 09 Coursera, 10 리메인커리어, 11 매쓰플랫
- `guide\patterns\industries\education-homepage.md`, `education-landing.md` v1.0: 유형 4가지, 메뉴·섹션·하위 페이지·기능·디자인 스타일
- 남은 것: 학점은행제·자격증 과정 랜딩 관찰, 어린이·입시 교육, 다크 모드(어두운 결과물형에 필요)

### 2026-12-24 (섹션 목록·유형별 구성 추가)
- 사용자 제공 섹션 22개와 홈페이지 유형 9개를 반영: 섹션 문서 9 → 22종, `guide\patterns\page-types.md`, `sections.css` 배치 추가, 견본 `showcase\sections.html`
- 새로 쓴 섹션 문서는 참고 사이트 관찰 근거가 없는 일반 원칙 (문서에 표시). 유형별 구성은 원안 유지 + 검토 의견 별도
- 다음: 교육 업종 분석 (아래 v1.0에서 완료)

### 2026-12-24 (v1.1: 여러 프로젝트에 쓰기 위한 보완)
- 관리자 전용이던 알림·토스트·모달·탭·이동 경로·페이지 나누기를 `components.css`로 옮겨 홈페이지와 공통으로 씀 (관리자 화면은 전후 캡처 비교로 확인)
- 새 부품: 펼치기, 서랍(모바일 메뉴), 홈페이지 표, 파일 올리기. 동작 `components.js`(입력 검사 포함), 설명 `interactive.md`
- 섹션 9종 정의 + `sections.css`, 시작 화면 `guide\starter\landing.html` (추천 순서 3번의 시작 키트를 앞당김)
- 도구: `check-a11y.js`(axe-core 추가, `npm install` 필요), `new-project.js`
- 고친 것: 모바일에서 닫힌 관리자 메뉴에 Tab이 들어가던 문제, 정렬 표시(`aria-sort`) 위치, 색상 견본의 글자 대비
- 하지 않은 것: 다크 모드, 차트, 업종 분석 (기존 결정 유지). 실제 화면 낭독기 확인은 안 함

### 2026-12-24 (관리자 가이드 v1.0)
- 결정: 버튼·입력창 기본 **36px**, 사이드 메뉴 **흰색** (제안대로)
- `tokens.css`: `[data-app="admin"]` 관리자 값 (본문 14/1.5, 페이지 제목 22, 높이 36/32/40, 표 줄 44, 상단 바 56, 사이드 메뉴 240/64), `[data-density]` 촘촘 32·36 / 넉넉 40·52, 1024px 미만은 한 단계 크게. 의미 이름 `--danger-solid(-hover)` 추가
- `components.css`: 배지 `--warning`, `--info`, `badge__dot` 추가. **버그 수정**: `display`를 정한 요소(오류 메시지 등)에 `hidden`이 먹지 않던 문제
- `guide\admin\admin.css` 새로 만듦: 화면 틀(상단 바·사이드 메뉴 접기·모바일 덮개), 페이지 머리, 패널, 숫자 카드, 표 도구줄·일괄 처리·데이터 표·페이지 나누기, 빈 화면, 알림 배너, 토스트, 저장 막대, 모달(dialog), 탭, 설정 배치·스위치, 로그인·예외, 뼈대 화면
- 문서: `guide\admin\README.md`(쓰는 법, 홈페이지와 차이, 크기·촘촘함 표, 화면 틀, 규칙 12가지), `components.md`(부품 규칙), `patterns\screens.md`(화면 템플릿 7종)
- 견본 `showcase\admin.html`: 대시보드·목록·상세·빈 화면·설정·로그인·404, 줄 선택 → 일괄 처리, 촘촘함 바꾸기, 저장 막대, 토스트, 삭제 모달, 메뉴 접기, 브랜드 바꾸기
- Playwright 확인: 높이 촘촘 32 / 기본 36 / 넉넉 40 측정 일치, 일괄 처리·저장 막대 동작, 모바일 390px 가로 넘침 없음, 오류 없음
  - 확인 중 고친 것: 입력창이 38px로 커지던 문제(위아래 여백을 높이에서 계산), 로그인 오류 문구가 처음부터 보이던 문제(hidden), 접은 하위 메뉴가 안 숨던 문제

### 2026-12-24 (관리자 분석 3: Ant Design, 세 시스템 비교)
- `references\admin\03_antd\` 작성: meta, tokens.json, foundations, components, layout, notes
  - 출처: 디자인 원칙 문서 17개를 마크다운 원본(`문서주소.md`)으로 받아 읽음 + `antd` 6.7.4 원본 코드(seed·계산식·색·컴포넌트 토큰, Layout·Sider·message·notification·Form 기본값)
  - 핵심: 씨앗 값 계산(기본 높이 32 → 24/40/64), 글자 14/22(글자+8), 모서리 6/8/4, 간격 8의 배수, 상단 바 64·사이드 메뉴 200/80, message 위 가운데 3초, notification 오른쪽 위 4.5초, 양식 기본 레이블 왼쪽, 데이터 형식·예외 페이지 5종
  - 접근성 계산: 주 파랑 흰 글자 4.10, 입력창 테두리 1.41, 흐린 글자 3.36 → 그대로 쓰지 않음
- notes.md에 **세 관리자 시스템 비교와 결정 제안** (본문 14px, 기본 높이 36px, 표 3단계 36/44/52, 주 버튼 브랜드 색, 연회색 바탕 + 흰 카드, 레이블 위, 상단 바 56 흰색, 사이드 메뉴 240/64, 화면 템플릿 7종)

### 2026-12-24 (관리자 분석 2: IBM Carbon)
- `references\admin\02_carbon\` 작성: meta, tokens.json, foundations, components, layout, notes
  - 출처: Carbon 문서 15개(데이터 표, UI shell 상단 바·왼쪽 패널, 간격, 글자 세트, 버튼, 알림, 빈 화면, 양식, 로그인, 필터, 입력창, 상태 표시, 모달, 대시보드) + 공식 CSS `@carbon/styles` 1.122.0, 기본값은 `@carbon/react` 원본 코드(표 기본 lg)로 확인
  - 핵심: 업무용 글자 14px(홍보용 16px와 분리), 크기 6단계(24·32·40·48·64·80) 공유, 표 줄 5단계(기본 48), 버튼 기본 48·입력창 40, 모서리 0, 주 버튼 브랜드 파랑, 상단 바 48·사이드 메뉴 256(접으면 48), 화면 폭 672·1056·1312·1584(CSS 확인)
  - notes.md에 Polaris와 비교표 + 관리자 가이드 잠정 방향 (본문 14px, 주 버튼 브랜드 색, 모서리 8px 공유, 회색 바탕 + 흰 카드, 레이블 위)
- 겪은 문제: Git Bash가 `/components/...` 인자를 Windows 경로로 바꿈 → `MSYS_NO_PATHCONV=1`로 해결. 문서 페이지가 열리며 한 번 더 이동해 내용 읽기 실패 → 대기 후 재시도로 해결

### 2026-12-24 (가이드 쓰임 정리, 관리자 분석 1: Polaris)
- 결정 반영: 01~04는 연습용, 가이드는 새 프로젝트용 → 업종 분석은 미리 하지 않음. 교육 분석은 **방법 예시**로 표시 (`guide\patterns\README.md`에 업종 공통 원칙 10가지 정리), 계획 문서 수정, 메모리 기록
- `references\admin\01_polaris\` 작성: meta, tokens.json, foundations, components, layout, notes
  - 출처: Shopify 앱 디자인 지침 7개, 화면 템플릿 4종(홈·목록·상세·설정), 조합 부품, 컴포넌트 문서 + 공식 토큰 패키지 `@shopify/polaris-tokens` 9.4.2와 `@shopify/polaris` 13.9.5 CSS(unpkg)에서 실제 값
  - 핵심: 본문 13px/20, 버튼 28px(모바일 32), 4px 격자, 회색 바탕 + 흰 카드, 주 버튼 검정, 색은 상태에만, 입력창 테두리 #8a8a8a(3.45), 버튼 8px·카드 12px(490px 미만은 0)
  - 문서 견본은 다른 주소의 프레임이라 직접 측정이 안 돼서 공식 CSS로 확인
- `.gitignore`에 `references/admin/*/screenshots/` 추가 (Shopify 저작물 캡처)

### 2026-12-24 (교육 업종 분석 v0.1, 관리자 가이드 자리)
- 관리자 가이드 자리: `guide\admin\README.md`(차이점, 구조, 계획), `references\admin\README.md`. 결정: 공식 디자인 시스템(Polaris → Carbon → Ant Design) 분석이 기본, Figma 무료 템플릿은 화면 예시 보조 (업종 분석 뒤 진행)
- 도구 `tools\section-scan.js` 새로 만듦: 메뉴 구조, 섹션 순서(위치·배경·제목·버튼·카드·입력칸), 색·글꼴, 푸터 필수 정보, 전체·첫 화면·섹션별 캡처
  - 고친 것: `<section>` 없는 사이트는 큰 상자를 따라 들어가 섹션 층을 찾도록, `display: contents` 상자(높이 0) 건너뛰기
  - 한계: 포털형 홈페이지는 자동 섹션 탐지가 부정확 → 캡처를 직접 보고 기록
- 교육 업종 6곳 관찰 (`references\sections\education\`): 에듀윌, 휴넷, 해커스자격증, 내일배움캠프(메인), 휴넷평생교육원(학점은행제), 내일배움캠프 PM 과정(랜딩)
  - `01_ybedu-landing`이 학점은행제 성인 대상 랜딩이라 성인 교육 사이트 위주로 선택
- 정리: `guide\patterns\industries\education-homepage.md`(메뉴 구조 추천안, 메인 섹션 10단계, 하위 페이지, 색·글꼴 경향), `education-landing.md`(설득 흐름 13단계, 행동 버튼 위치, 신청 양식 기준, 01 프로젝트 적용 목록)
  - 랜딩은 완전한 랜딩 1곳 위주라 v0.1. 학점은행제·자격증 과정 랜딩 2곳을 더 보고 v1.0

### 2026-12-24 (컬러 조합)
- `guide\foundations\color-combinations.md` 작성: 색 역할 3가지(중립 60 / 브랜드 30 / 강조 5~10), 회색 온도 맞추기, 브랜드 세트 6가지(업종·분위기·강조색 짝), 배경 조합 패턴 4가지, 쓰는 법, 하지 말 것
- `tokens.css`
  - 색상표 추가: teal, rose, stone(따뜻한 회색) → 모두 대비 기준 통과
  - 브랜드 세트 구조: `--brand-*` + `--accent-*` + `--neutral-*`. 세트 6가지(blue 기본, green, purple, orange, teal, rose), orange·rose는 따뜻한 회색
  - 의미 이름이 `--color-grey-*` 대신 `--neutral-*`를 가리키도록 변경
  - 의미 이름 선택자를 `:root, [data-brand], [data-neutral]`로 바꿔 **섹션 하나에만 세트 적용 가능**하게 함
  - 의미 이름 추가: `--text-on-inverse(-subdued)`, `--border-strong-hover`, `--text-accent`, `--bg-accent-soft`, `--accent-solid`
- `base.css`: `.section--brand`(연한 브랜드 면), `[data-brand]` 글자색 / `components.css`: `.badge--accent`, `.text-accent`, 어두운 섹션 안 제목 색
- 가이드 코드에서 원재료 회색을 직접 쓰던 4곳을 의미 이름으로 교체 (규칙 1번 위반 정리)
- `tools\check-contrast.js`: 어두운 배경(900) 위 300 글자 대비 검사 추가
- `showcase\colors.html` 새로 만듦 (세트 6가지 미니 페이지 + 배경 패턴), `showcase\index.html` 브랜드 버튼 6개로 확장
- Playwright로 세트별 계산된 색 확인 (주 버튼, 강조, 회색, 어두운 띠), 견본 3개 페이지 모두 가로 넘침·오류 없음

### 2026-12-24 (무료 웹폰트)
- `guide\foundations\fonts.md` 작성: 13종 (본문 고딕 7, 제목용 3, 명조 3) + 영문 Inter, 추천 조합 6개, 쓰는 법, CDN 주소, 확인 출처
  - 라이선스: 각 글꼴의 공식 라이선스 파일 원문(GitHub, google/fonts)과 G마켓 공식 페이지로 확인. 모두 SIL OFL 1.1 (상업적 사용 가능)
- `showcase\fonts.html` 견본 페이지: Playwright로 13종 모두 불러오기 확인
  - 확인 중 고친 것: 따옴표가 든 글꼴 이름이 HTML style 속성과 부딪혀 글꼴이 적용되지 않던 문제
- `tokens.css`에 `--font-heading`, `--font-heading-weight` 추가, `base.css` 제목에 적용 (제목 글꼴만 바꿀 수 있게)

### 2026-12-24 (가이드 범위 확장 결정)
- `guide\patterns\industries\` 양식을 홈페이지용(`_template-homepage.md`: 사이트맵, 메인·하위 페이지, 색·글꼴 경향)과 랜딩용(`_template-landing.md`: 설득 흐름, 신청 양식)으로 나눔
- `guide\patterns\README.md`에 홈페이지·랜딩 차이표와 진행 순서 추가
- `references\sections\_template.md`에 메뉴 구조, 색·글꼴 기록 칸 추가
- `references\trends\` 생성: README(검증 기준·판정), tips.md(기록표)

### 2026-12-24 (6단계: 가이드 확정)
- 코드: `guide\tokens\tokens.css`(3층 토큰, 색상표 6종, 브랜드 교체 구조, 다크 모드 자리), `guide\tokens\base.css`(Pretendard, 기본 요소, 레이아웃·접근성 도우미), `guide\components\components.css`(버튼, 입력창, 카드·배지, 섹션 제목, 헤더, 푸터)
- 문서: `guide\README.md`(사용법, 핵심 값, 규칙 10가지), `guide\foundations\`(color, typography, spacing-layout, shape-elevation), `guide\components\`(button, input, card, section-heading, header-footer)
- 도구: `tools\check-contrast.js` (색상표 대비 검사, 현재 전부 통과)
- 쇼케이스: `showcase\index.html` (색상표·대비, 글자, 여백, 모서리, 그림자, 버튼, 입력창, 카드, 헤더·푸터, 브랜드 바꾸기 시연)
  - Playwright로 1440px·390px 화면 확인: 글꼴 로드됨, 가로 넘침 없음, 콘솔 오류 없음
  - 확인 중 고친 것: 카드 안 배지가 폭 전체로 늘어나던 문제, 메뉴로 이동 시 고정 헤더가 제목을 가리던 문제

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
