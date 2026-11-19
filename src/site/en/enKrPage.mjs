export const enKrPage = {
  route: "/en-kr/korea-freelance-tax/",
  lang: "en",
  silo: "en-kr",
  kind: "tool",
  updatedAt: "2026-11-19",
  title: "Korea 3.3% Freelance Tax, May Refund & 19% Flat Tax Simulator (2026)",
  description:
    "2026 Korean tax simulator for foreign residents, E-2/F-visa contractors, and freelancers. Model 3.3% May refunds, 7.19% NHIS, and 19% flat tax.",
  jsonLd: JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "name": "South Korea 3.3% Freelance & Expat Tax Simulator",
          "url": "https://paytaxhub.com/en-kr/korea-freelance-tax/",
          "applicationCategory": "FinanceApplication",
          "operatingSystem": "All",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "KRW"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do foreign freelancers in South Korea get their 3.3% tax refunded in May?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, if your taxable base after subtracting the NTS simple expense ratio (61.7% to 86.0%) and personal deductions results in a lower final tax than the 3.3% already withheld from your gross pay, the National Tax Service deposits the difference as a refund after May filing."
              }
            },
            {
              "@type": "Question",
              "name": "Who benefits from South Korea's 19% Foreigner Flat Tax Rate?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Under Article 18-2 of the Restriction of Special Taxation Act, eligible foreign employees earning wage income may elect a flat 19% national tax rate (20.9% including local tax) without deductions. This generally outperforms progressive brackets once annual gross salary exceeds roughly KRW 130 million to KRW 140 million."
              }
            },
            {
              "@type": "Question",
              "name": "When does extra National Health Insurance (NHIS) apply to freelance income?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Workplace NHIS subscribers only face an extra monthly surcharge if annual net non-salary income after deducting expenses exceeds KRW 20,000,000. Under 2026 statutory rates, the 7.19% health insurance and 13.14% long-term care surcharge apply strictly to the amount above KRW 20,000,000."
              }
            }
          ]
        }
      ]
    },
    null,
    2
  ),
  mainInner: `
    <section class="hero-section">
      <span class="badge-pill">2026 Korean Tax Law · Expat, E-2/F-Visa &amp; 3.3% Contractor Edition</span>
      <h1>South Korea 3.3% Freelance Tax, May Refund &amp; 19% Flat Tax Simulator</h1>
    </section>

    <section class="aeo-summary-box" aria-label="Quick Answer Summary">
      <p>Foreign residents, hagwon instructors, and F-visa contractors paid under South Korea's 3.3% independent contractor system must settle their final tax return on NTS Hometax every May. Because 3.3% is withheld on gross invoices before subtracting the National Tax Service simple expense ratio (61.7% to 86.0%), full-time freelancers earning under KRW 45 million commonly receive a refund, while high-earning salaried expats can compare progressive brackets against Korea's 19% flat tax option.</p>
    </section>

    <section class="simulator-grid" aria-label="Korea Expat and Freelance Tax Simulator">
      <div class="panel-card">
        <h2 class="panel-title">1. Choose Expat Scenario &amp; Enter Korean Income</h2>

        <div class="form-group">
          <label for="annualSalaryInput">Primary Korean Salaried Income (KRW)</label>
          <input type="number" inputmode="numeric" id="annualSalaryInput" class="input-control tabular-nums" value="0" min="0" max="1000000000" step="1000000" placeholder="0 for full-time 3.3% freelancer">
          <div class="quick-chips">
            <button type="button" class="chip-btn" data-preset-salary="0">Full-Time 3.3% (0)</button>
            <button type="button" class="chip-btn" data-preset-salary="36000000">E-2 Teacher (36M)</button>
            <button type="button" class="chip-btn" data-preset-salary="65000000">Tech Expat (65M)</button>
            <button type="button" class="chip-btn" data-preset-salary="150000000">19% Flat Check (150M)</button>
          </div>
          <div class="form-hint">Set primary salary to 0 if all your Korean income is paid as 3.3% freelance invoices.</div>
        </div>

        <div class="form-group">
          <label for="sideRevenueInput">Annual Gross 3.3% Freelance Revenue (KRW)</label>
          <input type="number" inputmode="numeric" id="sideRevenueInput" class="input-control tabular-nums" value="36000000" min="0" max="1000000000" step="500000" placeholder="Enter gross 3.3% income in KRW">
          <div class="quick-chips">
            <button type="button" class="chip-btn" data-preset-side="12000000">12M (~$8.6K)</button>
            <button type="button" class="chip-btn" data-preset-side="24000000">24M (~$17.1K)</button>
            <button type="button" class="chip-btn" data-preset-side="36000000">36M (~$25.7K)</button>
            <button type="button" class="chip-btn" data-preset-side="60000000">60M (~$42.9K)</button>
          </div>
        </div>

        <div class="form-group">
          <label for="expenseCategorySelect">NTS Simple Expense Ratio Category</label>
          <select id="expenseCategorySelect" class="select-control">
            <option value="lecturer_writer">Language Instructor / Translator / Consultant (61.7%)</option>
            <option value="it_creator" selected>IT Developer / Content Creator / Designer (64.1%)</option>
            <option value="delivery_rider">Delivery / Courier / Mobility Contractor (79.4%)</option>
            <option value="ecommerce_resell">E-Commerce / Online Retail Seller (86.0%)</option>
            <option value="custom">Custom Expense Ratio (%)</option>
          </select>
        </div>

        <div class="form-group" id="customExpenseGroup" hidden>
          <label for="customExpenseInput">Custom Deductible Expense Ratio (%)</label>
          <input type="number" inputmode="decimal" id="customExpenseInput" class="input-control tabular-nums" value="60.0" min="0" max="95" step="0.1">
        </div>

        <div class="form-group">
          <label for="dependentsInput">Eligible Family Dependents (Including Self)</label>
          <input type="number" inputmode="numeric" id="dependentsInput" class="input-control tabular-nums" value="1" min="1" max="15">
        </div>

        <div class="action-row">
          <button type="button" id="calcTriggerBtn" class="btn-primary">Calculate</button>
          <button type="button" id="resetBtn" class="btn-secondary">Reset</button>
          <button type="button" id="downloadCsvBtn" class="btn-secondary">Export CSV</button>
        </div>
      </div>

      <div class="panel-card">
        <h2 class="panel-title">2. May Tax Settlement, NHIS &amp; 19% Flat Comparison</h2>

        <div class="kpi-grid">
          <div id="kpiSettlementBox" class="kpi-box highlight-refund">
            <div class="kpi-label">May Final Tax Settlement</div>
            <div id="resMaySettlement" class="kpi-value tabular-nums">- KRW 434,020 (Refund)</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Extra Monthly NHIS Surcharge</div>
            <div id="resNhisMonthly" class="kpi-value tabular-nums">KRW 0</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Net Taxable Freelance Income</div>
            <div id="resNetSideIncome" class="kpi-value tabular-nums">KRW 12,924,000</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Net Freelance Take-Home</div>
            <div id="resRealTakeHome" class="kpi-value tabular-nums">KRW 35,246,020</div>
          </div>
        </div>

        <div class="gauge-container">
          <div class="gauge-header">
            <span>NHIS KRW 20,000,000 Threshold Ratio</span>
            <span id="nhisGaugePercent" class="gauge-number">64.6%</span>
          </div>
          <div class="gauge-track" role="progressbar" aria-valuemin="0" aria-valuemax="100">
            <div id="nhisGaugeFill" class="gauge-fill"></div>
          </div>
          <p id="nhisGaugeCaption" class="gauge-caption">Safe margin: KRW 7,076,000 net income remaining before extra NHIS charge.</p>
        </div>

        <div tabindex="0" role="region" aria-label="Korean Tax Breakdown Table" class="data-table-wrapper">
          <table class="data-table">
            <tbody>
              <tr>
                <th>Marginal Tax Bracket Shift</th>
                <td id="resBracketInfo" class="tabular-nums">6% -> 6% (Unchanged)</td>
              </tr>
              <tr>
                <th>3.3% Tax Already Withheld</th>
                <td id="resWithheldInfo" class="tabular-nums">KRW 1,188,000</td>
              </tr>
              <tr>
                <th>19% Foreigner Flat Tax Check (Salary Only)</th>
                <td id="resFlat19Info" class="tabular-nums">Enter Korean salary &gt; 0 to compare 20.9% flat vs progressive</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Share Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Report</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>
      </div>
    </section>

    <div class="ad-slot-reserved" aria-hidden="true"></div>

    <article class="content-article">
      <section class="content-section step-guide">
        <h2>3-Step Guide for Foreign Residents Filing Korean 3.3% Taxes</h2>
        <p>Many expat teachers, bilingual designers, and F-visa consultants assume the 3.3% deducted from every invoice is a final tax. In reality, it is only a prepayment against your annual Global Income Tax return filed in May.</p>
        <p>Step 1 · Select whether you have a primary Korean employer (W-4 equivalent year-end settlement) or work strictly as an independent 3.3% contractor. Full-time freelancers leave salary at 0 so the entire KRW 1,500,000 basic personal deduction applies directly against freelance profit.</p>
        <p>Step 2 · Enter total gross 3.3% receipts in KRW and match your NTS industry category. Language instructors and translators qualify for a 61.7% simple expense ratio, while software developers and media creators deduct 64.1% without submitting individual receipts below statutory revenue thresholds.</p>
        <p>Step 3 · Inspect whether your May settlement triggers a refund or balance due, check the KRW 20,000,000 NHIS threshold bar, and copy the English Markdown summary for your tax preparer or personal records.</p>
      </section>

      <section class="content-section">
        <h2>Expat Visa Rules &amp; 2026 Korean Income Tax Comparison</h2>
        <p>Tax residency in South Korea generally applies once you hold an address or reside in Korea for 183 days or longer within a calendar year. However, immigration work permission differs sharply from tax filing rules.</p>
        <div tabindex="0" role="region" aria-label="Expat Visa and Tax Regime Matrix" class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Visa / Resident Profile</th>
                <th>Legal Side-Work Permission</th>
                <th>Tax Filing Rule (May Hometax)</th>
                <th>19% Flat Tax Eligibility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>E-2 / E-7 Sponsored Employee</th>
                <td>Prior Immigration approval required before any 3.3% gig</td>
                <td>Salary combined with approved 3.3% income</td>
                <td>Eligible on salaried wage income (20.9% incl. local tax)</td>
              </tr>
              <tr>
                <th>F-2 / F-5 / F-6 Resident</th>
                <td>Unrestricted freelance &amp; business activity</td>
                <td>Full 3.3% Global Income Tax + simple expense ratio</td>
                <td>Eligible on wage income only (not 3.3% business income)</td>
              </tr>
              <tr>
                <th>F-1-D Digital Nomad</th>
                <td>Foreign-employer remote work only (no local KR clients)</td>
                <td>Foreign-source rules apply if staying &lt; 183 days / 5-year rule</td>
                <td>Not applicable to non-Korean payroll</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Under Article 18-2 of Korea's Restriction of Special Taxation Act, foreign executives and engineers on Korean employment contracts can opt for a flat 19% national tax (20.9% with local tax) instead of progressive brackets. Because the flat option forfeits all personal and expense deductions, progressive brackets save money below roughly KRW 135,000,000 in annual salary, whereas high earners above KRW 150,000,000 often save tens of millions of won under the flat election.</p>
      </section>

      <section class="content-section faq-accordion-section">
        <h2>Frequently Asked Questions for Foreigners in Korea</h2>
        <details open>
          <summary>Q1. Can I receive a 3.3% tax refund if I leave Korea before May?</summary>
          <p>Filing Global Income Tax requires an active Korean bank account for direct refund deposit and a valid Hometax authentication method (such as a financial certificate or Korean mobile carrier verification). If departing permanently, designate a local tax agent before closing your bank account.</p>
        </details>
        <details>
          <summary>Q2. Does this calculator include National Pension (NPS) contributions?</summary>
          <p>No. National Pension (9.5% total in 2026, split 4.75% employee / 4.75% employer for workplace subscribers) depends on bilateral social security totalization agreements between Korea and your home country (for example, US, UK, Canada, and Australia nationals often qualify for lump-sum refunds upon permanent departure).</p>
        </details>
        <details>
          <summary>Q3. Why are Korean tax figures rounded down to the nearest KRW 10?</summary>
          <p>Article 47 of the Korean National Treasury Funds Management Act mandates truncating single-digit won amounts (1 to 9 KRW) to zero on all national and local tax assessments.</p>
        </details>
      </section>

      <section class="content-section">
        <h2>Continue Exploring PayTaxHub Global &amp; US Tools</h2>
        <div class="crawl-mesh-grid">
          <a href="/" class="mesh-card">
            <div class="mesh-card-title">Global Freelance Rate Benchmark</div>
            <p class="mesh-card-desc">Compare net hourly freelance take-home pay across South Korea, the US, and the UK in USD.</p>
          </a>
          <a href="/en-us/" class="mesh-card">
            <div class="mesh-card-title">US W-2 + 1099-NEC Tax Simulator</div>
            <p class="mesh-card-desc">For US citizens abroad or contractors filing 2026 IRS Schedule C, SE tax, and QBI deductions.</p>
          </a>
          <a href="/en-us/1099-hourly-rate/" class="mesh-card">
            <div class="mesh-card-title">1099 vs W-2 Hourly Rate Converter</div>
            <p class="mesh-card-desc">Convert an hourly USD consulting rate into an equivalent W-2 salary and quarterly tax reserve.</p>
          </a>
          <a href="/en-us/guides/" class="mesh-card">
            <div class="mesh-card-title">US Self-Employed Tax Guides</div>
            <p class="mesh-card-desc">IRS primary-source walkthroughs on Social Security caps and quarterly Safe Harbor installments.</p>
          </a>
        </div>
      </section>

      <aside class="disclaimer-box">
        Legal Disclaimer · Calculations reflect 2026 rules under the <a href="https://www.law.go.kr/법령/소득세법" target="_blank" rel="noopener noreferrer">Korean Income Tax Act</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">National Tax Service (NTS)</a>, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">National Health Insurance Service (NHIS)</a> for informational estimation only. Visa work authorization is governed separately by the Ministry of Justice, and US citizens should also review <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> foreign earned income rules.
      </aside>
    </article>
  `
};
