# PayTaxHub Mathematical & Route Contract (`SPEC.md`)

> **문서 역할:** 세법·건보료·IRS·글로벌 계산 엔진(`src/core/`)의 **수식·법정 상수·입출력 계약**과 ISO 라우트 아키텍처의 단일 기준서입니다.  
> **기준 연도:** **2026 · 2027 듀얼 귀속** (대한민국 소득세법·국민건강보험법 시행령·근로기준법 / 미국 IRS Rev. Proc. 2025-32 · Rev. Proc. 2026-35 · SSA 2026/2027)

---

## 1. 프로덕션 도메인 & ISO 로케일 아키텍처
- **Canonical Origin:** `https://paytaxhub.com` / **Contact:** `contact@paytaxhub.com`
- **Maintainer (YMYL E-E-A-T):** 유영무 (`Youngmu Yu`) — 공개 변경 이력(`/changelog/`, `/ko-kr/changelog/`) 및 검증 파이프라인(`/methodology/`, `/ko-kr/methodology/`) 운영
- **4대 ISO 실로:**
  - `/` (`lang="en"`, `silo="global"`): 글로벌 프리랜서 시급·US/UK/KR 실효세율 비교 허브 + 영문 신뢰·정책 문서(`/about.html`, `/methodology/`, `/changelog/`, `/privacy.html`, `/terms.html`, `/contact.html`)
  - `/en-us/` (`lang="en-US"`, `silo="en-us"`): 미국 W-2 + 1099-NEC 합산 시뮬레이터, `/en-us/1099-hourly-rate/`, `/en-us/guides/...`
  - `/en-kr/korea-freelance-tax/` (`lang="en"`, `silo="en-kr"`): 한국 체류 외국인 2.2%/3.3%·19% 단일세율 비교기
  - `/ko-kr/` (`lang="ko-KR"`, `silo="ko-kr"`): 직장인 N잡 합산 세금, `/ko-kr/health-insurance/`, `/ko-kr/33-tax/`(2027 2.2%·3.3% 통합 역산기), `/ko-kr/severance/`, `/ko-kr/guides/...`, 한국어 신뢰·정책 문서(`/ko-kr/{about,privacy,terms,contact}.html`, `/ko-kr/methodology/`, `/ko-kr/changelog/`)
- **구형 경로 301 리다이렉트 (`vercel.json`):** `/health-insurance/`, `/33-tax/`, `/severance/`, `/guides/*`, `/en/korea-freelance-tax/`, `/en-kr/`, `/en/` -> 대응 ISO 경로 영구 이동.

---

## 2. 한국 세무 · 건보료 · 퇴직금 계약 (`src/core/kr/taxEngine.mjs`)

### 2.1 입출력 타입 계약

```typescript
export type KrTaxYear = 2026 | 2027;
export type KrWithholdingRateType = '2.2' | '3.3' | 'none';

export type ExpenseCategoryCode =
  | 'it_creator'       // 1인 미디어·유튜버·블로거·IT 외주 (단순경비율 64.1%)
  | 'lecturer_writer'  // 강사·원고료·자문·번역 (단순경비율 61.7%)
  | 'delivery_rider'   // 배달·대리운전·운송용역 (단순경비율 79.4%)
  | 'ecommerce_resell' // 스마트스토어·오픈마켓 도소매 (단순경비율 86.0%)
  | 'custom';          // 사용자 직접 경비율 (0.0 ~ 0.95)

export interface SideJobTaxInput {
  annualSalaryGross: number;      // 본업 세전 연봉 (0 ~ 1,000,000,000원)
  sideAnnualRevenueGross: number; // 부업 연간 총매출 (0 ~ 1,000,000,000원)
  category: ExpenseCategoryCode;
  customExpenseRate?: number;
  dependentsCount?: number;       // 기본값 1 (1인당 150만 원 기본공제)
  isWithheld33?: boolean;         // 하위 호환 (true=연도 기본 원천징수 적용)
  taxYear?: KrTaxYear;            // 2026 (하위호환 기본) | 2027 (UI 기본)
  withholdingRateType?: KrWithholdingRateType; // 2027 기본 '2.2', 2026·예외직종 '3.3'
  locale?: 'ko' | 'en';           // 마크다운·CSV 언어 격리
}

export interface WithholdingInput {
  amount: number;
  direction: 'gross_to_net' | 'net_to_gross';
  rateType?: '2.2' | '3.3';       // 기본값 '2.2' (calculateWithholding), '3.3' (calculateWithholding33)
}

export interface SeveranceInput {
  serviceDays: number;            // 365일 이상 기준
  last3MonthsSalaryTotal: number;
  last3MonthsDays: number;        // 기본 90일 (89~92일)
  annualBonusTotal: number;       // 3/12 반영
  unusedAnnualLeavePay: number;   // 3/12 반영
  monthlyOrdinaryWage: number;
  monthlyPaidHours?: number;      // 기본 209시간
}
```

### 2.2 법정 수식 및 상수 (2026 · 2027 귀속)
- **10원 미만 절사 (국고금관리법 제47조):** `truncateWon(x) = x > 0 ? Math.floor(x / 10) * 10 : 0`
- **근로소득공제 (소득세법 제47조, 상한 2,000만 원):**
  - `<= 500만`: `총급여 × 70%`
  - `<= 1,500만`: `350만 + 초과분 × 40%`
  - `<= 4,500만`: `750만 + 초과분 × 15%`
  - `<= 1억`: `1,200만 + 초과분 × 5%`
  - `> 1억`: `min(2,000만, 1,475만 + 초과분 × 2%)`
- **종합소득세 8단계 누진세율표 (소득세법 제55조, 2026·2027 동일):**

| 과세표준 구간 | 세율 | 누진공제액 |
| :--- | :--- | :--- |
| 1,400만 원 이하 | 6% | 0원 |
| 1,400만 원 초과 ~ 5,000만 원 이하 | 15% | 1,260,000원 |
| 5,000만 원 초과 ~ 8,800만 원 이하 | 24% | 5,760,000원 |
| 8,800만 원 초과 ~ 1억 5,000만 원 이하 | 35% | 15,440,000원 |
| 1억 5,000만 원 초과 ~ 3억 원 이하 | 38% | 19,940,000원 |
| 3억 원 초과 ~ 5억 원 이하 | 40% | 25,940,000원 |
| 5억 원 초과 ~ 10억 원 이하 | 42% | 35,940,000원 |
| 10억 원 초과 | 45% | 65,940,000원 |

- **인적용역 원천징수 (2027.01.01 지급분 개편 vs 2026·예외 직종):**
  - **2027 일반 인적용역 (`2.2%`):** 소득세 `truncateWon(gross * 0.02)` + 지방소득세 `truncateWon(gross * 0.002)`. (2027년 1월 1일 이후 지급분부터 적용)
  - **2026 귀속 및 2027 예외 직종 (`3.3%`):** 의료·보건용역, 독립 보험모집인, 방문판매·후원방문판매원, 음료품 계약배달 실적수당은 기존 `3.3%` (`0.03` + `0.003`) 유지.
  - **`net_to_gross` 역산:** 10원 절사 단수 오차가 0원이 되도록 정수 근접 탐색 보정.
  - **현금흐름 vs 5월 정산 차액 (`cashflowDeltaVs33`):** `withheld33Equivalent - alreadyWithheldTax`. 2.2% 적용 시 매월 통장에 더 입금된 금액만큼 다음 해 5월 종합소득세 환급액이 감소하거나 추가 납부세액이 증가.
- **건강보험 보수외 소득월액 보험료 (국민건강보험법 시행령 제41조):**
  - 임계점: 필요경비 차감 후 순소득 `netSideIncome <= 20,000,000원`이면 추가 건보료 `0원` (`SAFE_NO_NOTIFY`).
  - 초과 시 (`SELF_BILLED_ONLY`):
    - `monthlyIncomeBase = Math.floor((netSideIncome - 20_000_000) / 12)`
    - **2026 귀속:** 건보료율 `7.19%` (`0.0719`), 장기요양보험료율 **`13.14%`** (`0.1314`), 월 상한 `4,591,740원`.
    - **2027 귀속:** 건보료율 `7.19%` 동결, 장기요양보험료율 **`13.90%`** (`0.1390`, 소득 대비 `0.9994%` 확정), 월 상한 `4,591,740원` (2027.01 최종 고시 기준 유지·변동 시 갱신).
- **지역가입자 건보료 참고 산식 (`calculateRegionalNhis(netAnnualIncome, taxYear)`):**
  - 소득 전액 기준: `monthlyHealthIns = Math.min(4_591_740, Math.max(20_160, truncateWon(Math.floor(netAnnualIncome / 12) * 0.0719)))` + 연도별 장기요양(`2026: 13.14%`, `2027: 13.90%`).
- **퇴직금 (근로기준법 제2조 제2항):** `appliedDailyWage = Math.max(dailyAverageWage, dailyOrdinaryWage)` (단 `dailyOrdinaryWage = monthlyOrdinaryWage / monthlyPaidHours * 8`).
- **외국인 19% 단일세율 비교 (조세특례제한법 제18조의2):** `flatNationalTax = truncateWon(gross * 0.19)`, `flatLocalTax = truncateWon(flatNationalTax * 0.10)` (합계 20.9%)와 내국인 누진세율 산출세액 비교.

---

## 3. 미국 2026 · 2027 W-2 + 1099-NEC 계약 (`src/core/us/usTaxEngine.mjs`)

### 3.1 2026 귀속 (`US_TAX_2026` — IRS Rev. Proc. 2025-32 · SSA 2026)
- **표준공제:** `single: $16,100`, `mfj: $32,200`, `hoh: $24,150`
- **SSA OASDI 임금 상한:** `$184,500`
- **QBI (IRC §199A) 시작점:** `single: $201,775` (`span $75,000`), `mfj: $403,500` (`span $150,000`), `hoh: $201,750` (`span $75,000`)
- **연방 소득세 7단계 구간:**
  - `single`: `10% <= 12,400`, `12% <= 50,400`, `22% <= 105,700`, `24% <= 201,775`, `32% <= 256,225`, `35% <= 640,600`, `37% > 640,600`
  - `mfj`: `10% <= 24,800`, `12% <= 100,800`, `22% <= 211,400`, `24% <= 403,550`, `32% <= 512,450`, `35% <= 768,700`, `37% > 768,700`
  - `hoh`: `10% <= 17,700`, `12% <= 67,450`, `22% <= 105,700`, `24% <= 201,750`, `32% <= 256,200`, `35% <= 640,600`, `37% > 640,600`

### 3.2 2027 귀속 (`US_TAX_2027` — IRS Rev. Proc. 2026-35 · SSA 2027)
- **표준공제:** `single: $16,600`, `mfj: $33,200`, `hoh: $24,925`
- **SSA OASDI 임금 상한:** `$192,300` (3.6% COLA 반영)
- **QBI (IRC §199A) 시작점:** `single: $208,300` (`span $75,000`), `mfj: $416,600` (`span $150,000`), `hoh: $208,300` (`span $75,000`)
- **연방 소득세 7단계 구간:**
  - `single`: `10% <= 12,800`, `12% <= 52,025`, `22% <= 109,125`, `24% <= 208,325`, `32% <= 264,550`, `35% <= 661,375`, `37% > 661,375`
  - `mfj`: `10% <= 25,600`, `12% <= 104,050`, `22% <= 218,250`, `24% <= 416,650`, `32% <= 529,100`, `35% <= 793,650`, `37% > 793,650`
  - `hoh`: `10% <= 18,250`, `12% <= 69,650`, `22% <= 109,100`, `24% <= 208,300`, `32% <= 264,550`, `35% <= 661,350`, `37% > 661,350`

### 3.3 공통 SE Tax · QBI · 1040-ES 산식
- `net1099Profit = Math.max(0, gross1099 - expenses1099)`
- `nese = net1099Profit * 0.9235`
- `remainingOasdiCap = Math.max(0, cfg.oasdiWageCap - w2Gross)`
- `oasdiSeTax = Math.round(Math.min(nese, remainingOasdiCap) * 0.124)`
- `medicareBaseTax = Math.round(nese * 0.029)`
- Additional Medicare (`0.9%`): `mfj ? $250,000 : $200,000` 초과 중 1099 귀속분
- `deductibleHalfSeTax = Math.round((oasdiSeTax + medicareBaseTax) * 0.5)`
- `qbiDeduction`: `Math.round(Math.min(qbiBase * 0.2 * qbiPhaseFactor, combinedTaxableBeforeQbi * 0.2))`
- `stateTax = Math.round(Math.max(0, net1099Profit - deductibleHalfSeTax) * stateEffectiveRate)`
- `quarterlyEstimated1040Es = Math.round(total1099TaxLiability / 4)`
- **1099 시급 <-> W-2 환산 (`calculateUsHourlyEquivalent`):** 고용주 FICA `7.65%` + 복리후생 버퍼(`benefitsBufferRate`) + 연간 사업경비 반영 (`taxYear` 전달 지원).

---

## 4. 글로벌 프리랜서 시급 벤치마크 계약 (`src/core/global/globalRateEngine.mjs`)
- **입력:** `hourlyRate` (USD, `0~2,500`), `hoursPerWeek` (`1~80`), `weeksPerYear` (`1~52`), `expenseRatio` (`0~0.8`), `benchmarkCountry` (`'us' | 'uk' | 'kr' | 'custom'`), `customTaxRate` (`0~0.6`), `taxYear` (`2026 | 2027`).
- **벤치마크 기준:**
  - `us`: 선택 연도(`2026` 또는 `2027`) Single 1099-NEC (SE Tax + Federal + QBI 20% + 5% 주세 참고)
  - `uk`: 2026/27 참고 (£12,570 Personal Allowance, 20%/40%/45% Income Tax + Class 4 NIC 6%/2%)
  - `kr`: 선택 연도(`2026` 또는 `2027`) 참고 (`1 USD = 1,400 KRW`, 8단계 누진세 + 지방소득세 10% + 연도별 지역건보·장기요양 추정)
