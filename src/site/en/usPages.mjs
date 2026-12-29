export const usPages = [
  {
    route: "/en-us/",
    lang: "en-US",
    silo: "en-us",
    kind: "tool",
    updatedAt: "2026-12-21",
    title: "2026–2027 US W-2 + 1099-NEC Side-Hustle Tax & 1040-ES Calculator",
    description:
      "Free browser-local 2026–2027 US W-2 + 1099-NEC tax calculator. Models IRS Rev. Proc. 2026-35 brackets, $192,300 SSA cap, 20% QBI, and 1040-ES targets.",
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
                  "text": "Under IRS Rev. Proc. 2025-32 for tax year 2026, the standard deduction is $16,100 for Single filers, $32,200 for Married Filing Jointly, and $24,150 for Head of Household. The IRC Section 199A 20% QBI deduction phase-in begins at $201,775 (Single), $201,750 (HoH), and $403,500 (MFJ)."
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
        <span class="badge-pill">2026–2027 IRS Rev. Proc. 2026-35 · SSA $192,300 Wage Cap · Zero Server Upload</span>
        <h1>2026–2027 US W-2 + 1099-NEC Side-Hustle Tax &amp; 1040-ES Calculator</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer Summary">
        <p>When you earn 1099-NEC consulting or freelance income alongside a W-2 day job, your side profits stack directly on top of your W-2 marginal bracket while also triggering Schedule SE payroll tax. For 2027 under IRS Rev. Proc. 2026-35, the standard deduction rises to $16,600 (Single) / $33,200 (MFJ) and the SSA OASDI wage cap climbs to $192,300—use the toggle below to switch seamlessly between 2027 planning and 2026 tax-season filing.</p>
      </section>

      <section class="simulator-grid" aria-label="US W-2 and 1099 Tax Simulator">
        <div class="panel-card">
          <h2 class="panel-title">1. Enter Tax Year, W-2 Salary &amp; 1099 Revenue</h2>

          <div class="year-toggle-bar" id="usTaxYearGroup" role="group" aria-label="Select US Tax Year">
            <button type="button" class="year-toggle-btn" data-tax-year="2027" aria-pressed="true">2027 Tax Year (Rev. Proc. 2026-35)</button>
            <button type="button" class="year-toggle-btn" data-tax-year="2026" aria-pressed="false">2026 Filing Year ($184,500 Cap)</button>
          </div>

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
            <label for="usFilingStatusSelect" id="usFilingStatusLabel">Federal Filing Status (2027 Standard Deduction)</label>
            <select id="usFilingStatusSelect" class="select-control">
              <option value="single">Single ($16,600 Standard Deduction)</option>
              <option value="mfj">Married Filing Jointly ($33,200 Standard Deduction)</option>
              <option value="hoh">Head of Household ($24,925 Standard Deduction)</option>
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
            <input type="number" inputmode="decimal" id="usCustomStateInput" class="input-control tabular-nums" value="5.0" min="0" max="15" step="0.1">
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
              <div id="usTotalTaxOut" class="kpi-value tabular-nums">$10,539</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Quarterly 1040-ES Reserve</div>
              <div id="usQuarterlyOut" class="kpi-value tabular-nums">$2,635 / qtr</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Self-Employment Tax (SE)</div>
              <div id="usSeTaxOut" class="kpi-value tabular-nums">$4,238</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Net 1099 Take-Home</div>
              <div id="usTakeHomeOut" class="kpi-value tabular-nums">$19,461</div>
            </div>
          </div>

          <div class="gauge-container">
            <div class="gauge-header">
              <span id="usCapTitle">2027 SSA $192,300 OASDI Wage Cap Usage</span>
              <span id="usCapPercentOut" class="gauge-number">63.8%</span>
            </div>
            <div class="gauge-track" role="progressbar" aria-valuemin="0" aria-valuemax="100">
              <div id="usCapFill" class="gauge-fill"></div>
            </div>
            <p id="usCapCaption" class="gauge-caption">$69,595 remaining below the $192,300 2027 OASDI wage base limit.</p>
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
                  <td id="usFedTaxOut" class="tabular-nums">$4,907</td>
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
          <h2>2026 vs. 2027 SSA OASDI Wage Cap &amp; Federal Income Tax Brackets</h2>
          <p>Under IRS Rev. Proc. 2026-35, every federal bracket shifts upward for 2027 while the SSA OASDI ceiling rises by $7,800 (from $184,500 to $192,300). High-earning W-2 employees stacking 1099 consulting revenue above the cap still avoid the 12.4% OASDI portion, paying only 2.9% base Medicare plus 0.9% Additional Medicare above $200,000 Single / $250,000 MFJ.</p>
          <figure class="visual-figure">
            <svg viewBox="0 0 640 190" role="img" aria-labelledby="usCapSvgTitle usCapSvgDesc">
              <title id="usCapSvgTitle">2026 vs 2027 SSA OASDI Wage Cap Interaction for W-2 + 1099 Earners</title>
              <desc id="usCapSvgDesc">Comparison showing how $175,000 W-2 salary leaves $9,500 OASDI room in 2026 ($184,500 cap) versus $17,300 OASDI room in 2027 ($192,300 cap) before 12.4% Social Security tax shuts off.</desc>
              <rect x="0" y="0" width="640" height="190" fill="#fcfcfa" rx="6" />
              <text x="16" y="24" font-size="12" font-weight="700" fill="#111827">Example: $175,000 W-2 Salary + $30,000 Net 1099 Profit ($27,705 NESE)</text>

              <text x="16" y="64" font-size="11.5" font-weight="700" fill="#374151">2026 ($184.5K)</text>
              <rect x="130" y="48" width="375" height="24" fill="#0d7a5f" rx="3" />
              <rect x="507" y="48" width="21" height="24" fill="#b45309" rx="2" />
              <rect x="530" y="48" width="42" height="24" fill="#eaf6f2" stroke="#0d7a5f" stroke-dasharray="3 2" rx="2" />
              <text x="140" y="64" font-size="11" font-weight="700" fill="#ffffff">W-2 uses $175,000</text>
              <text x="534" y="64" font-size="10" font-weight="700" fill="#0d7a5f">0% OASDI</text>

              <text x="16" y="114" font-size="11.5" font-weight="700" fill="#111827">2027 ($192.3K)</text>
              <rect x="130" y="98" width="375" height="24" fill="#0d7a5f" rx="3" />
              <rect x="507" y="98" width="37" height="24" fill="#b45309" rx="2" />
              <rect x="546" y="98" width="26" height="24" fill="#eaf6f2" stroke="#0d7a5f" stroke-dasharray="3 2" rx="2" />
              <text x="140" y="114" font-size="11" font-weight="700" fill="#ffffff">W-2 uses $175,000</text>
              <text x="130" y="146" font-size="11" fill="#374151">Orange = 1099 NESE exposed to 12.4% OASDI ($9,500 in 2026 vs $17,300 in 2027 → +$967 SE tax in 2027)</text>
              <text x="130" y="168" font-size="10.5" fill="#6b7280">Source: SSA 2026/2027 Wage Base Bulletins &amp; IRS Schedule SE (92.35% net earnings factor).</text>
            </svg>
            <figcaption>Raising the SSA ceiling by $7,800 in 2027 exposes up to $967 more in 12.4% OASDI tax for dual W-2 + 1099 earners near the $175K–$195K band.</figcaption>
          </figure>
          <div tabindex="0" role="region" aria-label="2027 IRS Federal Tax Brackets" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Marginal Rate</th>
                  <th>2027 Single (Std $16,600)</th>
                  <th>2027 Married Jointly (Std $33,200)</th>
                  <th>2027 Head of Household (Std $24,925)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>10%</th>
                  <td>$0 – $12,800</td>
                  <td>$0 – $25,600</td>
                  <td>$0 – $18,250</td>
                </tr>
                <tr>
                  <th>12%</th>
                  <td>$12,801 – $52,025</td>
                  <td>$25,601 – $104,050</td>
                  <td>$18,251 – $69,650</td>
                </tr>
                <tr>
                  <th>22%</th>
                  <td>$52,026 – $109,125</td>
                  <td>$104,051 – $218,250</td>
                  <td>$69,651 – $109,100</td>
                </tr>
                <tr>
                  <th>24%</th>
                  <td>$109,126 – $208,325</td>
                  <td>$218,251 – $416,650</td>
                  <td>$109,101 – $208,300</td>
                </tr>
                <tr>
                  <th>32%</th>
                  <td>$208,326 – $264,550</td>
                  <td>$416,651 – $529,100</td>
                  <td>$208,301 – $264,550</td>
                </tr>
                <tr>
                  <th>35%</th>
                  <td>$264,551 – $661,375</td>
                  <td>$529,101 – $793,650</td>
                  <td>$264,551 – $661,350</td>
                </tr>
                <tr>
                  <th>37%</th>
                  <td>Over $661,375</td>
                  <td>Over $793,650</td>
                  <td>Over $661,350</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Filing your 2026 return before April 15, 2027? Click <strong>2026 Filing Year</strong> above to switch back to IRS Rev. Proc. 2025-32 ($16,100 / $32,200 / $24,150 standard deductions, $184,500 OASDI cap, and $201,775 / $403,500 QBI thresholds). See our <a href="/changelog/">Statutory Changelog</a> for exact line-by-line diffs.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Why is Self-Employment tax calculated on 92.35% of net 1099 profit?</summary>
            <p>IRS Schedule SE multiplies net Schedule C profit by 0.9235 (100% minus 7.65%) to give self-employed workers parity with W-2 employees, whose employers do not pay FICA taxes on the employer-funded 7.65% payroll match.</p>
          </details>
          <details>
            <summary>Q2. Does the 20% QBI deduction phase out for high-earning consultants?</summary>
            <p>Yes. For 2026 under Rev. Proc. 2025-32, Specified Service Trades or Businesses (SSTBs) such as consulting, law, software contracting, and health services begin phasing out at $201,775 taxable income (Single) or $403,500 (MFJ), reaching zero at $276,775 (Single) or $553,500 (MFJ).</p>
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
            <a href="/en-us/guides/qbi-20-deduction-w2-1099/" class="mesh-card">
              <div class="mesh-card-title">2026 QBI 20% Deduction &amp; SSTB</div>
              <p class="mesh-card-desc">See when W-2 income triggers the $201,775 / $403,500 QBI phase-out.</p>
            </a>
            <a href="/en-us/guides/state-tax-1099-comparison/" class="mesh-card">
              <div class="mesh-card-title">State Tax 1099 Comparison</div>
              <p class="mesh-card-desc">Compare TX/FL/WA 0% income tax against CA, NY, and IL side-hustle net pay.</p>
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
    updatedAt: "2026-12-21",
    title: "2026–2027 US 1099 Hourly Rate to W-2 Equivalent Salary Converter",
    description:
      "Convert a 1099 contractor hourly rate into an equivalent W-2 salary and net take-home after 2026–2027 SE tax, benefits buffer, and quarterly reserves.",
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
        <span class="badge-pill">2026–2027 Contractor Pricing · Employer FICA &amp; Benefits Parity</span>
        <h1>1099 Contractor Hourly Rate vs W-2 Salary Converter (2026–2027)</h1>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer Summary">
        <p>Multiplying a W-2 hourly wage by 2,080 hours severely underprices a 1099 consulting contract because W-2 employees receive an employer-paid 7.65% FICA match, paid time off, and subsidized health insurance. Under 2027 IRS self-employment rules (Rev. Proc. 2026-35), matching a $100,000 salaried W-2 package across 1,680 annual billable hours typically requires invoicing around $72.41 per hour on a 1099-NEC contract.</p>
      </section>

      <section class="simulator-grid" aria-label="1099 vs W-2 Reverse Calculator">
        <div class="panel-card">
          <h2 class="panel-title">1. Choose Tax Year &amp; Enter Rate or Salary</h2>

          <div class="year-toggle-bar" id="usHrTaxYearGroup" role="group" aria-label="Select US Tax Year">
            <button type="button" class="year-toggle-btn" data-tax-year="2027" aria-pressed="true">2027 Tax Year</button>
            <button type="button" class="year-toggle-btn" data-tax-year="2026" aria-pressed="false">2026 Filing Year</button>
          </div>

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
            <input type="number" inputmode="decimal" id="usHrStateInput" class="input-control tabular-nums" value="5.0" min="0" max="15" step="0.5">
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
              <div id="usHrNetOut" class="kpi-value tabular-nums">$98,415</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Quarterly 1040-ES Reserve</div>
              <div id="usHrQtrOut" class="kpi-value tabular-nums">$10,096 / qtr</div>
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
            <a href="/en-us/guides/schedule-c-deductions-1099/" class="mesh-card">
              <div class="mesh-card-title">Schedule C &amp; SEHI Write-Offs</div>
              <p class="mesh-card-desc">How legitimate business costs and health premiums cut both SE and income tax.</p>
            </a>
            <a href="/en-us/guides/w4-extra-withholding-vs-1040es/" class="mesh-card">
              <div class="mesh-card-title">Form W-4 vs. 1040-ES Strategy</div>
              <p class="mesh-card-desc">Use Line 4(c) paycheck withholding to eliminate quarterly IRS vouchers.</p>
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
    updatedAt: "2026-11-16",
    title: "2026 US Self-Employed & Side-Hustle Tax Guides | PayTaxHub",
    description:
      "2026 IRS guides for W-2 employees with 1099-NEC side income: $184,500 Social Security cap, IRC 199A QBI phase-outs, and Form 1040-ES Safe Harbor.",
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
                  <td>$201,775</td>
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
            <a href="/en-us/guides/qbi-20-deduction-w2-1099/" class="mesh-card">
              <div class="mesh-card-title">QBI 20% Deduction &amp; SSTB Phase-Out</div>
              <p class="mesh-card-desc">How W-2 salaries push side businesses through the $201,775 / $403,500 phase-out.</p>
            </a>
            <a href="/en-us/guides/schedule-c-deductions-1099/" class="mesh-card">
              <div class="mesh-card-title">Schedule C &amp; SE Health Deductions</div>
              <p class="mesh-card-desc">Legitimate 1099 deductions, home office rules, and half-SE tax math.</p>
            </a>
            <a href="/en-us/guides/w4-extra-withholding-vs-1040es/" class="mesh-card">
              <div class="mesh-card-title">Form W-4 Line 4(c) vs. 1040-ES</div>
              <p class="mesh-card-desc">Compare paycheck withholding against quarterly IRS Direct Pay installments.</p>
            </a>
            <a href="/en-us/guides/state-tax-1099-comparison/" class="mesh-card">
              <div class="mesh-card-title">State Tax 1099 Comparison (TX vs CA vs NY)</div>
              <p class="mesh-card-desc">Side-by-side 1099 take-home pay across 0%, flat, and high-tax states.</p>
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
    updatedAt: "2026-12-07",
    title: "2026 $184,500 Social Security Cap: W-2 + 1099 SE Tax Guide",
    description:
      "How W-2 wages shield 1099-NEC profits from the 12.4% Social Security tax once you pass the 2026 $184,500 SSA cap, plus 2.9% and 0.9% Medicare rules.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "2026 $184,500 Social Security Cap: W-2 + 1099 SE Tax Guide",
            "datePublished": "2026-11-14",
            "dateModified": "2026-12-07",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/w2-1099-social-security-cap/"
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
                "name": "Does the OASDI cap apply per spouse or per household on a joint return?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Per individual taxpayer. On a Married Filing Jointly return where Spouse A earns $200,000 W-2 and Spouse B earns $50,000 net 1099 profit, Spouse B still owes full 12.4% OASDI on their own Schedule SE up to their own $184,500 limit."
                }
              },
              {
                "@type": "Question",
                "name": "Can half of Additional Medicare 0.9% tax be deducted on Schedule 1?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Under IRC Section 164(f), only half of the regular 12.4% OASDI and 2.9% base Medicare tax qualifies as an above-the-line adjustment to gross income."
                }
              },
              {
                "@type": "Question",
                "name": "How do I avoid overpaying quarterly estimates if I cross the cap mid-year?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Enter both your full-year projected W-2 wages and 1099 profit in our US W-2 + 1099 simulator so the cap reduction spreads evenly across all four quarterly installments."
                }
              },
              {
                "@type": "Question",
                "name": "Do traditional 401(k) contributions open extra $184,500 OASDI cap room on Schedule SE?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Elective 401(k) deferrals reduce Box 1 taxable wages, not Box 3 Social Security wages. By contrast, Section 125 pre-tax health, dental, and payroll HSA deductions lower Box 3 directly and expand remaining OASDI room."
                }
              },
              {
                "@type": "Question",
                "name": "Does saving 12.4% OASDI tax raise my regular Form 1040 income tax slightly?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Slightly, yes. Because you pay less Schedule SE tax, your deductible half-SE adjustment on Schedule 1 shrinks (for example from $3,533 down to $670 on $50,000 net 1099 profit), though you still keep roughly 65% to 78% of the OASDI savings net after income tax."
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
        <span class="badge-pill">Schedule SE Deep Dive · 2026 SSA Cap</span>
        <h1>2026 $184,500 Social Security Cap: How W-2 Wages Cut 1099 SE Tax</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified December 7, 2026</p>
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
          <p>Net earnings from self-employment equal $50,000 times 0.9235, or $46,175. Watch how total SE tax, deductible half-SE adjustments, and OASDI savings shift for a Single filer as W-2 wages climb toward and past $184,500.</p>
          <div tabindex="0" role="region" aria-label="Schedule SE OASDI Cap Worked Examples" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>W-2 Box 3 Wages</th>
                  <th>Remaining $184.5K Cap</th>
                  <th>12.4% OASDI Tax</th>
                  <th>2.9% + 0.9% Medicare</th>
                  <th>Total 1099 SE Tax</th>
                  <th>Half-SE Deduction</th>
                  <th>OASDI Saved</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>$60,000</th>
                  <td>$124,500</td>
                  <td>$5,726</td>
                  <td>$1,339</td>
                  <td>$7,065</td>
                  <td>$3,533</td>
                  <td>$0</td>
                </tr>
                <tr>
                  <th>$160,000</th>
                  <td>$24,500</td>
                  <td>$3,038</td>
                  <td>$1,395</td>
                  <td>$4,433</td>
                  <td>$2,189</td>
                  <td>$2,688</td>
                </tr>
                <tr>
                  <th>$184,500</th>
                  <td>$0 (Capped)</td>
                  <td>$0</td>
                  <td>$1,615</td>
                  <td>$1,615</td>
                  <td>$670</td>
                  <td>$5,726</td>
                </tr>
                <tr>
                  <th>$190,000</th>
                  <td>$0 (Capped)</td>
                  <td>$0</td>
                  <td>$1,665</td>
                  <td>$1,665</td>
                  <td>$670</td>
                  <td>$5,726</td>
                </tr>
                <tr>
                  <th>$220,000</th>
                  <td>$0 (Capped)</td>
                  <td>$0</td>
                  <td>$1,755</td>
                  <td>$1,755</td>
                  <td>$670</td>
                  <td>$5,726</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Moving from $60,000 to $190,000 in W-2 pay cuts total self-employment tax on the exact same $50,000 side-hustle profit from $7,065 down to $1,665—a net payroll tax savings of $5,400 ($5,310 saved at $220,000 where all $46,175 of net self-employment earnings sits above the $200,000 Single Additional Medicare threshold). Notice the secondary income-tax offset: cutting OASDI to zero shrinks your IRC Section 164(f) Schedule 1 Half-SE deduction from $3,533 down to $670, slightly raising federal taxable income while still leaving most of the OASDI savings intact.</p>
        </section>

        <section class="content-section">
          <h2>W-2 Box 1 vs. Box 3 vs. Box 5 &amp; Multi-Employer Excess Credit</h2>
          <p>Employees often read Box 1 (Federal taxable wages) instead of Box 3 (Social Security wages) when estimating Schedule SE room. Because payroll deductions follow different FICA rules, two workers with identical Box 1 salaries can have materially different remaining OASDI cap space.</p>
          <div tabindex="0" role="region" aria-label="W-2 Payroll Deduction Box 1 3 5 Impact" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Pre-Tax Payroll Deduction</th>
                  <th>Reduces Box 1 (Income Tax)?</th>
                  <th>Reduces Box 3 (OASDI Cap)?</th>
                  <th>Reduces Box 5 (Medicare)?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Traditional 401(k) / 403(b) Deferral</th>
                  <td>Yes</td>
                  <td>No (counts toward $184,500)</td>
                  <td>No</td>
                </tr>
                <tr>
                  <th>Section 125 Medical, Dental &amp; Vision</th>
                  <td>Yes</td>
                  <td>Yes (frees OASDI cap room)</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th>Payroll Cafeteria HSA Contribution</th>
                  <td>Yes</td>
                  <td>Yes (frees OASDI cap room)</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th>Dependent Care FSA (IRC §129)</th>
                  <td>Yes</td>
                  <td>Yes (frees OASDI cap room)</td>
                  <td>Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>If you switched W-2 employers mid-year and combined Box 3 wages across both W-2 forms exceeded $184,500, each employer independently withheld 6.2% OASDI without knowing about the other job. Do not try to adjust Schedule SE below zero; instead, report exact Box 3 totals on Schedule SE (leaving zero OASDI owed on 1099 profits) and claim the over-withheld W-2 employee Social Security tax above $11,439 directly on Form 1040 Schedule 3, Line 11.</p>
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
          <details>
            <summary>Q4. Do traditional 401(k) contributions open extra $184,500 OASDI cap room on Schedule SE?</summary>
            <p>No. Elective 401(k) deferrals reduce Box 1 taxable income while leaving Box 3 Social Security wages untouched. Only Section 125 cafeteria deductions—such as employer medical premiums, payroll HSA deferrals, and FSAs—lower Box 3 and expand remaining OASDI room.</p>
          </details>
          <details>
            <summary>Q5. Does saving 12.4% OASDI tax raise my regular Form 1040 income tax slightly?</summary>
            <p>Slightly, yes. Lower Schedule SE tax reduces your deductible Half-SE adjustment on Schedule 1 (for example shrinking from $3,533 down to $670 on $50,000 net 1099 profit). Even after that $2,863 smaller deduction at a 24% or 32% marginal federal bracket, you retain 68% to 76% of the pure OASDI savings.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Tools &amp; Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Calculate exact OASDI cap savings and half-SE tax adjustments live.</p>
            </a>
            <a href="/en-us/guides/qbi-20-deduction-w2-1099/" class="mesh-card">
              <div class="mesh-card-title">QBI 20% Deduction &amp; SSTB Guide</div>
              <p class="mesh-card-desc">See how $184.5K OASDI savings interact with the $201,775 QBI phase-out.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Form 1040-ES Safe Harbor Guide</div>
              <p class="mesh-card-desc">Size quarterly installments around 90% and 100%/110% Safe Harbor targets.</p>
            </a>
            <a href="/en-us/guides/w4-extra-withholding-vs-1040es/" class="mesh-card">
              <div class="mesh-card-title">Form W-4 Line 4(c) vs. 1040-ES</div>
              <p class="mesh-card-desc">Route extra federal withholding through your W-2 paycheck without vouchers.</p>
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
    updatedAt: "2026-11-19",
    title: "IRS Form 1040-ES Quarterly Tax Deadlines & Safe Harbor Rules (2026)",
    description:
      "2026 guide to IRS Form 1040-ES quarterly due dates, 90% current-year vs. 100%/110% Safe Harbor rules, and avoiding Form 2210 penalties.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "IRS Form 1040-ES Quarterly Tax Deadlines & Safe Harbor Rules (2026)",
            "datePublished": "2026-11-14",
            "dateModified": "2026-11-19",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/quarterly-1040es-safe-harbor/"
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
                "name": "What if my 1099 freelance income only started in October?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can use the Annualized Income Installment Method on Form 2210 Schedule AI to prove to the IRS that the income was earned late in the year, avoiding penalties for skipping April and June payments—or use W-4 Line 4(c) withholding on your W-2 job."
                }
              },
              {
                "@type": "Question",
                "name": "Do I have to pay quarterly if I owe under $1,000 at filing?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. The IRS waives estimated tax penalties automatically if the balance remaining after subtracting W-2 withholding and refundable credits is under $1,000."
                }
              },
              {
                "@type": "Question",
                "name": "How do I pay Form 1040-ES online without paper vouchers?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Use IRS Direct Pay directly from a checking or savings account at zero fee, selecting Estimated Tax and the current tax year, and save the confirmation PDF for your records."
                }
              },
              {
                "@type": "Question",
                "name": "Does meeting the federal Form 1040-ES Safe Harbor protect me from state underpayment penalties?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. State revenue departments enforce independent estimated tax percentages, AGI surtaxes, and uneven voucher schedules such as California's 30%/40%/0%/30% split, so you must test state safe harbors separately."
                }
              },
              {
                "@type": "Question",
                "name": "Can I skip the January 15 Q4 Form 1040-ES payment by filing early?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Under IRS rules, if you file your full Form 1040 tax return and pay the entire remaining balance due by January 31 (or the next business day), you do not have to send the January 15 Q4 estimated installment."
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
        <span class="badge-pill">IRS Form 1040-ES &amp; Form 2210 · 2026 Calendar</span>
        <h1>Quarterly Form 1040-ES Deadlines &amp; Safe Harbor Rules (2026)</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified November 19, 2026</p>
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
          <p>Step 3 · Schedule four timely transfers via IRS Direct Pay or EFTPS, or use Form 2210 Schedule AI if your 1099 consulting revenue concentrates heavily in the second half of the year.</p>
        </section>

        <section class="content-section">
          <h2>IRS Form 1040-ES Payment Calendar &amp; Cumulative Targets</h2>
          <p>Notice that IRS quarterly payment periods are unequal in length (two, three, and four months). Whenever a due date lands on a weekend or federal holiday, the legal deadline shifts to the next business day.</p>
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
          <p>Each cumulative checkpoint counts both W-2 withholding credited up to that date and timely Form 1040-ES vouchers. Sending extra money in Q3 or Q4 stops daily interest from compounding further on an earlier shortfall, though it does not erase interest already accrued between Q1 and Q3.</p>
        </section>

        <section class="content-section">
          <h2>Worked 2026 Safe Harbor Scenarios: 90% Current-Year vs. 100% / 110% Prior-Year</h2>
          <p>Under IRC Section 6654, taxpayers only need to satisfy the smaller of the current-year 90% test or the applicable prior-year Safe Harbor percentage. Compare three common 1099 income trajectories below:</p>
          <div tabindex="0" role="region" aria-label="2026 Safe Harbor Dollar Scenarios" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Income Scenario (Prior AGI)</th>
                  <th>Prior-Year Tax (100% / 110% Rule)</th>
                  <th>Current Projected Tax (90% Rule)</th>
                  <th>Minimum Penalty-Free Target</th>
                  <th>Cash-Flow Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Case A · Growth Year (Prior AGI $110,000)</th>
                  <td>$18,000 ($18,000 at 100%)</td>
                  <td>$28,000 ($25,200 at 90%)</td>
                  <td>$18,000 ($4,500 / qtr)</td>
                  <td>Defers $7,200 until April 15</td>
                </tr>
                <tr>
                  <th>Case B · Growth Year (Prior AGI $185,000)</th>
                  <td>$36,000 ($39,600 at 110%)</td>
                  <td>$52,000 ($46,800 at 90%)</td>
                  <td>$39,600 ($9,900 / qtr)</td>
                  <td>Defers $7,200 until April 15</td>
                </tr>
                <tr>
                  <th>Case C · Income Drop Year (Prior AGI $185,000)</th>
                  <td>$36,000 ($39,600 at 110%)</td>
                  <td>$26,000 ($23,400 at 90%)</td>
                  <td>$23,400 ($5,850 / qtr)</td>
                  <td>Avoids $16,200 overpayment</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Remember that Safe Harbor only protects against Form 2210 underpayment penalties—never tax owed. In Case A and Case B, you still owe the remaining balance ($10,000 in Case A, $12,400 in Case B) on April 15, so keep that delta parked in a dedicated savings reserve rather than spending it.</p>
        </section>

        <section class="content-section">
          <h2>Form 2210 Underpayment Interest, Schedule AI &amp; State Voucher Divergences</h2>
          <p>When quarterly installments fall short, the IRS assesses a variable quarterly underpayment interest rate (the federal short-term rate plus 3 percentage points, compounded daily) on Form 2210. Because the IRS assumes income arrived evenly across all four periods by default, missing April 15 triggers interest even if your consulting contract did not begin until September—unless you file Form 2210 Schedule AI (Annualized Income Installment Method) to calculate exact cumulative tax earned through March 31, May 31, August 31, and December 31.</p>
          <p>State tax agencies impose separate estimated tax calendars and non-uniform percentages. California Franchise Tax Board Form 540-ES requires 30% in Q1, 40% in Q2, 0% in Q3, and 30% in Q4 (and strips the prior-year Safe Harbor entirely once California AGI tops $1 million). New York Form IT-2105 uses four 25% dates matching federal quarters, while flat-tax states like Illinois adjust thresholds independently—always verify state vouchers alongside federal 1040-ES.</p>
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
          <details>
            <summary>Q4. Does meeting the federal Form 1040-ES Safe Harbor protect me from state underpayment penalties?</summary>
            <p>No. State revenue agencies run separate underpayment calculations, AGI surtaxes, and installment percentages (such as California's 30%/40%/0%/30% Form 540-ES schedule), so check state safe harbor thresholds independently.</p>
          </details>
          <details>
            <summary>Q5. Can I skip the January 15 Q4 Form 1040-ES payment by filing early?</summary>
            <p>Yes. Under IRS rules, if you file your final Form 1040 return and pay 100% of the remaining tax due on or before January 31 (or the next business day), no Q4 estimated installment is required on January 15.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Calculators &amp; Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Get an instant quarterly Form 1040-ES reserve figure for your combined income.</p>
            </a>
            <a href="/en-us/guides/w4-extra-withholding-vs-1040es/" class="mesh-card">
              <div class="mesh-card-title">Form W-4 Line 4(c) vs. 1040-ES</div>
              <p class="mesh-card-desc">Use W-2 paycheck withholding to cure missed Q1/Q2 deadlines retroactively.</p>
            </a>
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 OASDI $184,500 Cap Guide</div>
              <p class="mesh-card-desc">See how high W-2 salaries shrink your required 1099 SE tax reserve.</p>
            </a>
            <a href="/en-us/guides/schedule-c-deductions-1099/" class="mesh-card">
              <div class="mesh-card-title">Schedule C &amp; SEHI Deductions</div>
              <p class="mesh-card-desc">Lower quarterly liabilities by separating business overhead from Schedule 1.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Bake quarterly tax reserves directly into your hourly consulting quote.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Browse every 2026 IRS Rev. Proc. 2025-32 guide in the archive.</p>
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
  },
  {
    route: "/en-us/guides/qbi-20-deduction-w2-1099/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    updatedAt: "2026-11-16",
    title: "2026 QBI 20% Deduction Guide for W-2 + 1099 Earners | PayTaxHub",
    description:
      "How IRC Section 199A cuts federal tax by 20% on 1099-NEC profits, why W-2 wages trigger phase-outs above $201,775, and how SSTB rules apply.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "2026 QBI 20% Deduction Guide for W-2 + 1099 Earners",
            "datePublished": "2026-11-16",
            "dateModified": "2026-11-16",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/qbi-20-deduction-w2-1099/"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "QBI 20% Deduction", "item": "https://paytaxhub.com/en-us/guides/qbi-20-deduction-w2-1099/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Does the 20% QBI deduction apply to my W-2 salary or only my 1099 profit?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "QBI applies strictly to qualified net business income from your 1099-NEC Schedule C sole proprietorship or pass-through entity, never to W-2 employee wages. However, your W-2 salary counts toward total taxable income when testing whether you hit the 2026 phase-out thresholds."
                }
              },
              {
                "@type": "Question",
                "name": "What are the 2026 QBI phase-out thresholds for Single and Joint filers?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "In 2026, the QBI phase-in range begins at $201,775 of taxable income for Single filers ($201,750 HoH), phasing out completely at $276,775, and $403,500 for Married Filing Jointly (phasing out completely at $553,500)."
                }
              },
              {
                "@type": "Question",
                "name": "Does the QBI deduction reduce 15.3% self-employment tax?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Section 199A is purely an income tax deduction taken on Form 1040 after Adjusted Gross Income. Schedule SE payroll taxes are still calculated on full Schedule C net profit times 0.9235."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>QBI 20% Deduction</span></nav>
      <section class="hero-section">
        <span class="badge-pill">IRC §199A · Form 8995 · 2026 Phase-Out Rules</span>
        <h1>2026 QBI 20% Deduction Guide for W-2 &amp; 1099 Side Earners</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified November 19, 2026</p>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>Under Internal Revenue Code Section 199A, sole proprietors and 1099-NEC contractors can deduct up to 20% of qualified business income from federal taxable income—even when claiming the standard deduction. For hybrid W-2 employees in 2026, your day-job wages determine whether you stay below the $201,775 Single ($403,500 Joint) threshold or lose the deduction inside the Specified Service Trade or Business (SSTB) phase-out.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>How to Check Your Section 199A Eligibility in Three Steps</h2>
          <p>Before multiplying Schedule C profit by 20%, remember that IRS Form 8995 reduces qualified profit by the deductible half of self-employment tax and any solo retirement contributions first.</p>
          <p>Step 1 · Compute Adjusted QBI: Take net Schedule C profit, subtract half of your Schedule SE tax, and subtract any Solo 401(k) employer contribution or self-employed health insurance deduction tied to that business.</p>
          <p>Step 2 · Measure Total Taxable Income: Add your W-2 Box 1 wages and adjusted 1099 profit, then subtract your 2026 standard deduction ($16,100 Single or $32,200 Married Filing Jointly) before taking QBI.</p>
          <p>Step 3 · Apply SSTB Phase-Out Rules: Below $201,775 (Single) or $403,500 (MFJ), every consulting, software, design, or medical freelancer receives the full 20% write-off. Inside the $75,000 Single ($150,000 MFJ) phase-out span, SSTB deductions shrink proportionally until hitting zero.</p>
        </section>

        <section class="content-section">
          <h2>How Rising W-2 Income Alters QBI on $40,000 Net 1099 Profit</h2>
          <p>Notice the subtle interaction between the $184,500 Social Security cap and the $201,775 QBI cliff for a Single consultant earning $40,000 net 1099 profit (assuming 5% state tax and SSTB status):</p>
          <div tabindex="0" role="region" aria-label="2026 QBI Phase-Out Worked Examples" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Primary W-2 Salary</th>
                  <th>1099 SE Tax</th>
                  <th>QBI 20% Deduction</th>
                  <th>Incremental Federal Tax</th>
                  <th>Effective 1099 Tax Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>$80,000</th>
                  <td>$5,652</td>
                  <td>$7,435</td>
                  <td>$6,543</td>
                  <td>35.1%</td>
                </tr>
                <tr>
                  <th>$180,000</th>
                  <td>$1,781</td>
                  <td>$7,700</td>
                  <td>$7,556</td>
                  <td>28.2%</td>
                </tr>
                <tr>
                  <th>$210,000</th>
                  <td>$1,403</td>
                  <td>$4,568</td>
                  <td>$10,537</td>
                  <td>34.8%</td>
                </tr>
                <tr>
                  <th>$260,000</th>
                  <td>$1,403</td>
                  <td>$0 (Phased Out)</td>
                  <td>$13,443</td>
                  <td>42.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>At $180,000 in W-2 wages, the $184,500 OASDI wage cap slashes self-employment tax to $1,781 while taxable income before QBI ($203,085) barely grazes the $201,775 ceiling, leaving a $7,700 QBI deduction and a 28.2% effective rate on the side business. Once W-2 salary hits $260,000, taxable income exceeds the $276,775 SSTB cutoff, erasing the QBI shield completely and pushing the side-hustle effective burden to 42.0%.</p>
        </section>

        <section class="content-section">
          <h2>SSTB Classifications &amp; Planning Levers Near the Threshold</h2>
          <p>The IRS defines a Specified Service Trade or Business under IRC Section 199A(d)(2) as fields where the principal asset is the reputation or skill of its owners—covering software consulting, freelance writing, accounting, legal services, financial advisory, healthcare, and athletics. Architecture and engineering firms are explicitly excluded from the SSTB restriction, though non-SSTB businesses above the threshold still face separate W-2 wage and qualified property (UBIA) caps on Form 8995-A.</p>
          <p>If your combined W-2 and 1099 taxable income lands inside the $201,775 to $276,775 Single zone ($403,500 to $553,500 Joint), every dollar contributed to a pre-tax employer 401(k), Health Savings Account (HSA), or Solo 401(k) performs double duty: it lowers ordinary marginal tax at 32% or 35% and simultaneously restores lost QBI deduction room.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Which IRS form do I file to claim the 20% QBI deduction?</summary>
            <p>Filers below $201,775 Single ($403,500 MFJ) use the streamlined Form 8995, which takes less than ten lines. Filers inside or above the phase-out range must complete the longer Form 8995-A.</p>
          </details>
          <details>
            <summary>Q2. Can a 401(k) contribution bring me back under the QBI phase-out threshold?</summary>
            <p>Yes. Pre-tax 401(k) elective deferrals reduce W-2 Box 1 wages, and HSA or Solo 401(k) contributions reduce Adjusted Gross Income, directly pulling taxable income back down toward full 20% QBI eligibility.</p>
          </details>
          <details>
            <summary>Q3. What is the 20% taxable income cap on QBI?</summary>
            <p>Your QBI deduction can never exceed 20% of total taxable income minus net capital gains. If your W-2 job generates little income and your standard deduction shelters most of your profit, the cap limits QBI to 20% of actual taxable income.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Tools &amp; Strategy Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Test your exact W-2 salary and 1099 profit to see live QBI phase-out math.</p>
            </a>
            <a href="/en-us/guides/w2-1099-social-security-cap/" class="mesh-card">
              <div class="mesh-card-title">2026 OASDI $184,500 Cap Guide</div>
              <p class="mesh-card-desc">See how high W-2 salaries eliminate 12.4% Social Security tax on 1099 earnings.</p>
            </a>
            <a href="/en-us/guides/schedule-c-deductions-1099/" class="mesh-card">
              <div class="mesh-card-title">Schedule C &amp; SEHI Deductions</div>
              <p class="mesh-card-desc">Verify how business expenses interact with QBI and self-employment tax.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Browse every 2026 W-2 and 1099 reference article in the archive.</p>
            </a>
          </div>
        </section>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Guide Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Summary</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>

        <aside class="disclaimer-box">
          Legal Disclaimer · Statutory parameters follow <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" target="_blank" rel="noopener noreferrer">IRS IRC Section 199A</a> and Form 8995 instructions for 2026 educational estimation only. Confirm SSTB classification and retirement deferral limits with a licensed CPA.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/schedule-c-deductions-1099/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    updatedAt: "2026-11-25",
    title: "2026 Schedule C Deductions List for 1099 Contractors & SEHI Guide",
    description:
      "2026 IRS Schedule C line-by-line 1099 tax deduction list (including Line 22 supplies, software, and home office) vs. Schedule 1 SEHI rules.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "2026 Schedule C Deductions List for 1099 Contractors & SEHI Guide",
            "datePublished": "2026-11-16",
            "dateModified": "2026-11-25",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/schedule-c-deductions-1099/"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "Schedule C Deductions", "item": "https://paytaxhub.com/en-us/guides/schedule-c-deductions-1099/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Can I take the Schedule C home office deduction if I also have a W-2 job?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, provided a specific area of your home is used exclusively and regularly as the principal place of business for your 1099-NEC freelance activity. You cannot use a spare desk for both your W-2 remote work and your 1099 side business and still meet the exclusive-use test."
                }
              },
              {
                "@type": "Question",
                "name": "Does the Self-Employed Health Insurance deduction reduce 15.3% SE tax?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Self-Employed Health Insurance premiums are deducted on Schedule 1 Line 17 as an adjustment to Adjusted Gross Income, so they save federal income tax (and often state tax) but do not lower Schedule C net profit or Schedule SE payroll tax."
                }
              },
              {
                "@type": "Question",
                "name": "Can I deduct health insurance premiums if I am eligible for my W-2 employer plan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Under IRC Section 162(l), you cannot claim the Self-Employed Health Insurance deduction for any month in which you were eligible to participate in a subsidized health plan maintained by your employer or your spouse's employer."
                }
              },
              {
                "@type": "Question",
                "name": "What goes on Schedule C Line 22 (Supplies) vs. Line 18 (Office Expense)?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Schedule C Line 18 covers administrative office items such as printer paper, postage, stationery, and day-to-day office consumables. Line 22 covers trade-specific materials, clinical or technical tools under the $2,500 de minimis safe harbor, and supplies consumed directly in delivering 1099 client services."
                }
              },
              {
                "@type": "Question",
                "name": "What 1099 business expenses can physicians, clinicians, and licensed consultants deduct?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Independent 1099 physicians and licensed consultants may deduct malpractice or E&O liability insurance (Line 15), state medical or professional board renewal fees (Line 23/27a), Continuing Medical Education (CME) courses tied to maintaining active skills, clinical supplies (Line 22), and business travel between locum tenens or client sites."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>Schedule C Deductions</span></nav>
      <section class="hero-section">
        <span class="badge-pill">IRS Schedule C · Form 8829 · Schedule 1 Adjustments</span>
        <h1>2026 Schedule C Deductions List for 1099 Contractors &amp; SEHI Guide</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified November 25, 2026</p>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>Every ordinary and necessary dollar deducted on IRS Schedule C lowers net business profit directly—meaning it simultaneously trims 15.3% Schedule SE payroll tax, federal marginal income tax, and state tax. Above-the-line Schedule 1 adjustments such as Self-Employed Health Insurance (SEHI) and Solo 401(k) contributions reduce income tax only, and SEHI is disallowed for months you have access to a W-2 employer health plan.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>Three Rules for Separating Schedule C Costs from Schedule 1 Write-Offs</h2>
          <p>Many first-time 1099 contractors lump every tax deduction into a single expense number, overstating self-employment tax savings while missing employer-plan eligibility traps.</p>
          <p>Step 1 · Isolate Direct Schedule C Overhead: Software subscriptions, client travel, subcontractors, professional insurance, dedicated laptops, and eligible home office expenses belong on Schedule C Part II and reduce both SE tax and income tax.</p>
          <p>Step 2 · Separate Schedule 1 Personal Adjustments: Half of SE tax, Solo 401(k) contributions, and Self-Employed Health Insurance (if you are full-time 1099 without W-2 coverage eligibility) sit on Schedule 1 and lower income tax only.</p>
          <p>Step 3 · Prorate Mixed-Use Assets Honestly: Cell phones, home internet, and personal vehicles used partly for 1099 client work must be split by documented business-use percentage or mileage logs.</p>
        </section>

        <section class="content-section">
          <h2>2026 IRS Schedule C Part II Line-by-Line 1099 Deduction List</h2>
          <p>Understanding which Schedule C line item matches each receipt prevents misclassifying deductible business supplies, equipment, and professional credential costs for 1099 consultants, creatives, and locum tenens clinicians.</p>
          <div tabindex="0" role="region" aria-label="IRS Schedule C Part II Line-by-Line Deduction Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Schedule C Line</th>
                  <th>IRS Expense Category</th>
                  <th>Common 1099 Contractor &amp; Clinician Examples</th>
                  <th>Key Substantiation Rule</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Line 8</th>
                  <td>Advertising</td>
                  <td>Portfolio site domains, LinkedIn ads, client proposal design, directory listings</td>
                  <td>Must promote the 1099 trade, not W-2 job hunting</td>
                </tr>
                <tr>
                  <th>Line 9</th>
                  <td>Car &amp; Truck Expenses</td>
                  <td>Client-site travel, coworking trips, or travel between locum clinics</td>
                  <td>Keep dated mileage logs; commuting from home is excluded unless home is principal office</td>
                </tr>
                <tr>
                  <th>Line 13</th>
                  <td>Depreciation / Section 179</td>
                  <td>Laptops, studio gear, or medical diagnostic devices above $2,500 per item</td>
                  <td>Items up to $2,500 per invoice may be expensed directly under de minimis safe harbor</td>
                </tr>
                <tr>
                  <th>Line 15</th>
                  <td>Insurance (Other than Health)</td>
                  <td>Malpractice insurance, Errors &amp; Omissions (E&amp;O), cyber and general liability</td>
                  <td>Health insurance belongs on Schedule 1 Line 17, never Schedule C Line 15</td>
                </tr>
                <tr>
                  <th>Line 17</th>
                  <td>Legal &amp; Professional Services</td>
                  <td>CPA return prep (business portion), contract review attorney, bookkeeping fees</td>
                  <td>Prorate personal vs. Schedule C share on CPA invoices</td>
                </tr>
                <tr>
                  <th>Line 18</th>
                  <td>Office Expense</td>
                  <td>Printer ink, paper, postage, shipping, routine administrative stationery</td>
                  <td>Reserve for administrative items; avoid dumping trade gear here</td>
                </tr>
                <tr>
                  <th>Line 22</th>
                  <td>Supplies</td>
                  <td>Trade consumables, clinical/lab supplies, small tools under $2,500 safe harbor</td>
                  <td>Must be consumed within the tax year or qualify under tangible property safe harbor</td>
                </tr>
                <tr>
                  <th>Line 24a / 24b</th>
                  <td>Travel &amp; Deductible Meals</td>
                  <td>Out-of-town client flights, hotels (100%), and documented business meals (50%)</td>
                  <td>Record business purpose, attendee names, and dates for every Line 24b meal</td>
                </tr>
                <tr>
                  <th>Line 25</th>
                  <td>Utilities</td>
                  <td>Dedicated business phone line or business share of internet service</td>
                  <td>Personal home utility portions only qualify via Form 8829 home office</td>
                </tr>
                <tr>
                  <th>Line 27a</th>
                  <td>Other Expenses</td>
                  <td>SaaS tools, CME / continuing education, state licensing fees, cloud hosting</td>
                  <td>Continuing education must maintain or improve skills in your current 1099 field</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>For 1099 physicians, locum tenens clinicians, and licensed specialists, separating Line 15 (malpractice coverage), Line 22 (clinical supplies and small instruments), and Line 27a (board renewals, DEA registrations, and CME tuition) keeps audit trails transparent. Similarly, distinguishing Line 22 trade supplies from Line 18 routine office consumables ensures large technical or clinical purchases are properly backed by invoices under the $2,500 de minimis safe harbor election.</p>
        </section>

        <section class="content-section">
          <h2>Dollar Impact of Schedule C Expenses ($90,000 W-2 + $50,000 Gross 1099)</h2>
          <p>For a Single filer earning $90,000 in W-2 wages plus $50,000 in gross 1099-NEC consulting receipts (5% state tax, 22%–24% federal marginal bracket), watch how verified Schedule C expenses change the entire tax stack:</p>
          <div tabindex="0" role="region" aria-label="Schedule C Expense Impact Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Schedule C Expenses</th>
                  <th>Net 1099 Profit</th>
                  <th>15.3% Schedule SE Tax</th>
                  <th>Incremental Federal + State</th>
                  <th>Total 1099 Tax Bill</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>$0 Expenses</th>
                  <td>$50,000</td>
                  <td>$7,065</td>
                  <td>$10,609</td>
                  <td>$17,674</td>
                </tr>
                <tr>
                  <th>$8,000 Expenses</th>
                  <td>$42,000</td>
                  <td>$5,935</td>
                  <td>$8,822</td>
                  <td>$14,757</td>
                </tr>
                <tr>
                  <th>$15,000 Expenses</th>
                  <td>$35,000</td>
                  <td>$4,945</td>
                  <td>$7,351</td>
                  <td>$12,296</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Documenting $8,000 in legitimate Schedule C expenses cuts total tax on that side business from $17,674 down to $14,757—a $2,917 tax reduction, meaning each $1 of valid Schedule C write-off shields roughly 36.5 cents in combined federal, payroll, and state taxes.</p>
        </section>

        <section class="content-section">
          <h2>Common 1099 Deduction Traps for Hybrid W-2 Employees</h2>
          <p>The strictest audit trigger for side-hustle filers is the Schedule C home office deduction (Form 8829 or the $5-per-square-foot simplified method up to 300 sq ft / $1,500). Under IRC Section 280A, the workspace must be used exclusively for your trade or business. If you work remotely three days a week for your W-2 employer from the same spare-bedroom desk you use for Saturday 1099 clients, that room fails the exclusive-use test.</p>
          <p>Similarly, full-time 1099 contractors switching away from W-2 employment should remember that ACA marketplace, dental, and long-term care premiums qualify for the Schedule 1 SEHI write-off only during calendar months when neither you nor your spouse could enroll in an employer-subsidized group plan.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Should I use the simplified $1,500 home office option or Form 8829 actual expenses?</summary>
            <p>The simplified method ($5 per square foot, max 300 sq ft) avoids depreciation recapture when selling your home, whereas Form 8829 actual expenses (mortgage interest, rent, utilities, repairs prorated by square footage) often yields a larger write-off in high-rent cities.</p>
          </details>
          <details>
            <summary>Q2. Can I expense a new laptop in one year instead of depreciating it over five years?</summary>
            <p>Yes. Under the de minimis safe harbor election (up to $2,500 per item with an invoice) or Section 179 expensing, qualifying business equipment can generally be deducted in the year placed in service, prorated by business-use percentage.</p>
          </details>
          <details>
            <summary>Q3. Can I claim standard deductions AND Schedule C business expenses together?</summary>
            <p>Yes. Schedule C business write-offs happen before Adjusted Gross Income, so you keep 100% of your 2026 standard deduction ($16,100 Single or $32,200 MFJ) on Form 1040.</p>
          </details>
          <details>
            <summary>Q4. What goes on Schedule C Line 22 (Supplies) vs. Line 18 (Office Expense)?</summary>
            <p>Schedule C Line 18 covers administrative office items such as printer paper, postage, stationery, and day-to-day office consumables. Line 22 covers trade-specific materials, clinical or technical tools under the $2,500 de minimis safe harbor, and supplies consumed directly in delivering 1099 client services.</p>
          </details>
          <details>
            <summary>Q5. What 1099 business expenses can physicians, clinicians, and licensed consultants deduct?</summary>
            <p>Independent 1099 physicians and licensed consultants may deduct malpractice or E&amp;O liability insurance (Line 15), state medical or professional board renewal fees (Line 23/27a), Continuing Medical Education (CME) courses tied to maintaining active skills, clinical supplies (Line 22), and business travel between locum tenens or client sites.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Calculators &amp; Tax Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Test how Schedule C deductions affect SE tax, QBI, and quarterly reserves.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Factor health insurance and business overhead into your hourly contractor quote.</p>
            </a>
            <a href="/en-us/guides/qbi-20-deduction-w2-1099/" class="mesh-card">
              <div class="mesh-card-title">2026 QBI 20% Deduction Guide</div>
              <p class="mesh-card-desc">Understand how net Schedule C profit feeds into IRC Section 199A calculations.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Browse the complete library of 2026 US contractor and side-hustle guides.</p>
            </a>
          </div>
        </section>

        <aside class="disclaimer-box">
          Legal Disclaimer · Based on <a href="https://www.irs.gov/forms-pubs/about-schedule-c-form-1040" target="_blank" rel="noopener noreferrer">IRS Schedule C</a> and Publication 535/587 rules for 2026 educational reference only. Keep contemporaneous receipts and mileage logs; confirm deductions with a CPA.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/w4-extra-withholding-vs-1040es/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    updatedAt: "2026-12-22",
    title: "W-4 Line 4(c) vs. 1040-ES (2026–2027): Avoid Form 2210 Penalties",
    description:
      "Compare W-4 Line 4(c) extra withholding vs. Form 1040-ES quarterly payments for W-2 + 1099 earners. Exact biweekly paycheck math & 2026–2027 Safe Harbor rules.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "W-4 Line 4(c) vs. 1040-ES (2026–2027): Avoid Form 2210 Penalties",
            "datePublished": "2026-11-16",
            "dateModified": "2026-12-22",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/w4-extra-withholding-vs-1040es/"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "Form W-4 vs 1040-ES", "item": "https://paytaxhub.com/en-us/guides/w4-extra-withholding-vs-1040es/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Will my W-2 employer see my 1099 side income if I raise Form W-4 Line 4(c)?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Form W-4 Line 4(c) only asks payroll to withhold an extra dollar amount per paycheck without stating why—employees routinely enter Line 4(c) amounts for investment dividends, spousal income, or bonuses."
                }
              },
              {
                "@type": "Question",
                "name": "Can Form W-4 extra withholding erase a missed April or June 1040-ES deadline?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Under IRC Section 6654(g), federal income tax withheld from W-2 wages is deemed paid equally across all four quarterly due dates unless you elect otherwise, retroactively curing earlier quarterly shortfalls."
                }
              },
              {
                "@type": "Question",
                "name": "Does Form W-4 Line 4(c) also cover state income taxes on 1099 profits?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Federal Form W-4 covers only IRS federal income and self-employment taxes. You must submit your state's separate withholding certificate (such as California DE 4 or New York IT-2104) or send state estimated vouchers."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>Form W-4 vs 1040-ES</span></nav>
      <section class="hero-section">
        <span class="badge-pill">IRS Form W-4 Line 4(c) · IRC §6654(g) · Cash-Flow Comparison</span>
        <h1>W-4 vs. 1040-ES (2026): Using Paycheck Withholding Instead of Quarterly Payments</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified December 7, 2026</p>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>If you hold a W-2 job alongside 1099-NEC freelance work, increasing Form W-4 Line 4(c) extra paycheck withholding covers both federal income tax and 15.3% self-employment tax automatically without filing quarterly Form 1040-ES vouchers. Better yet, the IRS treats W-2 withholding as paid evenly across all four quarters—even if raised in October—making it a legal Safe Harbor rescue tool when late-year consulting income spikes.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>How to Route 1099 Taxes Through Your W-2 Paycheck Without Overpaying</h2>
          <p>Because payroll software deducts Line 4(c) evenly on every remaining pay period, dividing your annual shortfall by total paychecks keeps your budget predictable.</p>
          <p>Step 1 · Project Annual Federal 1099 Tax: Run our W-2 + 1099 simulator and add Incremental Federal Income Tax plus Total Self-Employment Tax (ignoring state tax, which requires its own state withholding form).</p>
          <p>Step 2 · Divide by Remaining Pay Periods: On a default scenario ($95,000 W-2 and $30,000 net 1099 profit, Single), extra federal liability totals $9,145 ($4,238 SE tax plus $4,907 federal income tax)—equal to $352 per paycheck across 26 biweekly paydays.</p>
          <p>Step 3 · Update HR Payroll Portal &amp; State Form: Enter $352 on Federal Form W-4 Line 4(c), then separately adjust your state withholding certificate or pay quarterly state vouchers for the $1,394 state balance.</p>
        </section>

        <section class="content-section">
          <h2>Side-by-Side Comparison: Form W-4 Line 4(c) vs. Form 1040-ES</h2>
          <div tabindex="0" role="region" aria-label="W-4 Line 4c versus Form 1040-ES Comparison" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Comparison Factor</th>
                  <th>Form W-4 Line 4(c) Withholding</th>
                  <th>Form 1040-ES Quarterly Payments</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>IRS Timing Credit (IRC §6654(g))</th>
                  <td>Deemed paid 25% per quarter regardless of actual paycheck date</td>
                  <td>Credited strictly on the exact payment date; late Q1/Q2 triggers interest</td>
                </tr>
                <tr>
                  <th>Late-Year Freelance Windfall</th>
                  <td>Can catch up in Nov–Dec with zero Form 2210 Schedule AI paperwork</td>
                  <td>Requires Schedule AI annualization or triggers underpayment interest</td>
                </tr>
                <tr>
                  <th>Variable / Seasonal 1099 Revenue</th>
                  <td>Static per paycheck until you submit a new W-4 to HR</td>
                  <td>Pay only on cash actually received each quarter</td>
                </tr>
                <tr>
                  <th>Employer Visibility</th>
                  <td>HR sees dollar amount only, never the reason or 1099 source</td>
                  <td>100% separate from employer payroll</td>
                </tr>
                <tr>
                  <th>State Income Tax Coverage</th>
                  <td>Does not cover state taxes (requires separate state W-4 form)</td>
                  <td>Paired easily with state portals (e.g., CA FTB, NY DTF)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>For salaried workers earning predictable monthly side-retainers, W-4 Line 4(c) removes four annual payment chores and eliminates Form 2210 timing mistakes. For contractors whose consulting income swings wildly from zero in spring to $40,000 in autumn, holding cash in a high-yield savings account and sending targeted 1040-ES payments keeps more working capital in your hands until needed.</p>
        </section>

        <section class="content-section">
          <h2>When Mixing Both Methods Makes the Most Sense</h2>
          <p>High-earning households often combine both mechanisms: set W-4 Line 4(c) just high enough to guarantee the prior-year Safe Harbor (100% of last year's Form 1040 Line 24 tax, or 110% if prior-year AGI exceeded $150,000), and park any tax owed on surplus current-year 1099 growth inside a dedicated Treasury bill or money market reserve until April 15. That guarantees zero underpayment penalties while earning interest on the balance until filing day.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. Can I switch Form W-4 Line 4(c) back to $0 in January?</summary>
            <p>Yes. Most corporate HR portals process Form W-4 updates within one to two payroll cycles, so you can adjust extra withholding upward in Q4 and reset it to $0 at the start of the new year.</p>
          </details>
          <details>
            <summary>Q2. Does W-4 extra withholding count toward my OASDI Social Security cap?</summary>
            <p>No. Line 4(c) adds federal income tax withholding (Box 2 on Form W-2), which offsets your total Form 1040 liability including Schedule SE tax, without changing Box 3 Social Security wages.</p>
          </details>
          <details>
            <summary>Q3. What happens if I leave my W-2 job mid-year?</summary>
            <p>Once W-2 paychecks stop, you must switch to Form 1040-ES estimated payments for remaining quarters unless another employer or spousal W-2 withholding picks up the difference.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Calculators &amp; Tax Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Find your exact annual federal 1099 shortfall to divide across paychecks.</p>
            </a>
            <a href="/en-us/guides/quarterly-1040es-safe-harbor/" class="mesh-card">
              <div class="mesh-card-title">Form 1040-ES Safe Harbor Rules</div>
              <p class="mesh-card-desc">Check the 90% current-year vs 100%/110% prior-year protection targets.</p>
            </a>
            <a href="/en-us/guides/state-tax-1099-comparison/" class="mesh-card">
              <div class="mesh-card-title">State Tax 1099 Comparison</div>
              <p class="mesh-card-desc">Estimate separate state withholding or quarterly vouchers across TX, CA, NY, and IL.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Return to the 2026 IRS primary-source guide index.</p>
            </a>
          </div>
        </section>

        <div class="viral-loop-bar">
          <button type="button" id="copyShareBtn" class="btn-secondary">🔗 Copy Guide Link</button>
          <button type="button" id="copyMarkdownBtn" class="btn-secondary">📋 Copy Markdown Summary</button>
        </div>
        <div id="actionFeedback" class="feedback-Banner" aria-live="polite"></div>

        <aside class="disclaimer-box">
          Legal Disclaimer · References <a href="https://www.irs.gov/forms-pubs/about-form-w-4" target="_blank" rel="noopener noreferrer">IRS Form W-4</a> and Form 2210 guidelines for informational planning only. Verify payroll cycle cutoffs with your employer and confirm multi-state obligations with a licensed CPA.
        </aside>
      </article>
    `
  },
  {
    route: "/en-us/guides/state-tax-1099-comparison/",
    lang: "en-US",
    silo: "en-us",
    kind: "guide",
    updatedAt: "2026-12-29",
    title: "2026–2027 1099 State Tax Comparison: TX vs. CA vs. NY Take-Home",
    description:
      "Compare exact 1099 net take-home in TX, FL, WA (0% tax) vs. CA, NY, IL & MA. Includes 15.3% SE tax math, QBI conformity, and 2026–2027 quarterly impact.",
    jsonLd: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "headline": "2026–2027 1099 State Tax Comparison: TX vs. CA vs. NY Take-Home",
            "datePublished": "2026-11-16",
            "dateModified": "2026-12-29",
            "author": { "@type": "Person", "name": "Youngmu Yu", "jobTitle": "Founder & Tax Engine Maintainer", "url": "https://paytaxhub.com/about.html", "sameAs": ["https://github.com/bbu99054-a11y/paytaxhub"] },
            "publisher": { "@type": "Organization", "name": "PayTaxHub", "url": "https://paytaxhub.com/" },
            "mainEntityOfPage": "https://paytaxhub.com/en-us/guides/state-tax-1099-comparison/"
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "US Tax Hub", "item": "https://paytaxhub.com/en-us/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://paytaxhub.com/en-us/guides/" },
              { "@type": "ListItem", "position": 3, "name": "State Tax 1099 Comparison", "item": "https://paytaxhub.com/en-us/guides/state-tax-1099-comparison/" }
            ]
          },
          {
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Do zero-income-tax states like Texas and Florida still charge 15.3% SE tax?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Living in Texas, Florida, Washington, Nevada, or Tennessee eliminates state personal income tax on 1099 profits, but federal income tax and 15.3% Schedule SE Social Security and Medicare taxes still apply identically nationwide."
                }
              },
              {
                "@type": "Question",
                "name": "Do all states follow the federal 20% QBI deduction on state tax returns?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Several high-tax states—including California and New York—decouple from IRC Section 199A, meaning your 1099 profit does not receive the 20% QBI reduction on your state income tax return."
                }
              },
              {
                "@type": "Question",
                "name": "What extra local taxes apply to 1099 freelancers in New York City or Washington?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "New York City residents pay both NY State income tax and NYC local income tax (roughly 3.078% to 3.876%) plus MCTMT self-employment surcharge above statutory net-earnings thresholds, while Washington imposes B&O gross receipts tax on larger service revenues."
                }
              },
              {
                "@type": "Question",
                "name": "Do 1099 contractors in Texas have to file a state income tax return or pay Texas Franchise Tax?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No Texas state personal income tax return exists, and sole proprietors operating without an LLC or corporate charter are exempt from the Texas Franchise Tax. Even single-member LLCs owe $0 Franchise Tax when annualized revenue stays under the statutory Texas Comptroller no-tax-due threshold, though an annual Public Information Report may still be required."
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
      <nav class="breadcrumb-nav" aria-label="Breadcrumb"><a href="/en-us/">US Tax Hub</a> / <a href="/en-us/guides/">Guides</a> / <span>State Tax 1099 Comparison</span></nav>
      <section class="hero-section">
        <span class="badge-pill">2026 State Tax Benchmark · TX / FL / WA vs. IL / MA / NY / CA</span>
        <h1>2026 1099 State Tax Comparison: Texas vs. California vs. New York</h1>
        <p class="article-byline">Reviewed &amp; Verified by <a href="/about.html">Youngmu Yu</a> · Last Verified November 25, 2026</p>
      </section>

      <section class="aeo-summary-box" aria-label="Quick Answer">
        <p>Moving $40,000 of net 1099-NEC side income from California (9.3% marginal state bracket) to a zero-income-tax state such as Texas, Florida, or Washington saves $3,457 per year in state tax—boosting net 1099 take-home from $23,990 to $27,447. However, homeowners must weigh those income tax savings against higher local property taxes, sales taxes, and state gross-receipts rules.</p>
      </section>

      <article class="content-article">
        <section class="content-section step-guide">
          <h2>How to Evaluate Multi-State Net Take-Home in Three Steps</h2>
          <p>State tax headlines rarely tell the full financial story for remote contractors comparing offers or relocations.</p>
          <p>Step 1 · Model Combined Federal + State Stacking: Because states tax 1099 profit on top of your W-2 salary without always granting the federal 20% QBI write-off, high-bracket earners face steep marginal state rates immediately.</p>
          <p>Step 2 · Add Municipal &amp; Entity Surcharges: New York City residents face roughly 3.88% NYC local tax plus MCTMT self-employment levies on higher revenues, while Texas franchises and Washington B&amp;O filings carry gross-receipts thresholds.</p>
          <p>Step 3 · Offset Property &amp; Insurance Differences: Compare annual state income tax savings against effective local property tax rates—for instance, Texas effective property tax averages near 1.4% to 1.6% versus California Prop 13 caps near 0.7% to 1.1% on assessed value.</p>
        </section>

        <section class="content-section">
          <h2>How 1099 Taxes Work in Texas &amp; Other 0% Income Tax States (2026)</h2>
          <p>Texas imposes zero state personal income tax on W-2 salaries or 1099-NEC consulting profits, and unincorporated sole proprietors are completely exempt from the Texas Franchise Tax. Even contractors operating through a single-member LLC owe $0 Texas Franchise Tax below the state's multi-million-dollar no-tax-due threshold (though LLCs must stay current on annual Texas Comptroller filings).</p>
          <p>Zero state income tax does not mean zero 1099 taxes, however. A Single Texas freelancer earning $110,000 in W-2 wages plus $40,000 in net 1099 profit still owes <strong>$12,553</strong> in combined federal income tax and 15.3% Schedule SE tax—requiring roughly <strong>$3,138 per quarter</strong> on IRS Form 1040-ES or matching W-4 Line 4(c) paycheck withholding.</p>
          <div tabindex="0" role="region" aria-label="Renter vs Homeowner Relocation Breakeven Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Housing &amp; Filing Profile ($40,000 Net 1099 Side Income)</th>
                  <th>Texas (0% State Income Tax)</th>
                  <th>California (9.3% Marginal Ref)</th>
                  <th>New York State (6.5% Ref)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Renter (No Property Tax Paid Directly)</th>
                  <td>$0 state income tax / $0 property tax delta</td>
                  <td>+$3,457 extra state 1099 tax vs. TX</td>
                  <td>+$2,416 extra state 1099 tax vs. TX (excl. NYC)</td>
                </tr>
                <tr>
                  <th>Homeowner ($700,000 Market Value Estimate)</th>
                  <td>~$10,500 est. annual property tax (~1.5% ref)</td>
                  <td>~$6,300 est. annual property tax (~0.9% Prop 13 ref)</td>
                  <td>Varies sharply by county ($8,000–$16,000+ range)</td>
                </tr>
                <tr>
                  <th>Net Annual Tax Edge on $40K Side Gig Alone</th>
                  <td>Baseline for renters; property gap offsets ~+$4,200/yr for buyers</td>
                  <td>Better for $700K homeowners if 1099 net is under ~$48,000</td>
                  <td>NYC local 3.88% + MCTMT swings net cash steeply toward TX</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>The breakeven lesson is clear: renters with $40,000+ in 1099 profit capture nearly every dollar of Texas's 0% income tax advantage immediately, whereas homeowners buying a $700,000 property need either higher combined W-2 + 1099 income or lower county property tax assessments for Texas's income tax edge to outpace the property tax gap.</p>
        </section>

        <section class="content-section">
          <h2>2026 Take-Home Comparison: $110,000 W-2 + $40,000 Net 1099 Profit (Single)</h2>
          <p>Holding federal assumptions fixed ($110,000 W-2 salary, $45,000 gross 1099 revenue minus $5,000 Schedule C expenses, $16,100 standard deduction), see how state selection reshapes quarterly reserves and 10-year cumulative net cash:</p>
          <div tabindex="0" role="region" aria-label="2026 US State 1099 Tax Comparison Table" class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>State Preset</th>
                  <th>Est. State Tax on 1099</th>
                  <th>Total 1099 Tax (Fed+SE+State)</th>
                  <th>Quarterly 1040-ES + State</th>
                  <th>Net 1099 Take-Home</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>TX / FL / WA / NV / TN (0%)</th>
                  <td>$0</td>
                  <td>$12,553 (31.4%)</td>
                  <td>$3,138 / qtr</td>
                  <td>$27,447</td>
                </tr>
                <tr>
                  <th>Illinois (4.95% Flat)</th>
                  <td>$1,840</td>
                  <td>$14,393 (36.0%)</td>
                  <td>$3,598 / qtr</td>
                  <td>$25,607</td>
                </tr>
                <tr>
                  <th>Massachusetts (5.00% Flat)</th>
                  <td>$1,859</td>
                  <td>$14,412 (36.0%)</td>
                  <td>$3,603 / qtr</td>
                  <td>$25,588</td>
                </tr>
                <tr>
                  <th>New York State (6.50% Ref)</th>
                  <td>$2,416</td>
                  <td>$14,969 (37.4%)</td>
                  <td>$3,742 / qtr</td>
                  <td>$25,031</td>
                </tr>
                <tr>
                  <th>California (9.30% Ref)</th>
                  <td>$3,457</td>
                  <td>$16,010 (40.0%)</td>
                  <td>$4,003 / qtr</td>
                  <td>$23,990</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Over ten years of identical side consulting, the $3,457 annual gap between California and a 0% income tax state compounds to $34,570 in retained pre-investment cash—even before considering California's 13.3% top bracket above $1 million or New York City's additional municipal tax.</p>
        </section>

        <section class="content-section">
          <h2>Property Tax, QBI Nonconformity &amp; Estimated Voucher Quirks</h2>
          <p>Renters earning high W-2 and 1099 income capture almost 100% of the state income tax savings when relocating to Texas, Florida, or Washington. Homeowners buying a $700,000 residence, however, can easily pay $4,000 to $6,000 more per year in Texas county property taxes than under California Proposition 13, wiping out state income tax savings on a modest $40,000 side gig.</p>
          <p>Watch two state compliance quirks as well: California and New York do not conform to the federal 20% QBI deduction, so your taxable state base stays higher than your federal taxable income, and California Franchise Tax Board Form 540-ES demands 30% in April, 40% in June, 0% in September, and 30% in January rather than four equal 25% payments.</p>
        </section>

        <section class="content-section faq-accordion-section">
          <h2>Frequently Asked Questions</h2>
          <details open>
            <summary>Q1. If I live in Texas but bill a client headquartered in California, do I owe California tax?</summary>
            <p>For independent contractors (unlike W-2 remote employees in "convenience of the employer" states like New York), sole proprietor 1099 revenue is generally sourced where the work is physically performed or where the market benefit occurs—though California's market-based sourcing rules require checking specific thresholds if billing large amounts to California corporate clients.</p>
          </details>
          <details>
            <summary>Q2. Does Washington state tax 1099 consulting revenue at all?</summary>
            <p>Washington has no personal income tax on wages or 1099 profits, though it levies a 7% capital gains tax on high investment gains and a Business &amp; Occupation (B&amp;O) gross receipts tax if business revenue exceeds small-business credit thresholds.</p>
          </details>
          <details>
            <summary>Q3. Can I enter a custom state tax rate in the PayTaxHub US simulator?</summary>
            <p>Yes. Choose Custom State Rate (%) in the State Income Tax Preset dropdown to model exact city surtaxes (such as NYC 3.88% + NY State) or low flat-tax states like Colorado (4.4%) and North Carolina (3.99%).</p>
          </details>
          <details>
            <summary>Q4. Do 1099 contractors in Texas have to file a state income tax return or pay Texas Franchise Tax?</summary>
            <p>No Texas state personal income tax return exists, and sole proprietors operating without an LLC or corporate charter are exempt from the Texas Franchise Tax. Even single-member LLCs owe $0 Franchise Tax when annualized revenue stays under the statutory Texas Comptroller no-tax-due threshold, though an annual Public Information Report may still be required.</p>
          </details>
        </section>

        <section class="content-section">
          <h2>Related US Calculators &amp; Tax Guides</h2>
          <div class="crawl-mesh-grid">
            <a href="/en-us/" class="mesh-card">
              <div class="mesh-card-title">US W-2 + 1099 Tax Simulator</div>
              <p class="mesh-card-desc">Switch between TX, IL, MA, NY, CA, or custom state rates instantaneously.</p>
            </a>
            <a href="/en-us/1099-hourly-rate/" class="mesh-card">
              <div class="mesh-card-title">1099 vs W-2 Hourly Converter</div>
              <p class="mesh-card-desc">Adjust your hourly consulting quote for high-tax vs zero-tax states.</p>
            </a>
            <a href="/en-us/guides/w4-extra-withholding-vs-1040es/" class="mesh-card">
              <div class="mesh-card-title">Form W-4 vs. 1040-ES Guide</div>
              <p class="mesh-card-desc">Remember that Form W-4 Line 4(c) covers federal tax only—not state vouchers.</p>
            </a>
            <a href="/en-us/guides/" class="mesh-card">
              <div class="mesh-card-title">All US Tax Guides</div>
              <p class="mesh-card-desc">Browse all six 2026 US W-2 + 1099 guides in the archive.</p>
            </a>
          </div>
        </section>

        <aside class="disclaimer-box">
          Legal Disclaimer · Federal estimates reference <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> 2026 schedules and <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a> limits; state effective rates are simplified planning benchmarks excluding local city taxes, property taxes, and state-specific nonconformity rules.
        </aside>
      </article>
    `
  }
];
