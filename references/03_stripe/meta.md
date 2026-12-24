# Stripe

| 항목 | 내용 |
|---|---|
| 주소 | https://stripe.com |
| 디자인 시스템 문서 | **공개 문서 없음.** 대신 CSS 변수 이름(`--hds-…`)에 체계가 그대로 드러나 있어 구조를 읽을 수 있음. 대시보드(로그인 화면)는 별도 디자인 시스템(Sail) 사용 |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | 해외 랜딩 페이지의 교과서. 섹션 구성, 큰 문장형 제목, 그라데이션, 옅은 그림자. 문서가 없어 스스로 찾아내는 연습 |
| 원재료 | `raw-extract.json` (페이지 8개, 첫 화면 CSS 변수 974개), `screenshots\` (Git 제외) |

## 분석한 페이지
| 이름 (캡처 파일) | 주소 | 정리한 곳 |
|---|---|---|
| home | https://stripe.com | 전부 (토큰 대부분이 여기서 나옴) |
| pricing | /pricing | layout.md 3-2, components.md |
| payments | /payments | layout.md |
| customers | /customers | layout.md |
| sales | /contact/sales | components.md 2 (입력창, 셀렉트) |
| about | /about | 참고 (제목 측정 안 됨: 화면이 늦게 그려지는 방식) |
| login | https://dashboard.stripe.com/login | components.md 2-4 (대시보드 입력창 비교) |
| docs_home | https://docs.stripe.com | 참고 |

추가 캡처: `home_view_0.png`, `home_view_900.png`, `home_view_3300.png` (첫 화면 구간별)

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값만 모은 표 |
| `foundations.md` | 색상·글꼴·모서리·여백·그림자와 이유 |
| `components.md` | 버튼·입력창·카드 |
| `layout.md` | 격자, 헤더·본문·푸터, 섹션 구성 |
| `notes.md` | 배울 점, **3개 사이트 비교와 결정** |

## 이번 분석 중 고친 것
- 추출 스크립트: `stripe.com`과 `docs.stripe.com`이 둘 다 `home`이라는 이름을 받아 캡처가 덮어써지는 문제가 있었습니다. 이름이 겹치면 하위 도메인을 앞에 붙이도록(`docs_home`) 고쳤습니다.
