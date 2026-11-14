# [SPECIFICATION CONTRACT] 직장인 N잡·부업 합산 세금 & 건보료 임계점 시뮬레이터 (N-Job Tax & Health Insurance Simulator)

> **문서 버전**: v2.0.0 (2026 귀속 소득세법·국민건강보험법 시행령 반영)  
> **표준 헌법 준수**: 100% 브라우저 클라이언트 메모리 연산 (서버 비용 0원) + 계약 우선주의 (Contract-First) + Google Research Harness² (`arXiv:2610.14224`) 3단계 검증 게이트 + 제8조 AI 흔적 전면 제거

---

## 1. 기본 정보 (Tool Overview)

### 1.1 도구 공식 명칭
- 국문: 직장인 N잡·부업 합산 종합소득세 & 건보료(회사 통보 임계점) 시뮬레이터
- 영문: Korea Side-Job & Freelance (3.3%) Combined Income Tax & NHIS Simulator

### 1.2 포지셔닝 및 차별화 (SEO Wedge)
1. 네이버 기본 계산기나 사람인이 해결하지 못하는 **본업 근로소득 + 부업 사업소득(3.3%) 합산 시의 누진세율 구간 상승분과 5월 실제 추가 납부/환급 세액**을 0.01초 만에 정밀 산출.
2. 직장인들이 가장 두려워하는 **건강보험 보수외 소득 연 2,000만 원 임계점(소득월액 보험료 부과 기준)**을 업종별 필요경비율 차감 후 순소득 기준으로 역산하여, 앞으로 얼마를 더 벌어도 안전(추가 건보료 0원)한지 시각적 안전 마진 게이지 바로 제시.
3. 삼쩜삼 등 민간 플랫폼처럼 카카오톡 간편인증이나 홈택스 로그인을 요구하지 않고, **100% 브라우저 로컬 메모리**에서 연산하여 직장인의 부업 내역 유출 우려를 원천 차단.

---

## 2. 입출력 데이터 규격 (TypeScript Data Contract)

### 2.1 직장인 부업 합산 세금 & 건보료 시뮬레이터 (`SideJobTaxInput`, `SideJobTaxOutput`)

```typescript
export type ExpenseCategoryCode =
  | 'it_creator'      // 1인 미디어·유튜버·블로거·IT 외주 (단순경비율 64.1%)
  | 'lecturer_writer' // 강사·원고료·자문·번역 (단순경비율 61.7%)
  | 'delivery_rider'  // 배달·대리운전·운송용역 (단순경비율 79.4%)
  | 'ecommerce_resell'// 스마트스토어·오픈마켓 도소매 (단순경비율 86.0%)
  | 'custom';         // 사용자 직접 경비율 입력

export interface SideJobTaxInput {
  annualSalaryGross: number;      // 본업 세전 연봉 (원, 0 ~ 1,000,000,000)
  sideAnnualRevenueGross: number; // 부업 연간 총매출/세전 수입 (원, 0 ~ 1,000,000,000)
  category: ExpenseCategoryCode;  // 업종 코드
  customExpenseRate?: number;     // custom 선택 시 경비율 (0.0 ~ 0.95)
  dependentsCount?: number;       // 본인 포함 기본공제 대상 가족 수 (기본값: 1)
  isWithheld33?: boolean;         // 부업 수입에 대해 3.3% 원천징수 여부 (기본값: true)
}

export interface HealthInsuranceResult {
  thresholdAnnual: number;        // 법정 보수외 소득 임계점 (20,000,000원)
  netSideIncome: number;          // 필요경비 차감 후 실제 보수외 소득금액 (원)
  isExceeded: boolean;            // 연 2,000만 원 초과 여부
  excessIncomeAnnual: number;     // 2,000만 원 초과 소득금액 (원)
  safeMarginNetIncome: number;    // 임계점까지 남은 여유 순소득 (원)
  safeMaxGrossRevenue: number;    // 현재 경비율 기준 건보료 안 오르는 최대 안전 매출액 (원)
  additionalMonthlyHealthIns: number;     // 월 추가 건강보험료 (7.09%, 10원 미만 절사)
  additionalMonthlyLongTermCare: number;  // 월 추가 장기요양보험료 (건보료의 12.95%, 10원 미만 절사)
  additionalMonthlyTotal: number;         // 월 추가 납부 건보+요양 합계 (원)
  additionalAnnualTotal: number;          // 연 추가 납부 건보+요양 합계 (원)
  gaugePercentage: number;                // 임계점 대비 현재 도달률 (0 ~ 200%)
  companyNotificationRisk: 'SAFE_NO_NOTIFY' | 'SELF_BILLED_ONLY'; // 회사 통보 리스크 판정
}

export interface SideJobTaxOutput {
  input: SideJobTaxInput;
  appliedExpenseRate: number;             // 적용된 필요경비율 (0 ~ 1)
  sideExpenseAmount: number;              // 인정된 부업 필요경비 금액 (원)
  netSideIncome: number;                  // 부업 소득금액 (총수입 - 필요경비)
  earnedIncomeDeduction: number;          // 근로소득공제액 (한도 2,000만 원 반영)
  earnedIncomeAmount: number;             // 근로소득금액
  salaryOnlyTaxBase: number;              // 본업 단독 과세표준
  combinedTaxBase: number;                // 본업+부업 합산 종합소득 과세표준
  salaryBracketRate: number;              // 본업 단독 한계세율 (0.06 ~ 0.45)
  combinedBracketRate: number;            // 합산 후 한계세율 (0.06 ~ 0.45)
  isBracketJumped: boolean;               // 부업으로 인한 과세표준 세율 구간 상승 여부
  incrementalNationalTax: number;         // 부업으로 인해 순증한 종합소득세 (국세, 원 단위 절사)
  incrementalLocalTax: number;            // 부업으로 인해 순증한 지방소득세 (10%, 원 단위 절사)
  incrementalTotalTax: number;            // 부업 귀속 총 결정세액 (국세+지방세)
  alreadyWithheld33Tax: number;           // 이미 원천징수로 납부한 3.3% 세액 (원 단위 절사)
  mayFinalSettlementTax: number;          // 5월 종합소득세 최종 납부(+) 또는 환급(-) 세액
  isRefundInMay: boolean;                 // 5월 환급 대상 여부 (mayFinalSettlementTax < 0)
  healthInsurance: HealthInsuranceResult; // 건보료 보수외 소득 2,000만 원 판정 결과
  realNetSideTakeHome: number;            // 세금·추가 건보료 모두 뺀 부업 실제 순수익 (원)
  effectiveBurdenRate: number;            // 부업 매출 대비 실효 세금·건보료 부담률 (%)
  markdownReport: string;                 // 노션·슬랙 공유용 마크다운 리포트 (출처 포함)
  shareUrlQuery: string;                  // 퍼머링크 공유용 쿼리스트링
}
```

### 2.2 3.3% 원천징수 양방향 역산 규격 (`Withholding33Input`, `Withholding33Output`)

```typescript
export interface Withholding33Input {
  amount: number;                 // 입력 금액 (원)
  direction: 'gross_to_net' | 'net_to_gross'; // 세전->세후 계산 또는 세후 실수령액->세전 계약금 역산
}

export interface Withholding33Output {
  grossContractAmount: number;    // 세전 총 계약 금액 (원)
  incomeTax30: number;            // 원천징수 소득세 3.0% (10원 미만 절사)
  localTax03: number;             // 원천징수 지방소득세 0.3% (10원 미만 절사)
  totalWithheld33: number;        // 3.3% 공제 합계 (원)
  netPayoutAmount: number;        // 세후 실제 입금액 (원)
}
```

### 2.3 통상임금 vs 평균임금 비교 퇴직금 규격 (`SeveranceInput`, `SeveranceOutput`)

```typescript
export interface SeveranceInput {
  serviceDays: number;            // 총 재직일수 (365일 이상 기준)
  last3MonthsSalaryTotal: number; // 퇴직 전 3개월 임금 총액 (세전, 원)
  last3MonthsDays: number;        // 퇴직 전 3개월 총 일수 (기본 90일, 89~92일)
  annualBonusTotal: number;       // 연간 상여금 총액 (원, 3/12 반영)
  unusedAnnualLeavePay: number;   // 미사용 연차수당 (원, 3/12 반영)
  monthlyOrdinaryWage: number;    // 월 통상임금 (기본급+고정수당, 원)
  monthlyPaidHours?: number;      // 월 유급 소정근로시간 (기본 209시간)
}

export interface SeveranceOutput {
  dailyAverageWage: number;       // 산출된 1일 평균임금 (원)
  dailyOrdinaryWage: number;      // 산출된 1일 통상임금 (원, 월통상임금 / 209 * 8)
  appliedDailyWage: number;       // 법정 채택 1일 기준임금 (둘 중 큰 금액)
  isOrdinaryWageApplied: boolean; // 근로기준법 제2조 제2항 통상임금 역전 특례 적용 여부
  ordinaryAdvantageAmount: number;// 통상임금 적용으로 더 받게 된 퇴직금 차액 (원)
  grossSeverancePay: number;      // 세전 퇴직금 총액 (원 단위 절사)
}
```

---

## 3. 핵심 세무·건보료 수식 명세 (Mathematical Laws)

### 3.1 근로소득공제율 (소득세법 제47조, 공제한도 2,000만 원)
1. 총급여 500만 원 이하: `총급여 × 70%`
2. 500만 원 초과 ~ 1,500만 원 이하: `350만 원 + (초과분 × 40%)`
3. 1,500만 원 초과 ~ 4,500만 원 이하: `750만 원 + (초과분 × 15%)`
4. 4,500만 원 초과 ~ 1억 원 이하: `1,200만 원 + (초과분 × 5%)`
5. 1억 원 초과: `1,475만 원 + (초과분 × 2%)` (최대 2,000만 원 한도)

### 3.2 종합소득세 8단계 과세표준 및 누진공제표 (소득세법 제55조, 2026 귀속)

| 과세표준 구간 | 세율 (%) | 누진공제액 (원) |
| :--- | :--- | :--- |
| 1,400만 원 이하 | 6% | 0원 |
| 1,400만 원 초과 ~ 5,000만 원 이하 | 15% | 1,260,000원 |
| 5,000만 원 초과 ~ 8,800만 원 이하 | 24% | 5,760,000원 |
| 8,800만 원 초과 ~ 1억 5,000만 원 이하 | 35% | 15,440,000원 |
| 1억 5,000만 원 초과 ~ 3억 원 이하 | 38% | 19,940,000원 |
| 3억 원 초과 ~ 5억 원 이하 | 40% | 25,940,000원 |
| 5억 원 초과 ~ 10억 원 이하 | 42% | 35,940,000원 |
| 10억 원 초과 | 45% | 65,940,000원 |

### 3.3 건강보험 보수외 소득월액 보험료 산식 (국민건강보험법 시행령 제41조)
- 연간 보수외 소득금액(필요경비 차감 후 `netSideIncome`)이 **2,000만 원 이하**인 경우: 추가 건보료 **0원**
- 연간 보수외 소득금액이 **2,000만 원 초과**인 경우:
  $$\text{소득월액} = \left\lfloor \frac{\text{보수외 소득금액} - 20,000,000}{12} \right\rfloor$$
  $$\text{월 추가 건강보험료} = \text{절사}_{10}(\text{소득월액} \times 0.0709)$$
  $$\text{월 추가 장기요양보험료} = \text{절사}_{10}(\text{월 추가 건강보험료} \times 0.1295)$$

---

## 4. 유니버스 정적 라우트 아키텍처 (ISO 로케일 Hub-and-Spoke), 다국어 Hreflang & 표준 도메인 규격

- **공식 프로덕션 도메인 (Canonical Origin)**: `https://paytaxhub.com`
- **공식 문의처 (Contact Email)**: `contact@paytaxhub.com`
- **글로벌 ISO 로케일 URL 아키텍처 표준 (Global EN Root + Country/Lang Silos)**:
  - 루트(`/`)는 글로벌 영문 허브(`lang="en"`, 글로벌 프리랜서 시급·계약금 역산기 + US/UK/KR 실효세율 비교)로 배치하여 `Mediapartners-Google` 및 글로벌 검색 크롤러가 빈 리다이렉트 없이 즉시 완결된 영문 도구와 콘텐츠를 수집하도록 한다.
  - 영문 공통 법적 신뢰 문서 4종(`/about.html`, `/privacy.html`, `/terms.html`, `/contact.html`)은 루트에 배치해 `/`, `/en-us/`, `/en-kr/` 등 모든 영문 실로가 공통 참조한다.
  - 한국어 내국인 실로(`/ko-kr/...`)는 기존 한국어 11개 도구·가이드와 한국어 법적 신뢰 문서 4종(`/ko-kr/about.html`, `privacy.html`, `terms.html`, `contact.html`)을 격리 수납하며, 구형 경로(`/health-insurance/`, `/33-tax/`, `/severance/`, `/guides/...`)는 `vercel.json`에서 301 영구 리다이렉트한다.
  - 한국 크로스보더 영문 실로(`/en-kr/korea-freelance-tax/`)는 구형 `/en/korea-freelance-tax/`에서 301 리다이렉트하며, 외국인·원어민 강사용 풀타임 3.3%·19% 단일세율 비교 및 영문 리포트 전용으로 격리한다.
  - 미국 현지 실로(`/en-us/...`)는 `lang="en-US"`, `$ USD` 기준으로 W-2+1099-NEC 합산 시뮬레이터(`/en-us/`)와 1099 시급·분기예납 역산기(`/en-us/1099-hourly-rate/`), IRS 기반 가이드(`/en-us/guides/...`)를 격리 운영한다.
  - 각 로케일 페이지는 번역 관계가 아닌 독립 국가 도구이므로 `hreflang`은 자기 참조(`en`, `en-US`, `ko-KR`)를 원칙으로 하여 `Missing Return Links` 오류를 원천 차단한다.

```
/mvp/index.html                                         (글로벌 영문 루트: Global Freelance Rate & Tax Comparison Hub)
├── /mvp/about.html, privacy.html, terms.html, contact.html (영문 공통 법적 신뢰 문서 4종)
├── /mvp/en-us/
│   ├── index.html                                      (미국 W-2 + 1099-NEC 합산 세금·OASDI 상한·QBI·1040-ES 시뮬레이터)
│   ├── 1099-hourly-rate/index.html                     (미국 1099 vs W-2 시급 역산 및 분기예납 계산기)
│   └── guides/
│       ├── index.html                                  (US Tax Guides Hub)
│       ├── w2-1099-social-security-cap/index.html      (2026 SSA $184,500 OASDI 상한과 W-2+1099 이중과세 방지 가이드)
│       └── quarterly-1040es-safe-harbor/index.html     (IRS Form 1040-ES 분기예납 및 Safe Harbor 가이드)
├── /mvp/en-kr/
│   └── korea-freelance-tax/index.html                  (한국 체류 외국인·원어민 강사용 3.3%·19% 단일세율 비교기)
├── /mvp/ko-kr/
│   ├── index.html                                      (한국어 메인 허브: 직장인 N잡 합산 세금 & 건보료 시뮬레이터)
│   ├── health-insurance/index.html                     (건보료 보수외 소득 2,000만 원 임계점 & 직장 통보 판독기)
│   ├── 33-tax/index.html                               (프리랜서 3.3% 원천징수 양방향 역산 & 환급 계산기)
│   ├── severance/index.html                            (통상임금 vs 평균임금 자동 비교 퇴직금 계산기)
│   ├── guides/...                                      (한국 세무·건보료·노무 실전 가이드 7종)
│   └── about.html, privacy.html, terms.html, contact.html (한국어 법적 신뢰 문서 4종)
├── /mvp/robots.txt
└── /mvp/sitemap.xml
```

---

## 4A. 2026 미국(IRS Rev. Proc. 2025-32) 및 글로벌 수식 계약

### 4A.1 Global Freelance Rate & Cross-Country Benchmark (`src/core/global/globalRateEngine.mjs`)
- 입력: `hourlyRate` (USD, 0 ~ 2,000), `billableHoursPerWeek` (1 ~ 80), `billableWeeksPerYear` (1 ~ 52), `expenseRatio` (0 ~ 0.8), `benchmarkCountry` (`'us' | 'uk' | 'kr' | 'custom'`), `customTaxRate` (0 ~ 0.6).
- 수식:
  - `annualGross = Math.round(hourlyRate * billableHoursPerWeek * billableWeeksPerYear)`
  - `businessExpenses = Math.round(annualGross * expenseRatio)`
  - `netTaxableProfit = Math.max(0, annualGross - businessExpenses)`
  - 국가별 2026 실효세+사회보장 참고 벤치마크:
    - US (Single 1099-NEC 기준: SE Tax + 2026 Federal Brackets + QBI 20% + avg 5% State reference)
    - UK (2026/27 참고: £12,570 Personal Allowance, 20%/40%/45% Income Tax + Class 4 NIC 6%/2%)
    - KR (2026 참고: 1 USD = 1,400 KRW 기준 환산 후 한국 8단계 누진세율 + 지방소득세 10% + 지역건보 추정)
  - `netAnnualTakeHome = Math.max(0, annualGross - businessExpenses - estimatedTotalTax)`
  - `effectiveNetHourly = totalHours > 0 ? Number((netAnnualTakeHome / totalHours).toFixed(2)) : 0`

### 4A.2 US W-2 + 1099-NEC Combined Tax Simulator (`src/core/us/usTaxEngine.mjs`)
- **2026 IRS Rev. Proc. 2025-32 표준공제**:
  - `single`: `$16,100`, `mfj`: `$32,200`, `hoh`: `$24,150`
- **2026 IRS 연방 소득세 7단계 과세표준 구간**:
  - `single`: `10% <= 12,400`, `12% <= 50,400`, `22% <= 105,700`, `24% <= 201,775`, `32% <= 256,225`, `35% <= 640,600`, `37% > 640,600`
  - `mfj`: `10% <= 24,800`, `12% <= 100,800`, `22% <= 211,400`, `24% <= 403,550`, `32% <= 512,450`, `35% <= 768,700`, `37% > 768,700`
  - `hoh`: `10% <= 17,700`, `12% <= 67,450`, `22% <= 105,700`, `24% <= 201,750`, `32% <= 256,200`, `35% <= 640,600`, `37% > 640,600`
- **2026 SSA OASDI 임금 상한**: `$184,500`
  - `net1099Profit = Math.max(0, gross1099Revenue - businessExpenses1099)`
  - `nese = net1099Profit * 0.9235`
  - `remainingOasdiCap = Math.max(0, 184_500 - w2Gross)`
  - `oasdiTaxableSe = Math.min(nese, remainingOasdiCap)` -> `oasdiTax = Math.round(oasdiTaxableSe * 0.124 * 100) / 100`
  - `medicareBaseTax = Math.round(nese * 0.029 * 100) / 100`
  - `additionalMedicareThreshold`: `mfj ? 250_000 : 200_000`
  - `w2OverThresh = Math.max(0, w2Gross - additionalMedicareThreshold)`
  - `combinedOverThresh = Math.max(0, w2Gross + nese - additionalMedicareThreshold)`
  - `additionalMedicareTax = Math.round(Math.max(0, combinedOverThresh - w2OverThresh) * 0.009 * 100) / 100`
  - `deductibleHalfSeTax = (oasdiTax + medicareBaseTax) * 0.5`
- **IRC §199A QBI 20% 공제 (2026 기준)**:
  - `qbiThreshold`: `mfj ? 403_500 : 201_750`, `phaseoutSpan`: `mfj ? 150_000 : 75_000`
  - `qbiIncome = Math.max(0, net1099Profit - deductibleHalfSeTax)`
  - 과세표준(QBI 공제 전)이 임계점 이하이면 `0.20 * qbiIncome`, 구간 내(SSTB 기본)이면 비례 감액, 초과 시 `0` (항상 `0.20 * taxableIncomeBeforeQbi` 상한 적용).
- **주 소득세(State Tax) & Form 1040-ES 분기예납**:
  - `stateTax = Math.round(Math.max(0, net1099Profit - deductibleHalfSeTax) * stateEffectiveRate)` (프리셋: 0% TX/FL/WA, 4.95% IL, 5.0% MA, 6.5% NY, 9.3% CA 또는 사용자 직접 입력 0%~15%)
  - `incremental1099TotalTax = incrementalFederalIncomeTax + totalSeTax + stateTax`
  - `quarterlyEstimatedPayment = Math.round(incremental1099TotalTax / 4)`

### 4A.3 한국 영문 크로스보더(`/en-kr/`) 외국인 19% 단일세율 비교 (`calculateForeignerFlatTax19`)
- 조세특례제한법 제18조의2 외국인 근로자 19% 단일세율(지방소득세 포함 20.9%, 비과세·공제 미적용 총급여 기준)과 내국인 동일 누진세율 체계 간 예상 결정세액 차이를 산출하여 한국 체류 외국인 근로자·프리랜서에게 비교 지표를 제공한다.

---

## 5. 구글 Harness² (`arXiv:2610.14224`) 3단계 품질 게이트 규격

1. **Gate 1 - Core Tax & NHIS Mathematical Probe (`scripts/probe.mjs`)**:
   - 국고금관리법 10원 미만 절사, 보수외 소득 2,000만 원 경계값(매출 vs 순소득), 합산 과세표준 세율 구간 점프, 3.3% 환급/추납 판정, 통상임금 역전 퇴직금, CSV UTF-8 BOM, 실행 궤적 대조(`Behavioral Contrast`) 10종 검증.
2. **Gate 2 - YMYL AdSense & Semantic Anti-Slop Audit (`scripts/audit.mjs`)**:
   - 5대 정적 도구 라우트, 7대 실전 세무 가이드 라우트(`/guides/...`), 4대 법적 신뢰 문서(`privacy.html`, `terms.html`, `about.html`, `contact.html`)의 세무 면책조항(Disclaimer), Schema.org JSON-LD 분리 규칙(계산기 5종은 `WebApplication` with `Offer` + `FAQPage`, 가이드 허브는 `CollectionPage` + `BreadcrumbList` + `FAQPage`, 6대 칼럼은 `Article` + `BreadcrumbList` + `FAQPage`이며 가이드에는 `WebApplication` 미삽입), 1차 법령 원문 링크(`law.go.kr` 등) 탑재, 숫자 입력 `inputmode="numeric"`, Canonical 및 1:1 Hreflang 양방향 대칭성, 전 라우트 1-Hop `.crawl-mesh-grid` 내부 링크 그물망, 한자 오타 배제, 한국어 조판 CSS, 본문 1,800자 볼륨, `vercel.json` 보안 헤더 및 `/33-tax/`·`/severance/` 공유 링크 쿼리 복원 자동 심사.
3. **Gate 3 - pSEO Jaccard Uniqueness Ratio (`scripts/similarity.mjs`)**:
   - 2-gram 바이그램 기반 전 라우트(총 12개) 간 상호 유사도 $\le 40\%$ (고유 데이터 비율 $\ge 60\%$) 엄격 통과.

---

## 6. UI 안티슬롭(Anti-Slop) & 브라이트 핀테크 원장 디자인 시스템 (Bright Emerald & Paper Ledger)

1. **AI 슬롭(Slop) 배제 규격 (`Nutlope/hallmark` & `uiAntiSlop.mjs` 준수)**:
   - 무의미한 파란색-보라색 그라데이션, 32px 이상 과도한 둥근 모서리, 흐릿한 대형 드롭섀도우, 상단 플로팅 파란 알약 배지를 배제한다.
2. **컬러 토큰 & 서피스 계층**:
   - 배경 서피스: 밝고 따뜻한 아이보리 페이퍼 (`#FAF9F5`) 및 순백색 원장 카드 (`#FFFFFF`).
   - 보더 및 구분선: `1px solid #E4E2DD` 정밀 실선 그리드와 영수증 점선(`dashed`).
   - 브랜드 포인트: 신뢰감과 자산 증식을 상징하는 브라이트 핀테크 에메랄드 그린 (`#0D7A5F` / `#059669`).
3. **금융 UX 및 결과 판정(Verdict) 인터페이스**:
   - 세전 연봉·매출 등 금액 입력 시 라벨 우측에 실시간 한국어 금액 단위(예: `5,000만 원`) 보조 독음을 자동 표시하고, 선택된 금액 프리셋 칩의 활성(`.active`) 상태를 동기화한다.
   - 시뮬레이터 우측 결과창 최상단에는 핵심 정산 결론(5월 최종 납부·환급액, 세전 퇴직금 총액 등)을 2열 전체 폭을 차지하는 대형 **Verdict(판정) 헤더**로 배치한다.
