export const usPages = [
  {
    route: "/en-us/",
    lang: "en-US",
    silo: "en-us",
    kind: "tool",
    title: "2026 US W-2 + 1099-NEC Side-Hustle Tax & Quarterly 1040-ES Calculator",
    description:
      "Free 100% client-side 2026 US side-hustle tax simulator. Calculates IRS Rev. Proc. 2025-32 marginal bracket jumps, the $184,500 Social Security OASDI wage cap across W-2 and 1099 income, QBI 20% deduction, and quarterly 1040-ES targets.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "name": "PayTaxHub 2026 US W-2 + 1099-NEC Combined Tax Simulator",
            "url": "https://paytaxhub.com/en-us/",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "All",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Does my W-2 salary reduce the 15.3% self-employment tax on my 1099-NEC side income?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, once combined wages pass the 2026 Social Security OASDI wage base cap of $184,500. Any W-2 wages count toward that $184,500 ceiling first, meaning your 1099 net earnings above the cap only owe the 2.9% Medicare tax (plus 0.9% Additional Medicare above $200,000 single or $250,000 joint) instead of the full 15.3%."
                }
              },
              {
                "@type": "Question",
                "name": "How much is the 2026 federal standard deduction and QBI threshold?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Under IRS Rev. Proc. 2025-32 for tax year 2026, the standard deduction is $16,100 for Single filers, $32,200 for Married Filing Jointly, and $24,150 for Head of Household. The IRC Section 199A 20% QBI deduction phase-in begins at $201,750 (Single/HoH) and $403,500 (MFJ)."
                }
              },
              {
                "@type": "Question",
                "name": "When should I make quarterly Form 1040-ES estimated payments?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "If you expect to owe $1,000 or more in federal tax after W-2 withholding, the IRS requires quarterly Form 1040-ES payments on April 15, June 15, September 15, and January 15 (or adjusting your W-4 withholding upward to cover the 1099 tax)."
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
        <span class="badge-pill">2026 IRS Rev. Proc. 2025-32 · SSA $184,500 Wage Cap · Zero Server Upload</span>
        <h1>2026 US W-2 + 1099-NEC Side-Hustle Tax &amp; 1040-ES Calculator</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer Summary">
        <p>When you earn 1099-NEC consulting or freelance income alongside a W-2 day job, your side profits stack directly on top of your W-2 marginal bracket while also triggering Schedule SE payroll tax. For 2026, the SSA Social Security wage cap rises to $184,500—meaning high-earning W-2 workers avoid part or all of the 12.4% OASDI portion on 1099 profits—and eligible contractors deduct half of SE tax plus up to 20% Qualified Business Income (QBI) before calculating quarterly Form 1040-ES installments.</p>
      </section>

      <section class="simulator-grid" aria-label="US W-2 and 1099 Tax Simulator">
        <div class="panel-card">
          <h2 class="panel-title">1. Enter 2026 W-2 Salary, 1099 Revenue &amp; State Rate</h2>

          <div class="form-group">
            <label for="usW2Input">Primary W-2 Annual Wages (USD)</label>
            <input type="number" inputmode="numeric" id="usW2Input" class="input-control tabular-nums" value="95000" min="0" max="10000000" step="1000" placeholder="Enter W-2 gross wages e.g. 95000">
            <div class="quick-chips">
              <button type="button" class="chip-btn" data-us-w2="0">Full-Time 1099 ($0)</button>
              <button type="button" class="chip-btn" data-us-w2="75000">$75K W-2</button>
              <button type="button" class="chip-btn" data-us-w2="140000">$140K W-2</button>
              <button type="button" class="chip-btn" data-us-w2="190000">$190K (Over Cap)</button>
            </div>
          </div>

          <div class="form-group">
            <label for="us1099GrossInput">Gross 1099-NEC Freelance Revenue (USD)</label>
            <input type="number" inputmode="numeric" id="us1099GrossInput" class="input-control tabular-nums" value="35000" min="0" max="10000000" step="500">
            <div class="quick-chips">
              <button type="button" class="chip-btn" data-us-g1099="15000">$15K</button>
              <button type="button" class="chip-btn" data-us-g1099="35000">$35K</button>
              <button type="button" class="chip-btn" data-us-g1099="65000">$65K</button>
              <button type="button" class="chip-btn" data-us-g1099="110000">$110K</button>
            </div>
          </div>

          <div class="form-group">
            <label for="us1099ExpInput">Deductible Schedule C Business Expenses (USD)</label>
            <input type="number" inputmode="numeric" id="us1099ExpInput" class="input-control tabular-nums" value="5000" min="0" max="10000000" step="250">
          </div>

          <div class="form-group">
            <label for="usFilingStatusSelect">Federal Filing Status (2026 Standard Deduction)</label>
            <select id="usFilingStatusSelect" class="select-control">
              <option value="single">Single ($16,100 Standard Deduction)</option>
              <option value="mfj">Married Filing Jointly ($32,200 Standard Deduction)</option>
              <option value="hoh">Head of Household ($24,150 Standard Deduction)</option>
            </select>
          </div>

          <div class="form-group">
            <label for="usStateSelect">State Income Tax Preset</label>
            <select id="usStateSelect" class="select-control">
              <option value="0">No State Income Tax — TX, FL, WA, NV, TN (0.00%)</option>
              <option value="0.0495">Illinois Flat Reference (4.95%)</option>
              <option value="0.05" selected>Average State Tax Buffer (5.00%)</option>
              <option value="0.065">New York Effective Reference (6.50%)</option>
              <option value="0.093">California Effective Reference (9.30%)</option>
              <option value="custom">Custom State Rate (%)</option>
            </select>
          </div>

          <div class="form-group" id="usCustomStateGroup" hidden>
            <label for="usCustomStateInput">Custom Effective State Tax Rate (%)</label>
            <input type="number" inputmode="numeric" id="usCustomStateInput" class="input-control tabular-nums" value="5.0" min="0" max="15" step="0.1">
          </div>

          <div class="action-row">
            <button type="button" id="usCalcBtn" class="btn-primary">Calculate</button>
            <button type="button" id="usResetBtn" class="btn-secondary">Reset</button>
            <button type="button" id="usCsvBtn" class="btn-secondary">Export CSV</button>
          </div>
        </div>

        <div class="panel-card">
          <h2 class="panel-title">2. Incremental 1099 Tax &amp; Quarterly Safe Harbor</h2>

          <div class="kpi-grid">
            <div class="kpi-box highlight-pay">
              <div class="kpi-label">Total Extra Tax Due on 1099 Profit</div>
              <div id="usTotalTaxOut" class="kpi-value tabular-nums">$10,132</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Quarterly 1040-ES Reserve</div>
              <div id="usQuarterlyOut" class="kpi-value tabular-nums">$2,533 / qtr</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Self-Employment Tax (SE)</div>
              <div id="usSeTaxOut" class="kpi-value tabular-nums">$4,239</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Net 1099 Take-Home</div>
              <div id="usTakeHomeOut" class="kpi-value tabular-nums">$19,868</div>
            </div>
          </div>

          <div class="gauge-container">
            <div class="gauge-header">
              <span>2026 SSA $184,500 OASDI Wage Cap Usage</span>
              <span id="usCapPercentOut" class="gauge-number">66.5%</span>
            </div>
            <div class="gauge-track" role="progressbar" aria-valuemin="0" aria-valuemax="100">
              <div id="usCapFill" class="gauge-fill"></div>
            </div>
            <p id="usCapCaption" class="gauge-caption">Remaining $89,500 cap before 12.4% Social Security portion stops.</p>
          </div>

          <div tabindex="0" role="region" aria-label="2026 US 1099 Tax Breakdown" class="data-table-wrapper">
            <table class="data-table">
              <tbody>
                <tr>
                  <th>Federal Marginal Bracket</th>
                  <td id="usBracketOut" class="tabular-nums">22% -> 22% (Unchanged)</td>
                </tr>
                <tr>
                  <th>Incremental Federal Income Tax</th>
                  <td id="usFedTaxOut" class="tabular-nums">$4,500</td>
                </tr>
                <tr>
                  <th>QBI 20% Deduction (IRC §199A)</th>
                  <td id="usQbiOut" class="tabular-nums">$5,576</td>
                </tr>
                <tr>
                  <th>Estimated State Tax on 1099</th>
                  <td id="usStateTaxOut" class="tabular-nums">$1,394</td>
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
          <h2>3-Step Workflow for W-2 + 1099 Side-Hustle Tax Planning</h2>
          <p>Basic freelance tax estimators miss the interaction between W-2 payroll withholding and 1099 Schedule C profits. Follow these three steps to avoid an April underpayment penalty.</p>
          <p>Step 1 · Enter your gross W-2 wages first. Every dollar of W-2 salary eats into the $184,500 Social Security OASDI limit for 2026 and sets the starting federal bracket for your side business.</p>
          <p>Step 2 · Input gross 1099-NEC revenue and deductible Schedule C expenses such as software, equipment, mileage, and home office allocations. Only net Schedule C profit flows into Schedule SE and federal taxable income.</p>
          <p>Step 3 · Review your quarterly Form 1040-ES target and effective 1099 tax rate, then decide whether to pay quarterly estimates directly on IRS Direct Pay or increase Form W-4 Line 4(c) extra withholding at your day job.</p>
        </section>

        <section class="content-section">
          <h2>2026 Federal Income Tax Brackets (IRS Rev. Proc. 2025-32)</h2>
          <p>Official 2026 taxable income brackets after applying the $16,100 Single or $32,200 Married Filing Jointly standard deduction, half of self-employment tax, and QBI deductions.</p>
          <div tabindex="0" role="region" aria-label="2026 IRS Federal Tax Brackets" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Marginal Rate</th>
                  <th>Single Taxable Income</th>
                  <th>Married Filing Jointly</th>
                  <th>Head of Household</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>10%</th>
                  <td>$0 – $12,400</td>
                  <td>$0 – $24,800</td>
                  <td>$0 – $17,700</td>
                </tr>
                <tr>
                  <th>12%</th>
                  <td>$12,401 – $50,400</td>
                  <td>$24,801 – $100,800</td>
                  <td>$17,701 – $67,450</td>
                </tr>
                <tr>
                  <th>22%</th>
                  <td>$50,401 – $105,700</td>
                  <td>$100,801 – $211,400</td>
                  <td>$67,451 – $105,700</td>
                </tr>
                <tr>
                  <th>24%</th>
                  <td>$105,701 – $201,775</td>
                  <td>$211,401 – $403,550</td>
                  <td>$105,701 – $201,750</td>
                </tr>
                <tr>
                  <th>32%</th>
                  <td>$201,776 – $256,225</td>
                  <td>$403,551 – $512,450</td>
                  <td>$201,751 – $256,200</td>
                </tr>
                <tr>
                  <th>35%</th>
                  <td>$256,226 – $640,600</td>
                  <td>$512,451 – $768,700</td>
                  <td>$256,201 – $640,600</td>
                </tr>
                <tr>
                  <th>37%</th>
                  <td>Over $640,600</td>
                  <td>Over $768,700</td>
                  <td>Over $640,600</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>For example, a Single filer with $190,000 in W-2 wages has already exhausted the $184,500 OASDI wage cap. Adding $35,000 in 1099-NEC consulting profit ($30,000 net after expenses) saves $3,435 in 12.4% Social Security tax compared to someone earning zero W-2 income, leaving only 2.9% base Medicare plus 0.9% Additional Medicare on the SE tax side.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Why is Self-Employment tax calculated on 92.35% of net 1099 profit?</summary>
            <p>IRS Schedule SE multiplies net Schedule C profit by 0.9235 (100% minus 7.65%) to give self-employed workers parity with W-2 employees, whose employers do not pay FICA taxes on the employer-funded 7.65% payroll match.</p>
          </details>
          <details>
            <summary>Q2. Does the 20% QBI deduction phase out for high-earning consultants?</summary>
            <p>Yes. For 2026 under Rev. Proc. 2025-32, Specified Service Trades or Businesses (SSTBs) such as consulting, law, software contracting, and health services begin phasing out at $201,750 taxable income (Single) or $403,500 (MFJ), reaching zero at $276,750 (Single) or $553,500 (MFJ).</p>
          </details>
          <details>
            <summary>Q3. Can I cover 1099 taxes through my W-2 paycheck instead of paying Form 1040-ES?</summary>
            <p>Yes. Submitting an updated Form W-4 with extra withholding on Line 4(c) allows your day-job employer to withhold additional federal tax evenly across remaining paychecks. Unlike quarterly estimated payments, W-2 withholding is legally treated as paid evenly throughout the year.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Contractor Calculators &amp; Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Rate Converter</div>
              <p class="mesh-card-desc">Reverse-calculate what consulting hourly rate matches a full-time salaried W-2 package.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">US Self-Employed Tax Guides</div>
              <p class="mesh-card-desc">Deep dives on Form 1040-ES deadlines and W-2 + 1099 payroll tax caps.</p>
            </a>
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 $184,500 OASDI Wage Cap Guide</div>
              <p class="mesh-card-desc">How W-2 wages shield side-hustle 1099 profits from the 12.4% Social Security tax.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Form 1040-ES Safe Harbor Guide</div>
              <p class="mesh-card-desc">Avoid IRS underpayment penalties using the 100% / 110% prior-year rule.</p>
            </a>
          </div>
        </section>

        <aside class="disclaimer-box">
          Legal Disclaimer · Simulated values reference 2026 statutory figures published by the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">Internal Revenue Service (IRS)</a> and <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a> for budgeting purposes only and are not certified CPA or tax-legal advice. Consult a licensed US CPA or Enrolled Agent before filing Schedule C or Form 1040-ES.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/1099-hourly-rate/",
    lang: "en-US",
    silo: "en-us",
    kind: "tool",
    title: "2026 US 1099 Hourly Rate to W-2 Equivalent Salary Converter",
    description:
      "Convert a 1099 independent contractor hourly rate into an equivalent W-2 salary and net annual take-home after 2026 FICA self-employment tax, benefits buffer, and quarterly reserves.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "name": "PayTaxHub 1099 vs W-2 Hourly Rate Converter",
            "url": "https://paytaxhub.com/en-us/1099-hourly-rate/",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "All",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What 1099 hourly rate equals a $100,000 W-2 salary in 2026?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Assuming 1,680 billable hours per year (35 billable hours across 48 weeks), a 7.65% employer FICA replacement cost, a 10% PTO and health benefits buffer, and $4,000 in business overhead, matching a $100,000 W-2 offer generally requires billing roughly $72 to $76 per hour as a 1099 contractor."
                }
              },
              {
                "@type": "Question",
                "name": "Why is 1,680 billable hours more accurate than 2,080 hours?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "2,080 hours assumes 40 hours every single week for 52 weeks with zero sick days, holidays, vacation, or unpaid sales time. Independent contractors rarely bill 100% of a 40-hour week, making 1,680 to 1,800 billable hours a safer baseline."
                }
              },
              {
                "@type": "Question",
                "name": "How much should a 1099 contractor set aside each quarter?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Dividing projected annual federal income tax, self-employment tax, and state tax by four gives your baseline Form 1040-ES quarterly reserve."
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
        <span class="badge-pill">2026 Contractor Pricing · Employer FICA &amp; Benefits Parity</span>
        <h1>1099 Contractor Hourly Rate vs W-2 Salary Converter (2026)</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer Summary">
        <p>Multiplying a W-2 hourly wage by 2,080 hours severely underprices a 1099 consulting contract because W-2 employees receive an employer-paid 7.65% FICA match, paid time off, and subsidized health insurance. Under 2026 IRS self-employment rules, matching a $100,000 salaried W-2 package across 1,680 annual billable hours typically requires invoicing around $72.41 per hour on a 1099-NEC contract.</p>
      </section>

      <section class="simulator-grid" aria-label="1099 vs W-2 Reverse Calculator">
        <div class="panel-card">
          <h2 class="panel-title">1. Enter 1099 Rate or Target W-2 Salary</h2>

          <div class="form-group">
            <label for="usHrModeSelect">Conversion Direction</label>
            <select id="usHrModeSelect" class="select-control">
              <option value="hourly_to_w2">1099 Hourly Rate -> Equivalent W-2 Salary</option>
              <option value="w2_to_hourly">Target W-2 Salary -> Required 1099 Hourly Rate</option>
            </select>
          </div>

          <div class="form-group">
            <label for="usHrAmountInput" id="usHrAmountLabel">1099 Billable Hourly Rate (USD)</label>
            <input type="number" inputmode="numeric" id="usHrAmountInput" class="input-control tabular-nums" value="85" min="0" max="5000000" step="5">
          </div>

          <div class="form-group">
            <label for="usHrWeeksInput">Billable Weeks per Year</label>
            <input type="number" inputmode="numeric" id="usHrWeeksInput" class="input-control tabular-nums" value="48" min="1" max="52">
          </div>

          <div class="form-group">
            <label for="usHrHoursInput">Billable Hours per Week</label>
            <input type="number" inputmode="numeric" id="usHrHoursInput" class="input-control tabular-nums" value="35" min="1" max="80">
          </div>

          <div class="form-group">
            <label for="usHrExpInput">Annual Business Overhead (USD)</label>
            <input type="number" inputmode="numeric" id="usHrExpInput" class="input-control tabular-nums" value="4000" min="0" max="500000" step="500">
          </div>

          <div class="form-group">
            <label for="usHrStateInput">State Income Tax Rate (%)</label>
            <input type="number" inputmode="numeric" id="usHrStateInput" class="input-control tabular-nums" value="5.0" min="0" max="15" step="0.5">
          </div>

          <div class="action-row">
            <button type="button" id="usHrCalcBtn" class="btn-primary">Convert Rate</button>
          </div>
        </div>

        <div class="panel-card">
          <h2 class="panel-title">2. Parity Salary &amp; Quarterly Tax Reserve</h2>

          <div class="kpi-grid">
            <div class="kpi-box highlight-refund">
              <div class="kpi-label" id="usHrMainLabel">Equivalent W-2 Package Value</div>
              <div id="usHrMainOut" class="kpi-value tabular-nums">$117,977</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Gross Annual 1099 Billing</div>
              <div id="usHrGrossOut" class="kpi-value tabular-nums">$142,800</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Net Annual 1099 Take-Home</div>
              <div id="usHrNetOut" class="kpi-value tabular-nums">$97,320</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Quarterly 1040-ES Reserve</div>
              <div id="usHrQtrOut" class="kpi-value tabular-nums">$10,370 / qtr</div>
            </div>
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
          <h2>3-Step Guide to Pricing a 1099 Contract Against a W-2 Offer</h2>
          <p>Recruiters often pitch a 1099 contract at only 10% above an equivalent W-2 hourly figure. Once self-employment payroll taxes and unbilled time off are factored in, that apparent raise turns into a pay cut.</p>
          <p>Step 1 · Choose whether you are evaluating an incoming 1099 hourly offer or reverse-engineering the hourly fee needed to replace an existing W-2 salary.</p>
          <p>Step 2 · Adjust billable weeks (typically 46 to 48) and weekly billable hours (typically 32 to 38) alongside fixed software, liability insurance, and accounting expenses.</p>
          <p>Step 3 · Lock in both your parity hourly rate and the quarterly Form 1040-ES cash reserve so tax payments never squeeze working capital.</p>
        </section>

        <section class="content-section">
          <h2>2026 W-2 Salary vs Minimum 1099 Hourly Rate Conversion Matrix</h2>
          <p>Assuming 1,680 billable hours per year, 7.65% employer FICA parity, 10% benefits buffer, and $4,000 annual business overhead under 2026 IRS Single filer schedules with a 5% state buffer.</p>
          <div tabindex="0" role="region" aria-label="W-2 Salary to 1099 Hourly Conversion Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Target W-2 Salary</th>
                  <th>Minimum 1099 Gross Billing</th>
                  <th>Required 1099 Hourly Rate</th>
                  <th>Estimated Annual Tax Reserve</th>
                  <th>Quarterly 1040-ES Target</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>$75,000</th>
                  <td>$92,238</td>
                  <td>$54.90 / hr</td>
                  <td>$22,102</td>
                  <td>$5,526 / qtr</td>
                </tr>
                <tr>
                  <th>$100,000</th>
                  <td>$121,650</td>
                  <td>$72.41 / hr</td>
                  <td>$31,945</td>
                  <td>$7,986 / qtr</td>
                </tr>
                <tr>
                  <th>$140,000</th>
                  <td>$168,710</td>
                  <td>$100.42 / hr</td>
                  <td>$48,408</td>
                  <td>$12,102 / qtr</td>
                </tr>
                <tr>
                  <th>$180,000</th>
                  <td>$215,770</td>
                  <td>$128.43 / hr</td>
                  <td>$64,612</td>
                  <td>$16,153 / qtr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Notice how crossing the $184,500 OASDI wage base ceiling around the $180,000 W-2 tier slows the rise in self-employment tax, allowing solo consultants who invest in Solo 401(k) or SEP-IRA accounts to recapture even more taxable margin.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Does the 10% benefits buffer cover health insurance?</summary>
            <p>Yes, for a healthy single contractor on an ACA marketplace plan, 10% of salary approximates basic healthcare plus two weeks of unpaid vacation. Families purchasing comprehensive PPO coverage should raise that allowance or factor in the self-employed health insurance deduction.</p>
          </details>
          <details>
            <summary>Q2. Can I deduct business overhead directly on Schedule C?</summary>
            <p>Ordinary and necessary business costs—such as laptops, SaaS tools, coworking desks, and professional liability policies—reduce Schedule C net profit dollar-for-dollar before both federal income tax and 15.3% self-employment tax apply.</p>
          </details>
          <details>
            <summary>Q3. How does S-Corp election change the hourly math?</summary>
            <p>Once net 1099 profit consistently exceeds roughly $100,000 to $120,000, electing S-Corporation status lets owners split compensation between reasonable W-2 wages and distributions exempt from 15.3% FICA, subject to payroll software and Form 1120-S filing overhead.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Explore More US &amp; Global Calculators</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Side-Hustle Simulator</div>
              <p class="mesh-card-desc">Model combined W-2 wages, 1099 profit, QBI 20%, and the $184,500 Social Security cap.</p>
            </a>
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 OASDI Wage Cap Walkthrough</div>
              <p class="mesh-card-desc">See exact dollar savings when combined income passes $184,500.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Form 1040-ES Quarterly Safe Harbor</div>
              <p class="mesh-card-desc">Protect against IRS underpayment penalties with 100% / 110% rules.</p>
            </a>
            <a href="/" class="mesh-card">
              <div class="mesh-card-title">Global Freelance Rate Benchmark</div>
              <p class="mesh-card-desc">Compare net freelance take-home across the US, UK, and South Korea.</p>
            </a>
          </div>
        </section>

        <aside class="disclaimer-box">
          Legal Disclaimer · Rate conversions reference 2026 <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> and <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a> rules for educational comparison only and are not certified CPA advice.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide_hub",
    title: "2026 US Self-Employed & Side-Hustle Tax Guides | PayTaxHub",
    description:
      "In-depth 2026 guides for US W-2 employees earning 1099-NEC side income, covering the $184,500 Social Security cap, IRC 199A QBI phase-outs, and Form 1040-ES Safe Harbor rules.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "name": "2026 US Self-Employed & Side-Hustle Tax Guides",
            "url": "https://paytaxhub.com/en-us/guides/"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "US Tax Guides", "item": "https://paytaxhub.com/en-us/guides/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Who are these US tax guides written for?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "They focus on hybrid W-2 plus 1099 earners, independent consultants, and solo LLC owners navigating 2026 IRS Rev. Proc. 2025-32 inflation thresholds."
                }
              },
              {
                "@type": "Question",
                "name": "Do these guides rely on official IRS and SSA publications?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Every threshold cites primary Internal Revenue Service revenue procedures and Social Security Administration annual wage cap notices."
                }
              },
              {
                "@type": "Question",
                "name": "Can I test my own numbers directly after reading?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Every guide links directly to our 100% browser-local W-2 + 1099 Tax Simulator and 1099 Hourly Rate Converter."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <span>US Tax Guides</span></nav>
      <section class="hero-section">
        <span class="badge-pill">2026 IRS Primary-Source Library · Schedule C &amp; Form 1040-ES</span>
        <h1>US Self-Employed &amp; 1099 Side-Hustle Tax Guides (2026)</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Archive Summary">
        <p>Standard personal finance articles treat salaried employees and solo business owners as separate worlds. This archive documents the exact 2026 statutory mechanics—including the $184,500 SSA wage ceiling, half-SE deductions, QBI 20% phase-outs, and Form 1040-ES Safe Harbor rules—that determine what hybrid W-2 and 1099-NEC earners actually owe.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>How to Use This 2026 US Tax Reference Archive</h2>
          <p>Step 1 · Start with the Social Security cap guide if your W-2 salary exceeds $120,000 and you want to verify how much 12.4% OASDI tax you save on 1099 side projects.</p>
          <p>Step 2 · Review the Form 1040-ES Safe Harbor walkthrough to see whether quarterly payments or an updated Form W-4 is simpler for your cash flow.</p>
          <p>Step 3 · Open the interactive simulators below to generate a shareable Markdown breakdown or CSV sheet for your CPA.</p>
        </section>

        <section class="content-section">
          <h2>2026 Key IRS &amp; SSA Thresholds at a Glance</h2>
          <div tabindex="0" role="region" aria-label="2026 US Tax Thresholds Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Statutory Parameter</th>
                  <th>2026 Single Amount</th>
                  <th>2026 Married Joint Amount</th>
                  <th>Primary Authority</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Standard Deduction</th>
                  <td>$16,100</td>
                  <td>$32,200</td>
                  <td>IRS Rev. Proc. 2025-32</td>
                </tr>
                <tr>
                  <th>OASDI Social Security Wage Cap</th>
                  <td>$184,500</td>
                  <td>$184,500 (per earner)</td>
                  <td>SSA 2026 COLA Notice</td>
                </tr>
                <tr>
                  <th>Additional Medicare 0.9% Floor</th>
                  <td>$200,000</td>
                  <td>$250,000</td>
                  <td>IRC Section 3101(b)(2)</td>
                </tr>
                <tr>
                  <th>QBI 20% Deduction Phase-In Start</th>
                  <td>$201,750</td>
                  <td>$403,500</td>
                  <td>IRC Section 199A</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Are 1099-NEC side profits taxed higher than regular W-2 raises?</summary>
            <p>Yes, below the $184,500 wage cap, because you pay both halves of FICA (15.3% on 92.35% of profit) instead of the 7.65% employee share, though the half-SE deduction and 20% QBI deduction cushion the gap.</p>
          </details>
          <details>
            <summary>Q2. What happens if I earned under $400 in net 1099 profit?</summary>
            <p>Under IRS Schedule SE rules, self-employment tax does not trigger if net earnings from self-employment are below $400, though income tax may still apply if you already file a return.</p>
          </details>
          <details>
            <summary>Q3. Can I open a Solo 401(k) on top of an employer 401(k)?</summary>
            <p>Yes, although the annual employee elective deferral limit applies across all plans combined, you can still contribute up to 20% of adjusted net self-employment profit as an employer profit-sharing contribution.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Browse Guides &amp; Interactive Calculators</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 OASDI $184,500 Wage Cap Guide</div>
              <p class="mesh-card-desc">Detailed examples showing how high W-2 salaries eliminate 12.4% OASDI on 1099 consulting.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Quarterly Form 1040-ES Safe Harbor</div>
              <p class="mesh-card-desc">Deadlines, 90% vs 100%/110% safe harbor math, and W-4 withholding workarounds.</p>
            </a>
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Run live numbers locally in your browser with state presets and CSV export.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Price your consulting hourly rate fairly against salaried W-2 offers.</p>
            </a>
          </div>
        </section>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Guide Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Summary</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>

        <aside class="disclaimer-box">
          Legal Disclaimer · All guides reference official <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> and <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a> 2026 rules for informational education only and do not constitute licensed CPA advice.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/w2-1099-social-security-cap/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    title: "How W-2 Wages Reduce 1099 Self-Employment Tax at the $184,500 Cap (2026)",
    description:
      "Learn how the 2026 SSA $184,500 OASDI wage base limit interacts when you hold both a W-2 job and 1099-NEC consulting income, including Medicare and Additional Medicare thresholds.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "How W-2 Wages Reduce 1099 Self-Employment Tax at the $184,500 Cap (2026)",
            "datePublished": "2026-11-14",
            "dateModified": "2026-11-14",
            "author": { "@type": "Organization", "name": "PayTaxHub Research Team" },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "2026 OASDI Wage Cap", "item": "https://paytaxhub.com/en-us/guides/w2-1099-social-security-cap/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Do W-2 wages or 1099 earnings fill the $184,500 Social Security cap first?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "On IRS Schedule SE, W-2 Social Security wages are subtracted from the $184,500 annual limit before any 1099 net earnings are tested, meaning W-2 income always uses the cap first."
                }
              },
              {
                "@type": "Question",
                "name": "What if I work two W-2 jobs that together exceed $184,500?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Each W-2 employer withholds 6.2% independently up to $184,500, and you reclaim any excess Social Security withholding on Schedule 3 Line 11 of Form 1040."
                }
              },
              {
                "@type": "Question",
                "name": "Does the $184,500 cap stop Medicare tax too?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Base Medicare (2.9% for self-employed) has no upper cap, and an extra 0.9% Additional Medicare Tax applies above $200,000 for Single filers or $250,000 for Joint filers."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>2026 OASDI Wage Cap</span></nav>
      <section class="hero-section">
        <span class="badge-pill">Schedule SE Deep Dive · Reviewed Nov 14, 2026</span>
        <h1>How W-2 Wages Shield 1099 Profits at the 2026 $184,500 Social Security Cap</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>For tax year 2026, the Social Security Administration caps OASDI taxable earnings at $184,500 across all jobs combined. When you file IRS Schedule SE, your W-2 Social Security wages fill that $184,500 cap first—so if your W-2 salary already reaches $184,500, your 1099-NEC freelance profit completely avoids the 12.4% Social Security portion and pays only 2.9% base Medicare (plus 0.9% Additional Medicare above threshold).</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>3 Steps to Verify Your Schedule SE OASDI Cap Room</h2>
          <p>Most online freelance calculators blindly multiply net 1099 income by 14.13% (15.3% times 0.9235) because they ignore Box 3 on your Form W-2.</p>
          <p>Step 1 · Look up your expected 2026 Box 3 Social Security wages from your W-2 employer (note that pre-tax Section 125 health premiums reduce Box 3, whereas traditional 401(k) deferrals do not).</p>
          <p>Step 2 · Subtract Box 3 W-2 wages from $184,500 to find your remaining OASDI cap space. Only the smaller of that remaining room or 92.35% of your net Schedule C profit is taxed at 12.4%.</p>
          <p>Step 3 · Apply 2.9% Medicare across all net self-employment earnings regardless of cap, and check whether combined W-2 Medicare wages plus 92.35% 1099 profit crosses $200,000 (Single) or $250,000 (MFJ) for the 0.9% surtax.</p>
        </section>

        <section class="content-section">
          <h2>Worked 2026 Schedule SE Comparison on $50,000 Net 1099 Profit</h2>
          <p>Net earnings from self-employment equal $50,000 times 0.9235, or $46,175. Watch how total SE tax drops sharply as W-2 wages climb toward $184,500.</p>
          <div tabindex="0" role="region" aria-label="Schedule SE OASDI Cap Worked Examples" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>W-2 Box 3 Wages</th>
                  <th>Remaining $184.5K Cap</th>
                  <th>12.4% OASDI Tax</th>
                  <th>2.9% + 0.9% Medicare</th>
                  <th>Total 1099 SE Tax</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>$60,000</th>
                  <td>$124,500</td>
                  <td>$5,726</td>
                  <td>$1,339</td>
                  <td>$7,065</td>
                </tr>
                <tr>
                  <th>$160,000</th>
                  <td>$24,500</td>
                  <td>$3,038</td>
                  <td>$1,395</td>
                  <td>$4,433</td>
                </tr>
                <tr>
                  <th>$190,000</th>
                  <td>$0 (Capped)</td>
                  <td>$0</td>
                  <td>$1,755</td>
                  <td>$1,755</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Moving from $60,000 to $190,000 in W-2 pay cuts self-employment tax on the exact same $50,000 side-hustle profit from $7,065 down to $1,755—a $5,310 payroll tax savings that should be reflected in your quarterly Form 1040-ES budget.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Does the OASDI cap apply per spouse or per household on a joint return?</summary>
            <p>Per individual taxpayer. On a Married Filing Jointly return where Spouse A earns $200,000 W-2 and Spouse B earns $50,000 net 1099 profit, Spouse B still owes full 12.4% OASDI on their own Schedule SE up to their own $184,500 limit.</p>
          </details>
          <details>
            <summary>Q2. Can half of Additional Medicare 0.9% tax be deducted on Schedule 1?</summary>
            <p>No. Under IRC Section 164(f), only half of the regular 12.4% OASDI and 2.9% base Medicare tax qualifies as an above-the-line adjustment to gross income.</p>
          </details>
          <details>
            <summary>Q3. How do I avoid overpaying quarterly estimates if I cross the cap mid-year?</summary>
            <p>Enter both your full-year projected W-2 wages and 1099 profit in our US W-2 + 1099 simulator so the cap reduction spreads evenly across all four quarterly installments.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Tools &amp; Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Calculate exact OASDI cap savings and half-SE tax adjustments live.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Form 1040-ES Safe Harbor Guide</div>
              <p class="mesh-card-desc">Learn 100% / 110% prior-year protection and W-4 Line 4(c) strategies.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Check what hourly consulting fee replaces a high W-2 salary.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Browse the full 2026 IRS Rev. Proc. 2025-32 reference archive.</p>
            </a>
          </div>
        </section>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Guide Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Summary</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>

        <aside class="disclaimer-box">
          Legal Disclaimer · Based on 2026 limits from the <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a> and <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS Schedule SE</a> instructions. Informational only; verify final Schedule SE entries with a CPA.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/quarterly-1040es-safe-harbor/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    title: "IRS Form 1040-ES Quarterly Tax Deadlines & Safe Harbor Rules (2026)",
    description:
      "Complete 2026 guide to IRS Form 1040-ES payment deadlines, the 90% current-year vs 100%/110% prior-year Safe Harbor thresholds, and using Form W-4 extra withholding to bypass quarterly filings.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "IRS Form 1040-ES Quarterly Tax Deadlines & Safe Harbor Rules (2026)",
            "datePublished": "2026-11-14",
            "dateModified": "2026-11-14",
            "author": { "@type": "Organization", "name": "PayTaxHub Research Team" },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "Form 1040-ES Safe Harbor", "item": "https://paytaxhub.com/en-us/guides/quarterly-1040es-safe-harbor/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What are the IRS Form 1040-ES Safe Harbor percentages?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You generally avoid the Form 2210 underpayment penalty if timely withholding plus estimated payments cover at least 90% of your current-year tax or 100% of your prior-year total tax (110% if prior-year AGI exceeded $150,000)."
                }
              },
              {
                "@type": "Question",
                "name": "Why are IRS quarterly payment periods unequal in length?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "IRS payment windows cover Jan 1–Mar 31 (3 months), Apr 1–May 31 (2 months), Jun 1–Aug 31 (3 months), and Sep 1–Dec 31 (4 months), with installments due on the 15th of April, June, September, and January."
                }
              },
              {
                "@type": "Question",
                "name": "Does Form W-4 extra withholding really prevent missed-quarter penalties?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. By statute, federal tax withheld from W-2 paychecks is deemed paid ratably across all four quarters even if you increase withholding late in the autumn."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>Form 1040-ES Safe Harbor</span></nav>
      <section class="hero-section">
        <span class="badge-pill">IRS Form 1040-ES &amp; Form 2210 · Reviewed Nov 14, 2026</span>
        <h1>Quarterly Form 1040-ES Deadlines &amp; Safe Harbor Rules (2026)</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>Unlike W-2 paychecks where employers remit withholding automatically, 1099-NEC clients send zero taxes to the IRS on your behalf. To avoid Form 2210 underpayment penalties, your combined W-2 withholding and quarterly Form 1040-ES installments must reach at least 90% of current-year total tax or 100% of last year's tax bill—rising to 110% of last year's tax if prior-year Adjusted Gross Income exceeded $150,000.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>3 Steps to Set Up a Penalty-Proof Quarterly Tax Reserve</h2>
          <p>Missing the April or June installment cannot always be erased by making one giant payment in January, because IRS penalties calculate interest quarter by quarter.</p>
          <p>Step 1 · Pull Line 24 (Total Tax) and Line 11 (Adjusted Gross Income) from last year's Form 1040. Multiply Line 24 by 1.00 if AGI was $150,000 or less, or by 1.10 if AGI topped $150,000.</p>
          <p>Step 2 · Compare that Safe Harbor target against your projected current-year tax from our W-2 + 1099 Simulator. When freelance income spikes sharply in a growth year, paying the lower prior-year Safe Harbor amount preserves cash until April.</p>
          <p>Step 3 · Either schedule four equal transfers via IRS Direct Pay / EFTPS or enter one-fourth of the shortfall divided by remaining pay periods onto Form W-4 Line 4(c).</p>
        </section>

        <section class="content-section">
          <h2>IRS Form 1040-ES Payment Calendar &amp; Safe Harbor Matrix</h2>
          <p>If a due date falls on a weekend or federal holiday, the deadline shifts to the next business day.</p>
          <div tabindex="0" role="region" aria-label="Form 1040-ES Quarterly Deadlines Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Installment</th>
                  <th>Income Period Covered</th>
                  <th>Standard Due Date</th>
                  <th>Safe Harbor Rule Summary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Quarter 1</th>
                  <td>Jan 1 – Mar 31 (3 mos)</td>
                  <td>April 15</td>
                  <td>25% of annual Safe Harbor target</td>
                </tr>
                <tr>
                  <th>Quarter 2</th>
                  <td>Apr 1 – May 31 (2 mos)</td>
                  <td>June 15</td>
                  <td>50% cumulative target paid</td>
                </tr>
                <tr>
                  <th>Quarter 3</th>
                  <td>Jun 1 – Aug 31 (3 mos)</td>
                  <td>September 15</td>
                  <td>75% cumulative target paid</td>
                </tr>
                <tr>
                  <th>Quarter 4</th>
                  <td>Sep 1 – Dec 31 (4 mos)</td>
                  <td>January 15 (following year)</td>
                  <td>100% cumulative Safe Harbor met</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Remember that state tax agencies enforce their own separate quarterly voucher schedules (such as California Form 540-ES or New York IT-2105), with California notably requiring 30% in Q1, 40% in Q2, 0% in Q3, and 30% in Q4 rather than four equal 25% installments.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. What if my 1099 freelance income only started in October?</summary>
            <p>You can use the Annualized Income Installment Method on Form 2210 Schedule AI to prove to the IRS that the income was earned late in the year, avoiding penalties for skipping April and June payments—or use W-4 Line 4(c) withholding on your W-2 job.</p>
          </details>
          <details>
            <summary>Q2. Do I have to pay quarterly if I owe under $1,000 at filing?</summary>
            <p>No. The IRS waives estimated tax penalties automatically if the balance remaining after subtracting W-2 withholding and refundable credits is under $1,000.</p>
          </details>
          <details>
            <summary>Q3. How do I pay Form 1040-ES online without paper vouchers?</summary>
            <p>Use IRS Direct Pay directly from a checking or savings account at zero fee, selecting Estimated Tax and the current tax year, and save the confirmation PDF for your records.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Calculators &amp; Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Get an instant quarterly Form 1040-ES reserve figure for your combined income.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Bake quarterly tax reserves directly into your hourly consulting quote.</p>
            </a>
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 OASDI $184,500 Cap Guide</div>
              <p class="mesh-card-desc">See how high W-2 salaries shrink your required 1099 SE tax reserve.</p>
            </a>
            <a href="/" class="mesh-card">
              <div class="mesh-card-title">Global Freelance Rate Hub</div>
              <p class="mesh-card-desc">Benchmark US take-home pay alongside UK and South Korea freelance tax curves.</p>
            </a>
          </div>
        </section>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Guide Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Summary</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>

        <aside class="disclaimer-box">
          Legal Disclaimer · Based on <a href="https://www.irs.gov/forms-pubs/about-form-1040-es" target="_blank" rel="noopener noreferrer">IRS Form 1040-ES</a> and Form 2210 guidelines for educational reference only. State estimated payment schedules vary by jurisdiction.
        </aside>
      </article>
    `
  }
];
