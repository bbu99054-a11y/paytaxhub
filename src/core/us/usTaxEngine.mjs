/**
 * [CORE US TAX & 1099-NEC MATHEMATICAL ENGINE]
 * 2026 Tax Year (IRS Rev. Proc. 2025-32 & SSA 2026 OASDI Wage Base Cap $184,500)
 * 100% deterministic client-side browser math. Zero external server calls.
 */

export const US_TAX_2026 = {
  taxYear: 2026,
  oasdiWageCap: 184_500,
  oasdiRate: 0.124,
  medicareBaseRate: 0.029,
  additionalMedicareRate: 0.009,
  seNetFactor: 0.9235,
  standardDeductions: {
    single: 16_100,
    mfj: 32_200,
    hoh: 24_150
  },
  additionalMedicareThresholds: {
    single: 200_000,
    mfj: 250_000,
    hoh: 200_000
  },
  qbiThresholds: {
    single: { start: 201_750, span: 75_000 },
    mfj: { start: 403_500, span: 150_000 },
    hoh: { start: 201_750, span: 75_000 }
  },
  brackets: {
    single: [
      { max: 12_400, rate: 0.1 },
      { max: 50_400, rate: 0.12 },
      { max: 105_700, rate: 0.22 },
      { max: 201_775, rate: 0.24 },
      { max: 256_225, rate: 0.32 },
      { max: 640_600, rate: 0.35 },
      { max: Infinity, rate: 0.37 }
    ],
    mfj: [
      { max: 24_800, rate: 0.1 },
      { max: 100_800, rate: 0.12 },
      { max: 211_400, rate: 0.22 },
      { max: 403_550, rate: 0.24 },
      { max: 512_450, rate: 0.32 },
      { max: 768_700, rate: 0.35 },
      { max: Infinity, rate: 0.37 }
    ],
    hoh: [
      { max: 17_700, rate: 0.1 },
      { max: 67_450, rate: 0.12 },
      { max: 105_700, rate: 0.22 },
      { max: 201_750, rate: 0.24 },
      { max: 256_200, rate: 0.32 },
      { max: 640_600, rate: 0.35 },
      { max: Infinity, rate: 0.37 }
    ]
  }
};

export const US_STATE_PRESETS = {
  zero: { label: "No State Income Tax (TX, FL, WA, NV, TN)", rate: 0 },
  il: { label: "Illinois Flat (4.95%)", rate: 0.0495 },
  ma: { label: "Massachusetts Flat (5.00%)", rate: 0.05 },
  ny: { label: "New York Effective Ref (6.50%)", rate: 0.065 },
  ca: { label: "California Effective Ref (9.30%)", rate: 0.093 }
};

function roundDollars(n) {
  return Math.round(Number(n) || 0);
}

export function calculateUsFederalTax(taxableIncome, filingStatus = "single") {
  const status = US_TAX_2026.brackets[filingStatus] ? filingStatus : "single";
  const brackets = US_TAX_2026.brackets[status];
  const income = Math.max(0, Number(taxableIncome) || 0);

  if (income === 0) {
    return { federalTax: 0, marginalRate: brackets[0].rate };
  }

  let prevMax = 0;
  let tax = 0;
  let marginalRate = brackets[0].rate;

  for (const b of brackets) {
    if (income > prevMax) {
      const slice = Math.min(income, b.max) - prevMax;
      tax += slice * b.rate;
      marginalRate = b.rate;
      prevMax = b.max;
    } else {
      break;
    }
  }

  return {
    federalTax: Math.round(tax),
    marginalRate
  };
}

/**
 * 2026 US W-2 + 1099-NEC Combined Side-Hustle Tax & Quarterly 1040-ES Simulator
 */
export function simulateUsSideHustleTax(rawInput = {}) {
  const w2Gross = Math.min(10_000_000, Math.max(0, Number(rawInput.w2Gross) || 0));
  const gross1099 = Math.min(10_000_000, Math.max(0, Number(rawInput.gross1099) || 0));
  const expenses1099 = Math.min(gross1099, Math.max(0, Number(rawInput.expenses1099) || 0));
  const filingStatus = US_TAX_2026.brackets[rawInput.filingStatus] ? rawInput.filingStatus : "single";
  const stateTaxRate = Math.min(0.15, Math.max(0, Number(rawInput.stateTaxRate) || 0));
  const isSstb = rawInput.isSstb !== false;

  const net1099Profit = Math.max(0, gross1099 - expenses1099);

  // Schedule SE: 92.35% net earnings from self-employment
  const nese = net1099Profit * US_TAX_2026.seNetFactor;
  const remainingOasdiCap = Math.max(0, US_TAX_2026.oasdiWageCap - w2Gross);
  const oasdiTaxableSe = Math.min(nese, remainingOasdiCap);
  const oasdiSavedByW2Cap = roundDollars(Math.max(0, nese - oasdiTaxableSe) * US_TAX_2026.oasdiRate);

  const oasdiSeTax = roundDollars(oasdiTaxableSe * US_TAX_2026.oasdiRate);
  const medicareBaseSeTax = roundDollars(nese * US_TAX_2026.medicareBaseRate);

  const addMedThresh = US_TAX_2026.additionalMedicareThresholds[filingStatus];
  const combinedMedBase = w2Gross + nese;
  const addMedIncrementalBase = Math.max(
    0,
    Math.max(0, combinedMedBase - addMedThresh) - Math.max(0, w2Gross - addMedThresh)
  );
  const additionalMedicareTax = roundDollars(addMedIncrementalBase * US_TAX_2026.additionalMedicareRate);

  const totalSeTax = oasdiSeTax + medicareBaseSeTax + additionalMedicareTax;
  const deductibleHalfSeTax = roundDollars((oasdiSeTax + medicareBaseSeTax) * 0.5);

  const standardDeduction = US_TAX_2026.standardDeductions[filingStatus];
  const w2OnlyTaxable = Math.max(0, w2Gross - standardDeduction);
  const combinedTaxableBeforeQbi = Math.max(
    0,
    w2Gross + net1099Profit - deductibleHalfSeTax - standardDeduction
  );

  // IRC §199A QBI 20% Deduction (2026 thresholds)
  const qbiBase = Math.max(0, net1099Profit - deductibleHalfSeTax);
  const qbiCfg = US_TAX_2026.qbiThresholds[filingStatus];
  let qbiPhaseFactor = 1;
  if (combinedTaxableBeforeQbi > qbiCfg.start) {
    if (combinedTaxableBeforeQbi >= qbiCfg.start + qbiCfg.span) {
      qbiPhaseFactor = 0;
    } else if (isSstb) {
      qbiPhaseFactor = 1 - (combinedTaxableBeforeQbi - qbiCfg.start) / qbiCfg.span;
    } else {
      qbiPhaseFactor = 1 - (combinedTaxableBeforeQbi - qbiCfg.start) / qbiCfg.span;
    }
  }
  const qbiDeduction = roundDollars(
    Math.min(qbiBase * 0.2 * qbiPhaseFactor, combinedTaxableBeforeQbi * 0.2)
  );
  const combinedTaxableAfterQbi = Math.max(0, combinedTaxableBeforeQbi - qbiDeduction);

  const w2Fed = calculateUsFederalTax(w2OnlyTaxable, filingStatus);
  const combinedFed = calculateUsFederalTax(combinedTaxableAfterQbi, filingStatus);
  const isBracketJumped = combinedFed.marginalRate > w2Fed.marginalRate;

  const incrementalFederalTax = Math.max(0, combinedFed.federalTax - w2Fed.federalTax);
  const stateTaxOn1099 = roundDollars(qbiBase * stateTaxRate);

  const total1099TaxLiability = incrementalFederalTax + totalSeTax + stateTaxOn1099;
  const quarterlyEstimated1040Es = roundDollars(total1099TaxLiability / 4);
  const net1099TakeHome = Math.max(0, roundDollars(net1099Profit - total1099TaxLiability));
  const effective1099Rate =
    net1099Profit > 0 ? Number(((total1099TaxLiability / net1099Profit) * 100).toFixed(1)) : 0;

  const inputNormalized = {
    w2Gross,
    gross1099,
    expenses1099,
    filingStatus,
    stateTaxRate,
    isSstb
  };
  const shareUrlQuery = serializeUsShareQuery(inputNormalized);

  const markdownReport = [
    "### 2026 US W-2 & 1099-NEC Side-Hustle Tax Summary",
    "",
    "| Item | Amount / Rate |",
    "| :--- | :--- |",
    `| W-2 Wages | $${w2Gross.toLocaleString("en-US")} (${Math.round(w2Fed.marginalRate * 100)}% bracket) |`,
    `| 1099-NEC Net Profit | $${net1099Profit.toLocaleString("en-US")} (Gross $${gross1099.toLocaleString("en-US")} - Expenses $${expenses1099.toLocaleString("en-US")}) |`,
    `| Self-Employment Tax (OASDI + Medicare) | $${totalSeTax.toLocaleString("en-US")} (W-2 Cap OASDI Saved: $${oasdiSavedByW2Cap.toLocaleString("en-US")}) |`,
    `| QBI 20% Deduction (IRC §199A) | $${qbiDeduction.toLocaleString("en-US")} |`,
    `| Incremental Federal Income Tax | $${incrementalFederalTax.toLocaleString("en-US")} (Combined Bracket ${Math.round(combinedFed.marginalRate * 100)}%) |`,
    `| Estimated State Income Tax (${(stateTaxRate * 100).toFixed(2)}%) | $${stateTaxOn1099.toLocaleString("en-US")} |`,
    `| Total Extra Tax on 1099 Income | $${total1099TaxLiability.toLocaleString("en-US")} (${effective1099Rate}% effective rate) |`,
    `| Quarterly Form 1040-ES Target | $${quarterlyEstimated1040Es.toLocaleString("en-US")} / quarter |`,
    `| Net 1099 Take-Home | $${net1099TakeHome.toLocaleString("en-US")} |`,
    "",
    "> Powered by [PayTaxHub US 1099 Tax Simulator](https://paytaxhub.com/en-us/?" + shareUrlQuery + ")"
  ].join("\n");

  return {
    input: inputNormalized,
    net1099Profit,
    nese: Math.round(nese),
    remainingOasdiCap,
    oasdiTaxableSe: Math.round(oasdiTaxableSe),
    oasdiSavedByW2Cap,
    oasdiSeTax,
    medicareBaseSeTax,
    additionalMedicareTax,
    totalSeTax,
    deductibleHalfSeTax,
    standardDeduction,
    w2OnlyTaxable,
    combinedTaxableBeforeQbi,
    qbiDeduction,
    combinedTaxableAfterQbi,
    w2MarginalRate: w2Fed.marginalRate,
    combinedMarginalRate: combinedFed.marginalRate,
    isBracketJumped,
    incrementalFederalTax,
    stateTaxOn1099,
    total1099TaxLiability,
    quarterlyEstimated1040Es,
    net1099TakeHome,
    effective1099Rate,
    shareUrlQuery,
    markdownReport
  };
}

/**
 * 1099 Contractor Hourly Rate <-> W-2 Salary Equivalent & Quarterly Reserve
 */
export function calculateUsHourlyEquivalent({
  mode = "hourly_to_w2",
  amount = 85,
  billableHoursPerWeek = 35,
  billableWeeksPerYear = 48,
  annualExpenses = 4000,
  stateTaxRate = 0.05,
  benefitsBufferRate = 0.1
} = {}) {
  const hoursPerYear = Math.max(1, (Number(billableHoursPerWeek) || 35) * (Number(billableWeeksPerYear) || 48));
  const expenses = Math.max(0, Number(annualExpenses) || 0);
  const stRate = Math.min(0.15, Math.max(0, Number(stateTaxRate) || 0));
  const benRate = Math.min(0.35, Math.max(0, Number(benefitsBufferRate) || 0));

  if (mode === "w2_to_hourly") {
    const targetW2 = Math.max(0, Number(amount) || 0);
    // W-2 includes employer 7.65% FICA + PTO/health buffer; 1099 must cover employer FICA + expenses + benefits
    const requiredGross1099 = Math.round(targetW2 * (1 + 0.0765 + benRate) + expenses);
    const sim = simulateUsSideHustleTax({
      w2Gross: 0,
      gross1099: requiredGross1099,
      expenses1099: expenses,
      filingStatus: "single",
      stateTaxRate: stRate
    });
    const requiredHourlyRate = Number((requiredGross1099 / hoursPerYear).toFixed(2));
    return {
      mode,
      hoursPerYear,
      gross1099Annual: requiredGross1099,
      hourlyRate1099: requiredHourlyRate,
      net1099TakeHome: sim.net1099TakeHome,
      quarterlySetAside: sim.quarterlyEstimated1040Es,
      equivalentW2Salary: Math.round(targetW2),
      totalTaxReserve: sim.total1099TaxLiability
    };
  }

  const hourly = Math.max(0, Number(amount) || 0);
  const gross1099Annual = Math.round(hourly * hoursPerYear);
  const sim = simulateUsSideHustleTax({
    w2Gross: 0,
    gross1099: gross1099Annual,
    expenses1099: Math.min(gross1099Annual, expenses),
    filingStatus: "single",
    stateTaxRate: stRate
  });
  const equivalentW2Salary = Math.max(
    0,
    Math.round((gross1099Annual - Math.min(gross1099Annual, expenses)) / (1 + 0.0765 + benRate))
  );

  return {
    mode,
    hoursPerYear,
    gross1099Annual,
    hourlyRate1099: Number(hourly.toFixed(2)),
    net1099TakeHome: sim.net1099TakeHome,
    quarterlySetAside: sim.quarterlyEstimated1040Es,
    equivalentW2Salary,
    totalTaxReserve: sim.total1099TaxLiability
  };
}

export function buildUsCsv(simResult) {
  const r = simResult || simulateUsSideHustleTax();
  const rows = [
    ["Line Item", "Amount (USD) or Rate", "2026 Statutory Basis"],
    ["Primary W-2 Wages", r.input.w2Gross, `W-2 Marginal Rate ${Math.round(r.w2MarginalRate * 100)}%`],
    ["1099-NEC Gross Revenue", r.input.gross1099, `Expenses $${r.input.expenses1099}`],
    ["Net 1099 Profit (Schedule C)", r.net1099Profit, "Gross 1099 minus deductible business expenses"],
    ["Social Security OASDI SE Tax (12.4%)", r.oasdiSeTax, `2026 SSA Cap $184,500 (Saved $${r.oasdiSavedByW2Cap})`],
    ["Medicare + Addl Medicare SE Tax", r.medicareBaseSeTax + r.additionalMedicareTax, "2.9% Base + 0.9% over threshold"],
    ["Deductible Half of SE Tax", r.deductibleHalfSeTax, "IRC 164(f) above-the-line deduction"],
    ["QBI 20% Deduction (IRC 199A)", r.qbiDeduction, "2026 IRS Rev. Proc. 2025-32"],
    ["Incremental Federal Income Tax", r.incrementalFederalTax, `Combined Marginal Rate ${Math.round(r.combinedMarginalRate * 100)}%`],
    ["Estimated State Tax on 1099", r.stateTaxOn1099, `Effective rate ${(r.input.stateTaxRate * 100).toFixed(2)}%`],
    ["Total Extra 1099 Tax Liability", r.total1099TaxLiability, `${r.effective1099Rate}% effective burden on 1099 profit`],
    ["Quarterly Form 1040-ES Reserve", r.quarterlyEstimated1040Es, "4 equal installments (Apr/Jun/Sep/Jan)"],
    ["Net 1099 Take-Home", r.net1099TakeHome, "After expenses, SE tax, federal & state taxes"]
  ];
  return (
    "\uFEFF" +
    rows.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n")
  );
}

export function serializeUsShareQuery(params = {}) {
  const s = new URLSearchParams();
  if (params.w2Gross !== undefined) s.set("w2", String(params.w2Gross));
  if (params.gross1099 !== undefined) s.set("g1099", String(params.gross1099));
  if (params.expenses1099 !== undefined) s.set("exp", String(params.expenses1099));
  if (params.filingStatus) s.set("status", String(params.filingStatus));
  if (params.stateTaxRate !== undefined) s.set("st", String(params.stateTaxRate));
  return s.toString();
}

export function deserializeUsShareQuery(queryString = "") {
  const clean = queryString.startsWith("?") ? queryString.slice(1) : queryString;
  const s = new URLSearchParams(clean);
  return {
    w2Gross: Number(s.get("w2") || 95_000),
    gross1099: Number(s.get("g1099") || 35_000),
    expenses1099: Number(s.get("exp") || 5_000),
    filingStatus: s.get("status") || "single",
    stateTaxRate: Number(s.get("st") || 0.05)
  };
}
