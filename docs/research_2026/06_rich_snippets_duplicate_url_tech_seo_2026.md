# 06. 리치 스니펫 확보 및 중복 URL·색인 문제 방지 기술 문서 (2026)

작성 기준: 2026년 11월 | 관점: 테크니컬 SEO · 구조화 데이터 · 국제화(i18n)·인덱싱 엔지니어링

## 1. 2026년 Google 구조화 데이터(Schema) 지각변동과 전략 분리

2025년 하반기(`EstimatedSalary`, `CourseInfo`, `ClaimReview`, `LearningVideo` 등 7종 은퇴)와 **2026년 5월 7일(Google 검색 내 모든 일반 사이트 대상 `FAQPage` 리치 결과 완전 폐지)** 이후, 스키마 전략은 "SERP 아코디언 노리기"에서 **"리치 카드 정합성 + AI 검색 엔티티 파싱"**으로 전환되었다.

| 스키마 타입 | 2026년 SERP 리치 결과 상태 | 실무 운용 규칙 |
| :--- | :--- | :--- |
| **`WebApplication` / `SoftwareApplication`** | **활성** (웹 도구·앱 카드 및 속성 이해) | 모든 계산기 페이지에 적용. `applicationCategory: "FinanceApplication"`, `operatingSystem: "All"`, `offers(price: "0", priceCurrency)` 명시. 화면에 실제 리뷰 기능이 없는 **허위 `aggregateRating` 삽입 절대 금지**(수동 조치 페널티). |
| **`BreadcrumbList`** | **활성** (SERP 경로 표시 및 계층 인식) | 홈 -> 카테고리(`/guides/` 등) -> 상세 페이지 계층을 JSON-LD와 상단 시각 브레드크럼으로 100% 일치시킨다. |
| **`Article`** | **활성** (발행일·수정일·작성자 E-E-A-T 신호) | 심층 가이드·칼럼 페이지에 적용. `datePublished`, `dateModified`, `author`(`Organization` 또는 검증된 인물) 정확히 기록. |
| **`FAQPage`** | **2026.05.07부 구글 리치 결과 완전 종료** (네이버도 미지원) | 리치 스니펫 기대를 버리고 **AI 검색(ChatGPT/Perplexity/Google AIO)용 Q&A 추출 보조 신호**로만 유지. 질문·답변은 가시 본문과 글자 하나까지 일치해야 한다. |
| **`HowTo`** | **데스크톱·모바일 리치 결과 비노출** | AI 파싱 보조로만 제한 사용하거나 `Article` 본문의 번호 리스트로 통합한다. |

### 1.1 스키마 정합성 핵심 원칙
- 한 페이지에 동일 스키마(`FAQPage` ×2, `Article` ×2 등)를 중복 출력하지 않는다.
- 구조화 데이터는 최종 색인 대상인 **정규(Canonical) URL에만 존재**해야 하며, 가시 본문에 없는 숨김 텍스트를 JSON-LD에 넣지 않는다.

## 2. 중복 URL 및 크롤 예산(Crawl Budget) 통제 기술 규칙

계산기 웹앱은 공유 파라미터, 슬래시 혼용, 모바일 분리 URL 때문에 색인 중복 오류가 가장 잦다.

### 2.1 쿼리 파라미터(`?salary=...`) 중복 색인 방어
계산 결과 공유 링크(`/?salary=50000000&side=12000000`)가 크롤러에 의해 개별 색인되면 수천 개의 얇은 중복 URL이 생성된다.
1. **마스터 URL 절대경로 Canonical 고정**: 어떤 쿼리 파라미터가 붙어 열려도 `<link rel="canonical">`은 반드시 파라미터가 없는 깨끗한 기본 URL(예: `https://example.com/`)을 가리킨다.
2. **내부 HTML 링크 오염 금지**: HTML 내 `<a href>` 크롤링 경로에는 `?sal=`, `?utm_`, `?mode=` 같은 파라미터를 달지 않고 깨끗한 정적 경로만 노출한다.
3. **구글 서치콘솔(GSC) 상태 판독**: 파라미터 URL이 `"적절한 표준 태그가 있는 대체 페이지"`로 분류되면 정상 방어 상태다.

### 2.2 Trailing Slash(`/`) 및 리디렉션 체인 0화
Google은 `/guides/irp`와 `/guides/irp/`를 별개 URL로 본다.
1. **규칙 고정**: 디렉토리형 정적 라우트는 끝 슬래시(`/`), 단일 파일(`.html`)은 파일명 끝으로 통일한다(Vercel 호스팅 시 `cleanUrls: false, trailingSlash: true`로 불필요한 308 리디렉션 방지).
2. **4단 정합성 일치**: ① 서버 실제 응답(`200 OK`, 리디렉션 0건), ② `<link rel="canonical">`, ③ HTML 내부 `<a href>`, ④ `sitemap.xml`의 `<loc>`가 1바이트도 다름없이 일치해야 한다.
3. **금지 결함**: Canonical 끝에 `?`가 붙는 오류, 상대경로 Canonical(`/33-tax/`), 리디렉션 대상 URL의 사이트맵 등록을 금지한다.

## 3. 다국어(i18n) `hreflang` 무결성 규칙

한국어 기본 사이트에 영어(`/en/...`) 등 다국어 웨지를 결합할 때 아래 규칙을 어기면 Google이 `Missing Return Links` 오류로 다국어 클러스터 전체를 무효화한다.

1. **1:1 양방향 대칭(Reciprocal Return Links) 필수**: 루트(`/`)가 `/en/korea-freelance-tax/`를 `hreflang="en"`으로 가리키면, `/en/...` 역시 루트(`/`)를 `hreflang="ko"`로, 자기 자신을 `hreflang="en"`으로 상호 선언해야 한다. 대응 외국어 페이지가 없는 단독 한국어 서브 계산기는 억지로 영문 페이지를 연결하지 말고 자기 참조(`ko`, `x-default`)만 둔다.
2. **교차 언어 Canonical 절대 금지**: 영문 페이지(`/en/...`)의 `<link rel="canonical">`은 반드시 **영문 페이지 자기 자신**을 가리켜야 한다(한국어 루트로 Canonical을 걸면 `hreflang` 전체가 무시됨).
3. **`x-default` 및 차단 페이지 배제**: `x-default`는 클러스터당 기본 허브 1곳에 지정하고, `noindex`나 `robots.txt`로 막힌 URL은 `hreflang` 목록에서 제거한다.

## 4. GSC 색인 오류 트러블슈팅 & 2026 색인 파이프라인

| GSC / 서치어드바이저 상태 | 핵심 원인 | 즉시 조치 규칙 |
| :--- | :--- | :--- |
| **중복, Google이 사용자와 다른 표준 선택** | 내부 링크·Sitemap·Canonical 불일치, 또는 두 페이지 내용이 80%+ 유사 | 4단 URL 일치 점검, 유사 페이지 통합 또는 고유 데이터 60%+ 보강 |
| **페이지에 리디렉션이 있음** | Trailing slash 미스매치(308), `http/https` 또는 `www` 혼용 | `sitemap.xml`과 내부 링크를 최종 `200 OK` 주소로 교체 |
| **크롤링됨 - 현재 색인되지 않음** | Thin Content, 계산기 위젯 외 고유 본문 부족, 내부 링크 고립 | 본문 1,800자+/고유 비교표 보강, 허브 페이지에서 직접 링크 추가 |
| **Missing return links (hreflang)** | 단방향 `hreflang` 선언 또는 상대경로 오기입 | 절대경로 기반 1:1 상호 대칭 매트릭스 자동 검증 |

- **`sitemap.xml` 정밀 `lastmod` & 다중 검색엔진**: 정적 파일이 실제 존재하는 `200 OK` URL만 수록하고, `lastmod`는 세법·본문이 실제로 변경된 날짜만 갱신한다. 한국 트래픽 확보를 위해 네이버 서치어드바이저(`Yeti` 허용)와 IndexNow(Bing/ChatGPT Search 및 네이버 변경 통지)를 병행한다.
