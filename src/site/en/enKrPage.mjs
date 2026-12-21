export const enKrPage = {
  route: "/en-kr/korea-freelance-tax/",
  lang: "en",
  silo: "en-kr",
  kind: "tool",
  updatedAt: "2026-12-21",
  title: "Korea 2.2% / 3.3% Freelance Tax, May Refund & 19% Flat Tax Simulator (2027)",
  description:
    "2026–2027 Korean tax simulator for foreign residents, E-2/F-visa contractors, and freelancers. Model 2027 2.2% vs 3.3% withholding, NHIS, and 19% flat tax.",
  jsonLd: JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "name": "South Korea 2.2% / 3.3% Freelance & Expat Tax Simulator (2026–2027)",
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
              "name": "How does South Korea's 2027 reduction from 3.3% to 2.2% withholding affect my May tax refund?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Starting January 1, 2027, standard personal-service freelance invoices drop from 3.3% to 2.2% source withholding (2.0% national + 0.2% local). Because your total annual Global Income Tax liability is unchanged, keeping 1.1% more cash on each invoice directly reduces your May refund—or flips small refunds into a balance due."
              }
            },
            {
              "@type": "Question",
              "name": "Who benefits from South Korea's 19% Foreigner Flat Tax Rate?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Under Article 18-2 of the Restriction of Special Taxation Act, eligible foreign employees earning wage income may elect a flat 19% national tax rate (20.9% including local tax) without deductions. This generally outperforms progressive brackets once annual gross salary exceeds roughly KRW 135 million."
              }
            },
            {
              "@type": "Question",
              "name": "When does extra National Health Insurance (NHIS) apply to freelance income in 2027?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Workplace NHIS subscribers only face an extra monthly surcharge if annual net non-salary income after deducting expenses exceeds KRW 20,000,000. For 2027, the health insurance rate stays frozen at 7.19% while Long-Term Care rises from 13.14% to 13.90% of the health insurance charge."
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
      <span class="badge-pill">2026–2027 Korean Tax Law · Expat, E-2/F-Visa &amp; 2.2% / 3.3% Contractor Edition</span>
      <h1>South Korea 2.2% / 3.3% Freelance Tax, May Refund &amp; 19% Flat Tax Simulator</h1>
    </section>

    <section class="aeo-summary-box" aria-label="Quick Answer Summary">
      <p>Starting January 1, 2027, South Korea cuts standard independent contractor withholding from 3.3% to 2.2% (2.0% income tax + 0.2% local tax) on payout date, while May 2027 returns still settle 2026 income withheld at 3.3%. Use the year toggle below to model May Hometax refunds, the KRW 20,000,000 NHIS net-income threshold (7.19% + 13.90% LTC in 2027), and the 19% Foreigner Flat Tax election locally in your browser.</p>
    </section>

    <section class="simulator-grid" aria-label="Korea Expat and Freelance Tax Simulator">
      <div class="panel-card">
        <h2 class="panel-title">1. Choose Tax Year, Scenario &amp; Korean Income</h2>

        <div class="year-toggle-bar" id="krTaxYearGroup" role="group" aria-label="Select Korean Tax Year">
          <button type="button" class="year-toggle-btn" data-tax-year="2027" aria-pressed="true">2027 (2.2% Withholding)</button>
          <button type="button" class="year-toggle-btn" data-tax-year="2026" aria-pressed="false">2026 Filing (3.3%)</button>
        </div>

        <div class="form-group">
          <label for="krWithholdingRateSelect">Source Withholding Rate</label>
          <select id="krWithholdingRateSelect" class="select-control">
            <option value="2.2" selected>2.2% Standard Freelance (2027 Payouts · 2.0% + 0.2%)</option>
            <option value="3.3">3.3% Legacy / Exempt Professions (2026 Payouts · Medical/Sales)</option>
          </select>
        </div>

        <div class="form-group">
          <label for="annualSalaryInput">Primary Korean Salaried Income (KRW)</label>
          <input type="number" inputmode="numeric" id="annualSalaryInput" class="input-control tabular-nums" value="0" min="0" max="1000000000" step="1000000" placeholder="0 for full-time freelance contractor">
          <div class="quick-chips">
            <button type="button" class="chip-btn" data-preset-salary="0">Full-Time Freelance (0)</button>
            <button type="button" class="chip-btn" data-preset-salary="36000000">E-2 Teacher (36M)</button>
            <button type="button" class="chip-btn" data-preset-salary="65000000">Tech Expat (65M)</button>
            <button type="button" class="chip-btn" data-preset-salary="150000000">19% Flat Check (150M)</button>
          </div>
          <div class="form-hint">Set primary salary to 0 if all your Korean income is paid as freelance invoices.</div>
        </div>

        <div class="form-group">
          <label for="sideRevenueInput">Annual Gross Freelance Revenue (KRW)</label>
          <input type="number" inputmode="numeric" id="sideRevenueInput" class="input-control tabular-nums" value="36000000" min="0" max="1000000000" step="500000" placeholder="Enter gross freelance income in KRW">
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
            <div id="resMaySettlement" class="kpi-value tabular-nums">- KRW 38,020 (Refund)</div>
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
                <th id="resWithheldLabel">2.2% Tax Already Withheld</th>
                <td id="resWithheldInfo" class="tabular-nums">KRW 792,000</td>
              </tr>
              <tr>
                <th>2027 Cash-Flow Shift vs 3.3%</th>
                <td id="resDelta33Info" class="tabular-nums">+KRW 396,000 more upfront cash vs 3.3% (reduces May refund / raises May balance by same amount)</td>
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
        <h2>3-Step Guide for Foreign Residents Filing Korean 2.2% / 3.3% Taxes</h2>
        <p>Many expat teachers, bilingual designers, and F-visa consultants assume the percentage deducted from every invoice is a final tax. In reality, both the legacy 3.3% rate and the 2027 reduced 2.2% rate are advance prepayments settled against your annual Global Income Tax return every May.</p>
        <p>Step 1 · Select 2027 (2.2% withholding for payouts received on or after January 1, 2027) or 2026 (3.3% for filing your 2026 income in May 2027), and leave primary Korean salary at 0 if you work exclusively as an independent contractor.</p>
        <p>Step 2 · Enter total gross freelance receipts in KRW and match your NTS industry category. Language instructors and translators qualify for a 61.7% simple expense ratio, while software developers and media creators deduct 64.1% below statutory revenue thresholds.</p>
        <p>Step 3 · Inspect the May settlement box and the 2027 cash-flow row. On KRW 36,000,000 gross freelance income, 2.2% withholding leaves KRW 396,000 extra in your bank account during the year—meaning your May refund shrinks from KRW 434,020 to KRW 38,020 even though your total annual net income is identical.</p>
      </section>

      <section class="content-section">
        <h2>Expat Visa Rules &amp; 2026–2027 Korean Income Tax Comparison</h2>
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
                <td>Prior Immigration approval required before any freelance gig</td>
                <td>Salary combined with approved 2.2%/3.3% income</td>
                <td>Eligible on salaried wage income (20.9% incl. local tax)</td>
              </tr>
              <tr>
                <th>F-2 / F-5 / F-6 Resident</th>
                <td>Unrestricted freelance &amp; business activity</td>
                <td>Full Global Income Tax + simple expense ratio (2.2% from 2027)</td>
                <td>Eligible on wage income only (not business income)</td>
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
          <summary>Q1. Does the 2027 2.2% withholding rate cut my total Korean income tax?</summary>
          <p>No. It only reduces the upfront tax withheld per invoice from 3.3% to 2.2% starting January 1, 2027. Your final tax bill in May still uses Korea's 6%–45% progressive brackets, so set aside the extra 1.1% cash flow if you previously broke even or owed tax in May.</p>
        </details>
        <details>
          <summary>Q2. Can I receive a May tax refund if I leave Korea before May?</summary>
          <p>Filing Global Income Tax requires an active Korean bank account for direct refund deposit and a valid Hometax authentication method (such as a financial certificate or Korean mobile carrier verification). If departing permanently, designate a local tax agent before closing your bank account.</p>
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
            <p class="mesh-card-desc">For US citizens abroad or contractors filing 2026–2027 IRS Schedule C, SE tax, and QBI deductions.</p>
          </a>
          <a href="/en-us/1099-hourly-rate/" class="mesh-card">
            <div class="mesh-card-title">1099 vs W-2 Hourly Rate Converter</div>
            <p class="mesh-card-desc">Convert an hourly USD consulting rate into an equivalent W-2 salary and quarterly tax reserve.</p>
          </a>
          <a href="/changelog/" class="mesh-card">
            <div class="mesh-card-title">2027 Statutory Changelog</div>
            <p class="mesh-card-desc">Track every Korean 2.2% withholding and NHIS 13.90% LTC formula update and regression test.</p>
          </a>
        </div>
      </section>

      <aside class="disclaimer-box">
        Legal Disclaimer · Calculations reflect 2026–2027 rules under the <a href="https://www.law.go.kr/법령/소득세법" target="_blank" rel="noopener noreferrer">Korean Income Tax Act</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">National Tax Service (NTS)</a>, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">National Health Insurance Service (NHIS)</a> for informational estimation only. Visa work authorization is governed separately by the Ministry of Justice, and US citizens should also review <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> foreign earned income rules.
      </aside>
    </article>
  `
};
