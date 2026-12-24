# UIUX 디자인 레퍼런스

잘 만든 웹사이트의 디자인 시스템을 분석해서 나만의 디자인 가이드를 만드는 프로젝트입니다.

## 진행 상황

| 단계 | 내용 | 상태 |
|---|---|---|
| 1 | 폴더 구조 만들기 | ✅ 완료 |
| 2 | 도구 준비 (Playwright) | ✅ 완료 |
| 3 | 스킬 준비 (`extract-design-system`) | ✅ 완료 |
| 4 | 참고 사이트 고르기 (KRDS, 토스, Stripe) | ✅ 완료 |
| 5 | 사이트별 디자인 추출 (KRDS, 토스, Stripe) | ✅ 완료 |
| 6 | 하나의 가이드로 합치기 (`guide\`, `showcase\`) | ✅ 완료 |
| 6+ | 보강: 무료 웹폰트, 컬러 조합, 업종 분석 예시(교육) | ✅ 완료 |
| 6+ | 관리자(Admin) 가이드 (Polaris·Carbon·Ant Design 분석 → `guide\admin\`, `showcase\admin.html`) | ✅ 완료 |
| 7 | 새 프로젝트에 적용 (쇼케이스는 완료) | ⏳ 예정 |

> 01~04 프로젝트는 연습용입니다. 이 가이드는 앞으로 진행할 새 프로젝트에 적용합니다.

## 폴더

| 폴더 | 내용 |
|---|---|
| `references/` | 사이트별 분석 기록 |
| `guide/` | 최종 디자인 가이드 (foundations, components, patterns, tokens) |
| `showcase/` | 가이드를 눈으로 보는 페이지 |
| `tools/` | 자동 추출 스크립트 |
| `docs/` | 문서 |

## 문서
- **[디자인 가이드 사용법](guide/README.md)** ← 프로젝트에 적용할 때 먼저 읽기
- 쇼케이스: `showcase/index.html` (Live Server로 열기)
- [진행 기록](docs/progress.md)
- [새 컴퓨터 셋팅](docs/setup-guide.md)
- [디자인 추출 절차](docs/method.md)
- [참고 사이트 목록](docs/site-list.md)
