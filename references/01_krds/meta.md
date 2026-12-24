# KRDS (대한민국 정부 디자인시스템)

| 항목 | 내용 |
|---|---|
| 주소 | https://www.krds.go.kr |
| 디자인 시스템 문서 | 사이트 전체가 문서 (디자인 스타일, 컴포넌트, 기본 패턴, 서비스 패턴) |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | 공공 기준이라 접근성(글자 크기, 색 대비, 키보드 사용)이 잘 정리되어 있음. 값을 정한 이유가 한글 문서로 공개되어 있어 초보자가 정답지를 보며 공부하기 좋음 |
| 원재료 | `raw-extract.json` (페이지 10개, CSS 변수 2,109개, 사용 빈도), `screenshots\` (Git 제외) |

## 분석한 페이지
| 이름 (캡처 파일) | 주소 | 정리한 곳 |
|---|---|---|
| home | https://www.krds.go.kr | layout.md 3-2, components.md |
| style_02 색상 | /html/site/style/style_02.html | foundations.md 1 |
| style_03 타이포그래피 | /html/site/style/style_03.html | foundations.md 2 |
| style_04 형태 | /html/site/style/style_04.html | foundations.md 3 |
| style_05 레이아웃 | /html/site/style/style_05.html | foundations.md 4, layout.md 1·2 |
| style_08 엘리베이션 | /html/site/style/style_08.html | foundations.md 5 |
| component_05_02 버튼 | /html/site/component/component_05_02.html | components.md 1 |
| component_09_03 텍스트 입력 필드 | /html/site/component/component_09_03.html | components.md 2 |
| component_02_03 헤더 | /html/site/component/component_02_03.html | layout.md 3-1 |
| component_02_04 푸터 | /html/site/component/component_02_04.html | layout.md 3-3 |

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값만 모은 표 (코드로 옮길 때) |
| `foundations.md` | 색상·글꼴·모서리·여백·그림자의 값과 **이유** |
| `components.md` | 버튼·입력창·카드·탭·모달 상세, 예시 코드 |
| `layout.md` | 격자, 화면 폭, 페이지 뼈대, 헤더·본문·푸터 구성 |
| `notes.md` | 배울 점, 가져올 것과 가져오지 않을 것 |

## 더 볼 만한 페이지 (아직 안 봄)
- 디자인 토큰 (style_07): 토큰 전체 목록과 이름 규칙
- 선명한 화면 모드 (style_09): 고대비 모드 설계
- 셀렉트, 체크박스, 라디오 버튼, 모달, 탭 컴포넌트
