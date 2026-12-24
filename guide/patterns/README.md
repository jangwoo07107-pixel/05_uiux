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
| `hero` | 히어로 (첫 화면) | 무엇을 하는 곳인지 3초 안에 전달하고 행동 유도 |
| `trust` | 신뢰 요소 | 제휴 로고, 숫자 실적, 수상, 언론 보도 |
| `problem` | 문제 제기 | 방문자의 고민 공감 |
| `feature` | 특징·해결 | 제공하는 것과 장점 |
| `process` | 진행 과정 | 신청부터 완료까지 단계 |
| `curriculum` | 커리큘럼·프로그램 | 교육 업종: 과정 구성 |
| `team` | 강사·팀 소개 | 누가 하는지 |
| `testimonial` | 후기 | 실제 이용자 목소리 |
| `pricing` | 가격·요금제 | 선택지 비교 |
| `faq` | 자주 묻는 질문 | 마지막 망설임 해소 |
| `cta` | 마지막 행동 유도 | 신청·문의 버튼 띠 |
| `contact` | 문의 양식 | 이름, 연락처, 내용 |
| `footer` | 푸터 | 연락처, 정책 링크 |

## 업종 목록 (분석 순서)
01~04 프로젝트와 맞춘 순서입니다.

| 순서 | 업종 | 파일 | 연결된 프로젝트 |
|---|---|---|---|
| 1 | 교육 (강의·학원·온라인 교육) | `education-homepage.md`, `education-landing.md` | 01_ybedu-landing |
| 2 | 창업·컨설팅 | `startup-homepage.md`, `startup-landing.md` | 03_changup4u-site |
| 3 | B2B·파트너 모집 | `b2b-homepage.md`, `b2b-landing.md` | 02_ybpartner-site |
| 4 | (필요하면 추가) | | |

업종마다 3~5곳을 보고, 사이트를 볼 때 **메뉴 구조, 섹션, 색 조합, 글꼴을 한 번에** 기록합니다.

## 진행 시점과 순서 (2026-12-24 결정)
1. 1층 보강: 무료 웹폰트(`guide\foundations\fonts.md`) → 컬러 조합(`guide\foundations\color-combinations.md`)
2. 업종 분석: 교육 → 창업 → B2B (업종마다 홈페이지 + 랜딩)
3. 상시: 숏츠·SNS 요령 기록과 검증 (`references\trends\`), 통과한 것만 반영
