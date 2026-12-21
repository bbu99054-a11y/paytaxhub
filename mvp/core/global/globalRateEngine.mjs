/**
 * [CORE GLOBAL FREELANCE RATE & CROSS-COUNTRY BENCHMARK ENGINE]
 * Compares Freelance Gross, Expenses, Income Tax & Social Contributions across US, UK, and South Korea (2026 / 2027).
 * 100% client-side deterministic calculation.
 */

import { simulateUsSideHustleTax, resolveUsTaxYear } from "../us/usTaxEngine.mjs";
import { simulateSideJobTax, calculateRegionalNhis, KRW_PER_USD_REFERENCE } from "../kr/taxEngine.mjs";

const GBP_PER_USD_REFERENCE = 0.79;

/**
 * 2026/27 UK Self-Employed Benchmark (GBP -> USD converted at reference rate)
 * Personal Allowance £12,570 (tapered above £100k), Basic 20% (£12,571–£50,270),
 * Higher 40% (£50,271–£125,140), Additional 45% (>£125,140), Class 4 NIC 6% (£12,570–£50,270) + 2% (>£50,270).
 */
export function estimateUkTaxUsd(netProfitUsd) {
  const profitGbp = Math.max(0, netProfitUsd * GBP_PER_USD_REFERENCE);
  const paReduction = profitGbp > 100_000 ? Math.min(12_570, (profitGbp - 100_000) * 0.5) : 0;
  const personalAllowance = Math.max(0, 12_570 - paReduction);
  const taxableGbp = Math.max(0, profitGbp - personalAllowance);

  let incomeTaxGbp = 0;
  if (taxableGbp > 0) {
    const basicSlice = Math.min(taxableGbp, 37_700);
    incomeTaxGbp += basicSlice * 0.2;
  }
  if (taxableGbp > 37_700) {
    const higherSlice = Math.min(taxableGbp - 37_700, 125_140 - 37_700);
    incomeTaxGbp += higherSlice * 0.4;
  }
  if (taxableGbp > 125_140) {
    incomeTaxGbp += (taxableGbp - 125_140) * 0.45;
  }

  let nicGbp = 0;
  if (profitGbp > 12_570) {
    nicGbp += Math.min(profitGbp - 12_570, 50_270 - 12_570) * 0.06;
  }
  if (profitGbp > 50_270) {
    nicGbp += (profitGbp - 50_270) * 0.02;
  }

  const totalTaxUsd = Math.round((incomeTaxGbp + nicGbp) / GBP_PER_USD_REFERENCE);
  return {
    totalTaxUsd,
    effectiveRate: netProfitUsd > 0 ? Number(((totalTaxUsd / netProfitUsd) * 100).toFixed(1)) : 0
  };
}

export function simulateGlobalFreelanceRate(rawInput = {}) {
  const taxYear = resolveUsTaxYear(rawInput.taxYear, 2026);
  const hourlyRate = Math.min(2_500, Math.max(0, Number(rawInput.hourlyRate) || 0));
  const hoursPerWeek = Math.min(80, Math.max(1, Number(rawInput.hoursPerWeek) || 35));
  const weeksPerYear = Math.min(52, Math.max(1, Number(rawInput.weeksPerYear) || 48));
  const expenseRatio = Math.min(0.8, Math.max(0, Number(rawInput.expenseRatio) || 0));
  const benchmarkCountry = ["us", "uk", "kr", "custom"].includes(rawInput.benchmarkCountry)
    ? rawInput.benchmarkCountry
    : "us";
  const rawCustom = rawInput.customTaxRate;
  const parsedCustom =
    rawCustom === undefined || rawCustom === null || rawCustom === ""
      ? 0.25
      : Number(rawCustom);
  const customTaxRate = Math.min(0.6, Math.max(0, Number.isFinite(parsedCustom) ? parsedCustom : 0.25));

  const totalBillableHours = Math.round(hoursPerWeek * weeksPerYear);
  const annualGrossUsd = Math.round(hourlyRate * totalBillableHours);
  const businessExpensesUsd = Math.round(annualGrossUsd * expenseRatio);
  const netProfitUsd = Math.max(0, annualGrossUsd - businessExpensesUsd);

  // 1. US Benchmark (Federal + SE + 5% avg state reference)
  const usSim = simulateUsSideHustleTax({
    taxYear,
    w2Gross: 0,
    gross1099: annualGrossUsd,
    expenses1099: businessExpensesUsd,
    filingStatus: "single",
    stateTaxRate: 0.05
  });
  const usBenchmark = {
    country: "United States",
    code: "us",
    totalTaxUsd: usSim.total1099TaxLiability,
    netTakeHomeUsd: usSim.net1099TakeHome,
    effectiveTaxOnProfitPct: usSim.effective1099Rate
  };

  // 2. UK Benchmark (2026/27 Income Tax + Class 4 NIC)
  const ukEst = estimateUkTaxUsd(netProfitUsd);
  const ukBenchmark = {
    country: "United Kingdom",
    code: "uk",
    totalTaxUsd: ukEst.totalTaxUsd,
    netTakeHomeUsd: Math.max(0, netProfitUsd - ukEst.totalTaxUsd),
    effectiveTaxOnProfitPct: ukEst.effectiveRate
  };

  // 3. South Korea Benchmark (Global Income Tax + Regional NHIS for full-time solo freelancer)
  const grossKrw = annualGrossUsd * KRW_PER_USD_REFERENCE;
  const krSim = simulateSideJobTax({
    taxYear,
    annualSalaryGross: 0,
    sideAnnualRevenueGross: grossKrw,
    category: "custom",
    customExpenseRate: expenseRatio,
    dependentsCount: 1,
    locale: "en"
  });
  const krRegionalNhis = calculateRegionalNhis(krSim.netSideIncome, taxYear);
  const krTotalTaxUsd = Math.round(
    (krSim.incrementalTotalTax + krRegionalNhis.annualTotal) / KRW_PER_USD_REFERENCE
  );
  const krBenchmark = {
    country: "South Korea",
    code: "kr",
    totalTaxUsd: krTotalTaxUsd,
    netTakeHomeUsd: Math.max(0, netProfitUsd - krTotalTaxUsd),
    effectiveTaxOnProfitPct: netProfitUsd > 0 ? Number(((krTotalTaxUsd / netProfitUsd) * 100).toFixed(1)) : 0
  };

  let activeTaxUsd = usBenchmark.totalTaxUsd;
  if (benchmarkCountry === "uk") activeTaxUsd = ukBenchmark.totalTaxUsd;
  else if (benchmarkCountry === "kr") activeTaxUsd = krBenchmark.totalTaxUsd;
  else if (benchmarkCountry === "custom") activeTaxUsd = Math.round(netProfitUsd * customTaxRate);

  const netAnnualTakeHomeUsd = Math.max(0, netProfitUsd - activeTaxUsd);
  const effectiveNetHourlyUsd =
    totalBillableHours > 0 ? Number((netAnnualTakeHomeUsd / totalBillableHours).toFixed(2)) : 0;
  const effectiveBurdenOnGrossPct =
    annualGrossUsd > 0 ? Number(((activeTaxUsd / annualGrossUsd) * 100).toFixed(1)) : 0;
  const monthlyTakeHomeUsd = Math.round(netAnnualTakeHomeUsd / 12);

  const shareUrlQuery = serializeGlobalShareQuery({
    taxYear,
    hourlyRate,
    hoursPerWeek,
    weeksPerYear,
    expenseRatio,
    benchmarkCountry,
    customTaxRate
  });

  const markdownReport = [
    `### Global Freelance Rate & Cross-Country Tax Benchmark (${taxYear})`,
    "",
    "| Metric | Value (USD) |",
    "| :--- | :--- |",
    `| Tax Year | ${taxYear} Statutory Schedules |`,
    `| Billable Hourly Rate | $${hourlyRate.toLocaleString("en-US")}/hr (${totalBillableHours.toLocaleString("en-US")} hrs/yr) |`,
    `| Annual Gross Revenue | $${annualGrossUsd.toLocaleString("en-US")} |`,
    `| Business Expenses (${Math.round(expenseRatio * 100)}%) | $${businessExpensesUsd.toLocaleString("en-US")} |`,
    `| Active Jurisdiction Tax (${benchmarkCountry.toUpperCase()}) | $${activeTaxUsd.toLocaleString("en-US")} (${effectiveBurdenOnGrossPct}% of gross) |`,
    `| Estimated Net Annual Take-Home | $${netAnnualTakeHomeUsd.toLocaleString("en-US")} ($${monthlyTakeHomeUsd.toLocaleString("en-US")}/mo) |`,
    `| True Net Hourly Rate | $${effectiveNetHourlyUsd.toLocaleString("en-US")}/hr |`,
    "",
    "| Jurisdiction Comparison | Estimated Tax | Net Take-Home |",
    "| :--- | :--- | :--- |",
    `| United States (Fed + SE + 5% State) | $${usBenchmark.totalTaxUsd.toLocaleString("en-US")} | $${usBenchmark.netTakeHomeUsd.toLocaleString("en-US")} |`,
    `| United Kingdom (Tax + Class 4 NIC) | $${ukBenchmark.totalTaxUsd.toLocaleString("en-US")} | $${ukBenchmark.netTakeHomeUsd.toLocaleString("en-US")} |`,
    `| South Korea (Global Tax + NHIS) | $${krBenchmark.totalTaxUsd.toLocaleString("en-US")} | $${krBenchmark.netTakeHomeUsd.toLocaleString("en-US")} |`,
    "",
    "> Powered by [PayTaxHub Global Freelance Hub](https://paytaxhub.com/?" + shareUrlQuery + ")"
  ].join("\n");

  return {
    taxYear,
    input: { taxYear, hourlyRate, hoursPerWeek, weeksPerYear, expenseRatio, benchmarkCountry, customTaxRate },
    totalBillableHours,
    annualGrossUsd,
    businessExpensesUsd,
    netProfitUsd,
    activeTaxUsd,
    netAnnualTakeHomeUsd,
    monthlyTakeHomeUsd,
    effectiveNetHourlyUsd,
    effectiveBurdenOnGrossPct,
    benchmarks: { us: usBenchmark, uk: ukBenchmark, kr: krBenchmark },
    shareUrlQuery,
    markdownReport
  };
}

export function buildGlobalCsv(res) {
  const r = res || simulateGlobalFreelanceRate();
  const year = r.taxYear || 2026;
  const rows = [
    ["Metric", "Amount (USD)", `Notes (${year})`],
    ["Tax Year", year, "US / UK / South Korea statutory schedules"],
    ["Billable Hourly Rate", r.input.hourlyRate, `${r.input.hoursPerWeek} hrs/wk x ${r.input.weeksPerYear} wks`],
    ["Annual Gross Revenue", r.annualGrossUsd, `${r.totalBillableHours} billable hours`],
    ["Business Expenses", r.businessExpensesUsd, `${Math.round(r.input.expenseRatio * 100)}% expense ratio`],
    ["Net Taxable Profit", r.netProfitUsd, "Gross minus business expenses"],
    ["Selected Jurisdiction Tax", r.activeTaxUsd, `Benchmark: ${r.input.benchmarkCountry.toUpperCase()}`],
    ["Net Annual Take-Home", r.netAnnualTakeHomeUsd, `Monthly avg $${r.monthlyTakeHomeUsd}`],
    ["True Net Hourly Rate", r.effectiveNetHourlyUsd, "After expenses and taxes"],
    ["US Benchmark Tax", r.benchmarks.us.totalTaxUsd, `Take-home $${r.benchmarks.us.netTakeHomeUsd}`],
    ["UK Benchmark Tax", r.benchmarks.uk.totalTaxUsd, `Take-home $${r.benchmarks.uk.netTakeHomeUsd}`],
    ["South Korea Benchmark Tax", r.benchmarks.kr.totalTaxUsd, `Take-home $${r.benchmarks.kr.netTakeHomeUsd}`]
  ];
  return (
    "\uFEFF" +
    rows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n")
  );
}

export function serializeGlobalShareQuery(params = {}) {
  const s = new URLSearchParams();
  if (params.taxYear !== undefined) s.set("year", String(resolveUsTaxYear(params.taxYear, 2027)));
  if (params.hourlyRate !== undefined) s.set("rate", String(params.hourlyRate));
  if (params.hoursPerWeek !== undefined) s.set("hrs", String(params.hoursPerWeek));
  if (params.weeksPerYear !== undefined) s.set("wks", String(params.weeksPerYear));
  if (params.expenseRatio !== undefined) s.set("exp", String(params.expenseRatio));
  if (params.benchmarkCountry) s.set("cc", String(params.benchmarkCountry));
  if (params.benchmarkCountry === "custom" && Number.isFinite(Number(params.customTaxRate))) {
    s.set("ctr", String(Number((Number(params.customTaxRate) * 100).toFixed(1))));
  }
  return s.toString();
}

export function deserializeGlobalShareQuery(queryString = "") {
  const clean = queryString.startsWith("?") ? queryString.slice(1) : queryString;
  const s = new URLSearchParams(clean);
  const rawYear = s.get("year");
  const readNum = (key, fallback) => {
    const v = s.get(key);
    return v !== null && v !== "" && Number.isFinite(Number(v)) ? Number(v) : fallback;
  };
  const ctrRaw = s.get("ctr");
  const customTaxRate =
    ctrRaw !== null && ctrRaw !== "" && Number.isFinite(Number(ctrRaw))
      ? Math.min(0.6, Math.max(0, Number(ctrRaw) / 100))
      : 0.25;
  return {
    taxYear: rawYear ? resolveUsTaxYear(rawYear, 2027) : undefined,
    hourlyRate: readNum("rate", 75),
    hoursPerWeek: readNum("hrs", 35),
    weeksPerYear: readNum("wks", 48),
    expenseRatio: readNum("exp", 0.15),
    benchmarkCountry: s.get("cc") || "us",
    customTaxRate
  };
}
