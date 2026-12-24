# 컴포넌트 분석: KRDS

> 출처: 버튼(component_05_02), 텍스트 입력 필드(component_09_03) 문서, CSS 변수 `--krds-button--*`, `--krds-input--*`
> 색상·간격 원리는 `foundations.md`, 헤더·푸터는 `layout.md` 참고

---

## 1. 버튼

### 1-1. 구조
1. **텍스트 레이블** (필수). 아이콘만 쓰는 버튼도 글자를 화면에서만 숨기고 넣어 둡니다 (화면 낭독기용)
2. **컨테이너** (선택). 면(채움) 또는 선(윤곽선)
3. **아이콘** (선택)

### 1-2. 크기 5단계
| 크기 | 높이 | 좌우 여백 | 모서리 | 아이콘 | 아이콘-글자 간격 |
|---|---|---|---|---|---|
| xsmall | 32px | 10px | 4px | 16px | 2px |
| small | 40px | 12px | 6px | 20px | 2px |
| **medium** | **48px** | **16px** | **6px** | 24px | 4px |
| large | 56px | 20px | 8px | 32px | 4px |
| xlarge | 64px | 24px | 8px | 40px | 4px |

- **위아래 여백은 0**입니다. 높이를 고정하고 글자를 가운데 정렬합니다. 그래서 글자 크기가 달라도 버튼 높이가 일정합니다.
- 글자 굵기는 **400 (보통)** 입니다. 버튼 글자를 굵게 하지 않습니다.
- 아이콘 크기도 버튼 크기에 맞춰 5단계로 정해져 있습니다.

### 1-3. 종류와 상태 색
| 종류 | 강조 수준 | 평소 | 마우스 올림 | 누름 | 테두리 |
|---|---|---|---|---|---|
| **Primary (채움)** | 가장 높음. **한 페이지에 한 번만** | #256ef4 + 흰 글자 | #0b50d0 | #083891 | 없음 |
| Secondary (연한 채움) | 중간 | #ecf2fe | #d8e5fd | #b1cefb | #256ef4 |
| Tertiary (윤곽선) | 중간~낮음, 기본 버튼 | 투명 | #f4f5f6 | #e6e8ea | #58616a |
| Text (글자) | 가장 낮음 | 투명 | #eef2f7 | #d6e0eb | 없음 |
| Link | 이동용 | 글자 #256ef4 | - | - | 없음 |
| 비활성 (공통) | - | 배경 #cdd1d5, 글자 #6d7882 | - | - | #b1b8be |

- 상태가 바뀔 때는 **같은 색에서 단계만 진해집니다** (50 → 60 → 70).
- 포커스(키보드로 선택): 바깥에 4px 파란 테두리
- 실제 화면 견본: 히어로 "시작하기" (xlarge, primary), 어두운 띠의 "지금 참여하기" (어두운 배경용 윤곽선), 맨 위로 버튼 (흰 배경 56px, 모서리 8px, 2단계 그림자)

### 1-4. 사용 규칙 (문서 요약)
| 규칙 | 이유 |
|---|---|
| 버튼 그룹에서는 **크기를 모두 같게** | 크기가 같으면 선택지가 대등하다는 뜻. 강조는 크기가 아닌 종류(채움/윤곽선)로 |
| 채운 버튼은 **한 페이지에 하나** | 여러 개면 가장 중요한 행동을 찾기 어려움 |
| 세로로 쌓을 때 **가장 중요한 버튼을 맨 위에** | 시선이 먼저 닿는 곳 |
| 레이블은 **동사형** ("신청하기", "저장") | 누르면 무슨 일이 생기는지 예측 가능. 완료, 닫기, 취소, 추가, 삭제는 예외 |
| 아이콘은 꼭 필요할 때만 | 아이콘 있는 버튼이 없는 버튼보다 강조 수준이 높아야 함 |
| 아이콘만 있는 버튼은 설정, 닫기처럼 누구나 아는 것만 | |
| **두 번 눌림 방지** | 느린 인터넷이나 손떨림 때문. 전송 버튼은 두 번째 클릭을 무시하게 구현 |
| 다른 화면으로 **이동은 버튼이 아니라 링크** | 버튼은 "실행", 링크는 "이동" |

### 1-5. 내 코드로 옮기면
```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  height: 48px; padding: 0 16px; border-radius: 6px;
  font-size: 17px; font-weight: 400; line-height: 1.5;
  border: 1px solid transparent; cursor: pointer;
}
.btn--primary { background: #256ef4; color: #fff; }
.btn--primary:hover { background: #0b50d0; }
.btn--primary:active { background: #083891; }
.btn:focus-visible { outline: none; box-shadow: 0 0 0 4px #256ef4; }
.btn:disabled { background: #cdd1d5; color: #6d7882; border-color: #b1b8be; cursor: not-allowed; }
```

---

## 2. 텍스트 입력 필드

### 2-1. 구조 (위에서 아래로, 사이 간격 8px)
1. **레이블** (필수): 무엇을 입력하는지
2. **입력 칸**: 배경과 구분되는 상자
3. **도움말 / 오류 메시지** (선택)
4. **플레이스홀더** (선택): 입력 칸 안의 흐린 예시 글자

### 2-2. 크기
| 크기 | 높이 | 좌우 여백 | 모서리 |
|---|---|---|---|
| small | 40px | 16px | 6px |
| **medium** | **48px** | 16px | 6px |
| large | 56px | 16px | 8px |
| xlarge | 80px | 16px | 10px |
| 여러 줄 (textarea) | 144px | 16px | - |

버튼과 높이 단계가 같아서 **입력창과 버튼을 나란히 놓으면 높이가 딱 맞습니다.**

### 2-3. 상태별 색
| 상태 | 테두리 | 배경 | 글자 |
|---|---|---|---|
| 평소 | #58616a (gray-60) | #ffffff | #464c53 |
| 입력 중 (활성) | **#256ef4** | #ffffff | #1e2124 |
| 오류 | **#de3412** + 오류 메시지 | #ffffff | #464c53 |
| 읽기 전용 | #b1b8be | #cdd1d5 | #464c53 |
| 비활성 | #b1b8be | #cdd1d5 | #6d7882 |
| 플레이스홀더 글자 | - | - | #8a949e |

- 평소 테두리를 **gray-60처럼 꽤 진하게** 둡니다. 흰 배경과 3:1 이상 대비가 나서 입력 칸이 어디인지 바로 보입니다. 연한 회색 테두리는 저시력자가 찾기 어렵습니다.

### 2-4. 사용 규칙
| 규칙 | 이유 |
|---|---|
| **모든 입력창에 레이블** | 없으면 무엇을 입력할지 모름 |
| **플레이스홀더로 레이블을 대신하지 않기** | 입력을 시작하면 사라져서 다시 확인할 수 없음. 브라우저 기본 색이 대비 기준보다 흐림 |
| 길이를 아는 값(이름, 우편번호, 전화번호)은 **너비를 그 길이에 맞게** | 나머지는 칸 전체 너비 |
| 복사·붙여넣기를 막지 않기 | |
| 자주 쓰는 값은 **자동 완성** (`autocomplete` 속성) | 입력하는 수고를 줄임 |
| 여러 줄이면 텍스트 영역, 정해진 보기가 있으면 라디오·체크박스·셀렉트 | |

### 2-5. 내 코드로 옮기면
```html
<div class="field">
  <label for="name" class="field__label">이름</label>
  <input id="name" class="field__input" autocomplete="name" aria-describedby="name-help">
  <p id="name-help" class="field__help">주민등록상 이름을 입력하세요.</p>
</div>
```
```css
.field { display: flex; flex-direction: column; gap: 8px; }
.field__label { font-size: 17px; color: #1e2124; }
.field__input {
  height: 48px; padding: 0 16px; border: 1px solid #58616a; border-radius: 6px;
  font-size: 17px; color: #1e2124; background: #fff;
}
.field__input::placeholder { color: #8a949e; }
.field__input:focus { outline: none; border-color: #256ef4; box-shadow: inset 0 0 0 1px #256ef4; }
.field__input[aria-invalid="true"] { border-color: #de3412; }
.field__help { font-size: 15px; color: #464c53; }
```

---

## 3. 카드
- 배경 흰색, **테두리 1px #cdd1d5, 모서리 12px, 안쪽 여백 32px (PC medium), 그림자 없음**
- 카드끼리 간격 24px
- 내용 순서: 작은 태그(테두리형 배지) → 제목 19px 굵게 + `>` → 설명 15px #464c53
- 이미지 카드: 위에 이미지, 아래에 글. PC 3열, 모바일 1열

## 4. 탭
- 선 모양(line): 선택된 탭은 글자가 굵어지고 아래에 굵은 밑줄이 생깁니다. 선택 글자색은 #052b57
- 채움 모양(fill, 문서 페이지의 "개요 / 접근성 / 코드"): 높이 56px, 선택된 탭은 배경 #063a74 + 흰 글자, 나머지는 테두리 #b1b8be. 양 끝만 모서리 6px

## 5. 모달
- 모서리 12px, 4단계 그림자 + 뒤 배경을 검정 75%로 어둡게
- 모바일에서는 아래에서 올라오는 바텀 시트
- 안쪽 요소 간격 16px, 버튼 사이 8px

## 6. 사이드 메뉴 (문서 페이지 왼쪽)
- 항목 높이 42px, 좌우 여백 16px, 모서리 6px, 글자 17px
- 선택된 항목: 배경 #eef2f7, 글자 #052b57 굵게
- 그룹 제목: 17px 굵게, 펼치고 접는 ∨ 버튼

---

## 색상표 (light 모드, 숫자가 클수록 진함)
| 이름 | 5 | 10 | 20 | 30 | 40 | **50** | 60 | 70 | 80 | 90 | 95 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| primary | #ecf2fe | #d8e5fd | #b1cefb | #86aff9 | #4c87f6 | **#256ef4** | #0b50d0 | #083891 | #052561 | #03163a | #020f27 |
| secondary | #eef2f7 | #d6e0eb | #bacbde | #90b0d5 | #6b96c7 | **#346fb2** | #1c589c | #063a74 | #052b57 | #031f3f | #02162c |
| gray | #f4f5f6 | #e6e8ea | #cdd1d5 | #b1b8be | #8a949e | **#6d7882** | #58616a | #464c53 | #33363d | #1e2124 | #131416 |
| danger | #fdefec | #fcdfd9 | #f7afa1 | #f48771 | #f05f42 | **#de3412** | #bd2c0f | #8a240f | #5c180a | #390d05 | #260903 |
| warning | #fff3db | #ffe0a3 | #ffc95c | #ffb114 | #c78500 | **#9e6a00** | #8a5c00 | #614100 | #422c00 | #2e1f00 | #241800 |
| success | #eaf6ec | #d8eedd | #a9dab4 | #7ec88e | #3fa654 | **#228738** | #267337 | #285d33 | #1f4727 | #122b18 | #0e2012 |
| information | #e7f4fe | #d3ebfd | #9ed2fa | #5fb5f7 | #2098f3 | **#0b78cb** | #096ab3 | #085691 | #053961 | #03253f | #021a2c |
| point | #fbeff0 | #f5d6d9 | #ebadb2 | #e0858c | #d65c66 | **#d63d4a** | #ab2b36 | #7a1f26 | #521419 | #310c0f | #21080a |

gray에는 0(#ffffff)과 100(#000000)도 있습니다. 선명한 화면(high-contrast) 모드용 색상표가 따로 있습니다.
