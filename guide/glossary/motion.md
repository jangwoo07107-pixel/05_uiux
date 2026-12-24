# 움직임 (Motion)

## 화면 전환 효과
| 이름 | 모양 | 어울리는 곳 | 웹에서 |
|---|---|---|---|
| Fade | 서서히 나타남·사라짐 | 어디든 (가장 안전) | 쉬움 |
| Slide | 옆·위에서 미끄러져 들어옴 | 서랍, 등장 | 쉬움 |
| Push | 새 화면이 옛 화면을 밀어냄 | 앱의 다음 단계 | 보통 |
| Zoom | 커지며 들어옴 | 사진 크게 보기 | 쉬움 |
| Dissolve | 두 화면이 겹치며 바뀜 | 사진 슬라이드 | 쉬움 |
| Wipe | 경계선이 지나가며 바뀜 | 발표형·브랜드 | 보통 (clip-path) |
| Circle reveal | 원이 퍼지며 열림 | 누른 지점에서 열기 | 보통 (clip-path) |
| Flip | 카드 뒤집기 | 앞뒤 정보, 학습 카드 | 보통. 뒤쪽 내용 접근 주의 |
| Cube | 정육면체 회전 | 행사·놀이 | 어지러움. 업무 화면에 비추천 |
| Shared element | 목록의 그림이 상세로 이어짐 | 상품·포트폴리오 | View Transitions (지원 브라우저 확인) |
| Bottom sheet | 아래에서 올라옴 | 모바일 선택 | 쉬움 |
| Morph | 모양이 다른 모양으로 변함 | 버튼 → 창 | 어려움 |

## UX 움직임 원칙 12 (UI in Motion)
출처: Issara Willenskomer, [Creating Usability with Motion: The UX in Motion Manifesto](https://uxmag.com/articles/creating-usability-with-motion-the-ux-in-motion-manifesto). 이름은 출처를 따랐고, 설명은 짧게 풀어 쓴 것입니다.

| 원칙 | 한 줄 뜻 | 예 |
|---|---|---|
| Easing | 천천히 시작·끝나는 자연스러운 속도 | 모든 전환 |
| Offset & Delay | 시간차를 두어 순서를 알림 | 카드가 차례로 등장 |
| Parenting | 하나의 움직임에 다른 것이 연결 | 스크롤에 따라 진행 선이 참 |
| Transformation | 모양이 바뀌며 상태를 이어 줌 | 버튼 → 완료 표시 |
| Value change | 숫자·값이 변하는 것을 보여 줌 | 실적 숫자 올라가기 |
| Masking | 가리는 틀로 일부만 보이다 열림 | 그림 열리기 |
| Overlay | 겹쳐 놓아 앞뒤 관계를 만듦 | 창, 시트 |
| Cloning | 하나에서 새것이 갈라져 나옴 | 버튼에서 메뉴 펼침 |
| Obscuration | 뒤를 흐리거나 어둡게 | 창 뒤 배경 |
| Parallax | 층마다 다른 속도 | 배경 느리게 |
| Dimensionality | 접힘·뒤집힘의 입체감 | 카드 뒤집기 |
| Dolly & Zoom | 다가가거나 확대해 이동 | 목록 → 상세 |

## 스크롤·반응 효과
| 이름 | 뜻 | 가이드 (`motion.css`, `motion.js`) |
|---|---|---|
| 스크롤 등장 (Scroll reveal) | 화면에 들어올 때 나타남 | `data-reveal` |
| 시차 등장 (Stagger) | 여러 개가 차례로 | `data-reveal="stagger"` |
| 첫 화면 등장 (Entrance) | 열 때 한 번 | `data-enter` |
| 숫자 올라가기 (Count up) | | `data-countup` |
| 진행 선 (Scroll progress) | | `data-progress` (헤더) |
| 현재 위치 표시 (Scroll spy) | 보고 있는 메뉴 강조 | `page-nav` |
| 띠 늦게 나타나기 | 첫 화면을 지나면 CTA 띠 | `data-show-after` |
| 누름 반응 (Press feedback) | 누르면 살짝 작아짐 | `btn` |
| 호버 떠오름 (Hover lift) | 올리면 카드가 뜸 | `card--interactive` |
| 마키 (Marquee) / 패럴랙스 / 스크롤 스냅 / 마이크로 인터랙션 / 로딩 스켈레톤 | 흐르는 띠 / 속도 차 / 칸에 맞춰 멈춤 / 작은 반응 / 자리표시 | — |

## 골라 쓰는 모션 (UI 요소별)
전체 용어는 `..\..\references\trends\motion-terms.md` (사용자가 정리한 사전). 아래는 접근성·범용성·구현을 따져 **가이드에 넣은 것**입니다. 용어 정의의 출처 링크는 사전 끝에 있습니다.

| 요소 | 모션 (검색어) | 가이드에서 | 상태 |
|---|---|---|---|
| 버튼 | Press Feedback | `.btn` | 있음 |
| CTA 화살표 | Arrow Slide | `btn__arrow` | 있음 |
| 카드 | 시차 등장 (Stagger) | `data-reveal="stagger"` | 있음 |
| 카드 | Card Hover Lift | `data-cards="lift"` | **추가** |
| 탭 | Sliding Tab Indicator + Fade Through | `.tabs` (자동) | **추가** |
| 비교 막대 | Bar Grow | `.bars` | **추가** |
| 제품 화면 | Scroll expand (`view()` timeline) | `hero--expand` | **추가** (지원 브라우저만) |
| 아코디언 | Expand / Collapse | `.accordion` | 있음 |
| 페이지 안 이동 | Smooth Scroll | `motion.css` (자동) | **추가** |
| 숫자 | Count-up | `data-countup` | 있음 |

**쓰지 않기로 한 것(기본값)**: Scrolljacking, 커스텀 커서, Glitch·Distortion, 멈춤 버튼 없는 Marquee. 필요한 프로젝트가 생기면 다시 봅니다.

**카드 떠오름 주의**: 떠오르면 눌리는 것처럼 보입니다. 안에 버튼·링크가 없는 카드가 많은 화면에서는 빼는 편이 낫습니다.

## 지킬 것
- 움직임은 **뜻이 있을 때만**: 순서, 관계, 상태, 위치
- 시간: 작은 반응 120ms, 전환 240ms, 등장도 500ms 이내 (`--duration-fast`, `--duration`)
- **움직임 줄이기 설정**을 켠 사용자에게는 끄기. 5초 넘게 움직이는 것은 멈춤 버튼
- `transform`과 `opacity` 위주 (버벅임 적음)
- 자바스크립트가 없어도 내용이 보여야 함
- 한 화면에 눈에 띄는 효과는 1~2가지
