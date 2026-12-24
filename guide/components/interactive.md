# 동작 부품 · 공통 부품

> 코드: `components.css` 7~15번 + `components.js` · 견본: `showcase\index.html#interactive`

```html
<script src="guide/components/components.js" defer></script>
```
펼치기, 표, 파일 올리기, 알림 배너, 이동 경로, 페이지 나누기는 CSS만으로 됩니다.

## 모바일 메뉴 (서랍)
```html
<button class="site-header__menu-btn" type="button" data-dialog-open="menu" aria-label="전체 메뉴 열기">☰</button>

<dialog class="drawer" id="menu" aria-label="전체 메뉴" data-dismissable>
  <div class="drawer__header">
    <strong>메뉴</strong>
    <button class="btn btn--ghost btn--md" type="button" data-dialog-close>닫기</button>
  </div>
  <nav class="drawer__nav" aria-label="모바일 주 메뉴"><a href="#about">소개</a></nav>
</dialog>
```
링크를 누르면 닫힙니다. Esc 닫기와 포커스 가두기는 `<dialog>`가 해 줍니다.

## 모달
```html
<button class="btn btn--outline" type="button" data-dialog-open="confirm">삭제</button>
<dialog class="modal" id="confirm" aria-labelledby="confirm-title">
  <div class="modal__header"><h2 id="confirm-title" class="text-body-lg">삭제할까요?</h2></div>
  <div class="modal__body"><p>이 작업은 되돌릴 수 없습니다.</p></div>
  <div class="modal__footer">
    <button class="btn btn--outline btn--md" type="button" data-dialog-close>취소</button>
    <button class="btn btn--danger btn--md" type="button" data-dialog-close data-toast="삭제됨">삭제</button>
  </div>
</dialog>
```
짧은 결정과 확인에만 씁니다. 긴 양식은 페이지로 만듭니다. 되돌릴 수 없는 작업에는 `data-dismissable`을 붙이지 않습니다.

## 탭
```html
<div class="tabs" role="tablist" aria-label="과정 정보">
  <button class="tabs__tab" type="button" role="tab" id="t1" aria-controls="p1" aria-selected="true">개요</button>
  <button class="tabs__tab" type="button" role="tab" id="t2" aria-controls="p2">비용</button>
</div>
<div class="tab-panel" id="p1" role="tabpanel" aria-labelledby="t1">…</div>
<div class="tab-panel" id="p2" role="tabpanel" aria-labelledby="t2" hidden>…</div>
```
`aria-controls`가 없는 탭은 모양만 적용됩니다 (필터처럼 직접 처리할 때).

## 펼치기
```html
<div class="accordion">
  <details class="accordion__item" name="faq">
    <summary>환불은 어떻게 하나요?</summary>
    <div class="accordion__body">결제 후 7일 이내에 …</div>
  </details>
</div>
```
`name`이 같으면 하나만 열립니다. 비교하며 읽어야 하는 내용이면 `name`을 뺍니다.

## 입력 검사
```html
<form data-validate>
  <div class="field">
    <label class="field__label" for="email">이메일</label>
    <input class="field__input" id="email" type="email" required data-error="이메일 형식으로 입력해 주세요. 예: name@example.com">
    <p class="field__error" id="email-err" hidden></p>
  </div>
  <button class="btn btn--solid" type="submit">보내기</button>
</form>
```
- 오류는 **칸을 벗어난 뒤**에 보여 주고, 고치면 바로 지웁니다.
- 오류 자리의 id는 `칸id-err`입니다. 없으면 그 칸은 검사하지 않습니다.
- 이것은 사용 편의용입니다. **서버에서도 반드시 다시 검사**합니다.

## 그 밖
| 부품 | 클래스 | 주의 |
|---|---|---|
| 알림 배너 | `alert alert--info·success·warning·danger` | 색 + 아이콘 + 글 |
| 토스트 | `data-toast="저장됨"` | 3초, 짧게. 오류에는 쓰지 않음 |
| 표 | `<div class="table-scroll"><table class="table">` | 제목 칸에 `<th scope>` |
| 파일 올리기 | `<input class="field__file" type="file">` | 레이블 필수, 허용 형식·크기를 도움말로 |
| 이동 경로 | `<ol class="breadcrumb">` | 3단계 이상 깊을 때 |
| 페이지 나누기 | `pagination`, `pagination__pages` | 현재 쪽에 `aria-current="page"` |
