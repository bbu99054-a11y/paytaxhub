/**
 * [CORE KOREA TAX & NHIS MATHEMATICAL ENGINE]
 * 2026 · 2027 듀얼 귀속 대한민국 소득세법(제14조, 제19조, 제47조, 제55조, 제127조·제129조),
 * 조세특례제한법(제18조의2), 국민건강보험법 시행령(제41조), 국고금관리법(제47조), 근로기준법(제2조 제2항) 기반
 * 100% 브라우저 클라이언트 결정론적 세무 엔진. 외부 서버 통신 0바이트.
 */

export const EXPENSE_CATEGORIES = {
  it_creator: {
    code: "it_creator",
    label: "1인 미디어·유튜버·블로거·IT 외주 (64.1%)",
    labelEn: "IT / Creator / Design / General Freelance (64.1%)",
    rate: 0.641
  },
  lecturer_writer: {
    code: "lecturer_writer",
    label: "강사·원고료·자문·번역 프리랜서 (61.7%)",
    labelEn: "Lecturer / Translation / Consulting / Writing (61.7%)",
    rate: 0.617
  },
  delivery_rider: {
    code: "delivery_rider",
    label: "배달·대리운전·운송용역 (79.4%)",
    labelEn: "Delivery / Courier / Transport Services (79.4%)",
    rate: 0.794
  },
  ecommerce_resell: {
    code: "ecommerce_resell",
    label: "스마트스토어·오픈마켓 도소매 (86.0%)",
    labelEn: "E-Commerce / Online Retail Seller (86.0%)",
    rate: 0.86
  },
  custom: {
    code: "custom",
    label: "직접 필요경비율 입력",
    labelEn: "Custom Expense Ratio",
    rate: 0.6
  }
};

export const TAX_BRACKETS_2026 = [
  { max: 14_000_000, rate: 0.06, deduction: 0 },
  { max: 50_000_000, rate: 0.15, deduction: 1_260_000 },
  { max: 88_000_000, rate: 0.24, deduction: 5_760_000 },
  { max: 150_000_000, rate: 0.35, deduction: 15_440_000 },
  { max: 300_000_000, rate: 0.38, deduction: 19_940_000 },
  { max: 500_000_000, rate: 0.4, deduction: 25_940_000 },
  { max: 1_000_000_000, rate: 0.42, deduction: 35_940_000 },
  { max: Infinity, rate: 0.45, deduction: 65_940_000 }
];

export const NHIS_THRESHOLD_ANNUAL = 20_000_000;
export const NHIS_RATE_2026 = 0.0719;
export const LONG_TERM_CARE_RATE_2026 = 0.1314;
export const LONG_TERM_CARE_RATE_2027 = 0.139;
export const NHIS_MONTHLY_CAP_2026 = 4_591_740;
export const NHIS_MONTHLY_FLOOR_2026 = 20_160;
export const KRW_PER_USD_REFERENCE = 1400;

export const KR_TAX_PARAMS = {
  2026: {
    taxYear: 2026,
    defaultWithholdingRateType: "3.3",
    nhisRate: NHIS_RATE_2026,
    ltcRate: LONG_TERM_CARE_RATE_2026,
    nhisMonthlyCap: NHIS_MONTHLY_CAP_2026,
    nhisMonthlyFloor: NHIS_MONTHLY_FLOOR_2026
  },
  2027: {
    taxYear: 2027,
    defaultWithholdingRateType: "2.2",
    nhisRate: NHIS_RATE_2026,
    ltcRate: LONG_TERM_CARE_RATE_2027,
    nhisMonthlyCap: NHIS_MONTHLY_CAP_2026,
    nhisMonthlyFloor: NHIS_MONTHLY_FLOOR_2026
  }
};

export function resolveKrTaxYear(rawYear, fallback = 2026) {
  const num = Number(rawYear);
  return num === 2027 ? 2027 : num === 2026 ? 2026 : fallback;
}

/**
 * 국고금관리법 제47조 제1항: 10원 미만 단수 절사 (버림)
 */
export function truncateWon(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.floor(num / 10) * 10;
}

/**
 * 소득세법 제47조: 근로소득공제 산출 (최대 2,000만 원 한도)
 */
export function calculateEarnedIncomeDeduction(annualSalaryGross) {
  const salary = Math.max(0, Number(annualSalaryGross) || 0);
  if (salary === 0) return 0;

  let deduction = 0;
  if (salary <= 5_000_000) {
    deduction = salary * 0.7;
  } else if (salary <= 15_000_000) {
    deduction = 3_500_000 + (salary - 5_000_000) * 0.4;
  } else if (salary <= 45_000_000) {
    deduction = 7_500_000 + (salary - 15_000_000) * 0.15;
  } else if (salary <= 100_000_000) {
    deduction = 12_000_000 + (salary - 45_000_000) * 0.05;
  } else {
    deduction = 14_750_000 + (salary - 100_000_000) * 0.02;
  }

  return Math.min(20_000_000, Math.floor(deduction));
}

/**
 * 소득세법 제55조: 종합소득 과세표준 구간별 산출세액 및 한계세율 계산
 */
export function calculateProgressiveTax(taxBase) {
  const base = Math.max(0, Math.floor(Number(taxBase) || 0));
  if (base === 0) {
    return { calculatedTax: 0, bracketRate: 0.06, deduction: 0 };
  }

  for (const bracket of TAX_BRACKETS_2026) {
    if (base <= bracket.max) {
      const rawTax = Math.max(0, base * bracket.rate - bracket.deduction);
      return {
        calculatedTax: Math.floor(rawTax),
        bracketRate: bracket.rate,
        deduction: bracket.deduction
      };
    }
  }

  const last = TAX_BRACKETS_2026[TAX_BRACKETS_2026.length - 1];
  return {
    calculatedTax: Math.floor(base * last.rate - last.deduction),
    bracketRate: last.rate,
    deduction: last.deduction
  };
}

/**
 * 국민건강보험법 시행령 제41조: 직장가입자 보수외 소득(소득월액 보험료) 연 2,000만 원 임계점 판독기
 * taxYear: 2026(장기요양 13.14%) | 2027(장기요양 13.90%, 건보료율 7.19% 동결)
 */
export function calculateHealthInsuranceAlert(sideAnnualRevenueGross, expenseRate = 0.641, taxYear = 2026) {
  const year = resolveKrTaxYear(taxYear, 2026);
  const cfg = KR_TAX_PARAMS[year];
  const gross = Math.max(0, Number(sideAnnualRevenueGross) || 0);
  const clampedRate = Math.min(0.95, Math.max(0, Number(expenseRate) || 0));
  const expenseAmount = Math.floor(gross * clampedRate);
  const netSideIncome = Math.max(0, gross - expenseAmount);

  const isExceeded = netSideIncome > NHIS_THRESHOLD_ANNUAL;
  const excessIncomeAnnual = isExceeded ? netSideIncome - NHIS_THRESHOLD_ANNUAL : 0;
  const safeMarginNetIncome = isExceeded ? 0 : NHIS_THRESHOLD_ANNUAL - netSideIncome;

  const netRatio = 1 - clampedRate;
  const safeMaxGrossRevenue =
    netRatio > 0 ? Math.floor(NHIS_THRESHOLD_ANNUAL / netRatio) : NHIS_THRESHOLD_ANNUAL;

  const monthlyIncomeBase = isExceeded ? Math.floor(excessIncomeAnnual / 12) : 0;
  const additionalMonthlyHealthIns = isExceeded
    ? Math.min(cfg.nhisMonthlyCap, truncateWon(monthlyIncomeBase * cfg.nhisRate))
    : 0;
  const additionalMonthlyLongTermCare = isExceeded
    ? truncateWon(additionalMonthlyHealthIns * cfg.ltcRate)
    : 0;
  const additionalMonthlyTotal = additionalMonthlyHealthIns + additionalMonthlyLongTermCare;
  const additionalAnnualTotal = additionalMonthlyTotal * 12;

  const gaugePercentage = Math.min(
    200,
    Number(((netSideIncome / NHIS_THRESHOLD_ANNUAL) * 100).toFixed(1))
  );

  return {
    taxYear: year,
    nhisRate: cfg.nhisRate,
    ltcRate: cfg.ltcRate,
    thresholdAnnual: NHIS_THRESHOLD_ANNUAL,
    netSideIncome,
    isExceeded,
    excessIncomeAnnual,
    safeMarginNetIncome,
    safeMaxGrossRevenue,
    additionalMonthlyHealthIns,
    additionalMonthlyLongTermCare,
    additionalMonthlyTotal,
    additionalAnnualTotal,
    gaugePercentage,
    companyNotificationRisk: isExceeded ? "SELF_BILLED_ONLY" : "SAFE_NO_NOTIFY"
  };
}

/**
 * 지역가입자(전업 프리랜서) 소득 기반 건보료 + 장기요양보험료 추정치 (2026 / 2027 지원)
 */
export function calculateRegionalNhis(netAnnualIncome, taxYear = 2026) {
  const year = resolveKrTaxYear(taxYear, 2026);
  const cfg = KR_TAX_PARAMS[year];
  const net = Math.max(0, Number(netAnnualIncome) || 0);
  if (net <= 0) {
    return {
      taxYear: year,
      monthlyHealthIns: 0,
      monthlyLongTermCare: 0,
      monthlyTotal: 0,
      annualTotal: 0
    };
  }
  const monthlyBase = Math.floor(net / 12);
  const rawHi = truncateWon(monthlyBase * cfg.nhisRate);
  const monthlyHealthIns = Math.min(cfg.nhisMonthlyCap, Math.max(cfg.nhisMonthlyFloor, rawHi));
  const monthlyLongTermCare = truncateWon(monthlyHealthIns * cfg.ltcRate);
  const monthlyTotal = monthlyHealthIns + monthlyLongTermCare;
  return {
    taxYear: year,
    monthlyHealthIns,
    monthlyLongTermCare,
    monthlyTotal,
    annualTotal: monthlyTotal * 12
  };
}

export function calculateRegionalNhis2026(netAnnualIncome) {
  return calculateRegionalNhis(netAnnualIncome, 2026);
}

/**
 * 조세특례제한법 제18조의2: 외국인 근로자 19% 단일세율(지방세 포함 20.9%) vs 일반 누진세율 비교
 */
export function calculateForeignerFlatTax19({ annualSalaryGross = 0, dependentsCount = 1 } = {}) {
  const salary = Math.max(0, Number(annualSalaryGross) || 0);
  const deps = Math.max(1, Math.floor(Number(dependentsCount) || 1));

  const flatNationalTax = truncateWon(salary * 0.19);
  const flatLocalTax = truncateWon(flatNationalTax * 0.1);
  const flatTotalTax = flatNationalTax + flatLocalTax;

  const earnedDeduction = calculateEarnedIncomeDeduction(salary);
  const taxBase = Math.max(0, salary - earnedDeduction - deps * 1_500_000);
  const prog = calculateProgressiveTax(taxBase);
  const progNationalTax = truncateWon(prog.calculatedTax);
  const progLocalTax = truncateWon(progNationalTax * 0.1);
  const progressiveTotalTax = progNationalTax + progLocalTax;

  const recommendedOption =
    salary > 0 && flatTotalTax < progressiveTotalTax ? "flat19" : "progressive";
  const annualSavingsAmount = Math.abs(progressiveTotalTax - flatTotalTax);

  return {
    annualSalaryGross: salary,
    flatNationalTax,
    flatLocalTax,
    flatTotalTax,
    progressiveTotalTax,
    progressiveBracketRate: prog.bracketRate,
    recommendedOption,
    annualSavingsAmount
  };
}

function getWithholdingRates(rateType) {
  if (rateType === "none") return { national: 0, local: 0, total: 0, label: "0%" };
  if (rateType === "2.2") return { national: 0.02, local: 0.002, total: 0.022, label: "2.2%" };
  return { national: 0.03, local: 0.003, total: 0.033, label: "3.3%" };
}

/**
 * 직장인 본업 연봉 + 부업(2027 2.2% / 2026·예외직종 3.3%) 합산 종합소득세 및 건보료 통합 시뮬레이터
 * locale: 'ko' | 'en' 에 따라 마크다운 리포트 및 출처 URL을 완전 분리 생성
 */
export function simulateSideJobTax(rawInput = {}) {
  const taxYear = resolveKrTaxYear(rawInput.taxYear, 2026);
  const annualSalaryGross = Math.max(0, Number(rawInput.annualSalaryGross) || 0);
  const sideAnnualRevenueGross = Math.max(0, Number(rawInput.sideAnnualRevenueGross) || 0);
  const category = EXPENSE_CATEGORIES[rawInput.category] ? rawInput.category : "it_creator";
  const dependentsCount = Math.max(1, Math.floor(Number(rawInput.dependentsCount) || 1));
  const isWithheld33 = rawInput.isWithheld33 !== false;
  const defaultRateType = taxYear === 2027 ? "2.2" : "3.3";
  const withholdingRateType = ["2.2", "3.3", "none"].includes(rawInput.withholdingRateType)
    ? rawInput.withholdingRateType
    : isWithheld33
    ? defaultRateType
    : "none";
  const locale = rawInput.locale === "en" ? "en" : "ko";

  const appliedExpenseRate =
    category === "custom" && Number.isFinite(Number(rawInput.customExpenseRate))
      ? Math.min(0.95, Math.max(0, Number(rawInput.customExpenseRate)))
      : EXPENSE_CATEGORIES[category].rate;

  const sideExpenseAmount = Math.floor(sideAnnualRevenueGross * appliedExpenseRate);
  const netSideIncome = Math.max(0, sideAnnualRevenueGross - sideExpenseAmount);

  // 근로소득공제 및 인적공제(1인당 150만 원)
  const earnedIncomeDeduction = calculateEarnedIncomeDeduction(annualSalaryGross);
  const earnedIncomeAmount = Math.max(0, annualSalaryGross - earnedIncomeDeduction);
  const basicPersonalDeduction = dependentsCount * 1_500_000;

  // 본업 단독 과세표준 vs 본업+부업 합산 과세표준
  const salaryOnlyTaxBase = Math.max(0, earnedIncomeAmount - basicPersonalDeduction);
  const combinedTaxBase = Math.max(0, earnedIncomeAmount + netSideIncome - basicPersonalDeduction);

  const salaryTaxInfo = calculateProgressiveTax(salaryOnlyTaxBase);
  const combinedTaxInfo = calculateProgressiveTax(combinedTaxBase);

  const isBracketJumped = combinedTaxInfo.bracketRate > salaryTaxInfo.bracketRate;

  // 부업으로 인해 순증한 종합소득세 (국세) 및 지방소득세 (10%)
  const rawIncrementalNational = Math.max(0, combinedTaxInfo.calculatedTax - salaryTaxInfo.calculatedTax);
  const incrementalNationalTax = truncateWon(rawIncrementalNational);
  const incrementalLocalTax = truncateWon(incrementalNationalTax * 0.1);
  const incrementalTotalTax = incrementalNationalTax + incrementalLocalTax;

  // 기납부 원천징수세액 (2027 일반 2.2% vs 2026·예외 3.3% 각각 10원 미만 절사)
  const wRates = getWithholdingRates(withholdingRateType);
  const withheldNationalTax = truncateWon(sideAnnualRevenueGross * wRates.national);
  const withheldLocalTax = truncateWon(sideAnnualRevenueGross * wRates.local);
  const alreadyWithheldTax = withheldNationalTax + withheldLocalTax;

  // 3.3% 대비 2.2% 전환 시 연간 선납 감소액(= 월별 실수령 증가분 합계, 5월 정산 증가분)
  const withheld33Equivalent =
    truncateWon(sideAnnualRevenueGross * 0.03) + truncateWon(sideAnnualRevenueGross * 0.003);
  const cashflowDeltaVs33 =
    withholdingRateType === "2.2" ? Math.max(0, withheld33Equivalent - alreadyWithheldTax) : 0;

  // 5월 종합소득세 최종 정산 세액 (+: 추가 납부, -: 환급)
  const mayFinalSettlementTax = incrementalTotalTax - alreadyWithheldTax;
  const isRefundInMay = mayFinalSettlementTax < 0;

  // 건강보험료 보수외 소득 2,000만 원 임계점 판독 (연도별 장기요양 요율 반영)
  const healthInsurance = calculateHealthInsuranceAlert(
    sideAnnualRevenueGross,
    appliedExpenseRate,
    taxYear
  );

  // 외국인 19% 단일세율 비교 (근로소득이 있는 경우 참고용)
  const flatTax19Comparison = calculateForeignerFlatTax19({
    annualSalaryGross,
    dependentsCount
  });

  // 세금 및 추가 건보료를 모두 차감한 부업 실제 순수익
  const totalBurden = incrementalTotalTax + healthInsurance.additionalAnnualTotal;
  const realNetSideTakeHome = Math.max(0, sideAnnualRevenueGross - totalBurden);
  const effectiveBurdenRate =
    sideAnnualRevenueGross > 0
      ? Number(((totalBurden / sideAnnualRevenueGross) * 100).toFixed(2))
      : 0;

  const inputNormalized = {
    taxYear,
    withholdingRateType,
    annualSalaryGross,
    sideAnnualRevenueGross,
    category,
    customExpenseRate: appliedExpenseRate,
    dependentsCount,
    isWithheld33: withholdingRateType !== "none"
  };

  const shareUrlQuery = serializeShareQuery(inputNormalized);
  const rateLabel = wRates.label;

  let markdownReport;
  if (locale === "en") {
    const absMay = Math.abs(mayFinalSettlementTax).toLocaleString("en-US");
    const settlementLabelEn = isRefundInMay
      ? `KRW ${absMay} Refund Expected`
      : `KRW ${absMay} Additional Tax Due`;
    markdownReport = [
      `### South Korea ${rateLabel} Freelance & Side-Income Tax Summary (${taxYear})`,
      "",
      "| Item | Amount / Status |",
      "| :--- | :--- |",
      `| Tax Year & Withholding | ${taxYear} (${rateLabel} at source) |`,
      `| Primary Salaried Income | KRW ${annualSalaryGross.toLocaleString("en-US")} (${Math.round(salaryTaxInfo.bracketRate * 100)}% bracket) |`,
      `| Gross Freelance Revenue | KRW ${sideAnnualRevenueGross.toLocaleString("en-US")} (${(appliedExpenseRate * 100).toFixed(1)}% expense ratio) |`,
      `| Net Taxable Freelance Income | KRW ${netSideIncome.toLocaleString("en-US")} |`,
      `| Combined Marginal Tax Rate | ${Math.round(combinedTaxInfo.bracketRate * 100)}% (${isBracketJumped ? "Bracket Jump" : "Unchanged"}) |`,
      `| Pre-paid ${rateLabel} Withholding Tax | KRW ${alreadyWithheldTax.toLocaleString("en-US")} |`,
      `| May Global Income Tax Settlement | ${settlementLabelEn} |`,
      `| NHIS KRW 20M Threshold | ${healthInsurance.gaugePercentage}% (Extra KRW ${healthInsurance.additionalMonthlyTotal.toLocaleString("en-US")}/mo) |`,
      `| Net Freelance Take-Home | KRW ${realNetSideTakeHome.toLocaleString("en-US")} (${effectiveBurdenRate}% effective burden) |`,
      "",
      "> Powered by [PayTaxHub Korea Freelance Tax Simulator](https://paytaxhub.com/en-kr/korea-freelance-tax/?" + shareUrlQuery + ")"
    ].join("\n");
  } else {
    const settlementLabel = isRefundInMay
      ? `${Math.abs(mayFinalSettlementTax).toLocaleString("ko-KR")}원 환급 예상`
      : `${mayFinalSettlementTax.toLocaleString("ko-KR")}원 추가 납부 예상`;

    markdownReport = [
      `### 📊 직장인 N잡·부업 합산 세금 & 건보료 시뮬레이션 리포트 (${taxYear} 귀속 · 원천징수 ${rateLabel})`,
      "",
      "| 항목 | 산출 금액 및 판정 |",
      "| :--- | :--- |",
      `| 적용 기준 연도 / 원천징수 | ${taxYear}년 귀속 (원천징수 ${rateLabel}) |`,
      `| 본업 세전 연봉 | ${annualSalaryGross.toLocaleString("ko-KR")}원 (한계세율 ${Math.round(salaryTaxInfo.bracketRate * 100)}%) |`,
      `| 부업 연간 총매출 | ${sideAnnualRevenueGross.toLocaleString("ko-KR")}원 (경비율 ${(appliedExpenseRate * 100).toFixed(1)}%) |`,
      `| 필요경비 차감 후 부업 순소득 | ${netSideIncome.toLocaleString("ko-KR")}원 |`,
      `| 합산 후 적용 한계세율 | ${Math.round(combinedTaxInfo.bracketRate * 100)}% (${isBracketJumped ? "세율 구간 상승" : "구간 유지"}) |`,
      `| 기납부 ${rateLabel} 원천징수세액 | ${alreadyWithheldTax.toLocaleString("ko-KR")}원 |`,
      `| 5월 종합소득세 최종 정산 | ${settlementLabel} |`,
      `| 건보료 연 2,000만 원 임계점 | 도달률 ${healthInsurance.gaugePercentage}% (월 추가 건보료 ${healthInsurance.additionalMonthlyTotal.toLocaleString("ko-KR")}원) |`,
      `| 세후·건보료 차감 부업 실수령액 | ${realNetSideTakeHome.toLocaleString("ko-KR")}원 (실효 부담률 ${effectiveBurdenRate}%) |`,
      "",
      "> Powered by [직장인 N잡·부업 합산 세금 & 건보료 시뮬레이터](https://paytaxhub.com/ko-kr/?" + shareUrlQuery + ")"
    ].join("\n");
  }

  return {
    taxYear,
    withholdingRateType,
    withholdingRateLabel: rateLabel,
    input: inputNormalized,
    locale,
    appliedExpenseRate,
    sideExpenseAmount,
    netSideIncome,
    earnedIncomeDeduction,
    earnedIncomeAmount,
    salaryOnlyTaxBase,
    combinedTaxBase,
    salaryBracketRate: salaryTaxInfo.bracketRate,
    combinedBracketRate: combinedTaxInfo.bracketRate,
    isBracketJumped,
    incrementalNationalTax,
    incrementalLocalTax,
    incrementalTotalTax,
    alreadyWithheldTax,
    alreadyWithheld33Tax: alreadyWithheldTax,
    cashflowDeltaVs33,
    mayFinalSettlementTax,
    isRefundInMay,
    healthInsurance,
    flatTax19Comparison,
    realNetSideTakeHome,
    effectiveBurdenRate,
    markdownReport,
    shareUrlQuery
  };
}

function computeNetAfterWithholding(gross, rateType = "3.3") {
  const { national, local } = getWithholdingRates(rateType);
  const incomeTax = truncateWon(gross * national);
  const localTax = truncateWon(gross * local);
  const totalWithheld = incomeTax + localTax;
  return {
    incomeTax,
    localTax,
    totalWithheld,
    netPayoutAmount: Math.max(0, gross - totalWithheld)
  };
}

/**
 * 프리랜서 원천징수(2027 2.2% / 2026·예외직종 3.3%) 세전 <-> 세후 양방향 역산기
 */
export function calculateWithholding({ amount = 0, direction = "gross_to_net", rateType = "2.2" } = {}) {
  const normalizedRate = rateType === "3.3" ? "3.3" : "2.2";
  const { national, local, total, label } = getWithholdingRates(normalizedRate);
  const val = Math.max(0, Math.round(Number(amount) || 0));
  if (val === 0) {
    return {
      rateType: normalizedRate,
      rateLabel: label,
      nationalRate: national,
      localRate: local,
      grossContractAmount: 0,
      incomeTax: 0,
      localTax: 0,
      totalWithheld: 0,
      incomeTax30: 0,
      localTax03: 0,
      totalWithheld33: 0,
      netPayoutAmount: 0,
      payoutGainVs33: 0
    };
  }

  let grossContractAmount = val;
  if (direction === "net_to_gross") {
    const netFactor = 1 - total;
    const approx = Math.round(val / netFactor);
    if (computeNetAfterWithholding(approx, normalizedRate).netPayoutAmount === val) {
      grossContractAmount = approx;
    } else {
      let best = approx;
      let bestDiff = Infinity;
      for (let delta = 1; delta <= 30; delta++) {
        for (const candidate of [approx - delta, approx + delta]) {
          if (candidate < 0) continue;
          const net = computeNetAfterWithholding(candidate, normalizedRate).netPayoutAmount;
          if (net === val) {
            grossContractAmount = candidate;
            bestDiff = 0;
            break;
          }
          const diff = net - val;
          if (diff >= 0 && diff < bestDiff) {
            bestDiff = diff;
            best = candidate;
          }
        }
        if (bestDiff === 0) break;
      }
      if (bestDiff !== 0) grossContractAmount = best;
    }
  }

  const { incomeTax, localTax, totalWithheld, netPayoutAmount } = computeNetAfterWithholding(
    grossContractAmount,
    normalizedRate
  );
  const ref33 = computeNetAfterWithholding(grossContractAmount, "3.3");
  const payoutGainVs33 = Math.max(0, netPayoutAmount - ref33.netPayoutAmount);

  return {
    rateType: normalizedRate,
    rateLabel: label,
    nationalRate: national,
    localRate: local,
    grossContractAmount,
    incomeTax,
    localTax,
    totalWithheld,
    incomeTax30: incomeTax,
    localTax03: localTax,
    totalWithheld33: totalWithheld,
    netPayoutAmount,
    payoutGainVs33
  };
}

/**
 * 하위 호환 래퍼: 기존 3.3% 전용 호출부 유지
 */
export function calculateWithholding33({ amount = 0, direction = "gross_to_net" } = {}) {
  return calculateWithholding({ amount, direction, rateType: "3.3" });
}

/**
 * 근로기준법 제2조 제2항: 통상임금 vs 평균임금 자동 교차 비교 퇴직금 계산기
 */
export function calculateSeverancePay({
  serviceDays = 365,
  last3MonthsSalaryTotal = 9_000_000,
  last3MonthsDays = 90,
  annualBonusTotal = 0,
  unusedAnnualLeavePay = 0,
  monthlyOrdinaryWage = 2_500_000,
  monthlyPaidHours = 209
} = {}) {
  const days = Math.max(1, Number(serviceDays) || 365);
  const periodDays = Math.min(92, Math.max(88, Number(last3MonthsDays) || 90));
  const salary3M = Math.max(0, Number(last3MonthsSalaryTotal) || 0);
  const bonus3MShare = Math.max(0, Number(annualBonusTotal) || 0) * (3 / 12);
  const leave3MShare = Math.max(0, Number(unusedAnnualLeavePay) || 0) * (3 / 12);

  const total3MonthsWage = salary3M + bonus3MShare + leave3MShare;
  const dailyAverageWage = Math.floor(total3MonthsWage / periodDays);

  const hours = Math.max(1, Number(monthlyPaidHours) || 209);
  const ordinaryMonthly = Math.max(0, Number(monthlyOrdinaryWage) || 0);
  const dailyOrdinaryWage = Math.floor((ordinaryMonthly / hours) * 8);

  const isOrdinaryWageApplied = dailyOrdinaryWage > dailyAverageWage;
  const appliedDailyWage = Math.max(dailyAverageWage, dailyOrdinaryWage);

  const avgBasedSeverance = truncateWon(dailyAverageWage * 30 * (days / 365));
  const grossSeverancePay = truncateWon(appliedDailyWage * 30 * (days / 365));
  const ordinaryAdvantageAmount = Math.max(0, grossSeverancePay - avgBasedSeverance);

  return {
    dailyAverageWage,
    dailyOrdinaryWage,
    appliedDailyWage,
    isOrdinaryWageApplied,
    ordinaryAdvantageAmount,
    grossSeverancePay
  };
}

/**
 * 윈도우 엑셀 한글 깨짐 방지용 UTF-8 BOM(\uFEFF) 포함 CSV 문자열 생성기
 */
export function buildCsvWithBom(simResult, explicitLocale) {
  const r = simResult || simulateSideJobTax();
  const locale = explicitLocale || r.locale || "ko";
  const rateLabel = r.withholdingRateLabel || "3.3%";
  const year = r.taxYear || 2026;

  const rows =
    locale === "en"
      ? [
          ["Item", "Amount (KRW) or Value", `Notes (${year} Statute)`],
          ["Tax Year & Withholding Rate", `${year} (${rateLabel})`, "2027 standard 2.2% vs 2026/exempt 3.3%"],
          ["Annual Salaried Income", r.input.annualSalaryGross, `Salary Marginal Rate ${Math.round(r.salaryBracketRate * 100)}%`],
          [`Gross ${rateLabel} Freelance Revenue`, r.input.sideAnnualRevenueGross, `Simple Expense Ratio ${(r.appliedExpenseRate * 100).toFixed(1)}%`],
          ["Recognized Business Expenses", r.sideExpenseAmount, "NTS Simple Expense Deduction"],
          ["Net Taxable Freelance Income", r.netSideIncome, "Base for Global Tax & NHIS"],
          ["Combined Taxable Base", r.combinedTaxBase, `Combined Marginal Rate ${Math.round(r.combinedBracketRate * 100)}%`],
          ["Incremental Income & Local Tax", r.incrementalTotalTax, "Truncated below KRW 10 per statute"],
          [`Pre-paid ${rateLabel} Withholding Tax`, r.alreadyWithheldTax, `Withheld at source (${rateLabel})`],
          ["May Final Settlement", r.mayFinalSettlementTax, r.isRefundInMay ? "Negative (-) indicates refund" : "Positive (+) indicates balance due"],
          ["NHIS Excess Over KRW 20M", r.healthInsurance.excessIncomeAnnual, "Net non-salary income above KRW 20,000,000"],
          ["Extra Monthly NHIS + Long-Term Care", r.healthInsurance.additionalMonthlyTotal, `7.19% NHIS + ${(r.healthInsurance.ltcRate * 100).toFixed(2)}% LTC`],
          ["Net Freelance Take-Home", r.realNetSideTakeHome, `Effective Burden Rate ${r.effectiveBurdenRate}%`]
        ]
      : [
          ["구분", "금액(원) 또는 수치", `비고 (${year} 귀속)`],
          ["적용 연도 및 원천징수율", `${year}년 (${rateLabel})`, "2027 일반 2.2% · 2026/예외직종 3.3%"],
          ["본업 세전 연봉", r.input.annualSalaryGross, `본업 한계세율 ${Math.round(r.salaryBracketRate * 100)}%`],
          ["부업 연간 총매출", r.input.sideAnnualRevenueGross, `적용 필요경비율 ${(r.appliedExpenseRate * 100).toFixed(1)}%`],
          ["부업 필요경비 인정액", r.sideExpenseAmount, "단순경비율 필요경비 차감"],
          ["부업 실제 소득금액(순소득)", r.netSideIncome, "종합소득세 및 건보료 산정 기준"],
          ["합산 종합소득 과세표준", r.combinedTaxBase, `합산 한계세율 ${Math.round(r.combinedBracketRate * 100)}%`],
          ["부업 순증 결정세액(국세+지방세)", r.incrementalTotalTax, "국고금관리법 10원 미만 절사"],
          [`기납부 ${rateLabel} 원천징수세액`, r.alreadyWithheldTax, `원천징수율 ${rateLabel} 기준`],
          ["5월 종합소득세 최종 정산액", r.mayFinalSettlementTax, r.isRefundInMay ? "마이너스(-)는 환급금" : "플러스(+)는 추가 납부세액"],
          ["건보료 보수외 소득 초과분", r.healthInsurance.excessIncomeAnnual, "연 2,000만 원 초과 순소득 기준"],
          ["월 추가 건강보험료+장기요양보험료", r.healthInsurance.additionalMonthlyTotal, `건보 7.19% + 장기요양 ${(r.healthInsurance.ltcRate * 100).toFixed(2)}%`],
          ["세후·건보료 차감 부업 실수령액", r.realNetSideTakeHome, `실효 부담률 ${r.effectiveBurdenRate}%`]
        ];

  const csvBody = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");

  return "\uFEFF" + csvBody;
}

/**
 * 공유 퍼머링크 쿼리 파라미터 직렬화 및 역직렬화
 */
export function serializeShareQuery(params = {}) {
  const search = new URLSearchParams();
  if (params.taxYear !== undefined) search.set("year", String(resolveKrTaxYear(params.taxYear, 2027)));
  if (params.withholdingRateType && params.withholdingRateType !== "none") {
    search.set("wrate", String(params.withholdingRateType));
  }
  if (params.annualSalaryGross !== undefined) search.set("salary", String(params.annualSalaryGross));
  if (params.sideAnnualRevenueGross !== undefined) search.set("side", String(params.sideAnnualRevenueGross));
  if (params.category) search.set("cat", String(params.category));
  if (params.category === "custom" && Number.isFinite(Number(params.customExpenseRate))) {
    search.set("expRate", String(Number((Number(params.customExpenseRate) * 100).toFixed(1))));
  }
  if (params.dependentsCount !== undefined) search.set("dep", String(params.dependentsCount));
  return search.toString();
}

export function deserializeShareQuery(queryString = "") {
  const clean = queryString.startsWith("?") ? queryString.slice(1) : queryString;
  const search = new URLSearchParams(clean);
  const rawYear = search.get("year");
  const rawWrate = search.get("wrate");
  const rawSalary = search.get("salary");
  const rawSide = search.get("side");
  const rawDep = search.get("dep");
  const rawExpRate = search.get("expRate");
  const parsedExpPct = rawExpRate !== null && rawExpRate !== "" && Number.isFinite(Number(rawExpRate))
    ? Math.min(95, Math.max(0, Number(rawExpRate)))
    : null;
  const taxYear = rawYear ? resolveKrTaxYear(rawYear, 2027) : undefined;
  const withholdingRateType = ["2.2", "3.3", "none"].includes(rawWrate) ? rawWrate : undefined;
  return {
    taxYear,
    withholdingRateType,
    annualSalaryGross: rawSalary !== null && rawSalary !== "" && Number.isFinite(Number(rawSalary)) ? Number(rawSalary) : 50_000_000,
    sideAnnualRevenueGross: rawSide !== null && rawSide !== "" && Number.isFinite(Number(rawSide)) ? Number(rawSide) : 15_000_000,
    category: search.get("cat") || "it_creator",
    customExpenseRate: parsedExpPct !== null ? parsedExpPct / 100 : undefined,
    dependentsCount: rawDep !== null && rawDep !== "" && Number.isFinite(Number(rawDep)) ? Number(rawDep) : 1
  };
}
