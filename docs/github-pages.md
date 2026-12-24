# 예시 화면을 GitHub Pages로 공개하기

휴대폰에서 6개 화면을 확인하기 위한 방법입니다. 이 저장소(`05_uiux`)는 비공개로 두고, **화면 파일만** 새 공개 저장소에 올립니다.

> 공개 저장소와 Pages 주소는 **누구나 볼 수 있습니다.** 검색 제외(`noindex`)는 비공개가 아닙니다.

## 처음 한 번
1. https://github.com/new 에서 이름 `uiux-demo`, **Public**, 다른 항목은 모두 끈 채로 만듭니다.
2. cmd에서:
```
cd /d D:\MyStudio\01_Projects\05_uiux
node tools\build-pages.js
cd _site
git init -b main
git add .
git commit -m "업종별 예시 화면"
git remote add origin https://github.com/<내 아이디>/uiux-demo.git
git push -u origin main
```
3. 새 저장소의 **Settings → Pages**에서 Source `Deploy from a branch`, Branch `main` / `/ (root)`, **Save**.
4. 1~2분 뒤 `https://<내 아이디>.github.io/uiux-demo/` 를 휴대폰에서 엽니다.

## 화면을 고친 뒤
```
cd /d D:\MyStudio\01_Projects\05_uiux
node tools\build-pages.js
cd _site
git add -A
git commit -m "화면 수정"
git push
```

## 올라가는 것
- `showcase\`의 첫 페이지, 랜딩 6개, 색상 견본, 직접 그린 그림
- `guide\`의 CSS·JS

분석 기록(`references\`), 문서(`docs\`), 사진(`showcase\images\`)은 올리지 않습니다. 그래서 교육 화면은 사진 없이 보입니다.

## 그만 공개하려면
`uiux-demo` 저장소의 **Settings → Pages**에서 게시를 해제합니다.

## 휴대폰에서 볼 것
- [ ] 가로로 밀리지 않는가
- [ ] 메뉴가 열리고, 누르면 해당 위치로 가는가
- [ ] 히어로 3안을 바꿔도 글자가 잘리지 않는가
- [ ] 입력할 때 화면이 확대되거나 버튼이 키보드에 가리지 않는가
- [ ] 아래 고정 막대가 내용을 가리지 않는가
