export const globalRootPage = {
  route: "/",
  lang: "en",
  silo: "global",
  kind: "tool",
  updatedAt: "2026-12-21",
  extraMeta: '<meta name="naver-site-verification" content="aacc8631b7926c86037db5bebb57e091bb89a065" />',
  title: "PayTaxHub · Global Freelance Hourly Rate & Tax Benchmark (2026–2027)",
  description:
    "Free browser-local 2026–2027 freelance rate and take-home tax simulator. Compare US, UK, and South Korea net income with zero server uploads.",
  jsonLd: JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "name": "PayTaxHub Global Freelance Rate & Tax Benchmark Simulator (2026–2027)",
          "url": "https://paytaxhub.com/",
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
              "name": "How does PayTaxHub calculate freelance take-home pay across 2026 and 2027 schedules?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "PayTaxHub runs separate statutory tax engines inside your browser memory for each jurisdiction. Switching between 2027 and 2026 updates IRS brackets and the SSA OASDI wage cap ($192,300 for 2027 under Rev. Proc. 2026-35 vs. $184,500 for 2026), HMRC 2026/27 Income Tax and Class 4 NIC bands, and South Korea's Income Tax Act brackets plus NHIS and long-term care rates (13.90% in 2027 vs. 13.14% in 2026)."
              }
            },
            {
              "@type": "Question",
              "name": "Is any financial or income data uploaded to PayTaxHub servers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. PayTaxHub operates with zero backend databases, zero login walls, and zero server transmission of your entered hourly rates, salaries, or business expenses."
              }
            },
            {
              "@type": "Question",
              "name": "Why should independent contractors convert hourly billing into annual net profit before choosing a tax jurisdiction?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Headline income tax rates omit self-employment payroll surcharges, health insurance assessments, and deductible business expense ratios. A $75 hourly rate across 1,680 billable hours yields different net hourly take-home pay depending on social contribution ceilings and deductible expenses."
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
      <span class="badge-pill">2026–2027 Multi-Jurisdiction Tax Engines · 100% Browser Local Math</span>
      <h1>Global Freelance Hourly Rate &amp; Cross-Country Tax Benchmark</h1>
    </section>

    <section class="aeo-summary-box" aria-label="Executive Summary">
      <p>Independent contractors and remote consultants often misprice international retainers because headline income tax tables exclude payroll surcharges, deductible expense allowances, and unbilled vacation weeks. Toggle between 2027 statutory updates (IRS Rev. Proc. 2026-35, SSA $192,300 cap, Korea 13.90% LTC) and 2026 filing schedules locally in your browser to benchmark annual net take-home pay across the US, UK, and South Korea.</p>
    </section>

    <section class="simulator-grid" aria-label="Global Rate and Tax Simulator">
      <div class="panel-card">
        <h2 class="panel-title">1. Billing Rate, Tax Year &amp; Jurisdiction</h2>

        <div class="year-toggle-bar" id="glTaxYearGroup" role="group" aria-label="Select Tax Year">
          <button type="button" class="year-toggle-btn" data-tax-year="2027" aria-pressed="true">2027 Tax Year (Latest)</button>
          <button type="button" class="year-toggle-btn" data-tax-year="2026" aria-pressed="false">2026 Filing Year</button>
        </div>

        <div class="form-group">
          <label for="glHourlyRateInput">Billable Hourly Rate (USD)</label>
          <input type="number" inputmode="numeric" id="glHourlyRateInput" class="input-control tabular-nums" value="75" min="0" max="2500" step="5" placeholder="Enter hourly rate e.g. 75">
          <div class="quick-chips">
            <button type="button" class="chip-btn" data-gl-rate="45">$45/hr</button>
            <button type="button" class="chip-btn" data-gl-rate="75">$75/hr</button>
            <button type="button" class="chip-btn" data-gl-rate="120">$120/hr</button>
            <button type="button" class="chip-btn" data-gl-rate="175">$175/hr</button>
          </div>
          <div class="form-hint">Enter any hourly billing rate between $0 and $2,500 to simulate annual net pay.</div>
        </div>

        <div class="form-group">
          <label for="glHoursWeekInput">Billable Hours per Week</label>
          <input type="number" inputmode="numeric" id="glHoursWeekInput" class="input-control tabular-nums" value="35" min="1" max="80" step="1">
        </div>

        <div class="form-group">
          <label for="glWeeksYearInput">Billable Weeks per Year</label>
          <input type="number" inputmode="numeric" id="glWeeksYearInput" class="input-control tabular-nums" value="48" min="1" max="52" step="1">
        </div>

        <div class="form-group">
          <label for="glExpenseRatioInput">Deductible Business Expense Ratio (%)</label>
          <input type="number" inputmode="numeric" id="glExpenseRatioInput" class="input-control tabular-nums" value="15" min="0" max="80" step="1">
        </div>

        <div class="form-group">
          <label for="glCountrySelect">Primary Tax Benchmark Jurisdiction</label>
          <select id="glCountrySelect" class="select-control">
            <option value="us">United States (Federal + SE Tax + 5% State Ref)</option>
            <option value="uk">United Kingdom (2026/27 Income Tax + Class 4 NIC)</option>
            <option value="kr">South Korea (Global Income Tax + Regional NHIS)</option>
            <option value="custom">Custom Effective Tax Rate (%)</option>
          </select>
        </div>

        <div class="form-group" id="glCustomRateGroup" hidden>
          <label for="glCustomTaxInput">Custom Effective Tax Rate on Net Profit (%)</label>
          <input type="number" inputmode="numeric" id="glCustomTaxInput" class="input-control tabular-nums" value="25" min="0" max="60" step="1">
        </div>

        <div class="action-row">
          <button type="button" id="glCalcBtn" class="btn-primary">Calculate</button>
          <button type="button" id="glResetBtn" class="btn-secondary">Reset</button>
          <button type="button" id="glCsvBtn" class="btn-secondary">Export CSV</button>
        </div>
      </div>

      <div class="panel-card">
        <h2 class="panel-title">2. Annual Take-Home &amp; Cross-Country Comparison</h2>

        <div class="kpi-grid">
          <div class="kpi-box highlight-refund">
            <div class="kpi-label">Estimated Annual Net Take-Home</div>
            <div id="glNetAnnualOut" class="kpi-value tabular-nums">$77,853</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">True Net Hourly Pay</div>
            <div id="glNetHourlyOut" class="kpi-value tabular-nums">$46.34 / hr</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Annual Gross Revenue</div>
            <div id="glGrossAnnualOut" class="kpi-value tabular-nums">$126,000</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Estimated Tax Burden</div>
            <div id="glActiveTaxOut" class="kpi-value tabular-nums">$29,247 (23.2%)</div>
          </div>
        </div>

        <div tabindex="0" role="region" aria-label="Cross-Country Tax Benchmark Table" class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Jurisdiction</th>
                <th>Estimated Tax</th>
                <th>Effective %</th>
                <th>Net Take-Home</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>United States (Ref)</th>
                <td id="glBenchUsTax" class="tabular-nums">$29,247</td>
                <td id="glBenchUsPct" class="tabular-nums">27.3%</td>
                <td id="glBenchUsNet" class="tabular-nums">$77,853</td>
              </tr>
              <tr>
                <th>United Kingdom (Ref)</th>
                <td id="glBenchUkTax" class="tabular-nums">$30,664</td>
                <td id="glBenchUkPct" class="tabular-nums">28.6%</td>
                <td id="glBenchUkNet" class="tabular-nums">$76,436</td>
              </tr>
              <tr>
                <th>South Korea (Ref)</th>
                <td id="glBenchKrTax" class="tabular-nums">$37,460</td>
                <td id="glBenchKrPct" class="tabular-nums">35%</td>
                <td id="glBenchKrNet" class="tabular-nums">$69,640</td>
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
        <h2>3-Step Guide to Benchmarking Remote Freelance Take-Home Pay</h2>
        <p>When transitioning from full-time employment to independent consulting, gross contract invoices often look 30% higher than equivalent employee salaries while net cash flow ends up tighter. Using this three-step workflow reveals how unbilled administrative hours and self-employment contributions compress your real hourly rate.</p>
        <p>Step 1 · Choose 2027 (for forward retainer pricing) or 2026 (for upcoming spring tax returns), then enter your hourly billing rate alongside realistic weekly billable hours and active weeks per year. Most full-time solo consultants bill 30 to 35 hours per week across 46 to 48 weeks once client acquisition and paid time off are accounted for.</p>
        <p>Step 2 · Specify your deductible business expense percentage, covering software subscriptions, hardware depreciation, home office allocation, and accounting fees. Statutory regimes tax net business profit rather than top-line gross receipts.</p>
        <p>Step 3 · Review the side-by-side US, UK, and South Korea benchmark table, then open the dedicated jurisdiction hub below for filing-status brackets, payroll wage caps, and quarterly prepayment schedules.</p>
      </section>

      <section class="content-section">
        <h2>2027 Cross-Country Net Pay Breakdown ($126,000 Gross Baseline)</h2>
        <p>Using identical billing assumptions ($75/hr × 1,680 billable hours = $126,000 gross, 15% expenses, $107,100 net profit), the chart below compares how 2027 statutory income taxes and mandatory social insurance split your consulting revenue across three jurisdictions.</p>
        <figure class="visual-figure">
          <svg viewBox="0 0 640 210" role="img" aria-labelledby="glSvgTitle glSvgDesc">
            <title id="glSvgTitle">2027 Cross-Country Freelance Net Take-Home vs Tax Burden ($126,000 Gross)</title>
            <desc id="glSvgDesc">Horizontal stacked bar chart comparing US ($77,853 net / $29,247 tax), UK ($76,436 net / $30,664 tax), and South Korea ($69,640 net / $37,460 tax) on $107,100 net freelance profit.</desc>
            <rect x="0" y="0" width="640" height="210" fill="#fcfcfa" rx="6" />
            <text x="16" y="24" font-size="12" font-weight="700" fill="#111827">Allocation of $107,100 Net Consulting Profit (2027 Schedules, Single Solo Filer)</text>
            <rect x="440" y="13" width="10" height="10" fill="#0d7a5f" rx="2" />
            <text x="455" y="22" font-size="11" fill="#374151">Net Take-Home</text>
            <rect x="545" y="13" width="10" height="10" fill="#b45309" rx="2" />
            <text x="560" y="22" font-size="11" fill="#374151">Tax &amp; Social</text>

            <text x="16" y="64" font-size="12" font-weight="700" fill="#111827">United States</text>
            <rect x="130" y="48" width="335" height="24" fill="#0d7a5f" rx="3" />
            <rect x="467" y="48" width="125" height="24" fill="#b45309" rx="3" />
            <text x="140" y="64" font-size="11" font-weight="700" fill="#ffffff">$77,853 (72.7%)</text>
            <text x="474" y="64" font-size="11" font-weight="700" fill="#ffffff">$29,247</text>

            <text x="16" y="116" font-size="12" font-weight="700" fill="#111827">United Kingdom</text>
            <rect x="130" y="100" width="328" height="24" fill="#0d7a5f" rx="3" />
            <rect x="460" y="100" width="132" height="24" fill="#b45309" rx="3" />
            <text x="140" y="116" font-size="11" font-weight="700" fill="#ffffff">$76,436 (71.4%)</text>
            <text x="467" y="116" font-size="11" font-weight="700" fill="#ffffff">$30,664</text>

            <text x="16" y="168" font-size="12" font-weight="700" fill="#111827">South Korea</text>
            <rect x="130" y="152" width="299" height="24" fill="#0d7a5f" rx="3" />
            <rect x="431" y="152" width="161" height="24" fill="#b45309" rx="3" />
            <text x="140" y="168" font-size="11" font-weight="700" fill="#ffffff">$69,640 (65.0%)</text>
            <text x="439" y="168" font-size="11" font-weight="700" fill="#ffffff">$37,460</text>
            <text x="130" y="196" font-size="10.5" fill="#6b7280">Note: Excludes $18,900 deductible business expenses (15% of $126,000 gross). KR includes 7.19% NHIS + 13.90% LTC.</text>
          </svg>
          <figcaption>Computed locally with PayTaxHub 2027 statutory engines (IRS Rev. Proc. 2026-35 + 5% state ref, HMRC 2026/27, Korea Income Tax Act + 2027 NHIS/LTC).</figcaption>
        </figure>
      </section>

      <section class="content-section">
        <h2>2027 Jurisdiction Tax Structure &amp; Statutory Reference Matrix</h2>
        <p>Each country supported in PayTaxHub applies distinct social insurance caps, standard allowances, and progressive income brackets. Reference rates below reflect 2027 statutory schedules (with 2026 filing year available via the toggle above).</p>
        <div tabindex="0" role="region" aria-label="2027 Jurisdiction Tax Structure Matrix" class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Country Hub</th>
                <th>Tax Authority</th>
                <th>2027 Base Allowance</th>
                <th>Self-Employment Payroll Rule</th>
                <th>Dedicated Simulator</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>United States</th>
                <td>IRS (Rev. Proc. 2026-35)</td>
                <td>$16,600 Standard (Single)</td>
                <td>15.3% SE Tax up to $192,300 OASDI cap + QBI 20%</td>
                <td><a href="/en-us/">Open US Hub</a></td>
              </tr>
              <tr>
                <th>South Korea (Expat/EN)</th>
                <td>National Tax Service (NTS)</td>
                <td>Simple Expense Ratios (61.7%–86.0%)</td>
                <td>2.2% withheld from 2027 (3.3% exempt); NHIS 7.19% + LTC 13.90%</td>
                <td><a href="/en-kr/korea-freelance-tax/">Open Korea EN</a></td>
              </tr>
              <tr>
                <th>United Kingdom (Bench)</th>
                <td>HMRC (Reference Model)</td>
                <td>£12,570 Personal Allowance</td>
                <td>20%/40%/45% Income Tax + Class 4 NIC (6% / 2%)</td>
                <td>Reference Model (2026/27 HMRC)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Under 2027 inflation adjustments, the US Single standard deduction rises by $500 to $16,600 while the SSA wage base climbs to $192,300, lowering federal income tax by $258 on the $107,100 solo baseline compared to 2026. In South Korea, the 2027 long-term care rate increase from 13.14% to 13.90% adds a modest $58 equivalent to full-time regional NHIS contributions, while standard freelance invoice withholding drops from 3.3% to 2.2% starting January 1, 2027.</p>
      </section>

      <section class="content-section faq-accordion-section">
        <h2>Frequently Asked Questions</h2>
        <details open>
          <summary>Q1. Why does the global benchmark convert UK and Korea figures into USD?</summary>
          <p>Remote contractors billing international clients typically price retainers in USD. Converting UK and South Korea reference tax curves into USD using fixed reference exchange rates lets you compare effective tax drag on identical purchasing power before switching into the local currency calculator.</p>
        </details>
        <details>
          <summary>Q2. Does this page replace country-specific tax simulators?</summary>
          <p>No. The root benchmark models single-filer solo profit for fast cross-border comparison. Once you select a target country, use our US 1099 + W-2 simulator or Korea 2.2%/3.3% &amp; 19% flat-tax calculator for filing status, state tax buffers, and statutory wage caps.</p>
        </details>
        <details>
          <summary>Q3. How are quarterly estimated taxes and withholding handled in 2027?</summary>
          <p>US independent contractors generally remit Form 1040-ES four times a year, while South Korea lowers standard freelance source withholding from 3.3% to 2.2% on payouts made from January 1, 2027 (settled each May on Hometax). Both dedicated country hubs calculate exact installment and settlement schedules.</p>
        </details>
      </section>

      <section class="content-section">
        <h2>Explore Country-Specific PayTaxHub Simulators</h2>
        <div class="crawl-mesh-grid">
          <a href="/en-us/" class="mesh-card">
            <div class="mesh-card-title">US W-2 + 1099-NEC Side-Hustle Tax</div>
            <p class="mesh-card-desc">2026–2027 IRS brackets, $192,300 OASDI cap interaction, QBI 20%, and 1040-ES quarterly reserve.</p>
          </a>
          <a href="/en-us/1099-hourly-rate/" class="mesh-card">
            <div class="mesh-card-title">US 1099 vs W-2 Hourly Rate Converter</div>
            <p class="mesh-card-desc">Reverse-calculate what 1099 contractor hourly rate matches a salaried W-2 compensation package.</p>
          </a>
          <a href="/en-us/guides/" class="mesh-card">
            <div class="mesh-card-title">US Self-Employed Tax Guides</div>
            <p class="mesh-card-desc">IRS primary-source walkthroughs on Social Security caps and quarterly Safe Harbor rules.</p>
          </a>
          <a href="/en-kr/korea-freelance-tax/" class="mesh-card">
            <div class="mesh-card-title">Korea 2.2% / 3.3% &amp; 19% Flat Tax</div>
            <p class="mesh-card-desc">Dedicated English simulator for foreign residents, E-2/F-visa contractors, and digital nomads in Korea.</p>
          </a>
          <a href="/ko-kr/" class="mesh-card">
            <div class="mesh-card-title">Korea Tax Hub (한국어 · KO-KR)</div>
            <p class="mesh-card-desc">Korean-language simulators for 2027 2.2% withholding, N-job progressive tax, NHIS, and severance pay.</p>
          </a>
          <a href="/changelog/" class="mesh-card">
            <div class="mesh-card-title">Statutory Verification Changelog</div>
            <p class="mesh-card-desc">Public audit trail of 2026–2027 tax parameter updates, formula probes, and maintenance history.</p>
          </a>
        </div>
      </section>

      <aside class="disclaimer-box">
        Legal Disclaimer · PayTaxHub simulations run strictly in browser memory for educational and budgeting estimates and do not constitute licensed CPA, tax attorney, or cross-border legal advice. Authoritative statutes are published by the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">Internal Revenue Service (IRS)</a>, <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a>, <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer">HM Revenue &amp; Customs (HMRC)</a>, and the <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">National Tax Service of Korea (NTS)</a>.
      </aside>
    </article>
  `
};
