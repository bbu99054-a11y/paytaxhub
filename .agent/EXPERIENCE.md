# [HARNESS² LIVING MEMORY] EXPERIENCE & POST-MORTEM LOG (에이전트 오답노트)

> **이 문서의 역할**: 구글 리서치의 `Harness²(arXiv:2610.14224)` 아키텍처에 정의된 **자가 진화 기억 저장소(Living Memory)**입니다.  
> 과거에 겪었던 세무·건보료 수식 오차, 구글 애드센스(YMYL) 거절 사유, 브라우저 호환성 문제를 기록하여 AI가 똑같은 실수를 다시는 반복하지 않도록 합니다.

---

## Lesson 01. 총수입금액(매출) vs 필요경비 차감 후 소득금액(순소득) 혼동 금지
- 증상: 직장인이 부업으로 연 2,500만 원(3.3% 프리랜서 매출)을 벌었을 때, 미숙한 계산기가 단순 매출 2,500만 원만 보고 "보수외 소득 2,000만 원 초과로 건보료 폭탄 부과 대상"이라고 잘못 판정함.
- 원인: 국민건강보험법 시행령 제41조 및 소득세법 제19조에서 말하는 '사업소득금액'은 총수입금액(연간 총매출)이 아니라 **필요경비(단순경비율 등)를 차감한 후의 순소득금액**임. 예를 들어 단순경비율 64.1%가 적용되는 IT/디자인 프리랜서가 연 매출 2,500만 원을 올렸다면 실제 보수외 소득금액은 `2,500만 원 × (1 - 0.641) = 897.5만 원`이므로 건보료 추가 부과 기준(연 2,000만 원)에 한참 미달하여 추가 건보료는 0원임.
- 해결책:
  ```javascript
  const expenseAmount = Math.floor(sideGrossRevenue * expenseRate);
  const netSideIncome = Math.max(0, sideGrossRevenue - expenseAmount);
  // 건보료 임계점(20,000,000원) 비교는 반드시 netSideIncome 기준으로 수행!
  ```
- 교훈: 세무·건보료 시뮬레이터에서 매출(Gross Revenue)과 소득금액(Net Income)을 구분하지 않으면 사용자에게 잘못된 공포를 심어주어 도구의 신뢰도가 즉시 붕괴된다.

---

## Lesson 02. 건강보험 소득월액 보험료(보수외 소득 2,000만 원 초과분) 산식 및 회사 통보 진실
- 증상: 보수외 소득금액이 연 2,400만 원일 때, 전체 2,400만 원에 대해 건보료를 매기거나 "회사 인사팀으로 건보료 인상 통지서가 날아간다"고 잘못 안내함.
- 원인:
  1. 현행 국민건강보험법 시행령 제41조는 연 2,000만 원을 공제한 **초과 금액(2,400만 - 2,000만 = 400만 원)**에 대해서만 12개월로 나누어 소득월액을 산정함.
  2. 직장가입자의 보수외 소득월액 보험료는 회사 급여 원천징수분(보수월액 보험료)과 완전히 분리되어 **가입자 본인의 자택 주소지(또는 개인 고지서)**로 별도 청구되므로 회사 인사팀은 알 수 없음. (단, 타 사업장에 4대보험 직장가입자로 이중 취업하거나 직원을 고용해 직장가입자 사업장이 된 경우만 예외).
- 해결책:
  ```javascript
  const THRESHOLD = 20_000_000;
  const excessAnnual = Math.max(0, netSideIncome - THRESHOLD);
  const monthlyIncomeBase = Math.floor(excessAnnual / 12);
  const monthlyHealthIns = Math.floor((monthlyIncomeBase * 0.0709) / 10) * 10;
  const monthlyLongTermCare = Math.floor((monthlyHealthIns * 0.1295) / 10) * 10;
  ```
- 교훈: 직장인이 가장 궁금해하는 '회사 발각 여부'와 '초과분만 부과된다는 팩트'를 법령 근거와 함께 정확히 산출해 주어야 기존 포털 계산기를 압도할 수 있다.

---

## Lesson 03. 국고금관리법 제47조에 따른 10원 미만 절사(원 단위 버림) 규칙
- 증상: 원천징수세액(3.3%)이나 건강보험료, 결정세액을 계산할 때 단순 `Math.round()`를 사용하여 실제 홈택스·건보공단 고지 금액과 1~9원씩 오차가 발생함.
- 원인: 대한민국 국고금관리법 제47조 제1항 및 소득세법 원천징수 규정에 따라 국세·지방세 및 공과금 산출 시 10원 미만의 단수는 절사(버림) 처리함.
- 해결책:
  ```javascript
  export function truncateWon(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    return Math.floor(amount / 10) * 10;
  }
  ```
- 교훈: 금융·세무 계산기는 단 1원의 반올림 오차도 용납되지 않는다. 원 단위 절사 함수를 코어 유틸리티로 강제 적용해야 프로브 검증을 통과한다.

---

## Lesson 04. 근로소득 + 사업소득 합산 종합소득세 누진세율 구간 점프 및 기납부세액 차감
- 증상: 본업 연봉과 부업 소득을 각각 따로 계산해서 더했더니 실제 5월 종합소득세 신고 시 발생하는 누진세율 구간 상승분(세금 폭탄)을 전혀 잡아내지 못함.
- 원인: 종합소득세는 `(근로소득 과세표준 + 부업 소득금액)`을 합산한 전체 종합소득 과세표준에 누진세율(6% ~ 45%)을 곱해 산출세액을 구한 뒤, 본업 연말정산에서 이미 낸 결정세액과 부업에서 떼인 3.3% 원천징수세액을 차감하여 최종 5월 추가 납부(또는 환급) 세액을 결정함.
- 해결책:
  1. 본업 단독 과세표준 기준 산출세액($T_{\text{salary}}$)과 합산 과세표준 기준 산출세액($T_{\text{combined}}$)의 차액($\Delta T = T_{\text{combined}} - T_{\text{salary}}$)을 부업으로 인한 순증 세액으로 산출.
  2. 이미 원천징수된 3.3%(소득세 3% + 지방소득세 0.3%) 기납부세액과 비교하여 음수면 5월 환급, 양수면 5월 추가 납부로 명확히 판별.

---

## Lesson 05. 퇴직금 산출 시 평균임금 vs 통상임금 자동 교차 검증 (근로기준법 제2조 제2항)
- 증상: 퇴직 전 3개월 동안 무급휴직이나 잔업 감소로 급여가 줄어든 근로자의 퇴직금을 단순 3개월 평균임금으로만 계산해 법정 기준보다 적게 산출함.
- 원인: 근로기준법 제2조 제2항에 의거하여 산출된 1일 평균임금이 그 근로자의 1일 통상임금보다 적으면 **통상임금액을 평균임금으로 간주**하여 퇴직금을 계산해야 함.
- 해결책:
  ```javascript
  const effectiveDailyWage = Math.max(dailyAverageWage, dailyOrdinaryWage);
  const isOrdinaryApplied = dailyOrdinaryWage > dailyAverageWage;
  ```
- 교훈: 평균임금과 통상임금을 동시에 계산해 더 큰 금액을 자동 채택하고 그 법적 사유를 배지로 표시해 주는 것이 기존 포털 퇴직금 계산기와의 결정적 차별점이다.

---

## Lesson 06. 엑셀(Excel) CSV 한글 깨짐의 비밀 (UTF-8 BOM 필수)
- 증상: 웹에서 생성한 세무·건보료 시뮬레이션 결과 CSV 파일을 윈도우 엑셀에서 더블 클릭하면 한글이 외계어로 깨짐.
- 원인: 마이크로소프트 엑셀은 파일 맨 앞에 UTF-8 식별자(BOM: `\uFEFF`, 바이트로는 `0xEF, 0xBB, 0xBF`)가 없으면 구형 ANSI(CP949)로 강제 해석함.
- 해결책:
  ```javascript
  const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
  const blob = new Blob([bom, csvContent], { type: "text/csv;charset=utf-8;" });
  ```

---

## Lesson 07. 구글 애드센스(YMYL) 승인 심사 통과를 위한 더미 광고판 배제 및 세무 면책조항 원칙
- 증상: 세무·금융 계산기 웹 도구에 회색 박스로 '광고 영역' 더미 플레이스홀더를 노출하거나 법적 면책조항(Disclaimer)이 없는 상태로 애드센스 심사를 신청하면 "가치 없는 콘텐츠 / 사이트 준비 중" 사유로 거절됨.
- 해결책:
  1. 애드센스 승인 전에는 UI 상에서 더미 광고 박스를 100% 배제하고 순수 완결형 전문 세무 시뮬레이터로 렌더링.
  2. 하단 본문 및 푸터에 2026년 귀속 세법 기준일, 모의계산 면책조항(법적 효력 고지), 개인정보처리방침(`privacy.html`), 이용약관(`terms.html`), 서비스 소개(`about.html`)를 독립 정적 파일로 완비.

---

## Lesson 08. 구글 Harness² 폐루프 자가 치유와 실행 궤적 대조 (Propose-Probe-Compose)
- 증상: 단순 Pass/Fail만 출력하는 테스트 러너는 에이전트가 수식을 수정했을 때 이전 실행 대비 어느 구간에서 오차가 줄거나 늘었는지(Behavioral Contrast) 알려주지 못해 똑같은 수식 실수를 반복함.
- 해결책:
  1. `scripts/harnessHelper.mjs`에 오픈소스 `Harness²(arXiv:2610.14224)`의 실행 궤적 기록(`.agent/trace_history.json`) 및 구조화된 오답 페이로드(`.agent/failures.json`) 발급 루프를 탑재.
  2. Gate 1(세법·건보료 수학 코어 프로브) -> Gate 2(YMYL 시맨틱 DOM & 한국어 조판 오딧) -> Gate 3(2-gram 자카드 유사도 고유율 >= 60% 게이트)의 3단계 완전 자동화 유지.

---

## Lesson 09. Vercel + Cloudflare 연동 시 CNAME Flattening 및 정적 모듈 라우팅
- 증상: Cloudflare를 사용하는 도메인에서 Vercel의 범용 IP(`76.76.21.21`)로 A 레코드를 걸면 Vercel 대시보드에 `DNS Change Recommended` 경고가 뜨며, 프록시(주황색 구름)를 켜두면 SSL 인증서 발급이 실패함. 또한 `mvp` 폴더에 정적 HTML이 있고 `src/core`에 ES 모듈이 위치한 구조에서 별도 라우팅 설정이 없으면 404가 발생함.
- 해결책:
  1. Cloudflare DNS 설정 시 Proxy status는 반드시 `DNS only`(회색 구름)로 설정하여 Vercel의 Let's Encrypt 챌린지가 막히지 않도록 함.
  2. 루트(`@`)와 `www` 모두 Vercel이 부여한 프로젝트 전용 CNAME 주소(`[hash].vercel-dns-[xxx].com`)로 설정 (Cloudflare의 CNAME Flattening 활용).
  3. 프로젝트 루트에 `vercel.json`을 두고 `{"source": "/src/(.*)", "destination": "/src/$1"}, {"source": "/(.*)", "destination": "/mvp/$1"}` 규칙으로 정적 페이지와 ES 모듈을 무손실 서빙.

---

## Lesson 10. 실도메인(`paytaxhub.com`) 전환 시 Canonical 불일치 색인 거부 및 Sitemap/Robots 누락 방지
- 증상: 도메인(`https://paytaxhub.com`)을 구매해 배포했음에도 HTML 내부의 `<link rel="canonical">`, `hreflang`, `JSON-LD`에 개발 당시 임시 도메인(`https://njob-tax.kr`)이 남아 있으면 구글 서치콘솔이 "사용자가 선택한 표준 페이지가 아님(Duplicate, Google chose different canonical than user)"으로 색인을 전면 거부함. 또한 `mvp/robots.txt`와 `mvp/sitemap.xml`이 없으면 하위 롱테일 라우트 수집이 지연됨.
- 해결책:
  1. 5대 도구 페이지, 3대 정책 문서, 마크다운 백링크 생성기(`src/core/taxEngine.mjs`, `mvp/app.js`)의 모든 도메인과 공식 이메일을 `https://paytaxhub.com` 및 `contact@paytaxhub.com`으로 일괄 동기화.
  2. `mvp/robots.txt`와 `mvp/sitemap.xml`을 생성하고, Gate 2(`scripts/audit.mjs`)에서 임시 도메인 잔존 여부와 사이트맵·로봇 파일 무결성을 자동 감사하도록 강제.

---

## Lesson 11. 다국어 Hreflang 1:1 양방향 대칭(Reciprocal Return Links) 원칙 및 애드센스 2주 패스트트랙 색인 볼륨 확보
- 증상:
  1. 글로벌 확장을 위해 한국어 기본 페이지들을 `/kr/` 하위 폴더로 내리고 루트(`/`)에 리다이렉트나 언어 선택 화면만 두면 애드센스 심사 봇(`Mediapartners-Google`)이 루트 진입 시 '콘텐츠 없음/탐색 오류'로 즉시 거절함.
  2. 한국어 서브 계산기(`/health-insurance/`, `/33-tax/`, `/severance/`)가 영문 통합 페이지(`/en/korea-freelance-tax/`)를 `hreflang="en"`으로 가리키는데, 정작 영문 페이지는 루트(`/`)만 가리키면 구글 서치콘솔에서 `Missing Return Links(역방향 링크 누락)` 에러가 발생하여 다국어 클러스터 전체가 무시됨.
  3. 계산기 5개 + 정책 문서 3개(총 8개 URL)만으로는 도메인 전체 색인 볼륨이 부족해 자동 필터에서 `가치 없는 콘텐츠(Low Value Content)` 판정을 받을 위험이 높음.
- 해결책:
  1. 한국어 기본 언어는 루트(`/`)에 유지하고 외국어만 `/en/...` 서브폴더로 배치하되, 1:1 대응하는 루트(`/`)와 `/en/korea-freelance-tax/`만 양방향 `hreflang`으로 묶고 단독 한국어 라우트는 `hreflang="ko"` 및 `hreflang="x-default"` 자기 참조로 정규화.
  2. 계산기 5종을 뒷받침하는 고밀도 YMYL 실전 세무·건보료 케이스 가이드 아카이브(`/guides/` 허브 및 6대 심층 라우트)를 구축하여 총 15개(계산기·가이드 12종 + 정책 3종)의 고유 정적 URL을 `sitemap.xml`에 등록하고, Gate 2(`scripts/audit.mjs`)와 Gate 3(`scripts/similarity.mjs` 66쌍 전수 고유율 검증)로 상시 감시.

---

## Lesson 12. AI UI 슬롭(AI-Slop) 탈피 및 브라이트 핀테크 원장(Bright Emerald & Paper Ledger) UX 설계
- 증상:
  1. LLM 기본 블루(`#1d4ed8`) + 쿨그레이(`#f8fafc`) 조합, 상단 둥근 알약 배지, 동일한 크기의 2×2 회색 KPI 박스 나열은 전형적인 AI 생성 템플릿(`Nutlope/hallmark` 지정 AI Slop) 인상을 주어 YMYL 세무 도구의 전문성과 체류율을 떨어뜨림.
  2. 상단 여백과 요약 박스가 비대해 시뮬레이터 본체가 뷰포트 하단(`top: 422px`)으로 밀려나고, 연봉 입력창에 `50000000`처럼 원시 숫자만 노출되어 사용자가 0의 개수를 세어야 하는 UX 마찰 발생.
  3. 4개 아이템이 있는 2열 그리드에서 첫 번째 카드를 전체 폭(`1 / -1`)으로 넓히면 나머지 3개 카드가 2열에 배치되면서 마지막 줄 우측에 빈 구멍(Orphan Grid Cell)이 생기는 레이아웃 결함 발생.
- 해결책:
  1. 배경을 밝고 따뜻한 아이보리 페이퍼(`#FAF9F5`)와 순백색 원장 카드(`#FFFFFF`), `1px solid #C8C5BA` 실선 그리드로 교체하고, 브랜드 액센트를 브라이트 핀테크 에메랄드(`#0D7A5F`)로 통일하여 Wise·Stripe Tax 스타일의 정밀 세무 원장 테마 구축.
  2. 시뮬레이터 상단 시작 위치를 `422px`에서 `298px`로 끌어올려 Above the Fold 안에 입력·결과 전체가 들어오도록 밀도를 높이고, `.kpi-grid`를 6컬럼(`repeat(6, 1fr)`)으로 설계해 상단 Verdict 배너는 `1 / -1`(6칸), 하단 보조 지표 3개는 각각 `span 2`(3등분)로 정렬하여 빈칸 없는 그리드 완성.
  3. `mvp/app.js`에 `bindLiveUnitBadge`와 `syncPresetChips`를 도입하여 숫자 입력 즉시 라벨 우측에 실시간 한국어 금액 단위(`5,000만원`, `약 2년 (730일)`, `기본공제 150만 원`)가 자동 표시되고 선택된 프리셋 칩이 활성화되도록 개선.

---

## Lesson 13. 초기 칼럼 색인 병목 차단 (Vercel Trailing Slash 정합성 · Article/Breadcrumb 스키마 · 1-Hop Crawl Mesh)
- 증상:
  1. `vercel.json`에 `"cleanUrls": true`만 있고 `"trailingSlash": true`가 빠진 상태에서 `sitemap.xml`과 `<link rel="canonical">`이 슬래시(`/guides/.../`) 또는 `.html`(`privacy.html`)로 선언되면 Vercel 서버가 308 리다이렉트를 발생시켜 구글 서치콘솔에서 `페이지에 리디렉션이 있음`으로 색인이 거부됨.
  2. 정보성 세무 칼럼(`/guides/...`)에 계산기용 `WebApplication` 스키마만 있고 `Article`(발행일·수정일·저자)과 `BreadcrumbList` 스키마 및 상단 브레드크럼 바이라인이 없으면 E-E-A-T 신뢰 신호와 사이트 계층 인식률이 떨어짐.
  3. 서브 계산기(`health-insurance`, `33-tax`, `severance`) 하단에 칼럼으로 향하는 `.crawl-mesh-grid`가 누락되거나 일부 칼럼(`other-income-88-tax`, `nhis-dependent-disqualification`)이 형제 칼럼으로부터 상호 링크를 받지 못하면 클릭 깊이(Click Depth)가 깊어져 크롤링 우선순위에서 밀림.
- 해결책:
  1. `vercel.json`을 `"cleanUrls": false, "trailingSlash": true`로 고정하여 디렉토리형 라우트(`/guides/.../`)와 정적 정책 파일(`/privacy.html` 등) 모두 리다이렉트 없이 `200 OK`로 서빙되도록 정규화.
  2. 6대 심층 칼럼에 `Article` + `BreadcrumbList` JSON-LD와 시각적 브레드크럼·최종 법령 검수일 바이라인을 추가하고, 12개 모든 도구·가이드 라우트 하단에 `.crawl-mesh-grid`를 완비하여 모든 칼럼이 최소 3곳 이상의 페이지에서 직접 내부 링크를 받도록 그물망 완성.

---

## Lesson 14. 다국가 글로벌 ISO 로케일(`/`, `/en-us/`, `/en-kr/`, `/ko-kr/`) 분리 및 언어 격리 원칙
- 증상:
  1. 영문 페이지(`/en/korea-freelance-tax/`)가 한국어 메인(`/`)의 입력 조건과 한국어 네비게이션·푸터·마크다운 리포트(`src/core/taxEngine.mjs`)·한글 CSV를 그대로 공유하여 영미권 방문자가 모든 클릭에서 한국어 페이지로 이탈함.
  2. 글로벌 확장을 위해 루트(`/`)를 비우거나 IP 리다이렉트를 걸면 `Mediapartners-Google` 애드센스 심사 봇이 빈 루트를 보고 심사 거절함.
- 해결책:
  1. 루트(`/`)는 비우지 않고 완결된 영문 글로벌 허브(실동작 글로벌 시급·세율 비교 계산기 + 영문 4대 신뢰 문서 `/about.html` 등)로 운영.
  2. 국가별 실로(`/en-us/`, `/en-kr/`, `/ko-kr/`)는 상단 네비게이션·크롤 메쉬·법적 푸터를 해당 언어권 내부로만 완전 격리하고, 타 국가·타 언어 이동은 우측 끝 리전 스위처 1곳으로만 연결.
  3. 한국어 기존 경로(`/health-insurance/`, `/33-tax/`, `/severance/`, `/guides/...`) 및 `/en/korea-freelance-tax/`는 `vercel.json` 301 영구 리다이렉트로 새 ISO 경로(`/ko-kr/...`, `/en-kr/...`)에 무손실 연결.
  4. `taxEngine`의 마크다운 리포트와 CSV 생성기는 `locale: 'en' | 'ko'`를 반드시 명시적으로 분기하여 영문 페이지에서 한국어 문자열이 절대 복사·다운로드되지 않도록 차단.



