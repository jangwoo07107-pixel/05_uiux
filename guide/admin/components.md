# 관리자 부품 사용 규칙

> 코드: `guide\admin\admin.css` (알림·토스트·모달·탭·페이지 나누기는 `guide\components\components.css`) · 견본: `showcase\admin.html` · 근거: `references\admin\`

## 1. 페이지 머리
```html
<div class="page-header">
  <a class="page-header__back" href="/applications" aria-label="신청 관리로 돌아가기">‹</a>   <!-- 상세 화면만 -->
  <div class="page-header__titles">
    <ol class="breadcrumb"><li><a href="/applications">신청 관리</a></li><li aria-current="page">A-018</li></ol>
    <div class="page-header__title"><h1>홍길동 상담 신청</h1><span class="badge badge--warning"><span class="badge__dot"></span>대기</span></div>
    <p class="page-header__desc">설명 (선택)</p>
  </div>
  <div class="page-header__actions">
    <button class="btn btn--outline">삭제</button>
    <button class="btn btn--solid">저장</button>          <!-- 주 행동 하나 -->
  </div>
</div>
```
- 이전 화면 링크는 **머리에 하나**. 본문에 "뒤로" 버튼을 따로 두지 않습니다 (Polaris).
- 경로 표시는 **3단계 이하** (Ant Design). 사이드 메뉴로 위치가 충분히 보이면 생략.
- 버튼 문구: **동사 + 명사** ("신청 등록", "엑셀 내보내기"). "확인", "OK" 금지.

## 2. 패널
```html
<div class="panel">
  <div class="panel__header">
    <div class="panel__titles"><h2 class="panel__title">최근 신청</h2><p class="panel__desc">5건</p></div>
    <div class="panel__actions"><a class="btn btn--ghost btn--sm" href="…">전체 보기</a></div>
  </div>
  <div class="panel__body">…</div>          <!-- 표는 panel__body--flush 로 가장자리까지 -->
</div>
```
- 패널 전체에 대한 행동(전체 보기, 닫기)은 **패널 머리**에 (Polaris).
- 패널 하나에 진한 버튼은 **최대 하나**.
- 490px보다 좁은 화면에서는 패널이 화면 폭을 꽉 채웁니다 (모서리 0).

## 3. 숫자 카드
```html
<div class="metric">
  <span class="metric__label">처리 대기</span>
  <span class="metric__value">12</span>
  <span class="metric__trend metric__trend--bad"><span aria-hidden="true">▲</span> 4건 <span class="metric__compare">어제 대비</span><span class="sr-only">증가, 나쁨</span></span>
</div>
```
- 추세는 **화살표 + 숫자 + 비교 대상**, 화면 낭독기용 문장 (`sr-only`).
- 좋음(`--good`)·나쁨(`--bad`)은 **숫자가 오르내린 것이 아니라 사용자에게 좋은지**로 정합니다 (처리 대기 증가 = 나쁨).
- 줄인 숫자(₩4,821만)에는 정확한 값을 `title`로.
- 한 줄에 3~4개.

## 4. 데이터 표
| 요소 | 규칙 |
|---|---|
| 도구줄 | 검색 → 필터(적용 개수 표시) → 필터 지우기 → (오른쪽) 촘촘함 |
| 상태 탭 | 표 위에 "전체 / 대기 / 완료" + 개수 (선택) |
| 선택 | 첫 칸 체크박스, 머리줄 체크박스는 전체 선택 (일부만 선택되면 중간 상태) |
| 일괄 처리 | 선택하면 도구줄 자리에 **"N개 선택됨 + 처리 버튼 + 선택 해제"** |
| 머리줄 | 연회색 배경, 13px, 정렬 가능한 칸은 버튼 (↓ ↑ ⇅) |
| 제목 칸 | 이름은 굵은 링크 → 상세 화면. 보조 정보는 아래 작은 글 (`.sub`) |
| 숫자 칸 | `class="is-num"` → 오른쪽 정렬 |
| 상태 칸 | 배지 하나 (점 + 글) |
| 행동 칸 | 마지막 칸, `class="is-actions"`, 글자 버튼 ("보기") |
| 개인정보 | 일부 가림 `010-****-5678` |
| 값 없음 | `--` (`.empty-value`) |
| 페이지 나누기 | 왼쪽 "128건 중 1–10", 오른쪽 페이지 번호 |
| 좁은 화면 | 가로 스크롤 (`.table-wrap`) |

필터 규칙 (Carbon)
- 조건이 여러 개면 **"필터 적용" 버튼으로 한꺼번에**, 하나면 고를 때마다 바로.
- 필터를 숨겼으면 버튼에 **적용 개수** 표시, "필터 지우기"로 한 번에 초기화.

## 5. 상태 배지
| 상태 | 클래스 | 예 |
|---|---|---|
| 처리 필요 | `badge--warning` | 대기 |
| 완료·정상 | `badge--success` | 상담 완료, 결제 완료 |
| 오류·불가 | `badge--danger` | 결제 실패 |
| 예정·정보 | `badge--info` | 상담 예약 |
| 끝남·중립 | `badge--neutral` | 취소 |

- 문구는 **1~2단어, 끝난 상태로** ("완료", "취소됨"). 같은 상태는 앱 전체에서 같은 색 (Polaris).
- 분류(과정 이름 등)에는 색 배지를 쓰지 않습니다.

## 6. 빈 화면 (4종)
| 종류 | 제목 예 | 행동 |
|---|---|---|
| 처음 사용 | "첫 과정을 등록해 시작하세요" | [과정 등록] + 보조 (엑셀 가져오기) |
| 다 처리함 | "대기 중인 신청을 모두 처리했습니다" | 없음 (그림·문구만) |
| 검색 결과 없음 | "'홍길' 검색 결과가 없습니다" | [필터 지우기] / 검색어 바꾸기 안내 |
| 오류·권한 | "목록을 불러오지 못했습니다" | [다시 시도] + 해결 방법 |

- **왼쪽 정렬 한 덩어리** (Carbon), 표가 비면 표 전체를 대신.
- 한 화면에 빈 화면이 여러 개면 버튼을 outline으로 (진한 버튼 여러 개 방지).

## 7. 알림 배너
- `alert--info / success / warning / danger` + 아이콘 + 제목 + 설명 + (행동 버튼 1~2개) + 닫기.
- 페이지 전체에 해당하면 페이지 머리 아래, 패널 하나에 해당하면 그 패널 맨 위.
- 해결해야 진행되는 중요한 것만 닫기 없음.

## 8. 토스트
```html
<div class="toast-region" role="status" aria-live="polite"></div>   <!-- 페이지에 하나 -->
```
- **위쪽 가운데, 3초**, "저장됨", "3건 변경됨"처럼 짧게.
- **오류에는 쓰지 않음** → 칸 아래 메시지나 배너로.

## 9. 저장 막대
- 상세·설정에서 내용이 바뀌면 `data-visible="true"` → 상단에 "저장하지 않은 변경 사항이 있습니다 [취소] [저장]".
- 저장하면 막대가 사라지고 토스트 "저장됨".
- 다른 페이지로 나가려 하면 확인 (`beforeunload`).

## 10. 모달
```html
<dialog class="modal" aria-labelledby="m-title">
  <div class="modal__header"><h2 id="m-title">신청을 삭제할까요?</h2></div>
  <div class="modal__body"><p>… <strong>이 작업은 되돌릴 수 없습니다.</strong></p></div>
  <div class="modal__footer"><button class="btn btn--outline">취소</button><button class="btn btn--danger">삭제</button></div>
</dialog>
```
- 브라우저 기본 `<dialog>` + `showModal()`: 키보드 포커스 가두기와 Esc 닫기가 자동.
- 짧은 확인·결정만. 긴 양식은 새 페이지로 (Polaris).
- 실패하면 모달을 닫지 말고 안에 오류 배너.

## 11. 설정 배치
```html
<div class="settings-group">
  <div><h2 class="settings-group__title">알림</h2><p class="settings-group__desc">무엇을 정하는지 한 줄</p></div>
  <div class="panel"><div class="panel__body">…스위치·입력칸…</div></div>
</div>
```
- 넓은 화면: 왼쪽 설명(280px) + 오른쪽 패널, 좁은 화면: 세로.
- 스위치는 **누르는 순간 적용**되는 설정에만. 저장 버튼이 필요한 것은 체크박스 (Ant Design).

## 12. 양식
- 레이블은 **칸 위** (Polaris·Carbon). 넓은 화면의 짧은 설정 양식에서만 왼쪽 레이블 가능 (한 시스템에서 하나로 통일).
- **대부분 필수면 "(선택)"만, 대부분 선택이면 "(필수)"만** 표시 (Carbon).
- 입력칸이 5개를 넘으면 패널·섹션으로 묶기 (Polaris).
- 뻔한 안내 문구 금지 ("이름" 칸에 "이름을 입력하세요") (Ant Design).
- 2초 넘게 걸리는 저장은 버튼 로딩(`aria-busy`), 오래 걸리면 취소 (Ant Design).
