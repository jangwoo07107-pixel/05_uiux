# 아이콘

> 코드: `..\components\components.css`의 `.icon`, `.icon-tile` · 예시: `..\..\showcase\b2b-landing.html` · 2026-12-24

## 형태
- **선 아이콘** 한 가지로 통일: 24칸, 선 1.8, 끝 둥글게. 채운 아이콘과 섞지 않습니다.
- 색은 글자색을 따릅니다 (`currentColor`). 타일은 `--bg-brand-soft` + `--text-brand`.
- 인라인 SVG로 넣습니다. 외부 아이콘 묶음을 쓰면 **라이선스와 출처**를 적습니다.

```html
<span class="icon-tile"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg></span>
```

## 어디에
| 자리 | 형태 | 조건 |
|---|---|---|
| 섹션 제목 위 | `.icon-tile` | 긴 랜딩에서 구역을 구분할 때 |
| 카드 | `.icon-tile` | 같은 묶음의 카드는 **모두 넣거나 모두 빼기** |
| 탭 | `.icon` + 글 | 글을 지우고 아이콘만 두지 않기 |
| 버튼 | 화살표 정도 (`btn__arrow`) | 주 행동에만 |

## 지킬 것
- 장식 아이콘은 `aria-hidden="true"`. 아이콘만 있는 버튼은 `aria-label`.
- 뜻이 내용과 맞아야 합니다. 맞는 것이 없으면 넣지 않습니다.
- 본문 목록, 표의 모든 칸, FAQ 질문마다 반복해서 넣지 않습니다.
