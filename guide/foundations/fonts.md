# 무료 웹폰트

> 확인일: 2026-12-24 · 견본: `showcase\fonts.html` (13종 모두 브라우저에서 불러오기 확인)
> 라이선스는 각 글꼴의 **공식 라이선스 파일 원문**으로 확인했습니다 (아래 "확인 출처").

## 0. 먼저 알아 둘 것

### 라이선스: 모두 SIL 오픈 폰트 라이선스(OFL) 1.1
이 문서의 13종은 모두 OFL입니다. OFL은 이렇게 쓸 수 있습니다.

| 할 수 있음 ✅ | 할 수 없음 ❌ |
|---|---|
| 상업적 사용 (회사 홈페이지, 광고, 유료 서비스) | **글꼴 파일만 따로 판매** |
| 웹폰트로 넣기 (CDN, 내 서버에 올리기) | 고친 글꼴을 **원래 이름 그대로** 배포 |
| 인쇄물, 영상, 로고에 사용 | |
| 내 프로젝트에 파일을 넣어 함께 배포 (라이선스 파일을 같이 둘 것) | |

- 출처 표기 의무는 없습니다. 다만 글꼴 파일을 내 서버에 직접 올릴 때는 **라이선스 파일(OFL.txt)을 함께** 두는 것이 원칙입니다.
- **주의**: "무료 폰트"라고 해도 OFL이 아닌 것이 많습니다 (개인만 무료, 웹 사용 금지, 로고 사용 금지 등). 이 목록 밖의 글꼴은 반드시 라이선스를 따로 확인하세요. 한글 무료 글꼴 모음 사이트 **눈누(noonnu.cc)** 에서 글꼴마다 허용 범위를 표로 보여 줍니다.

### 한글 웹폰트는 무겁다
한글은 글자가 1만 1천 자가 넘어서 글꼴 파일이 영문보다 수십 배 큽니다.
- **한 페이지에 글꼴은 2종까지**, 굵기는 3개까지만 불러옵니다.
- 아래 CDN 주소는 대부분 **화면에 쓰인 글자만 나눠 받는 방식**(subset, unicode-range)이라 빠릅니다. 이 주소를 그대로 쓰는 것을 권합니다.
- `font-display: swap`: 글꼴을 받는 동안 기본 글꼴로 먼저 보여 줍니다 (Google Fonts 주소의 `&display=swap`).

---

## 1. 본문용 고딕 (제목·본문 모두 가능)

| 글꼴 | 굵기 | 느낌 | 어울리는 곳 | 비고 |
|---|---|---|---|---|
| **Pretendard** ⭐ | 100~900 (가변) | 깔끔, 중립, 현대적 | **모든 업종 (가이드 기본)** | 영문·숫자가 특히 좋음. KRDS(정부)가 쓰는 Pretendard GOV의 원본 |
| **SUIT** | 100~900 (가변) | 단정, 기하학적 | 스타트업, IT, 창업 | 숫자 폭이 고름 (가격표, 통계) |
| **Wanted Sans** | 400~1000 (가변) | 약간 넓고 부드러움 | 채용, 서비스, 교육 | 원티드 제작 |
| **Spoqa Han Sans Neo** | 100~700 | 또렷, 실용적 | 앱 화면, 작은 글자 많은 곳 | 작은 크기에서 잘 읽힘 |
| **Noto Sans KR** | 100~900 | 가장 무난, 표준 | 글자 종류가 많은 곳 (한자 등) | 구글·어도비 공동 제작 (본고딕) |
| **IBM Plex Sans KR** | 100~700 | 기술적, 기업 | B2B, IT 솔루션 | IBM 제작 |
| **나눔고딕** | 400, 700, 800 | 익숙, 둥근 | 친근한 생활 서비스 | 굵기 종류가 적음 |

**왜 Pretendard를 기본으로**: 굵기를 자유롭게 고를 수 있는 가변 글꼴이고, 한글·영문·숫자의 균형이 좋으며, 가장 널리 쓰여 검증되었습니다. KRDS도 이 글꼴을 고쳐서 씁니다.

## 2. 제목용 (큰 글자에만)

| 글꼴 | 굵기 | 느낌 | 어울리는 곳 | 주의 |
|---|---|---|---|---|
| **G마켓 산스** | 300, 500, 700 | 굵고 힘 있음, 광고 느낌 | 교육 랜딩, 이벤트, 쇼핑 | 본문에 쓰면 읽기 어려움. 공식 CDN이 없어 아래 주소(눈누 공개 저장소) 또는 직접 내려받아 사용 |
| **검은고딕** (Black Han Sans) | 400 (1개) | 아주 두꺼움 | 포스터 같은 제목 한 줄 | 굵기가 하나뿐. 남용 금지 |
| **고운돋움** | 400 (1개) | 손글씨 느낌, 따뜻함 | 유아·육아, 생활, 감성 교육 | 굵기가 하나뿐 |

규칙: 제목용 글꼴은 **24px 이상의 제목에만** 씁니다. 본문·버튼·입력창은 본문용 고딕으로 씁니다.

## 3. 명조 (바탕체)

| 글꼴 | 굵기 | 느낌 | 어울리는 곳 |
|---|---|---|---|
| **Noto Serif KR** | 200~900 | 표준 명조 | 인문, 출판, 법률 |
| **고운바탕** | 400, 700 | 부드럽고 현대적인 명조 | 교육 브랜드, 에세이, 감성 |
| **나눔명조** | 400, 700, 800 | 익숙한 명조 | 전통, 공공 |

명조는 **제목이나 인용문**에 쓰고, 화면 본문은 고딕을 권합니다. 화면에서는 가는 획이 흐려 보일 수 있습니다.

## 4. 영문 보조
| 글꼴 | 쓰는 곳 |
|---|---|
| **Inter** (100~900, 가변) | 영문만 있는 사이트, 숫자 강조. 한글 글꼴과 함께 쓸 때는 Pretendard가 이미 영문이 좋아서 보통 필요 없음 |

---

## 5. 추천 조합 (제목 + 본문)

| 조합 | 제목 | 본문 | 어울리는 업종·분위기 |
|---|---|---|---|
| **기본** | Pretendard 700 | Pretendard 400 | 모든 업종. 고민되면 이것 |
| **힘 있는 교육·브랜드** | G마켓 산스 700 | Pretendard 400 | 교육 랜딩, 이벤트, 모집 |
| **신뢰감 있는 교육·인문** | 고운바탕 700 | Pretendard 400 | 아카데미, 인문 강의, 컨설팅 |
| **현대적 창업·스타트업** | SUIT 800 | SUIT 400 | 창업 지원, IT 서비스 |
| **B2B·기술** | IBM Plex Sans KR 700 | Pretendard 400 | 솔루션, 파트너 모집 |
| **따뜻함** | 고운돋움 400 | Pretendard 400 | 유아, 생활, 커뮤니티 |

조합 규칙
- **두 종류까지**. 세 종류 이상은 산만합니다.
- 서로 **분명히 다른** 글꼴을 짝짓습니다 (굵은 제목 글꼴 + 단정한 본문). 비슷한 고딕 두 개를 섞으면 실수처럼 보입니다.
- 버튼·레이블·입력창은 **본문 글꼴**을 씁니다.

---

## 6. 쓰는 법

### 기본 (Pretendard)
`guide\tokens\base.css`가 이미 불러옵니다. 따로 할 일이 없습니다.

### 제목 글꼴만 바꾸기 (예: G마켓 산스)
```html
<!-- 1. 글꼴 불러오기 (내 프로젝트 CSS보다 먼저) -->
<style>
  @font-face { font-family: "GmarketSans"; font-weight: 700; font-display: swap;
    src: url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff") format("woff"); }
</style>
```
```css
/* 2. 내 프로젝트 CSS에서 토큰만 바꾸기 */
:root {
  --font-heading: "GmarketSans", var(--font-sans);
  --font-heading-weight: 700;
}
```
제목(h1~h6, `.text-display`)에만 적용되고 본문은 Pretendard로 남습니다.

### 본문 글꼴까지 바꾸기 (예: SUIT)
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css">
```
```css
:root { --font-sans: "SUIT Variable", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif; }
```
`--font-heading`은 기본값이 `--font-sans`라서 함께 바뀝니다.

### CDN 주소 모음 (2026-12-24 작동 확인)
| 글꼴 | 불러오기 주소 | font-family 이름 |
|---|---|---|
| Pretendard | `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` | `"Pretendard Variable"` |
| SUIT | `https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css` | `"SUIT Variable"` |
| Wanted Sans | `https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css` | `"Wanted Sans Variable"` |
| Spoqa Han Sans Neo | `https://spoqa.github.io/spoqa-han-sans/css/SpoqaHanSansNeo.css` | `"Spoqa Han Sans Neo"` |
| Google Fonts 글꼴들 | `https://fonts.googleapis.com/css2?family=글꼴+이름:wght@400;700&display=swap` | 예: `"Noto Sans KR"` |
| G마켓 산스 | `https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSans{Light,Medium,Bold}.woff` (`@font-face` 직접 작성) | 직접 정한 이름 |

Google Fonts 글꼴 이름: `Noto+Sans+KR`, `Noto+Serif+KR`, `IBM+Plex+Sans+KR`, `Nanum+Gothic`, `Nanum+Myeongjo`, `Gowun+Batang`, `Gowun+Dodum`, `Black+Han+Sans`, `Inter`

**CDN 대신 직접 올리기**: 회사 사이트처럼 오래 운영할 곳은 글꼴 파일(woff2)을 내려받아 내 서버에 두는 것도 좋습니다 (외부 서비스가 바뀌어도 안전). 이때 라이선스 파일을 함께 둡니다.

---

## 7. 확인 출처
| 글꼴 | 라이선스 확인 |
|---|---|
| Pretendard | github.com/orioncactus/pretendard `LICENSE` (OFL 1.1) |
| SUIT | github.com/sun-typeface/SUIT `LICENSE` (OFL 1.1) |
| Wanted Sans | github.com/wanteddev/wanted-sans `OFL.txt` (OFL 1.1) |
| Spoqa Han Sans Neo | github.com/spoqa/spoqa-han-sans `LICENSE` (OFL 1.1) |
| Noto Sans KR, Noto Serif KR, IBM Plex Sans KR, 나눔고딕, 나눔명조, 고운바탕, 고운돋움, 검은고딕, Inter | github.com/google/fonts `ofl/글꼴이름/OFL.txt` (OFL 1.1) |
| G마켓 산스 | corp.gmarket.com/fonts 공식 페이지: "SIL Open Font License에 따라 개인 또는 기업이 영리적, 비영리적 목적으로 자유롭게 사용" |

라이선스는 바뀔 수 있으니 **실제 서비스에 쓰기 전에 한 번 더** 공식 페이지를 확인하세요.
