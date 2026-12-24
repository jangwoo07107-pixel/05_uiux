# Shopify Polaris (관리자 디자인 시스템)

| 항목 | 내용 |
|---|---|
| 주소 | 디자인 지침 https://shopify.dev/docs/apps/design · 컴포넌트·패턴 https://shopify.dev/docs/api/app-home/latest |
| 무엇 | Shopify 관리자(쇼핑몰 운영자용 화면)와 그 안에 들어가는 앱을 만드는 디자인 시스템 |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | **관리자 화면 전용**으로 만든 공개 디자인 시스템. 목록·상세·설정 같은 화면 템플릿과 사용 규칙이 문서로 정리되어 있음 |
| 값의 출처 | 공식 토큰 패키지 `@shopify/polaris-tokens` 9.4.2 (`dist/css/styles.css`), 컴포넌트 CSS `@shopify/polaris` 13.9.5 — unpkg에서 내려받아 읽음 |
| 원재료 | 문서 본문은 스크래치 폴더에서 읽고 요약만 저장. 캡처 `screenshots\` (Git 제외, Shopify 저작물) |

## 참고한 페이지
| 분류 | 페이지 | 정리한 곳 |
|---|---|---|
| 디자인 지침 | 앱 구조(app-structure), 레이아웃(layout), 메뉴(navigation), 메시지·피드백(alerts), 앱 홈·온보딩, 양식·저장(forms), 시각 디자인(visual-design) | foundations.md, layout.md |
| 화면 템플릿 | 홈(homepage), 목록(resource-index), 상세(details), 설정(settings) | layout.md |
| 조합 부품 | 목록 표(index-table), 숫자 카드(metrics-card), 설정 안내(setup-guide) | components.md |
| 컴포넌트 | 표(table), 빈 화면(empty-state), 배지(badge), 배너(banner), 모달(modal), 숫자 카드(metric-card), 페이지(page) | components.md |

## 주의: Polaris는 "Shopify 안에 들어가는 앱"용입니다
- Polaris 앱은 **Shopify가 이미 그려 둔 사이드 메뉴와 상단 바 안에** 들어갑니다. 그래서 문서에 "사이드 메뉴·상단 바를 앱 안에 다시 만들지 말라"는 규칙이 있습니다.
- 우리 관리자 화면은 **독립된 사이트**라서 사이드 메뉴와 상단 바를 직접 만들어야 합니다. 이 부분은 Shopify 관리자 자체의 모양(사이드 메뉴 240px, 상단 바 56px)을 참고합니다.

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값 (색, 글자, 간격, 모서리, 그림자, 크기, 화면 폭) |
| `foundations.md` | 관리자 화면의 기초 원칙: 밀도, 색 역할, 글자 |
| `components.md` | 버튼, 입력창, 배지, 배너, 알림(toast), 표, 빈 화면, 모달, 숫자 카드 |
| `layout.md` | 화면 구조, 화면 템플릿 4종 (홈, 목록, 상세, 설정) |
| `notes.md` | 배울 점, 우리 가이드와 다른 점, Carbon·Ant Design에서 확인할 질문 |
