# 진행 기록

## 현재 단계
1단계(폴더 구조)와 2단계(도구 설치)까지 마쳤습니다.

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

## 다음 할 일
1. Git 시작 (`git init`) 및 첫 커밋
2. 참고 사이트 첫 3곳 확정 (후보: 토스, KRDS, Stripe)
3. 첫 사이트 1곳을 F12로 직접 분석해 보기 (`method.md` 순서대로)
4. 그 경험을 바탕으로 프로젝트 스킬 `extract-design-system` 만들기

## 변경 기록
### 2026-12-24
- 폴더 구조 생성: docs, references(_template 포함), guide(foundations/components/patterns/tokens), showcase, tools
- 문서 생성: CLAUDE.md, README.md, .gitignore, docs 4종
- Playwright 1.66.1 및 Chromium 설치 확인 (사용자가 직접 설치)
