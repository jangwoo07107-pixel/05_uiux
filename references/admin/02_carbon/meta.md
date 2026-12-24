# IBM Carbon (기업용 업무 화면 디자인 시스템)

| 항목 | 내용 |
|---|---|
| 주소 | https://carbondesignsystem.com |
| 무엇 | IBM의 기업용 소프트웨어(데이터·클라우드·관리 도구) 디자인 시스템 |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | **정보가 많은 업무 화면**에 강함. 데이터 표, 밀도(크기) 단계, 필터, 양식, 로그인 패턴이 문서로 자세히 정리됨 |
| 값의 출처 | 공식 CSS `@carbon/styles` 1.122.0 (`css/styles.css`), 기본값은 `@carbon/react` 원본 코드로 확인 |
| 원재료 | 문서 본문은 스크래치 폴더에서 읽고 요약만 저장 |

## 참고한 페이지
| 분류 | 페이지 | 정리한 곳 |
|---|---|---|
| 기초 | 간격(spacing), 글자 세트(type sets) | foundations.md |
| 화면 틀 | UI shell 상단 바(header), 왼쪽 패널(left panel) | layout.md |
| 컴포넌트 | 데이터 표(data table), 버튼, 알림(notification), 입력창(text input) | components.md |
| 패턴 | 빈 화면, 양식(forms), 로그인, 필터링, 상태 표시 | components.md, layout.md |
| (받았지만 요약 생략) | 모달 사용법, 대시보드(데이터 시각화) | 모달 규칙은 Polaris와 같아 생략. 대시보드는 관리자 가이드 작성 때 필요하면 추가 |

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값 |
| `foundations.md` | 글자 두 세트(업무용·홍보용), 크기 6단계, 색, 간격 |
| `components.md` | 버튼, 입력창, 표, 알림, 빈 화면, 필터 |
| `layout.md` | UI shell(상단 바 + 왼쪽 메뉴), 양식·로그인 패턴 |
| `notes.md` | 배울 점, Polaris와 비교, Ant Design에서 확인할 질문 |
