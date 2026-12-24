# DashStack CSS 모음

"DashStack - Free Admin Dashboard UI Kit" by Seju (Figma Community, CC BY 4.0)의 값을 읽어 새로 쓴 CSS입니다. 아이콘·사진·로고는 없습니다.

## 쓰는 법
```html
<link rel="stylesheet" href="css-kit/index.css">
<body class="ds">
```
필요한 것만 쓸 때는 `base\` 3개를 먼저 넣고 원하는 파일을 더합니다. 어두운 화면: `<html data-ds-theme="dark">`

## 파일
- `base\tokens.css`
- `base\theme-dark.css`
- `base\base.css`
- `layout\shell.css`
- `layout\sidebar.css`
- `layout\topbar.css`
- `components\buttons.css`
- `components\forms.css`
- `components\table.css`
- `components\labels.css`
- `components\cards.css`
- `components\popover.css`
- `components\dropdown.css`
- `components\charts.css`
- `components\calendar.css`
- `components\mail.css`
- `components\chat.css`
- `components\invoice.css`
- `components\pricing.css`
- `components\people.css`
- `components\product.css`
- `components\todo.css`
- `components\banner.css`
- `pages\auth.css`
- `pages\form-page.css`

확인: `preview\index.html`, `preview\auth.html`

## 실제 프로젝트에 쓰기 전에
- **색 대비가 낮은 값이 원본 그대로 들어 있습니다.** 흰 글자 + #4880FF 3.62, 완료 라벨 2.11, 보류 1.69, 입력 테두리 1.47. 바꿀 곳은 `base\tokens.css` 한 곳입니다.
- 글꼴 Nunito Sans는 따로 불러와야 합니다. 없으면 Pretendard나 기본 글꼴로 보입니다.
- 좁은 화면 규칙, 포커스 표시, 취소선은 원본에 없어 더한 것입니다. 좁은 화면에서는 사이드 메뉴를 숨기므로 여는 버튼이 따로 필요합니다.
