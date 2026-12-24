# 버튼

> 코드: `components.css` 1번 · 견본: `showcase\index.html#button`

## 기본 사용
```html
<button class="btn btn--solid" type="button">신청하기</button>
<a class="btn btn--outline" href="/course">과정 보기 <span class="btn__arrow" aria-hidden="true"></span></a>
```

## 종류
| 클래스 | 모양 | 강조 | 쓰는 곳 |
|---|---|---|---|
| `btn--solid` | 브랜드 색 채움 + 흰 글자 | 가장 높음 | **주 행동 하나** (신청, 결제, 다음) |
| `btn--soft` | 연한 브랜드 배경 | 중간 | 보조 행동 (자료 받기, 임시 저장) |
| `btn--outline` | 흰 배경 + 연한 브랜드 테두리 | 중간 | 주 버튼 옆의 보조 버튼, 카드 안 버튼 |
| `btn--ghost` | 배경 없음 | 가장 낮음 | 취소, 메뉴, 여러 개가 나열될 때 |
| `btn--inverse` | 흰 배경 | (어두운 배경용) | 어두운 띠 섹션 |

## 크기
| 클래스 | 높이 | 글자 | 모서리 | 쓰는 곳 |
|---|---|---|---|---|
| `btn--sm` | 32 | 14px | 6px | 표 안, 작은 도구 |
| `btn--md` | 40 | 14px | 8px | 헤더, 카드 안 |
| (기본) | **48** | 16px | 8px | **대부분** |
| `btn--xl` | 56 | 18px | 8px | 모바일 화면 아래 주 버튼, 마지막 CTA |
| `btn--block` | 폭 100% | | | 모바일 양식 제출 |

- 위아래 여백 없이 **높이로** 크기를 맞춥니다 (KRDS). 글자 크기가 달라도 높이가 일정합니다.
- 입력창과 높이 단계가 같아서 나란히 놓으면 맞습니다.
- 글자 굵기는 **600**입니다. 한글 버튼은 굵어야 버튼처럼 보입니다 (토스).

## 상태
| 상태 | 표현 |
|---|---|
| 마우스 올림 | 한 단계 진하게 (solid 600 → 700) |
| 누름 | 두 단계 진하게 (→ 800) |
| 포커스 (키보드) | 3px 테두리, 2px 띄움 |
| 비활성 `disabled` | 고정 회색 (배경 grey-200, 글자 grey-500). 투명도 사용 안 함 |
| 로딩 `aria-busy="true"` | 글자 대신 도는 원. **버튼 너비는 그대로** (토스) |

## 버튼 묶음
```html
<div class="btn-group btn-group--stack-mobile">
  <a class="btn btn--solid" href="#">무료 상담 신청 <span class="btn__arrow" aria-hidden="true"></span></a>
  <a class="btn btn--outline" href="#">커리큘럼 보기</a>
</div>
```
- 주 버튼 + 보조 버튼 **두 개까지** 나란히 둡니다 (Stripe 히어로·CTA).
- `btn-group--stack-mobile`: 모바일에서 세로로 쌓고 폭을 꽉 채우며 56px로 키웁니다. 이때 **주 버튼이 위**에 옵니다 (KRDS).

## 사용 규칙
| 규칙 | 이유 | 출처 |
|---|---|---|
| `btn--solid`는 **한 화면에 하나** | 여러 개면 가장 중요한 행동을 찾기 어려움 | KRDS |
| 묶음 안 버튼은 **같은 크기** | 강조는 크기가 아니라 종류로 | KRDS |
| 레이블은 **동사형** ("신청하기", "저장") | 누르면 무슨 일이 생기는지 예측 가능 | KRDS |
| 다른 페이지로 이동은 `<a>`, 동작은 `<button>` | 화면 낭독기가 정확히 알려 줌 | KRDS·토스 |
| 화살표(`btn__arrow`)는 **다음 단계로 넘어가는 주 행동**에만 | 많이 쓰면 의미가 흐려짐 | Stripe |
| 아이콘만 있는 버튼은 `aria-label` 필수 | 화면 낭독기가 읽을 이름 | 토스 |
| 전송 버튼은 **두 번 눌림 방지** (누르면 `aria-busy` 또는 `disabled`) | 느린 인터넷, 손떨림 | KRDS |
| `<button>`에는 `type="button"` 또는 `type="submit"`을 꼭 적기 | 양식 안에서 의도치 않은 제출 방지 | |
