# 진행 기록

## 현재 단계
1단계(폴더 구조), 2단계(도구 설치), 3단계(프로젝트 스킬)까지 마쳤습니다.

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
1. Git 시작 (`git init`) 및 첫 커밋
2. 참고 사이트 첫 3곳 확정 (후보: 토스, KRDS, Stripe)
3. 첫 사이트를 스킬로 분석하고, F12로 직접 결과를 확인하며 원리 익히기

## 변경 기록
### 2026-12-24 (스킬)
- 프로젝트 스킬 `extract-design-system` 생성
  - `extract.js`: PC 1440px·모바일 390px 캡처, 색상·글꼴·간격·모서리·그림자 사용 빈도, 버튼·입력창·제목 견본, CSS 변수, @media 화면 폭 기준을 `raw-extract.json`으로 저장
  - 시험 실행: KRDS 첫 화면에서 정상 동작 확인 (글꼴 Pretendard GOV, 본문 17px, CSS 변수 2,109개, 기준 폭 767px·1023px). 시험 결과는 임시 폴더에만 저장함

### 2026-12-24
- 폴더 구조 생성: docs, references(_template 포함), guide(foundations/components/patterns/tokens), showcase, tools
- 문서 생성: CLAUDE.md, README.md, .gitignore, docs 4종
- Playwright 1.66.1 및 Chromium 설치 확인 (사용자가 직접 설치)
