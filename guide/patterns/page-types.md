# 홈페이지 유형별 섹션 구성

> 출처: 사용자 제공 (2026-12-24). 참고 사이트 관찰로 검증한 것은 아닙니다. 출발점으로 쓰고 프로젝트에 맞게 조정합니다.
> 섹션 설명은 `sections\`. **헤더(로고·메뉴)와 푸터는 모든 유형에 공통**이라 순서에서 뺐습니다 (`..\components\header-footer.md`).

## 기본 구성
| 유형 | 섹션 순서 | 업종 분류 |
|---|---|---|
| 기업 홈페이지 | Hero → About → Services → Portfolio → Partners → Contact | B2B·SaaS·전문 서비스 |
| 브랜드 홈페이지 | Hero → Brand Story → Products → Benefits → Gallery → CTA | 커머스 |
| 건축 홈페이지 | Hero → Philosophy → Projects → Services → Process → Contact | 로컬 매장·인테리어 |
| 쇼핑몰 | Hero → Category → Best Products → Promotion → Reviews → CTA | 커머스 |
| 축제·행사 | Hero → Event About → Schedule → Programs → Location → FAQ | 이벤트·세미나·전시 |
| 교육 플랫폼 | Hero → Courses → Features → Curriculum → Reviews → Pricing | 교육·강의·코칭 |
| SaaS 서비스 | Hero → Features → How it works → Benefits → Pricing → FAQ → CTA | B2B·SaaS |
| 개인 포트폴리오 | Hero → About → Skills → Projects → Experience → Contact | (해당 없음) |
| 병원·의료기관 | Hero → Services → Medical Team → Facilities → Reservation → Location | 의료·뷰티·웰니스 |

## 섹션 이름 대응
| 위 이름 | 섹션 문서 |
|---|---|
| Brand Story, Philosophy, Event About | `about` |
| Courses | `services` |
| Category, Best Products, Promotion | `products` |
| Reviews | `testimonial` |
| How it works | `process` |
| Projects, Skills, Experience | `portfolio` |
| Programs, Schedule | `schedule` |
| Medical Team | `team` |
| Facilities | `gallery` |
| Reservation, Contact | `contact` |

## 검토 의견: 더하면 좋은 것
기본 구성은 그대로 두고, 프로젝트에서 판단합니다.
| 유형 | 더할 섹션 | 이유 |
|---|---|---|
| 교육 플랫폼 | Team(강사) → … → FAQ → CTA | 누가 가르치는지와 신청 버튼이 빠져 있음. 자세한 기준은 `industries\education-*.md`가 우선 |
| 축제·행사 | CTA(신청·예매) | 행동 버튼이 없음. 히어로에도 날짜·장소를 함께 |
| 병원·의료기관 | FAQ | 예약 전 궁금증. 아래 주의 참고 |
| 기업·건축 | Statistics | 실적 자료가 있을 때만 |
| 쇼핑몰 | (푸터) 배송·교환·환불 안내 | 구매 전에 확인할 수 있어야 함 |

## 업종별 주의 (실제 서비스 전에 법령 확인)
- **병원·의료**: 의료 광고는 규제가 있습니다. 특히 환자의 치료 경험담을 후기로 쓰는 것은 제한될 수 있습니다. 예약 양식의 증상 등 건강 정보는 민감정보라 별도 동의가 필요할 수 있습니다.
- **커머스·펀딩**: 사업자 정보, 환불 조건, 예약 판매의 발송 예정일을 표시합니다.
- **교육**: 합격률·순위 같은 수치에는 근거를 붙입니다.
