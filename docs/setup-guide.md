# 새 컴퓨터 셋팅 가이드

## 1. 설치할 프로그램
| 프로그램 | 버전 (2026-12-24 기준) | 확인 명령 (cmd) |
|---|---|---|
| Git | 2.56 | `git --version` |
| Node.js | 26.13 | `node -v` |
| VS Code | 최신 | - |
| Chrome | 최신 | - |

## 2. 프로젝트 받기와 도구 설치
저장소: https://github.com/jangwoo07107-pixel/05_uiux (비공개라면 GitHub 로그인 필요)

**이 컴퓨터에 처음 받을 때**
```cmd
cd /d D:\MyStudio\01_Projects
git clone https://github.com/jangwoo07107-pixel/05_uiux.git 05_uiux
cd /d D:\MyStudio\01_Projects\05_uiux
rem package.json에 적힌 도구(Playwright) 설치
npm install
rem Playwright가 쓰는 브라우저 설치
npx playwright install chromium
rem 설치 확인
npx playwright --version
rem 도구가 잘 도는지 확인 (모든 색상표가 기준을 통과했습니다 가 나오면 정상)
node tools\check-contrast.js
```

**이미 받아 둔 컴퓨터에서 이어서 할 때**
```cmd
cd /d D:\MyStudio\01_Projects\05_uiux
git pull
rem package.json이 바뀌었을 수 있으니 한 번 더 (바뀐 것이 없으면 금방 끝남)
npm install
```

## 3. VS Code 확장
| 확장 | 용도 |
|---|---|
| Live Server | HTML 페이지 미리보기 |
| Markdown Preview Enhanced | 문서 미리보기 |
| Color Highlight | 코드 안의 색상값을 색으로 표시 |

## 4. Claude Code 플러그인·스킬
- 기본 제공 스킬(`claude-in-chrome`, `frontend-design`, `skill-creator`)은 따로 설치할 필요가 없습니다.
- 프로젝트 스킬 `extract-design-system` (2026-12-24 만듦)
  - 위치: `.claude\skills\extract-design-system\` (`SKILL.md`, `scripts\extract.js`)
  - 직접 만든 스킬이라 다시 받을 곳이 없으므로 **Git에 올립니다**. 새 컴퓨터에서는 clone만 하면 따로 설치할 것이 없습니다 (Playwright는 위 2번의 `npm install`로 설치).
  - 사용: Claude Code에서 "https://… 사이트 분석해 줘" 또는 `/extract-design-system`
  - 스크립트만 직접 실행하기 (cmd):
    ```cmd
    cd /d D:\MyStudio\01_Projects\05_uiux
    node .claude\skills\extract-design-system\scripts\extract.js references\01_사이트이름 https://주소
    ```

## 4-1. 프로젝트 도구 (설치 필요 없음)
| 도구 | 용도 | 실행 (cmd) |
|---|---|---|
| `tools\check-contrast.js` | 색상표의 흰 배경 대비 검사 (500단계 3:1, 600단계 이상 4.5:1) | `node tools\check-contrast.js` 또는 `node tools\check-contrast.js 검사할파일.css` |
| `tools\section-scan.js` | 업종별 사이트의 메뉴·섹션·색·글꼴 분석 + 캡처 | `node tools\section-scan.js <저장폴더> <이름> <주소>` |
| `tools\check-a11y.js` | 접근성 자동 검사 + 가로 넘침 + 콘솔 오류 (axe-core) | `node tools\check-a11y.js showcase\index.html` |
| `tools\new-project.js` | 새 프로젝트 시작 파일 만들기 | `node tools\new-project.js <만들 폴더>` |
| `showcase\index.html` | 디자인 가이드 견본 페이지 | VS Code에서 파일 우클릭 → **Open with Live Server** |
| `showcase\fonts.html` | 무료 웹폰트 13종 견본 (불러오기 상태 표시) | 위와 같음 |
| `showcase\colors.html` | 브랜드 세트 6가지와 배경 조합 패턴 견본 | 위와 같음 |
| `showcase\admin.html` | 관리자 화면 7종 견본 (오른쪽 아래 막대로 화면·브랜드 바꾸기) | 위와 같음 |

- 가이드 글꼴(Pretendard)은 인터넷(CDN)에서 불러옵니다. 인터넷이 없으면 기본 글꼴로 보입니다.

## 5. Git에 없는 파일
| 파일/폴더 | 이유 | 새 컴퓨터에서 준비하는 방법 |
|---|---|---|
| `node_modules\` | `npm install`로 다시 설치 가능 | `npm install` |
| Playwright 브라우저 | 사용자 폴더에 따로 설치됨 | `npx playwright install chromium` |
| `references\*\screenshots\` | 캡처 용량이 큼 | 필요하면 추출 스크립트로 다시 캡처하거나 USB·클라우드로 복사 |
| `references\sections\*\screenshots\` | 업종 분석 캡처, 용량이 큼 | `tools\section-scan.js`로 다시 캡처 (각 업종 폴더 README에 명령) |
| `references\admin\*\screenshots\` | 관리자 디자인 시스템 문서 그림 (Shopify 등 저작물) | 필요하면 각 시스템 문서에서 다시 보기. 분석 내용은 문서에 모두 정리되어 있어 없어도 됨 |
| Claude Code 메모리 (`C:\Users\사용자\.claude\projects\…\memory\`) | 컴퓨터마다 따로 저장됨 | 옮길 필요 없음. 중요한 결정은 모두 `CLAUDE.md`와 `docs\progress.md`에 적혀 있음 |

## 6. Git 사용 방법
### 처음 한 번
```cmd
cd /d D:\MyStudio\01_Projects\05_uiux
git init
git add .
git commit -m "프로젝트 기본 구조 생성"
rem GitHub에 저장소를 만든 뒤
git remote add origin <저장소 주소>
git branch -M main
git push -u origin main
```

### 매일 하는 순서
```cmd
cd /d D:\MyStudio\01_Projects\05_uiux
rem 1. 작업 시작 전에 최신 내용 받기
git pull
rem 2. 작업 후 바뀐 내용 확인
git status
rem 3. 올리기
git add .
git commit -m "무엇을 했는지"
git push
```

### 두 컴퓨터를 번갈아 쓸 때
- 작업 시작 전에 **반드시 `git pull`**, 작업을 마치면 **반드시 `git push`** 합니다.
- 캡처는 Git에 없으니 다른 컴퓨터에서는 따로 옮기거나 다시 캡처합니다.

## 7. 문제 해결
| 증상 | 해결 |
|---|---|
| `npx playwright` 실행 시 브라우저가 없다고 나옴 | `npx playwright install chromium` |
| `git push` 거절됨 | 먼저 `git pull` 한 뒤 다시 push |
| 견본 페이지 글꼴이 이상함 | 인터넷 연결 확인 (Pretendard를 CDN에서 불러옴) |
| 견본 페이지가 안 열림 / 스타일이 없음 | 파일을 직접 더블클릭하지 말고 VS Code **Open with Live Server**로 열기 (상대 경로 CSS) |
| (Claude 작업 참고) Git Bash에서 `/경로` 인자가 `C:\Program Files\Git\경로`로 바뀜 | 명령 앞에 `MSYS_NO_PATHCONV=1` (2026-12-24 Carbon 분석 때 겪음) |
