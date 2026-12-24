# 카드 · 배지

> 코드: `components.css` 3번 · 견본: `showcase\index.html#card`

## 기본 사용
```html
<div class="card-grid card-grid--3">
  <article class="card">
    <img class="card__media" src="…" alt="수업 장면">
    <div class="card__body">
      <span class="badge">모집 중</span>
      <h3 class="card__title">웹 기초 과정</h3>
      <p class="card__text">8주 동안 HTML, CSS, JavaScript를 배웁니다.</p>
      <div class="card__footer"><a class="btn btn--outline btn--md" href="#">자세히 보기</a></div>
    </div>
  </article>
</div>
```

## 종류
| 클래스 | 모양 | 쓰는 곳 |
|---|---|---|
| `card` (기본) | 흰 배경, **테두리 1px grey-200, 그림자 없음**, 모서리 12px | 대부분 |
| `card--filled` | 연한 회색 배경, 테두리 없음 | 흰 섹션 안에서 정보 묶기 |
| `card--elevated` | 그림자 md, 테두리 없음 | 화면 위에 떠 있어야 하는 카드 (가격표 추천 요금제 등) |
| `card--interactive` | 마우스 올리면 그림자 + 2px 떠오름 | **카드 전체가 링크**일 때 (`<a class="card card--interactive">`) |

**왜 기본 카드에 그림자가 없나**: KRDS, 토스(채용), Stripe 모두 기본 카드는 테두리만 씁니다. 그림자를 아껴야 정말 떠 있는 요소가 눈에 띕니다.

## 크기와 간격
| 항목 | 모바일 | PC |
|---|---|---|
| 안쪽 여백 | 20px | 24px |
| 카드 사이 | 16px | 24px |
| 열 수 (`card-grid--3`) | 1 | 768px 2열 → 1024px 3열 |
| 이미지 비율 | 16 : 10 | |

## 내용 순서
작은 머리글 또는 배지 → 제목(20px) → 설명(14px, 보조색) → (맨 아래) 버튼이나 링크

## 사용 규칙
- 카드 전체가 링크면 안에 다른 링크·버튼을 넣지 않습니다 (클릭 영역이 겹침).
- 같은 줄의 카드는 높이를 맞춥니다 (`card-grid`가 자동으로 맞춤, 버튼은 `card__footer`로 맨 아래).
- 이미지에는 `alt`를 씁니다. 장식용이면 `alt=""`.

## 배지
```html
<span class="badge">모집 중</span>
<span class="badge badge--success">수료</span>
<span class="badge badge--danger">마감</span>
<span class="badge badge--neutral">온라인</span>
```
높이 24px, 13px / 600, 모서리 4px. 상태를 알릴 때도 **글자를 꼭 넣습니다** (색만으로 구분하지 않기).
