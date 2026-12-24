# 진행 기록

## 현재 단계
4단계(사이트 확정)를 마치고 5단계(사이트별 분석)를 진행 중입니다. 3곳 중 KRDS 세부 분석(10개 페이지)을 마쳤습니다.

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
1. 02 토스 세부 분석 (계획은 아래 변경 기록 참고, 사용자 확인 후 진행)
2. 03 Stripe 세부 분석
3. KRDS 결과를 F12로 직접 확인해 보기 (버튼 상태는 Force state로)

## 변경 기록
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
