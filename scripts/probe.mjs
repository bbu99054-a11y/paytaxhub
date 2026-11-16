#!/usr/bin/env node
/**
 * [HARNESS² PROBER - google-research/harness2 (arXiv:2610.14224)]
 * Gate 1: 직장인 N잡·부업 합산 세금 & 건보료 임계점 시뮬레이터 10대 수학적 계약 프로브
 * 실패 시 .agent/failures.json에 오차 금액(Delta)과 법령 근거 힌트를 자동 발행하고,
 * .agent/trace_history.json에 실행 궤적 대조(Behavioral Contrast)를 기록합니다.
 */

import fs from "node:fs";
import path from "node:path";
import { saveGateResult, computeNumericDiff } from "./harnessHelper.mjs";

console.log("\x1b[36m%s\x1b[0m", "=========================================================");
console.log("\x1b[36m%s\x1b[0m", " 🚀 GATE 1: N-JOB TAX & NHIS SIMULATOR CONTRACT PROBE");
console.log("\x1b[36m%s\x1b[0m", "=========================================================");

let passed = 0;
let failed = 0;
const passedIds = [];
const failures = [];

function assert(testId, description, condition, details = "", expected = true, actual = false, hint = "") {
  const numDiff = computeNumericDiff(expected, actual);
  const enrichedDetails = numDiff.delta !== null && !condition
    ? `${details ? details + " | " : ""}기대값: ${expected}, 실제값: ${actual} (${numDiff.formattedDelta})`
    : details;

  if (condition) {
    console.log(` \x1b[32m✔ PASS\x1b[0m : [${testId}] ${description}`);
    passed++;
    passedIds.push(testId);
  } else {
    console.error(` \x1b[31m✖ FAIL\x1b[0m : [${testId}] ${description}`);
    if (enrichedDetails) console.error(`   \x1b[33mDetail: ${enrichedDetails}\x1b[0m`);
    failed++;
    failures.push({
      gate: "PROBE",
      testId,
      description,
      expected: String(expected),
      actual: String(actual),
      numericDelta: numDiff.delta,
      details: String(enrichedDetails),
      hint: hint || "코어 세무·건보료 엔진 및 .agent/SPEC.md의 수학적 계약을 확인하세요."
    });
  }
}

const rootDir = process.cwd();
const coreEnginePath = path.join(rootDir, "src", "core", "taxEngine.mjs");

if (!fs.existsSync(coreEnginePath)) {
  assert(
    "PROBE-ENGINE-EXISTS",
    "세무·건보료 코어 엔진 모듈(src/core/taxEngine.mjs) 존재 여부",
    false,
    "src/core/taxEngine.mjs 파일이 아직 생성되지 않았습니다.",
    "src/core/taxEngine.mjs 존재",
    "파일 없음",
    ".agent/SPEC.md 계약에 정의된 simulateSideJobTax, calculateHealthInsuranceAlert, calculateWithholding33, calculateSeverancePay 함수를 구현하세요."
  );
} else {
  try {
    const {
      truncateWon,
      calculateEarnedIncomeDeduction,
      calculateHealthInsuranceAlert,
      calculateForeignerFlatTax19,
      simulateSideJobTax,
      calculateWithholding33,
      calculateSeverancePay,
      buildCsvWithBom,
      serializeShareQuery,
      deserializeShareQuery
    } = await import("../src/core/taxEngine.mjs");
    const {
      US_TAX_2026,
      simulateUsSideHustleTax,
      calculateUsHourlyEquivalent,
      buildUsCsv,
      serializeUsShareQuery,
      deserializeUsShareQuery
    } = await import("../src/core/us/usTaxEngine.mjs");
    const {
      simulateGlobalFreelanceRate,
      buildGlobalCsv,
      serializeGlobalShareQuery,
      deserializeGlobalShareQuery
    } = await import("../src/core/global/globalRateEngine.mjs");

    // PROBE-01: 국고금관리법 제47조 10원 미만 원 단위 절사 검증
    const truncated = truncateWon(14589);
    assert(
      "PROBE-01",
      "국고금관리법 제47조 10원 미만 단수 절사 (14,589원 -> 14,580원)",
      truncated === 14580 && truncateWon(-500) === 0,
      `산출값: ${truncated}`,
      14580,
      truncated,
      "Lesson 03: Math.floor(amount / 10) * 10 수식으로 10원 미만 단수를 버림 처리하세요."
    );

    // PROBE-02: 근로소득공제 5단계 구간 및 2,000만 원 상한 한도 검증 (소득세법 제47조)
    const deduct50M = calculateEarnedIncomeDeduction(50_000_000);
    // 4,500만 원 초과 ~ 1억 이하: 1,200만 + (500만 * 5%) = 12,250,000원
    const deduct400M = calculateEarnedIncomeDeduction(400_000_000);
    // 1억 초과 시 2,000만 원 한도 캡 적용
    assert(
      "PROBE-02",
      "근로소득공제 산출 정확도 (연봉 5,000만 -> 1,225만 공제, 4억 -> 2,000만 상한 캡)",
      deduct50M === 12_250_000 && deduct400M === 20_000_000,
      `5,000만 공제액: ${deduct50M}, 4억 공제액: ${deduct400M}`,
      12_250_000,
      deduct50M,
      "SPEC.md 3.1항 근로소득공제 5단계 구간 및 최대 2,000만 원 한도를 적용하세요."
    );

    // PROBE-03: 건보료 보수외 소득 2,000만 원 임계점 — 매출(2,500만) vs 순소득(897.5만) 구분 검증 (Lesson 01)
    // IT/크리에이터 단순경비율 64.1% 적용 시 매출 2,500만 원 -> 필요경비 16,025,000원 -> 순소득 8,975,000원 (임계점 미달!)
    const nhisSafe = calculateHealthInsuranceAlert(25_000_000, 0.641);
    assert(
      "PROBE-03",
      "건보료 임계점 판정 시 매출(2,500만)이 아닌 필요경비 차감 후 순소득(897.5만) 기준 안전 판정",
      nhisSafe.netSideIncome === 8_975_000 &&
        nhisSafe.isExceeded === false &&
        nhisSafe.additionalMonthlyTotal === 0 &&
        nhisSafe.safeMarginNetIncome === 11_025_000,
      `순소득: ${nhisSafe.netSideIncome}, 추가건보료: ${nhisSafe.additionalMonthlyTotal}`,
      0,
      nhisSafe.additionalMonthlyTotal,
      "Lesson 01: 매출이 2,000만 원을 넘더라도 필요경비 차감 후 순소득이 2,000만 원 이하면 추가 건보료는 0원이어야 합니다."
    );

    // PROBE-04: 건보료 보수외 소득 2,000만 원 초과 시 초과분 월할 부과 및 장기요양보험료 산식 검증 (Lesson 02)
    // 순소득이 3,200만 원이 되도록 경비율 0%로 3,200만 원 입력 -> 초과분 1,200만 원 -> 월 소득월액 100만 원
    // 월 건보료 = floor(1,000,000 * 0.0709 / 10) * 10 = 70,900원
    // 월 장기요양보험료 = floor(70,900 * 0.1295 / 10) * 10 = 9,180원 -> 월 합계 80,080원
    const nhisExceeded = calculateHealthInsuranceAlert(32_000_000, 0);
    assert(
      "PROBE-04",
      "건보료 2,000만 원 초과 시 초과분(1,200만)에 대해서만 월 건보료(70,900원)+요양(9,180원) 산출",
      nhisExceeded.isExceeded === true &&
        nhisExceeded.excessIncomeAnnual === 12_000_000 &&
        nhisExceeded.additionalMonthlyHealthIns === 70_900 &&
        nhisExceeded.additionalMonthlyLongTermCare === 9_180 &&
        nhisExceeded.additionalMonthlyTotal === 80_080 &&
        nhisExceeded.companyNotificationRisk === "SELF_BILLED_ONLY",
      `월 건보료: ${nhisExceeded.additionalMonthlyHealthIns}, 월 요양: ${nhisExceeded.additionalMonthlyLongTermCare}`,
      80_080,
      nhisExceeded.additionalMonthlyTotal,
      "Lesson 02: (보수외 순소득 - 2,000만) / 12 * 7.09% 및 장기요양 12.95% 원 단위 절사 산식을 확인하세요."
    );

    // PROBE-05: 본업 연봉 + 부업 합산 시 종합소득세 과세표준 구간 점프(15% -> 24%) 및 5월 정산 검증 (Lesson 04)
    const simJump = simulateSideJobTax({
      annualSalaryGross: 60_000_000,
      sideAnnualRevenueGross: 30_000_000,
      category: "it_creator",
      dependentsCount: 1,
      isWithheld33: true
    });
    assert(
      "PROBE-05",
      "본업(6,000만) + 부업(3,000만) 합산 시 과세표준 세율 구간 상승(15% -> 24%) 및 5월 추가납부세액 산출",
      simJump.salaryBracketRate === 0.15 &&
        simJump.combinedBracketRate === 0.24 &&
        simJump.isBracketJumped === true &&
        simJump.alreadyWithheld33Tax === 990_000 &&
        simJump.mayFinalSettlementTax > 0,
      `단독세율: ${simJump.salaryBracketRate}, 합산세율: ${simJump.combinedBracketRate}, 5월정산: ${simJump.mayFinalSettlementTax}`,
      0.24,
      simJump.combinedBracketRate,
      "Lesson 04: 합산 과세표준이 5,000만 원을 초과할 때 한계세율이 15%에서 24%로 상승해야 합니다."
    );

    // PROBE-06: 소액 부업 및 저연봉 구간에서의 5월 3.3% 원천징수 환급(Refund) 판정 검증
    const simRefund = simulateSideJobTax({
      annualSalaryGross: 24_000_000,
      sideAnnualRevenueGross: 6_000_000,
      category: "delivery_rider", // 경비율 79.4% -> 순소득 1,236,000원 (6% 세율 구간)
      dependentsCount: 1,
      isWithheld33: true
    });
    assert(
      "PROBE-06",
      "고경비율(79.4%) 소액 부업 시 기납부 3.3%(198,000원) 대비 결정세액이 적어 5월 환급(-) 판정",
      simRefund.isRefundInMay === true && simRefund.mayFinalSettlementTax < 0,
      `기납부 3.3%: ${simRefund.alreadyWithheld33Tax}, 5월 정산액: ${simRefund.mayFinalSettlementTax}`,
      true,
      simRefund.isRefundInMay,
      "기납부 3.3% 원천징수세액이 실제 부업 순증 결정세액보다 크면 음수(환급)로 판정해야 합니다."
    );

    // PROBE-07: 프리랜서 3.3% 원천징수 양방향(세전->세후, 세후->세전 역산) 정확도 검증
    const fwd33 = calculateWithholding33({ amount: 1_000_000, direction: "gross_to_net" });
    const rev33 = calculateWithholding33({ amount: 967_000, direction: "net_to_gross" });
    const rev1M = calculateWithholding33({ amount: 1_000_000, direction: "net_to_gross" });
    const rev100k = calculateWithholding33({ amount: 100_000, direction: "net_to_gross" });
    assert(
      "PROBE-07",
      "3.3% 원천징수 정방향(100만 -> 96.7만) 및 임의 실수령액 역산(96.7만/100만/10만) 0원 오차",
      fwd33.netPayoutAmount === 967_000 &&
        fwd33.incomeTax30 === 30_000 &&
        fwd33.localTax03 === 3_000 &&
        rev33.grossContractAmount === 1_000_000 &&
        rev1M.netPayoutAmount === 1_000_000 &&
        rev100k.netPayoutAmount === 100_000,
      `정방향 실수령: ${fwd33.netPayoutAmount}, 967k->${rev33.grossContractAmount}, 1M->${rev1M.grossContractAmount}(실수령:${rev1M.netPayoutAmount}), 100k->${rev100k.grossContractAmount}(실수령:${rev100k.netPayoutAmount})`,
      1_000_000,
      rev1M.netPayoutAmount,
      "SPEC.md 2.2항 3.3% 정방향 공제 및 세후 실수령액 기준 역산 수식을 확인하세요."
    );

    // PROBE-08: 근로기준법 제2조 제2항 퇴직금 통상임금 > 평균임금 역전 특례 자동 적용 검증 (Lesson 05)
    const sevRes = calculateSeverancePay({
      serviceDays: 730, // 2년 재직
      last3MonthsSalaryTotal: 6_000_000, // 최근 3개월 급여 감소 (1일 평균임금 약 66,666원)
      last3MonthsDays: 90,
      annualBonusTotal: 0,
      unusedAnnualLeavePay: 0,
      monthlyOrdinaryWage: 3_135_000, // 월 통상임금 313.5만 원 / 209시간 * 8시간 = 1일 통상임금 120,000원
      monthlyPaidHours: 209
    });
    assert(
      "PROBE-08",
      "퇴직금 산출 시 1일 평균임금(66,666원) < 1일 통상임금(120,000원)일 때 통상임금 자동 채택",
      sevRes.isOrdinaryWageApplied === true &&
        sevRes.appliedDailyWage === 120_000 &&
        sevRes.ordinaryAdvantageAmount > 0,
      `채택 1일 임금: ${sevRes.appliedDailyWage}, 통상임금 특례 차액: ${sevRes.ordinaryAdvantageAmount}`,
      120_000,
      sevRes.appliedDailyWage,
      "Lesson 05: 1일 평균임금이 1일 통상임금보다 적으면 통상임금을 기준임금으로 채택해야 합니다."
    );

    // PROBE-09: 엑셀 한글 깨짐 방지 UTF-8 BOM(\uFEFF) 포함 CSV 생성 및 마크다운 백링크 검증 (Lesson 06)
    const csvStr = buildCsvWithBom(simJump);
    const hasBom = csvStr.charCodeAt(0) === 0xfeff;
    const hasBacklink = simJump.markdownReport.includes("> Powered by");
    assert(
      "PROBE-09",
      "엑셀 호환 UTF-8 BOM(\\uFEFF) 프리픽스 삽입 및 마크다운 리포트 출처 백링크 포함",
      hasBom && hasBacklink && simJump.markdownReport.includes("|"),
      `BOM 포함: ${hasBom}, 백링크 포함: ${hasBacklink}`,
      true,
      hasBom && hasBacklink,
      "Lesson 06 및 제7조 3항: CSV 문자열 선두에 \\uFEFF를 붙이고 마크다운 하단에 > Powered by 출처를 포함하세요."
    );

    // PROBE-10: 공유 퍼머링크 쿼리 직렬화 및 역직렬화 무결성 검증
    const queryStr = serializeShareQuery({
      annualSalaryGross: 55_000_000,
      sideAnnualRevenueGross: 18_000_000,
      category: "lecturer_writer"
    });
    const restored = deserializeShareQuery(queryStr);
    assert(
      "PROBE-10",
      "공유 링크 URL 파라미터 직렬화·역직렬화 왕복 무결성",
      restored.annualSalaryGross === 55_000_000 &&
        restored.sideAnnualRevenueGross === 18_000_000 &&
        restored.category === "lecturer_writer",
      `복원 결과: ${JSON.stringify(restored)}`,
      55_000_000,
      restored.annualSalaryGross,
      "serializeShareQuery와 deserializeShareQuery 간 파라미터 키 매핑을 확인하세요."
    );

    // PROBE-11: 미국 2026 W-2 + 1099-NEC (IRS Rev. Proc. 2025-32, SSA $184,500 Cap, QBI 20%) 검증
    const usSim = simulateUsSideHustleTax({
      w2Gross: 160_000,
      gross1099: 40_000,
      expenses1099: 5_000,
      filingStatus: "single",
      stateTaxRate: 0.05
    });
    const usMfjSim = simulateUsSideHustleTax({
      w2Gross: 160_000,
      gross1099: 40_000,
      expenses1099: 5_000,
      filingStatus: "mfj",
      stateTaxRate: 0.05
    });
    const usCsv = buildUsCsv(usSim);
    const usRestored = deserializeUsShareQuery(serializeUsShareQuery(usSim.input));
    assert(
      "PROBE-11",
      "미국 2026 W-2 + 1099-NEC 합산 (Single $16,100 / MFJ $32,200 / SSA $184,500 Cap / QBI 20% / CSV BOM)",
      US_TAX_2026.oasdiWageCap === 184_500 &&
        usSim.standardDeduction === 16_100 &&
        usMfjSim.standardDeduction === 32_200 &&
        usSim.remainingOasdiCap === 24_500 &&
        usSim.oasdiSeTax === 3_038 &&
        usSim.oasdiSavedByW2Cap > 0 &&
        usSim.qbiDeduction > 0 &&
        usSim.quarterlyEstimated1040Es === Math.round(usSim.total1099TaxLiability / 4) &&
        usCsv.charCodeAt(0) === 0xfeff &&
        usRestored.w2Gross === 160_000,
      `remainingCap: ${usSim.remainingOasdiCap}, oasdiSeTax: ${usSim.oasdiSeTax}, qbi: ${usSim.qbiDeduction}, 1040-ES: ${usSim.quarterlyEstimated1040Es}`,
      3_038,
      usSim.oasdiSeTax,
      "src/core/us/usTaxEngine.mjs의 2026 IRS 표준공제, SSA $184,500 상한 및 QBI 공제를 점검하세요."
    );

    // PROBE-12: 미국 1099 시간당 요율 <-> W-2 연봉 환산 정확도 검증
    const hrFromW2 = calculateUsHourlyEquivalent({
      mode: "w2_to_hourly",
      amount: 120_000,
      billableHoursPerWeek: 40,
      billableWeeksPerYear: 48,
      annualExpenses: 4_000,
      benefitsBufferRate: 0.1
    });
    const w2FromHr = calculateUsHourlyEquivalent({
      mode: "hourly_to_w2",
      amount: 85,
      billableHoursPerWeek: 35,
      billableWeeksPerYear: 48,
      annualExpenses: 4_000,
      benefitsBufferRate: 0.1
    });
    assert(
      "PROBE-12",
      "미국 1099 시간당 요율 <-> W-2 연봉 역산 (고용주 FICA 7.65% + 복리후생 버퍼 반영)",
      hrFromW2.hoursPerYear === 1920 &&
        hrFromW2.gross1099Annual === 145_180 &&
        hrFromW2.hourlyRate1099 === 75.61 &&
        w2FromHr.gross1099Annual === 142_800 &&
        w2FromHr.equivalentW2Salary < w2FromHr.gross1099Annual &&
        w2FromHr.quarterlySetAside > 0,
      `120k W-2 -> $${hrFromW2.hourlyRate1099}/hr, $85/hr -> $${w2FromHr.equivalentW2Salary} W-2 equiv`,
      75.61,
      hrFromW2.hourlyRate1099,
      "calculateUsHourlyEquivalent의 고용주 FICA 7.65% 및 복리후생 버퍼 산식을 확인하세요."
    );

    // PROBE-13: 글로벌 프리랜서 시급 & US·UK·KR 3개국 실효세율 벤치마크 검증
    const globalRes = simulateGlobalFreelanceRate({
      hourlyRate: 75,
      hoursPerWeek: 35,
      weeksPerYear: 48,
      expenseRatio: 0.15,
      benchmarkCountry: "us"
    });
    const globalCsv = buildGlobalCsv(globalRes);
    const globalRestored = deserializeGlobalShareQuery(serializeGlobalShareQuery(globalRes.input));
    assert(
      "PROBE-13",
      "글로벌 루트(/) 시급·US·UK·KR 실효세율 비교 및 CSV/공유링크 왕복 검증",
      globalRes.totalBillableHours === 1680 &&
        globalRes.annualGrossUsd === 126_000 &&
        globalRes.businessExpensesUsd === 18_900 &&
        globalRes.netProfitUsd === 107_100 &&
        globalRes.benchmarks.us.totalTaxUsd > 0 &&
        globalRes.benchmarks.uk.totalTaxUsd > 0 &&
        globalRes.benchmarks.kr.totalTaxUsd > 0 &&
        globalRes.markdownReport.includes("https://paytaxhub.com/?") &&
        globalCsv.charCodeAt(0) === 0xfeff &&
        globalRestored.hourlyRate === 75,
      `Gross: $${globalRes.annualGrossUsd}, US Tax: $${globalRes.benchmarks.us.totalTaxUsd}, UK Tax: $${globalRes.benchmarks.uk.totalTaxUsd}, KR Tax: $${globalRes.benchmarks.kr.totalTaxUsd}`,
      107_100,
      globalRes.netProfitUsd,
      "src/core/global/globalRateEngine.mjs의 3개국 세율 벤치마크 및 공유 쿼리 로직을 점검하세요."
    );

    // PROBE-14: 외국인 근로자 19% 단일세율(지방세 포함 20.9%) vs 일반 누진세율 분기 검증
    const flatHigh = calculateForeignerFlatTax19({ annualSalaryGross: 200_000_000, dependentsCount: 1 });
    const flatMid = calculateForeignerFlatTax19({ annualSalaryGross: 50_000_000, dependentsCount: 1 });
    assert(
      "PROBE-14",
      "조세특례제한법 제18조의2 외국인 19% 단일세율 비교 (고소득 2억 -> flat19 유리, 5천 -> progressive 유리)",
      flatHigh.flatNationalTax === 38_000_000 &&
        flatHigh.flatLocalTax === 3_800_000 &&
        flatHigh.flatTotalTax === 41_800_000 &&
        flatHigh.recommendedOption === "flat19" &&
        flatMid.recommendedOption === "progressive",
      `2억 추천: ${flatHigh.recommendedOption} (${flatHigh.flatTotalTax} vs ${flatHigh.progressiveTotalTax}), 5천 추천: ${flatMid.recommendedOption}`,
      "flat19",
      flatHigh.recommendedOption,
      "calculateForeignerFlatTax19의 19% 국세 + 10% 지방소득세 비교 로직을 확인하세요."
    );

    // PROBE-15: 한국 영문(/en-kr/) 로케일 격리 — 마크다운·CSV 내 한글 혼입 0% 및 /en-kr/ URL 생성 검증
    const enKrSim = simulateSideJobTax({
      annualSalaryGross: 0,
      sideAnnualRevenueGross: 36_000_000,
      category: "it_creator",
      dependentsCount: 1,
      isWithheld33: true,
      locale: "en"
    });
    const enKrCsv = buildCsvWithBom(enKrSim, "en");
    const hasHangulInEn = /[\uAC00-\uD7A3]/.test(enKrSim.markdownReport) || /[\uAC00-\uD7A3]/.test(enKrCsv);
    assert(
      "PROBE-15",
      "/en-kr/ 영문 로케일 리포트·CSV 한글 혼입 0% 및 /en-kr/korea-freelance-tax/ 출처 URL 격리",
      !hasHangulInEn &&
        enKrSim.markdownReport.includes("https://paytaxhub.com/en-kr/korea-freelance-tax/?") &&
        enKrCsv.charCodeAt(0) === 0xfeff &&
        enKrCsv.includes("Net Freelance Take-Home"),
      `Hangul detected: ${hasHangulInEn}`,
      false,
      hasHangulInEn,
      "Lesson 14: locale === 'en'일 때 마크다운과 CSV에 한글이 단 한 글자도 포함되지 않아야 합니다."
    );

    // PROBE-16: 한국어(/ko-kr/) 및 영문 한국(/en-kr/) 정적 SSR 초기 수치와 코어 엔진 산출값 정합성 검증
    const koDefaultSim = simulateSideJobTax({
      annualSalaryGross: 50_000_000,
      sideAnnualRevenueGross: 15_000_000,
      category: "it_creator",
      dependentsCount: 1,
      isWithheld33: true,
      locale: "ko"
    });
    const koHtml = fs.readFileSync(path.join(rootDir, "mvp", "ko-kr", "index.html"), "utf-8");
    const enKrHtml = fs.readFileSync(path.join(rootDir, "mvp", "en-kr", "korea-freelance-tax", "index.html"), "utf-8");
    const koExpectedSettlement = `${Math.abs(koDefaultSim.mayFinalSettlementTax).toLocaleString("ko-KR")}원 추가 납부`;
    const koExpectedTakeHome = `${koDefaultSim.realNetSideTakeHome.toLocaleString("ko-KR")}원`;
    const enKrExpectedSettlement = `- KRW ${Math.abs(enKrSim.mayFinalSettlementTax).toLocaleString("en-US")} (Refund)`;
    const enKrExpectedTakeHome = `KRW ${enKrSim.realNetSideTakeHome.toLocaleString("en-US")}`;
    assert(
      "PROBE-16",
      "/ko-kr/ 및 /en-kr/ 초기 SSR HTML KPI 수치가 taxEngine 기본 계산 결과와 일치",
      koHtml.includes(`>${koExpectedSettlement}<`) &&
        koHtml.includes(`>${koExpectedTakeHome}<`) &&
        enKrHtml.includes(`>${enKrExpectedSettlement}<`) &&
        enKrHtml.includes(`>${enKrExpectedTakeHome}<`),
      `KO: ${koExpectedSettlement} / ${koExpectedTakeHome} | EN-KR: ${enKrExpectedSettlement} / ${enKrExpectedTakeHome}`,
      true,
      koHtml.includes(koExpectedSettlement) && enKrHtml.includes(enKrExpectedSettlement),
      "src/site/ko/koPages.json과 src/site/en/enKrPage.mjs의 초기 HTML KPI 수치를 엔진 결과와 맞춘 뒤 npm run build를 실행하세요."
    );
  } catch (err) {
    assert(
      "PROBE-RUNTIME",
      "코어 엔진 런타임 예외 없이 실행",
      false,
      err.stack || err.message,
      "No Error",
      err.message,
      "코어 모듈 임포트 경로 및 함수 시그니처를 점검하세요."
    );
  }
}

const contrast = saveGateResult("PROBE", failures, passedIds);

console.log("\n---------------------------------------------------------");
console.log(`프로브 결과 요약: 통과 ${passed}건 / 실패 ${failed}건`);
if (contrast.resolvedSinceLastRun.length > 0) {
  console.log(`\x1b[32m[Behavioral Contrast] 직전 실행 대비 해결된 항목: ${contrast.resolvedSinceLastRun.join(", ")}\x1b[0m`);
}
if (contrast.newlyRegressed.length > 0) {
  console.log(`\x1b[31m[Behavioral Contrast] 직전 실행 대비 신규 퇴행 항목: ${contrast.newlyRegressed.join(", ")}\x1b[0m`);
}
console.log("---------------------------------------------------------");

if (failed > 0) {
  console.error("\x1b[31m✖ 코어 수학 프로브 실패! .agent/failures.json 페이로드를 확인하고 수식을 교정하세요.\x1b[0m\n");
  process.exit(1);
} else {
  console.log("\x1b[32m✔ 10대 세무·건보료 코어 수학 프로브를 100% 통과했습니다.\x1b[0m\n");
  process.exit(0);
}
