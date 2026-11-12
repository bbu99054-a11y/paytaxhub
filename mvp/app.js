/**
 * [CLIENT-SIDE INTERACTIVE CONTROLLER]
 * 5대 정적 라우트(통합 시뮬레이터, 건보료 판독기, 3.3% 역산기, 퇴직금 비교기, 영문판)를
 * 외부 서버 전송 0바이트로 구동하는 브라우저 컨트롤러.
 */

import {
  simulateSideJobTax,
  calculateHealthInsuranceAlert,
  calculateWithholding33,
  calculateSeverancePay,
  buildCsvWithBom,
  deserializeShareQuery
} from "../src/core/taxEngine.mjs";

function formatWon(n, isEn = false) {
  const num = Math.round(Number(n) || 0);
  return isEn ? `KRW ${num.toLocaleString("en-US")}` : `${num.toLocaleString("ko-KR")}원`;
}

function showFeedback(msg) {
  const el = document.getElementById("actionFeedback");
  if (!el) return;
  el.textContent = msg;
  setTimeout(() => {
    if (el.textContent === msg) el.textContent = "";
  }, 3500);
}

async function copyToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showFeedback(successMsg);
  } catch {
    showFeedback("클립보드 복사에 실패했습니다. 브라우저 권한을 확인해 주세요.");
  }
}

function initCombinedSimulator() {
  const salaryEl = document.getElementById("annualSalaryInput");
  const sideEl = document.getElementById("sideRevenueInput");
  const catEl = document.getElementById("expenseCategorySelect");
  const depEl = document.getElementById("dependentsInput");
  if (!salaryEl || !sideEl) return;

  const isEn = document.documentElement.lang === "en";

  // URL 쿼리스트링 복원
  if (window.location.search) {
    const restored = deserializeShareQuery(window.location.search);
    if (restored.annualSalaryGross) salaryEl.value = String(restored.annualSalaryGross);
    if (restored.sideAnnualRevenueGross) sideEl.value = String(restored.sideAnnualRevenueGross);
    if (catEl && restored.category) catEl.value = restored.category;
    if (depEl && restored.dependentsCount) depEl.value = String(restored.dependentsCount);
  }

  let latestResult = null;

  function render() {
    const salary = Math.min(1_000_000_000, Math.max(0, Number(salaryEl.value) || 0));
    const side = Math.min(1_000_000_000, Math.max(0, Number(sideEl.value) || 0));
    const category = catEl ? catEl.value : "it_creator";
    const dependentsCount = depEl ? Math.max(1, Number(depEl.value) || 1) : 1;

    latestResult = simulateSideJobTax({
      annualSalaryGross: salary,
      sideAnnualRevenueGross: side,
      category,
      dependentsCount,
      isWithheld33: true
    });

    const netIncomeEl = document.getElementById("resNetSideIncome");
    const settlementEl = document.getElementById("resMaySettlement");
    const settlementBox = document.getElementById("kpiSettlementBox");
    const nhisMonthlyEl = document.getElementById("resNhisMonthly");
    const realTakeHomeEl = document.getElementById("resRealTakeHome");
    const bracketInfoEl = document.getElementById("resBracketInfo");
    const withheldInfoEl = document.getElementById("resWithheldInfo");
    const gaugeFill = document.getElementById("nhisGaugeFill");
    const gaugePercentEl = document.getElementById("nhisGaugePercent");
    const gaugeCaptionEl = document.getElementById("nhisGaugeCaption");

    if (netIncomeEl) netIncomeEl.textContent = formatWon(latestResult.netSideIncome, isEn);

    if (settlementEl) {
      const absVal = Math.abs(latestResult.mayFinalSettlementTax);
      if (latestResult.isRefundInMay) {
        settlementEl.textContent = isEn
          ? `- ${formatWon(absVal, true)} (Refund)`
          : `${formatWon(absVal)} 환급 예상`;
        if (settlementBox) {
          settlementBox.className = "kpi-box highlight-refund";
        }
      } else {
        settlementEl.textContent = isEn
          ? `+ ${formatWon(absVal, true)} (Due)`
          : `${formatWon(absVal)} 추가 납부`;
        if (settlementBox) {
          settlementBox.className = "kpi-box highlight-pay";
        }
      }
    }

    if (nhisMonthlyEl) {
      nhisMonthlyEl.textContent = formatWon(latestResult.healthInsurance.additionalMonthlyTotal, isEn);
    }
    if (realTakeHomeEl) {
      realTakeHomeEl.textContent = formatWon(latestResult.realNetSideTakeHome, isEn);
    }
    if (bracketInfoEl) {
      const sRate = Math.round(latestResult.salaryBracketRate * 100);
      const cRate = Math.round(latestResult.combinedBracketRate * 100);
      bracketInfoEl.textContent = isEn
        ? `${sRate}% -> ${cRate}% (${latestResult.isBracketJumped ? "Bracket Jump" : "Unchanged"})`
        : `본업 ${sRate}% · 합산 ${cRate}% (${latestResult.isBracketJumped ? "세율 구간 상승" : "동일 구간 유지"})`;
    }
    if (withheldInfoEl) {
      withheldInfoEl.textContent = formatWon(latestResult.alreadyWithheld33Tax, isEn);
    }

    const pct = latestResult.healthInsurance.gaugePercentage;
    if (gaugePercentEl) gaugePercentEl.textContent = `${pct}%`;
    if (gaugeFill) {
      gaugeFill.style.width = `${Math.min(100, pct)}%`;
      gaugeFill.style.backgroundColor =
        pct > 100 ? "#dc2626" : pct >= 80 ? "#d97706" : "#059669";
    }
    if (gaugeCaptionEl) {
      if (latestResult.healthInsurance.isExceeded) {
        gaugeCaptionEl.textContent = isEn
          ? `Exceeds KRW 20M threshold by ${formatWon(latestResult.healthInsurance.excessIncomeAnnual, true)}. Billed to home address only (HR not notified).`
          : `연 2,000만 원 기준을 ${formatWon(latestResult.healthInsurance.excessIncomeAnnual)} 초과했습니다. 회사에는 통보되지 않으며 자택으로 월 ${formatWon(latestResult.healthInsurance.additionalMonthlyTotal)}이 개별 고지됩니다.`;
      } else {
        gaugeCaptionEl.textContent = isEn
          ? `Safe margin: ${formatWon(latestResult.healthInsurance.safeMarginNetIncome, true)} net income remaining before extra NHIS charge.`
          : `임계점까지 순소득 여유분 ${formatWon(latestResult.healthInsurance.safeMarginNetIncome)} 남음 (현재 경비율 기준 연 매출 ${formatWon(latestResult.healthInsurance.safeMaxGrossRevenue)}까지 추가 건보료 0원)`;
      }
    }
  }

  salaryEl.addEventListener("input", render);
  sideEl.addEventListener("input", render);
  if (catEl) catEl.addEventListener("change", render);
  if (depEl) depEl.addEventListener("input", render);

  const calcBtn = document.getElementById("calcTriggerBtn");
  if (calcBtn) calcBtn.addEventListener("click", render);

  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      salaryEl.value = "50000000";
      sideEl.value = "15000000";
      if (catEl) catEl.value = "it_creator";
      if (depEl) depEl.value = "1";
      render();
      showFeedback(isEn ? "Reset to default values." : "기본 시뮬레이션 값으로 초기화했습니다.");
    });
  }

  document.querySelectorAll("[data-preset-salary]").forEach((btn) => {
    btn.addEventListener("click", () => {
      salaryEl.value = btn.getAttribute("data-preset-salary");
      render();
    });
  });

  document.querySelectorAll("[data-preset-side]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sideEl.value = btn.getAttribute("data-preset-side");
      render();
    });
  });

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (!latestResult) render();
      const url = `${window.location.origin}${window.location.pathname}?${latestResult.shareUrlQuery}`;
      copyToClipboard(url, isEn ? "Share link copied to clipboard!" : "현재 입력 조건이 담긴 공유 링크를 복사했습니다.");
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!latestResult) render();
      copyToClipboard(latestResult.markdownReport, isEn ? "Markdown report copied!" : "노션·슬랙용 마크다운 리포트와 출처 링크를 복사했습니다.");
    });
  }

  const csvBtn = document.getElementById("downloadCsvBtn");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      if (!latestResult) render();
      const csvContent = buildCsvWithBom(latestResult);
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "njob-tax-simulation-2026.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showFeedback(isEn ? "UTF-8 BOM CSV downloaded." : "엑셀 한글 깨짐 방지(UTF-8 BOM) CSV 파일을 저장했습니다.");
    });
  }

  render();
}

function initWithholding33Page() {
  const amountEl = document.getElementById("w33AmountInput");
  const dirEl = document.getElementById("w33DirectionSelect");
  if (!amountEl || !dirEl) return;

  let lastRes = null;

  function update33() {
    const amount = Math.max(0, Number(amountEl.value) || 0);
    const direction = dirEl.value;
    lastRes = calculateWithholding33({ amount, direction });

    const grossEl = document.getElementById("w33GrossOut");
    const tax30El = document.getElementById("w33Tax30Out");
    const tax03El = document.getElementById("w33Tax03Out");
    const totalTaxEl = document.getElementById("w33TotalTaxOut");
    const netEl = document.getElementById("w33NetOut");

    if (grossEl) grossEl.textContent = formatWon(lastRes.grossContractAmount);
    if (tax30El) tax30El.textContent = formatWon(lastRes.incomeTax30);
    if (tax03El) tax03El.textContent = formatWon(lastRes.localTax03);
    if (totalTaxEl) totalTaxEl.textContent = formatWon(lastRes.totalWithheld33);
    if (netEl) netEl.textContent = formatWon(lastRes.netPayoutAmount);
  }

  amountEl.addEventListener("input", update33);
  dirEl.addEventListener("change", update33);

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = `${window.location.origin}${window.location.pathname}?amt=${amountEl.value}&dir=${dirEl.value}`;
      copyToClipboard(url, "3.3% 역산 결과 공유 링크를 복사했습니다.");
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!lastRes) update33();
      const md = [
        "### 📋 프리랜서 3.3% 원천징수 정산표",
        "",
        "| 항목 | 금액 |",
        "| :--- | :--- |",
        `| 세전 계약 금액 | ${formatWon(lastRes.grossContractAmount)} |`,
        `| 원천징수 소득세 (3.0%) | ${formatWon(lastRes.incomeTax30)} |`,
        `| 원천징수 지방소득세 (0.3%) | ${formatWon(lastRes.localTax03)} |`,
        `| 공제 세액 합계 (3.3%) | ${formatWon(lastRes.totalWithheld33)} |`,
        `| 세후 실제 입금액 | ${formatWon(lastRes.netPayoutAmount)} |`,
        "",
        "> Powered by [3.3% 원천징수 양방향 역산기](https://njob-tax.kr/33-tax/)"
      ].join("\n");
      copyToClipboard(md, "3.3% 정산 마크다운 표를 복사했습니다.");
    });
  }

  update33();
}

function initSeverancePage() {
  const daysEl = document.getElementById("sevServiceDays");
  const sal3mEl = document.getElementById("sevLast3MonthsSalary");
  const bonusEl = document.getElementById("sevAnnualBonus");
  const ordEl = document.getElementById("sevOrdinaryWage");
  if (!daysEl || !sal3mEl || !ordEl) return;

  let lastSev = null;

  function updateSev() {
    lastSev = calculateSeverancePay({
      serviceDays: Number(daysEl.value) || 365,
      last3MonthsSalaryTotal: Number(sal3mEl.value) || 0,
      last3MonthsDays: 90,
      annualBonusTotal: Number(bonusEl ? bonusEl.value : 0) || 0,
      unusedAnnualLeavePay: 0,
      monthlyOrdinaryWage: Number(ordEl.value) || 0,
      monthlyPaidHours: 209
    });

    const avgOut = document.getElementById("sevAvgDailyOut");
    const ordOut = document.getElementById("sevOrdDailyOut");
    const badgeOut = document.getElementById("sevRuleBadgeOut");
    const totalOut = document.getElementById("sevGrossTotalOut");

    if (avgOut) avgOut.textContent = formatWon(lastSev.dailyAverageWage);
    if (ordOut) ordOut.textContent = formatWon(lastSev.dailyOrdinaryWage);
    if (totalOut) totalOut.textContent = formatWon(lastSev.grossSeverancePay);
    if (badgeOut) {
      badgeOut.textContent = lastSev.isOrdinaryWageApplied
        ? `통상임금 특례 자동 적용 (+${formatWon(lastSev.ordinaryAdvantageAmount)} 유리)`
        : "평균임금 기준 정상 산정";
    }
  }

  [daysEl, sal3mEl, bonusEl, ordEl].forEach((el) => {
    if (el) el.addEventListener("input", updateSev);
  });

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = `${window.location.origin}${window.location.pathname}?days=${daysEl.value}&sal3m=${sal3mEl.value}&ord=${ordEl.value}`;
      copyToClipboard(url, "퇴직금 비교 시뮬레이션 공유 링크를 복사했습니다.");
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!lastSev) updateSev();
      const md = [
        "### 📋 통상임금 vs 평균임금 비교 퇴직금 산정 리포트",
        "",
        "| 구분 | 산출 내역 |",
        "| :--- | :--- |",
        `| 1일 평균임금 | ${formatWon(lastSev.dailyAverageWage)} |`,
        `| 1일 통상임금 (209시간 기준) | ${formatWon(lastSev.dailyOrdinaryWage)} |`,
        `| 채택된 법정 기준일급 | ${formatWon(lastSev.appliedDailyWage)} (${lastSev.isOrdinaryWageApplied ? "근로기준법 제2조 제2항 통상임금 적용" : "평균임금 적용"}) |`,
        `| 세전 예상 퇴직금 총액 | ${formatWon(lastSev.grossSeverancePay)} |`,
        "",
        "> Powered by [통상임금·평균임금 자동 비교 퇴직금 계산기](https://njob-tax.kr/severance/)"
      ].join("\n");
      copyToClipboard(md, "퇴직금 비교 마크다운 리포트를 복사했습니다.");
    });
  }

  updateSev();
}

document.addEventListener("DOMContentLoaded", () => {
  initCombinedSimulator();
  initWithholding33Page();
  initSeverancePage();
});
