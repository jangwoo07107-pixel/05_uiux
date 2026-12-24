# 교육 업종 관찰 기록 (업종 분석 예시)

> 수집일: 2026-12-24 · 도구: `tools\section-scan.js` · 정리 결과: `guide\patterns\industries\education-homepage.md`, `education-landing.md`
> 업종 분석을 **어떻게 하는지 보여 주는 예시**로 남겨 둔 기록입니다. 새 업종을 분석할 때 이 폴더의 형식을 그대로 따라 하면 됩니다.
> 01 프로젝트 관련 메모는 연습 프로젝트 기준입니다 (2026-12-24: 01~04는 연습용, 가이드는 앞으로의 새 프로젝트용으로 정리).

| 번호 | 사이트 | 종류 | 특징 | 기록 |
|---|---|---|---|---|
| 01 | 에듀윌 | 홈페이지 (포털) | 메뉴 대신 검색 + 전체 과정 표 | `01_eduwill.md` |
| 02 | 휴넷 | 홈페이지 (포털) | 3층 메뉴, "소개 + 카드 줄" 반복 | `02_hunet.md` |
| 03 | 해커스자격증 | 홈페이지 (판촉형) | 강사 중심, 무료 첫 행동, 팝업 많음 | `03_hackers.md` |
| 04 | 내일배움캠프 | 홈페이지 (허브) | 모집 상태별 과정, 걱정 질문 카드 | `04_nbcamp.md` |
| 05 | 휴넷평생교육원 | 홈페이지 (**학점은행제**) | 과정 이름 메뉴, 학기 D-day, 간편 상담 | `05_hunet-edubank.md` |
| 06 | 내일배움캠프 PM 과정 | **랜딩** | 요약 카드, 고정 신청 띠, 14개 섹션 | `06_nbcamp-pm.md` |

## 폴더
| 폴더 | 내용 | Git |
|---|---|---|
| `raw\` | 자동 분석 결과 (메뉴, 섹션, 색, 글꼴, 푸터) | 올림 |
| `screenshots\` | 전체·첫 화면·섹션별 캡처 | 제외 (다시 만들기: 아래 명령) |

```cmd
cd /d D:\MyStudio\01_Projects\05_uiux
node tools\section-scan.js references\sections\education 01_eduwill https://www.eduwill.net
```

## 실제 교육 프로젝트가 생기면 더 볼 것
- 그 프로젝트와 비슷한 **과정 하나짜리 랜딩** 2곳 → `education-landing.md` v1.0
