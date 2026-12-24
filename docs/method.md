# 디자인 시스템 추출 절차

사이트 하나를 분석할 때 매번 이 순서를 따릅니다. 순서가 같아야 사이트끼리 비교할 수 있습니다.

## 0. 준비
```cmd
cd /d D:\MyStudio\01_Projects\05_uiux\references
xcopy _template 01_사이트이름 /e /i
```
`meta.md`에 주소, 날짜, 고른 이유를 적습니다.

## 1. 수집
- PC 화면(1440px)과 모바일 화면(390px)을 캡처합니다.
- 주요 페이지 3~5개(첫 화면, 목록, 상세, 로그인 등)를 대상으로 합니다.
- 캡처는 `screenshots\`에 `페이지_화면폭.png` 이름으로 저장합니다 (예: `home_1440.png`).

## 2. 기초 값 (foundations) → `tokens.json`
| 항목 | 확인할 것 | F12에서 보는 곳 |
|---|---|---|
| 색상 | 주 색상, 보조 색상, 배경, 글자, 테두리, 성공·경고·오류 | Elements → Styles / Computed |
| 글꼴 | 글꼴 이름, 제목·본문 크기, 굵기, 줄간격 | Computed → font-* |
| 간격 | 자주 나오는 여백 값이 4px나 8px 배수인지 | Computed → margin, padding, gap |
| 둥근 모서리 | 버튼, 카드, 입력창 | border-radius |
| 그림자 | 카드, 메뉴, 모달 | box-shadow |
| 화면 폭 기준 | 레이아웃이 바뀌는 폭 | 창 크기를 줄여 보거나 @media 검색 |

팁: 사이트가 CSS 변수(`--color-primary` 같은 이름)를 쓰면 `:root`나 `html` 요소의 Styles에 모여 있어서 한 번에 볼 수 있습니다.

## 3. 컴포넌트 → `components.md`
버튼, 입력창, 카드, 상단 메뉴, 모달, 탭을 대상으로 다음을 적습니다.
- 종류 (주 버튼, 보조 버튼, 텍스트 버튼 등)
- 크기 (높이, 좌우 여백)
- 상태 (평소, 마우스 올림, 누름, 비활성, 포커스). F12에서 요소를 우클릭하고 **Force state**로 확인합니다.

## 3-1. 세부 분석 → `foundations.md`, `layout.md`
첫 화면을 본 다음, 주제별 페이지를 추가로 봅니다. 색상, 타이포그래피, 모서리, 레이아웃·여백, 그림자, 버튼, 입력창, 헤더, 푸터 페이지입니다.
- `foundations.md`: 값과 **그 값을 고른 이유** (예: "본문 17px. 글꼴이 작아 보여서 1px 키움")
- `layout.md`: 화면 폭별 격자, 콘텐츠 최대 폭, 헤더·본문·푸터 구성
- 예시: `references\01_krds\`

## 4. 정리 → `notes.md`
- 이 사이트에서 배울 점 3가지
- 내 가이드에 가져올 것과 가져오지 않을 것

## 업종별 섹션 분석 (별도 작업, 3개 사이트 분석 뒤)
디자인 시스템 분석과는 방법이 다릅니다. 업종마다 3~5곳을 **넓게** 봅니다.
1. 업종을 정하고 사이트 3~5곳을 고릅니다 (`guide\patterns\README.md`의 업종 목록).
2. 사이트마다 `tools\section-scan.js`로 캡처와 자동 분석을 한 뒤, `references\sections\업종\번호_이름.md`에 메뉴·섹션 순서·구성요소·색·글꼴을 적습니다 (`_template.md`).
   ```cmd
   node tools\section-scan.js references\sections\education 01_eduwill https://www.eduwill.net
   ```
   - 랜딩처럼 섹션이 나뉜 페이지는 자동 분석이 잘 맞습니다. 포털형 홈페이지는 자동 섹션 탐지가 부정확하니 **캡처를 직접 보고** 기록합니다.
   - 모바일 고정 버튼(하단 신청 띠 등)은 따로 확인합니다.
3. 같은 업종 사이트들을 비교해 `guide\patterns\industries\업종.md`에 추천 순서를 정합니다.
4. 여러 업종에 공통인 섹션은 `guide\patterns\sections\섹션.md`로 정의합니다.

## 주의
- 값과 원리만 기록합니다. 로고·이미지·글꼴 파일은 저장하지 않습니다.
