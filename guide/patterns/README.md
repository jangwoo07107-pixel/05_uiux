# 패턴 (3층): 섹션과 업종별 페이지 구성

디자인 가이드의 3층입니다. 1층(기초: 색상·글꼴·여백)과 2층(컴포넌트: 버튼·카드·입력창)을 조합해서 **페이지의 섹션**을 만드는 기준을 정합니다.

```
3층 패턴      히어로, 후기, 가격표, FAQ …  ← 이 폴더
2층 컴포넌트  버튼, 카드, 입력창 …         ← guide\components\
1층 기초      색상, 글꼴, 여백 …           ← guide\foundations\
```

## 폴더
| 폴더 | 내용 | 양식 |
|---|---|---|
| `sections\` | 섹션 하나씩 정의 (예: `hero.md`, `testimonial.md`) | `sections\_template.md` |
| `industries\` | 업종별 **홈페이지**(메뉴 구조 + 메인·하위 페이지 섹션)와 **랜딩페이지**(한 페이지 설득 흐름)를 따로 정리 (예: `education-homepage.md`, `education-landing.md`) | `industries\_template-homepage.md`, `industries\_template-landing.md` |

### 홈페이지와 랜딩페이지의 차이
| | 홈페이지 | 랜딩페이지 |
|---|---|---|
| 페이지 | 여러 개 | 한 개 |
| 메뉴 | 있음 (핵심은 메뉴 구조) | 없거나 최소 |
| 목표 | 여러 가지 (알아보기, 비교, 문의, 로그인) | **하나** (신청, 상담, 구매) |
| 방문 경로 | 검색, 직접 입력 | 광고, SNS, 문자 링크 |
| 섹션 순서 원리 | 많이 찾는 정보 순 | 설득 흐름 순 (관심 → 신뢰 → 확신 → 행동) |

관찰 기록(원재료)은 `references\sections\`에 따로 둡니다. references는 "본 것", guide는 "정한 것"입니다.

## 섹션 목록 (기본 이름)
파일 이름은 영문, 문서 안에서는 한글을 같이 씁니다.

| 파일 이름 | 섹션 | 하는 일 |
|---|---|---|
| `..\components\header-footer.md` | 헤더·내비게이션 (Header, Navigation) | 로고, 메뉴, 서브 메뉴, 로그인 |
| `hero` | 메인 비주얼 (Hero) | 무엇을 하는 곳인지 3초 안에 전달하고 행동 유도 |
| `about` | 소개 (About) | 기업·브랜드·서비스 소개 |
| `problem` | 문제 제기 | 방문자의 고민 공감 |
| `feature` | 핵심 특징 (Features) | 주요 기능, 차별화 요소 |
| `services` | 서비스·과정 (Services) | 제공 서비스, 사업 영역 |
| `products` | 제품 (Products) | 제품 목록, 분류, 기획전 |
| `benefits` | 고객 혜택 (Benefits) | 이용 가치 |
| `portfolio` | 포트폴리오 (Portfolio) | 프로젝트, 작업 사례 |
| `process` | 진행 과정 (Process) | 이용·작업 절차 |
| `curriculum` | 커리큘럼 | 배우는 순서 |
| `schedule` | 일정·프로그램 | 행사 시간표 |
| `trust` | 신뢰 근거 · 성과 지표 (Statistics) | 실적, 고객 수, 성과 수치 |
| `testimonial` | 고객 후기 (Testimonials) | 실제 이용자 평가 |
| `partners` | 파트너 (Partners) | 협력사·고객사 |
| `team` | 구성원 (Team) | 팀원, 전문가, 강사 |
| `pricing` | 가격 안내 (Pricing) | 요금제, 상품 비교 |
| `gallery` | 갤러리 (Gallery) | 사진·영상, 시설 |
| `news` | 뉴스·블로그 (News, Blog) | 공지, 정보 콘텐츠 |
| `faq` | 자주 묻는 질문 (FAQ) | 마지막 망설임 해소 |
| `cta` | 행동 유도 (CTA) | 상담·구매·신청 버튼 |
| `contact` | 문의 (Contact) | 연락처, 문의·예약 양식 |
| `location` | 오시는 길 | 주소, 지도, 운영 시간 |
| `..\components\header-footer.md` | 푸터 (Footer) | 회사 정보, 약관, SNS |

홈페이지 유형별로 어떤 순서로 쓰는지는 `page-types.md`에 있습니다.

## 업종 분석 방식 (2026-12-24 변경)
**미리 여러 업종을 분석하지 않고, 실제 프로젝트가 생기면 그 업종만 분석합니다.**
가이드는 앞으로 진행할 새 프로젝트에 쓰기 위한 것이고, 업종은 그때 정해지기 때문입니다.

| 업종 분류 (2026-12-24 확정) | 파일 | 상태 |
|---|---|---|
| B2B · SaaS · 전문 서비스 | `industries\b2b-saas-homepage.md`, `b2b-saas-landing.md` | **v1.0** (SaaS·기술 제품. 사람이 해 주는 전문 서비스는 미관찰) |
| 커머스 · 신제품 사전예약 · 펀딩 | `industries\commerce-homepage.md`, `commerce-landing.md` | **v1.0** (자사몰 메인 관찰. 사전예약·펀딩 페이지는 미관찰) |
| 의료 · 뷰티 · 웰니스 | `industries\medical-beauty-homepage.md`, `medical-beauty-landing.md` | **v1.0** (의원·뷰티 메인 관찰. 웰니스·예약 화면 미관찰) |
| 교육 · 강의 · 코칭 | `industries\education-homepage.md`, `education-landing.md` | **v1.0** (성인 교육, 랜딩은 직무·취업 과정 중심) |
| 로컬매장 · 인테리어 · F&B | `industries\local-fnb-homepage.md`, `local-fnb-landing.md` | **v1.0** (메인 관찰. 작은 가게·예약 흐름 미관찰) |
| 이벤트 · 세미나 · 전시 | `industries\event-homepage.md`, `event-landing.md` | **v1.0** (메인 관찰. 접수·결제 미관찰) |

새 업종을 분석할 때
1. 3~5곳을 고르고 `tools\section-scan.js`로 분석 (`docs\method.md` "업종별 섹션 분석")
2. 사이트마다 `references\sections\업종\번호_이름.md` 기록 (메뉴, 섹션, 색, 글꼴을 한 번에)
3. 교육 예시와 같은 형식으로 `industries\` 두 파일 작성

## 업종별 본문 배치 (2026-12-24)
랜딩은 히어로뿐 아니라 **본문 배치도 업종마다 다르게** 만듭니다. 다른 업종 예시를 복제해 시작하지 않습니다.

| 업종 | 방문자가 하는 일 | 배치 | 부품 |
|---|---|---|---|
| 교육 | 조건 확인 후 상담 | 요약 → 커리큘럼 → 강사 → 일정 | `accordion`, `timeline` |
| B2B | 검토하고 설득 | 글·화면 번갈아 → 사례·비교 → 요금 | `rows`, `sidehead` |
| 커머스 | 보고 고름 | 제품 고르기 → 크기 다른 특징 칸 → 장면 모음 | `picker`, `bento`, `gallery` |
| 의료·뷰티 | 고민을 확인하고 예약 | 고민 탭 → 비용 표 → 의료진 → 절차 → 시간·위치 | `tabs`, `people`, `timeline` |
| 로컬·F&B | 메뉴 보고 방문·주문 | 메뉴판+주문 요약 → 공간 → 시간·위치 | `menu-board`, `order` |
| 이벤트·세미나 | 일정 확인 후 신청 | 분야별 시간표 → 연사 → 참가권 → 길 | `session-list`, `tickets` |

## 업종과 상관없이 쓸 수 있는 원칙 (교육 분석에서 발견)
`sections\` 문서의 근거가 된 관찰입니다.

| 원칙 | 들어갈 섹션 | 관찰 |
|---|---|---|
| 첫 화면에 결정 정보를 모은 **요약 카드** (기간, 대상, 비용, 마감) | `hero` | 내일배움캠프 PM 과정 |
| 화면 아래 **고정 신청 띠** (PC·모바일) | `cta` | 내일배움캠프 PM 과정 |
| 방문자의 **걱정을 질문 형태로** + 질문마다 숫자 근거 | `trust` | 휴넷평생교육원, 내일배움캠프 |
| FAQ는 **마지막 CTA 뒤** (신청 직전 확인) | `faq` | 내일배움캠프 PM 과정 |
| 숫자 주장("1위", "99%")에는 **출처 각주** | `trust` | 에듀윌 |
| 신청 양식은 **3~5개 항목, 회원가입 없이** | `contact` | 휴넷평생교육원 |
| 상담 수단(전화·메신저·예약)을 **한 띠에 모으기** | `contact` | 에듀윌 |
| 아직 결정 못 한 사람을 위한 **보조 행동** (알림 받기, 무료 자료) | `cta` | 내일배움캠프, 해커스 |
| 긴 랜딩(10개 섹션 이상)에는 **페이지 안 탭 메뉴** | (레이아웃) | 내일배움캠프 PM 과정 |
| 실제 마감일이 아니면 카운트다운·"마감 임박"을 쓰지 않기 | `cta` | (규칙) |

## 진행 순서 (2026-12-24 결정)
> 2026-12-24: 업종과 상관없는 섹션 22종은 `sections\`에 정리했습니다 (코드 `sections.css`, 예시 `..\starter\landing.html`).

1. ~~1층 보강: 무료 웹폰트, 컬러 조합~~ (완료)
2. ~~업종 분석 예시: 교육~~ (v1.0 완료)
3. 새 프로젝트가 생기면: 그 업종 분석 (섹션 정의는 완료)
4. 상시: 숏츠·SNS 요령 기록과 검증 (`references\trends\`), 통과한 것만 반영
