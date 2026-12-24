# Ant Design (기업용 관리자 디자인 시스템)

| 항목 | 내용 |
|---|---|
| 주소 | https://ant.design (디자인 원칙: /docs/spec/) |
| 무엇 | 알리바바·앤트그룹의 기업용 관리자 디자인 시스템. **국내 관리자 화면에서 가장 많이 쓰임** |
| 수집한 날짜 | 2026-12-24 |
| 고른 이유 | 국내 개발자·사용자에게 익숙한 관리자 화면의 기준. 목록·양식·상세·예외 페이지 템플릿 공개 |
| 값의 출처 | `antd` 6.7.4 원본 코드 (unpkg: `es/theme/themes/seed.js`, `shared/gen*.js`, `default/colors.js`, 컴포넌트 `style/*.js`) |
| 문서 | 디자인 원칙 문서 17개를 **마크다운 원본(.md)** 으로 받아 읽음 (Ant Design이 `문서주소.md`로 공개) |

## 참고한 페이지
| 분류 | 페이지 |
|---|---|
| 기초 | 레이아웃(layout), 글꼴(font), 근접(proximity) |
| 전역 | 메뉴(navigation), 피드백(feedback), 버튼(buttons), 데이터 형식(data-format), 문구(copywriting) |
| 데이터 | 입력(data-entry), 목록(data-list), 상세(detail-page) |
| 화면 템플릿 | 목록 페이지(research-list), 양식 페이지(research-form), 빈 화면(research-empty), 예외 페이지(research-exception), 메시지·피드백(research-message-and-feedback), 메뉴(research-navigation) |

## 파일 안내
| 파일 | 내용 |
|---|---|
| `tokens.json` | 값 (원본 코드의 계산식으로 구한 값) |
| `foundations.md` | 글자 단계, 크기, 색, 간격, 접근성 대비 문제 |
| `components.md` | 버튼, 입력, 표, 알림(message·notification), 데이터 형식 |
| `layout.md` | 화면 틀, 메뉴, 화면 템플릿 (목록·양식·상세·예외) |
| `notes.md` | 배울 점, **세 시스템 비교와 관리자 가이드 결정 제안** |
