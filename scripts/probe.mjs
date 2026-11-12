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
      simulateSideJobTax,
      calculateWithholding33,
      calculateSeverancePay,
      buildCsvWithBom,
      serializeShareQuery,
      deserializeShareQuery
    } = await import("../src/core/taxEngine.mjs");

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
    assert(
      "PROBE-07",
      "3.3% 원천징수 정방향(100만 -> 실수령 96.7만) 및 역산(실수령 96.7만 -> 계약금 100만) 일치",
      fwd33.netPayoutAmount === 967_000 &&
        fwd33.incomeTax30 === 30_000 &&
        fwd33.localTax03 === 3_000 &&
        rev33.grossContractAmount === 1_000_000,
      `정방향 실수령: ${fwd33.netPayoutAmount}, 역방향 계약금: ${rev33.grossContractAmount}`,
      1_000_000,
      rev33.grossContractAmount,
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
