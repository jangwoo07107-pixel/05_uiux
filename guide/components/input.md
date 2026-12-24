# 입력창

> 코드: `components.css` 2번 · 견본: `showcase\index.html#input`

## 기본 구조 (위에서 아래로, 사이 8px)
```html
<div class="field">
  <label class="field__label" for="name">이름 <span class="field__required" aria-hidden="true">*</span></label>
  <input class="field__input" id="name" name="name" autocomplete="name" required aria-describedby="name-help">
  <p class="field__help" id="name-help">실명을 입력해 주세요.</p>
</div>
```
1. **레이블** (필수) 14px / 600
2. **입력칸** 48px, 좌우 16px, 모서리 8px
3. **도움말 또는 오류 메시지** (선택) 14px

## 상태
| 상태 | 테두리 | 배경 | 방법 |
|---|---|---|---|
| 평소 | grey-500 (대비 3.65) | 흰색 | |
| 마우스 올림 | grey-600 | 흰색 | |
| 포커스 | 브랜드 600 + 연한 링 3px | 흰색 | |
| 오류 | red-600 + 오류 메시지 | 흰색 | `aria-invalid="true"` + `aria-describedby`로 메시지 연결 |
| 비활성·읽기 전용 | grey-300 | grey-100 | `disabled` / `readonly` |

**테두리를 진하게 두는 이유**: 흰 배경과 3:1 이상 대비가 나야 시력이 약한 사람도 칸을 찾을 수 있습니다 (KRDS). 토스·Stripe의 아주 연한 테두리는 따르지 않았습니다.

## 오류 메시지
```html
<input class="field__input" id="email" type="email" aria-invalid="true" aria-describedby="email-err">
<p class="field__error" id="email-err">이메일 형식이 올바르지 않습니다. 예: name@example.com</p>
```
- 빨간 테두리만으로 알리지 않고, **느낌표 아이콘 + 고치는 방법**을 글로 씁니다.
- "잘못 입력했습니다"보다 "예: name@example.com"처럼 **올바른 예**를 보여 줍니다.

## 종류
| 종류 | 방법 |
|---|---|
| 한 줄 글자 | `<input class="field__input">` |
| 여러 줄 | `<textarea class="field__input">` (기본 높이 144px, 세로로만 늘이기) |
| 선택 | `<select class="field__input">` (오른쪽 ▾ 자동) |
| 큰 입력창 | `field__input--xl` (56px, 18px 글자: 모바일 핵심 입력) |
| 입력 + 버튼 | `<div class="field__row">` 안에 입력창과 `btn--outline` (예: 인증번호 받기) |
| 체크박스·라디오 | `<label class="check"><input type="checkbox"> 글</label>` (누를 수 있는 높이 40px) |

## 사용 규칙
| 규칙 | 이유 | 출처 |
|---|---|---|
| **모든 입력창에 레이블** (`<label for>`) | 무엇을 입력할지 알 수 있음, 레이블을 눌러도 칸이 선택됨 | KRDS |
| **플레이스홀더로 레이블을 대신하지 않기** | 입력을 시작하면 사라짐, 색이 흐림 | KRDS |
| 입력 글자 **16px 이상** | 16px 미만이면 아이폰이 화면을 확대함 | |
| `autocomplete` 속성 넣기 (name, tel, email…) | 자동 완성으로 입력 수고를 줄임 | KRDS |
| 전화번호는 `type="tel" inputmode="numeric"` | 숫자 자판이 열림 | |
| 길이를 아는 값(우편번호, 인증번호)은 폭을 그 길이에 맞게 | 무엇을 얼마나 입력할지 보임 | KRDS |
| 복사·붙여넣기를 막지 않기 | | KRDS |
| 필수 항목은 `*` + `required` | 화면 낭독기도 필수임을 알림 | |
| 입력칸 여러 개일 때 사이 간격 24px | 칸끼리 헷갈리지 않게 | KRDS |
