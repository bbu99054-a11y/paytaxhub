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

