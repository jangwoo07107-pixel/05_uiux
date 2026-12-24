# 컴포넌트 분석: 토스 (TDS)

> 출처: TDS Button, TextButton, TextField, Top 문서와 문서 안 실제 동작 견본 측정 · 수집일 2026-12-24
> TDS는 React 부품으로 제공됩니다. 아래 값은 화면에 그려진 결과를 측정한 것입니다.

---

## 1. 버튼 (Button)

### 1-1. 크기 4단계
| 크기 | 높이 | 모서리 | 글자 | 기본값 |
|---|---|---|---|---|
| small | 32px | 8px | 13px / 600 | |
| medium | 38px | 10px | 15px / 600 | |
| large | 48px | 14px | 17px / 600 | |
| **xlarge** | **56px** | **16px** | **17px / 600** | **기본값** |

- **기본 크기가 가장 큰 xlarge(56px)** 입니다. 손가락으로 누르기 쉬운 크기가 기본이라는 뜻입니다. KRDS 기본은 medium(48px)입니다.
- 글자는 **600 (semibold)** 입니다. KRDS(400)와 반대입니다.
- 좌우 여백은 글자 길이에 맞춰 늘어나는 방식이라 정확한 값은 F12 → 요소 선택으로 확인이 필요합니다.

### 1-2. 색 조합: color × variant
**색(color) 4가지 × 강도(variant) 2가지 = 8종**입니다.

| color | fill (진하게: 주요 행동) | weak (연하게: 보조 행동) |
|---|---|---|
| **primary** | 배경 #3182f6 / 글자 흰색 | 배경 rgba(100,168,255,0.15) / 글자 #2272eb |
| **dark** | 배경 #4e5968 / 글자 흰색 | 배경 rgba(2,32,71,0.05) / 글자 #4e5968 |
| **danger** | 배경 #f04452 / 글자 흰색 | 배경 rgba(251,136,144,0.15) / 글자 #e42939 |
| **light** (어두운 배경 위) | 배경 흰색 / 글자 #1b64da | 배경 rgba(222,222,255,0.19) / 글자 흰색 |

- weak 버튼은 **같은 색을 15% 정도만 깔아서** 만듭니다. 색상표에 연한 색을 따로 정하지 않고 투명도로 해결합니다.
- 테두리(윤곽선) 버튼이 없습니다. 강조 차이를 진하기로만 표현합니다.

### 1-3. 상태
| 상태 | 표현 방법 |
|---|---|
| 누름 (pressed) | 버튼 위에 **어두운 막(dim)을 살짝 덮음** (`--button-pressed-background-color`, `--button-pressed-opacity`) |
| 로딩 (loading) | 점 3개가 차례로 움직임. **버튼 너비는 그대로** 유지 (글자가 사라져도 버튼 크기가 바뀌지 않게) |
| 비활성 (disabled) | 배경과 글자에 **투명도를 줌** (`--button-disabled-opacity-color`) |
| 로딩 + 비활성 | 둘을 함께 쓸 수 있음 |

- 마우스 올림(hover) 상태가 따로 없습니다. **터치 화면 기준**이라 그렇습니다. 웹에서는 직접 만들어야 합니다.
- 비활성에 투명도를 씁니다. **KRDS는 "비활성에 투명도를 쓰지 말라"** 고 합니다(배경에 따라 대비가 달라짐). 서로 다른 선택입니다.

### 1-4. 폭 (display)
| 값 | 모양 |
|---|---|
| inline | 글자 길이만큼, 다른 요소와 나란히 |
| block | 줄을 바꾸고 화면 폭에 맞게 |
| full | 부모 요소 전체 폭 |

모바일 화면 맨 아래 "다음", "확인" 버튼은 보통 **full + xlarge** 입니다.

### 1-5. 접근성
- 링크로 쓸 때는 `<a href>`로 바꿉니다 (`as="a"`). **이동은 링크**라는 KRDS 규칙과 같습니다.
- 아이콘만 있는 버튼에는 `aria-label`을 넣습니다.
- 로딩 중에는 `aria-busy`로 "작업 중"을 알립니다.

### 1-6. 내 코드로 옮기면
```css
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  height: 56px; padding: 0 20px; border: 0; border-radius: 16px;
  font-size: 17px; font-weight: 600; cursor: pointer; position: relative;
}
.btn--primary { background: #3182f6; color: #fff; }
.btn--primary-weak { background: rgba(100,168,255,.15); color: #2272eb; }
/* 누름: 어두운 막 덮기 */
.btn::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: #000; opacity: 0; transition: opacity .1s; }
.btn:active::after { opacity: .1; }
.btn--full { display: flex; width: 100%; }
```

---

## 2. 텍스트 버튼 (TextButton)
- 배경 없이 글자만 있는 버튼입니다.
- 크기 6단계: xsmall, small, medium, large, xlarge, xxlarge
- 모양: **arrow** (오른쪽에 `>` 화살표, "더보기"에 씀), **underline** (밑줄)

---

## 3. 입력창 (TextField)

### 3-1. 모양 4가지
| variant | 모양 | 글자 | 쓰는 곳 |
|---|---|---|---|
| **box** (기본) | 높이 56px, 모서리 14px, 안쪽 여백 14/16px, 연한 배경 + 아주 옅은 테두리 | 17px / 400 | 일반 양식 |
| **line** | 아래쪽 선만 2px | 22px / 600 | 깔끔한 화면 |
| **big** | 아래쪽 선, 큰 글씨 | 22px / 600 (추정) | 꼭 써야 하는 값 강조 |
| **hero** | 아주 큰 글씨 | 30px / 600 | 금액 입력처럼 화면의 주인공 |

- **입력창이 화면의 주인공**이 될 수 있다는 점이 특징입니다. 송금 금액 입력처럼 한 화면에 하나만 물어볼 때 hero를 씁니다.

### 3-2. 색
| 부분 | 평소 | 포커스 |
|---|---|---|
| box 배경 | rgba(0,23,51,0.02) (greyOpacity50) | 같음 |
| box 테두리 | 1px rgba(2,32,71,0.05) (greyOpacity100) | 같음 |
| line 아래 선 | 2px #f2f4f6 (grey100) | 2px **#4593fc** (blue400) |
| 레이블 | 13px #333d4b | 13px **#2272eb** (파랑으로 바뀜) |
| 도움말 | 13px #6b7684 | 같음 |
| 플레이스홀더 | #8b95a1 (grey500) | |
| 입력한 글자 | #333d4b | |
| 오류 | hasError + 도움말에 오류 문구 (색은 빨강 계열, 추정) | |

- box 모양은 테두리가 거의 보이지 않습니다(5% 투명). 배경 2%로 칸을 구분합니다. **KRDS(진한 회색 테두리 #58616a)와 정반대**입니다. 토스는 깔끔함을, KRDS는 찾기 쉬움을 택했습니다.
- 포커스되면 **레이블 색이 파랗게** 바뀌어서 지금 어디에 입력 중인지 알려 줍니다.

### 3-3. 레이블 표시 방식
| 옵션 | 동작 | 언제 |
|---|---|---|
| **sustain** | 레이블이 항상 보임 | 입력칸이 여러 개일 때 (헷갈리지 않게) |
| **appear** (기본) | 값을 입력해야 레이블이 나타남 | 칸이 하나뿐이라 깔끔하게 |

### 3-4. 편의 기능
| 기능 | 설명 |
|---|---|
| prefix / suffix | 앞뒤에 `₩`, `원` 같은 단위 표시 |
| right | 오른쪽에 버튼 넣기 (예: 인증번호 받기) |
| Clearable | 오른쪽 ⓧ 버튼으로 한 번에 지우기 |
| Password | 비밀번호 가리기 / 보이기 |
| Button 모양 | 입력칸처럼 생겼지만 누르면 선택 창이 열림 (예: 은행 선택) |
| format | 입력값 자동 변환 (예: 숫자에 쉼표) |

### 3-5. 내 코드로 옮기면 (box 모양)
```css
.tf { display: flex; flex-direction: column; gap: 8px; }
.tf__label { font-size: 13px; color: #333d4b; transition: color .2s; }
.tf:focus-within .tf__label { color: #2272eb; }
.tf__box {
  height: 56px; padding: 14px 16px; border-radius: 14px;
  background: rgba(0,23,51,.02); border: 1px solid rgba(2,32,71,.05);
}
.tf__box input { width: 100%; border: 0; background: none; font-size: 17px; color: #333d4b; outline: none; }
.tf__box input::placeholder { color: #8b95a1; }
.tf__help { font-size: 13px; color: #6b7684; }
```
주의: 테두리가 거의 안 보이므로, 이 방식을 쓸 때는 **포커스 표시를 꼭 따로** 만들어야 합니다 (예: 포커스 시 테두리 #3182f6).

---

## 4. 상단 영역 (Top)
앱 화면 맨 위에 **제목을 크게 놓는 영역**입니다. 웹의 "페이지 제목 + 설명" 부분에 해당합니다.

```
┌─────────────────────────────┐
│ upper   (아이콘·이미지)        │ ← 선택
│ subtitleTop (작은 윗글)        │ ← 선택
│ title   큰 제목          right │ ← right: 버튼·이미지 (선택)
│ subtitleBottom (설명)         │ ← 선택
│ lower   (버튼, 꽉 찬 버튼 2개)  │ ← 선택
└─────────────────────────────┘
   upperGap / lowerGap 으로 위아래 여백 조절
```
- 제목은 화면 낭독기에 **제목 1단계(h1)** 로, 부제는 **2단계**로 알려 줍니다.
- 부제 자리에 배지(badge), 선택 버튼(selector)을 넣을 수 있습니다.
- **섹션 패턴에 바로 쓸 수 있는 구조**입니다: 작은 윗글(eyebrow) → 큰 제목 → 설명 → 버튼. 히어로 섹션과 같은 순서입니다.
