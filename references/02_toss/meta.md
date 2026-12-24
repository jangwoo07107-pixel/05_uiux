# 토스 (Toss)

| 항목 | 내용 |
|---|---|
| 주소 | https://toss.im (홈페이지), https://tossmini-docs.toss.im/tds-mobile/ (디자인 시스템 문서 TDS) |
| 디자인 시스템 문서 | **TDS Mobile**: 토스 앱 안의 미니 앱(앱인토스)을 만드는 개발자용 문서. 기초 항목은 색상·타이포그래피 2개뿐이고 나머지는 컴포넌트 |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | 국내 대표 서비스. 모바일 중심, 한글 글꼴과 넉넉한 여백, 단순한 버튼. KRDS(공공)와 대비되는 "브랜드 서비스" 기준 |
| 원재료 | `raw-extract.json` (페이지 9개), `screenshots\` (Git 제외) |

## 두 종류의 토스를 함께 봤습니다
| 구분 | 무엇 | 특징 |
|---|---|---|
| **TDS** (문서) | 앱 화면용 부품 규칙 | 모바일 앱 기준. 버튼·입력창 크기, 색상표, 글자 단계 |
| **toss.im** (홈페이지) | 회사·브랜드 소개 웹사이트 | PC 웹 기준. 큰 글자, 아주 넓은 여백, 영상·사진 중심 |

둘은 같은 회사지만 목적이 다릅니다. **웹 랜딩 페이지는 toss.im**, **앱 같은 화면(신청 양식, 마이페이지)은 TDS**를 참고합니다.

## 분석한 페이지
| 이름 (캡처 파일) | 주소 | 정리한 곳 |
|---|---|---|
| home | https://toss.im | layout.md 3, foundations.md (웹 실측) |
| company | https://toss.im/company | layout.md 1·3, foundations.md 4 |
| jobs | https://toss.im/career/jobs | foundations.md (웹 실측) |
| colors | TDS /foundation/colors/ | foundations.md 1 |
| typography | TDS /foundation/typography/ | foundations.md 2 |
| button | TDS /components/button/ | components.md 1 |
| text-button | TDS /components/text-button/ | components.md 2 |
| text-field | TDS /components/TextField/text-field/ | components.md 3 |
| top | TDS /components/top/ | components.md 4 |

추가 캡처: `home_view_0.png`, `home_view_900.png`, `home_view_2700.png` (첫 화면 구간별). 홈 전체 캡처는 스크롤 애니메이션 때문에 길이가 5만 px라서 보기 어렵습니다.

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값만 모은 표 |
| `foundations.md` | 색상·글꼴·모서리·여백·그림자와 이유 |
| `components.md` | 버튼·텍스트 버튼·입력창·상단 영역 |
| `layout.md` | 격자, 헤더·본문·푸터 구성 |
| `notes.md` | 배울 점, **KRDS와 비교표** |
