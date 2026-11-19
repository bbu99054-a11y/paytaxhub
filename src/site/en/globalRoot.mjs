export const globalRootPage = {
  route: "/",
  lang: "en",
  silo: "global",
  kind: "tool",
  updatedAt: "2026-11-19",
  extraMeta: '<meta name="naver-site-verification" content="aacc8631b7926c86037db5bebb57e091bb89a065" />',
  title: "PayTaxHub · Global Freelance Hourly Rate & Cross-Country Tax Benchmark (2026)",
  description:
    "Free client-side freelance rate and take-home tax simulator. Compare 2026 net income across the US, UK, and South Korea locally with zero uploads.",
  jsonLd: JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "name": "PayTaxHub Global Freelance Rate & Tax Benchmark Simulator",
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
              "name": "How does PayTaxHub calculate freelance take-home pay across multiple countries?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "PayTaxHub runs separate statutory tax engines directly inside your browser memory for each jurisdiction. For 2026, it applies IRS Rev. Proc. 2025-32 brackets and the $184,500 OASDI wage cap for the US, HMRC Income Tax and Class 4 NIC bands for the UK, and Korea Income Tax Act progressive brackets plus NHIS thresholds for South Korea."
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
      <span class="badge-pill">2026 Multi-Jurisdiction Tax Engines · 100% Browser Local Math</span>
      <h1>Global Freelance Hourly Rate & Cross-Country Tax Benchmark</h1>
    </section>

    <section class="aeo-summary-box" aria-label="Executive Summary">
      <p>Independent contractors and remote consultants often misprice international retainers because headline income tax tables exclude payroll surcharges, deductible expense allowances, and unbilled vacation weeks. By modeling billable hours alongside 2026 statutory tax rules across the United States, the United Kingdom, and South Korea locally in your browser, you can benchmark true annual net take-home pay and real net hourly earnings before quoting your next client.</p>
    </section>

    <section class="simulator-grid" aria-label="Global Rate and Tax Simulator">
      <div class="panel-card">
        <h2 class="panel-title">1. Billing Rate, Utilization & Jurisdiction</h2>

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
            <option value="us">United States (2026 Federal + SE Tax + 5% State Ref)</option>
            <option value="uk">United Kingdom (2026/27 Income Tax + Class 4 NIC)</option>
            <option value="kr">South Korea (2026 Global Income Tax + NHIS)</option>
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
        <h2 class="panel-title">2. Annual Take-Home & Cross-Country Comparison</h2>

        <div class="kpi-grid">
          <div class="kpi-box highlight-refund">
            <div class="kpi-label">Estimated Annual Net Take-Home</div>
            <div id="glNetAnnualOut" class="kpi-value tabular-nums">$77,595</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">True Net Hourly Pay</div>
            <div id="glNetHourlyOut" class="kpi-value tabular-nums">$46.19 / hr</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Annual Gross Revenue</div>
            <div id="glGrossAnnualOut" class="kpi-value tabular-nums">$126,000</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Estimated Tax Burden</div>
            <div id="glActiveTaxOut" class="kpi-value tabular-nums">$29,505 (23.4%)</div>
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
                <td id="glBenchUsTax" class="tabular-nums">$29,505</td>
                <td id="glBenchUsPct" class="tabular-nums">27.5%</td>
                <td id="glBenchUsNet" class="tabular-nums">$77,595</td>
              </tr>
              <tr>
                <th>United Kingdom (Ref)</th>
                <td id="glBenchUkTax" class="tabular-nums">$30,664</td>
                <td id="glBenchUkPct" class="tabular-nums">28.6%</td>
                <td id="glBenchUkNet" class="tabular-nums">$76,436</td>
              </tr>
              <tr>
                <th>South Korea (Ref)</th>
                <td id="glBenchKrTax" class="tabular-nums">$37,402</td>
                <td id="glBenchKrPct" class="tabular-nums">34.9%</td>
                <td id="glBenchKrNet" class="tabular-nums">$69,698</td>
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
        <p>Step 1 · Enter your target hourly billing rate alongside realistic weekly billable hours and active weeks per year. Most full-time solo consultants realistically bill 30 to 35 hours per week across 46 to 48 weeks once client acquisition and paid time off are accounted for.</p>
        <p>Step 2 · Specify your deductible business expense percentage, covering software subscriptions, hardware depreciation, home office allocation, and accounting fees. Statutory regimes tax net business profit rather than top-line gross receipts.</p>
        <p>Step 3 · Review the side-by-side US, UK, and South Korea benchmark table, then open the dedicated jurisdiction hub below for filing-status brackets, payroll wage caps, and quarterly prepayment schedules.</p>
      </section>

      <section class="content-section">
        <h2>2026 Jurisdiction Tax Structure & Statutory Reference Matrix</h2>
        <p>Each country supported in the PayTaxHub universe applies distinct social insurance caps, standard allowances, and progressive income brackets. Reference rates below reflect 2026 statutory schedules used by our client-side engines.</p>
        <div tabindex="0" role="region" aria-label="2026 Jurisdiction Tax Structure Matrix" class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Country Hub</th>
                <th>Tax Authority</th>
                <th>2026 Base Allowance</th>
                <th>Self-Employment Payroll Rule</th>
                <th>Dedicated Simulator</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>United States</th>
                <td>IRS (Rev. Proc. 2025-32)</td>
                <td>$16,100 Standard (Single)</td>
                <td>15.3% SE Tax up to $184,500 OASDI cap + QBI 20%</td>
                <td><a href="/en-us/">Open US Hub</a></td>
              </tr>
              <tr>
                <th>South Korea (Expat/EN)</th>
                <td>National Tax Service (NTS)</td>
                <td>Simple Expense Ratios (61.7%–86.0%)</td>
                <td>3.3% withheld at source; NHIS surcharge above KRW 20M net</td>
                <td><a href="/en-kr/korea-freelance-tax/">Open Korea EN</a></td>
              </tr>
              <tr>
                <th>United Kingdom (Bench)</th>
                <td>HMRC (Reference Model)</td>
                <td>£12,570 Personal Allowance</td>
                <td>20%/40%/45% Income Tax + Class 4 NIC (6% / 2%)</td>
                <td>Reference Model (2026 HMRC Rates)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Notice how a $126,000 gross solo consultant with 15% expenses ($107,100 net profit) sees significantly different social insurance treatment across borders: US filers pay 15.3% combined FICA on 92.35% of net profit while claiming the IRC Section 199A 20% QBI deduction, whereas Korea-based contractors deduct statutory expense ratios before hitting progressive 6% to 45% rates.</p>
      </section>

      <section class="content-section faq-accordion-section">
        <h2>Frequently Asked Questions</h2>
        <details open>
          <summary>Q1. Why does the global benchmark convert UK and Korea figures into USD?</summary>
          <p>Remote contractors billing international clients typically price retainers in USD. Converting UK and South Korea reference tax curves into USD using fixed reference exchange rates lets you compare effective tax drag on identical purchasing power before switching into the local currency calculator.</p>
        </details>
        <details>
          <summary>Q2. Does this page replace country-specific tax simulators?</summary>
          <p>No. The root benchmark models single-filer solo profit for fast cross-border comparison. Once you select a target country, use our US 1099 + W-2 simulator or Korea 3.3% &amp; 19% flat-tax calculator for filing status, state tax buffers, and statutory wage caps.</p>
        </details>
        <details>
          <summary>Q3. How are quarterly estimated taxes and withholding handled?</summary>
          <p>US independent contractors generally remit Form 1040-ES four times a year, while South Korea freelance payouts undergo a preliminary 3.3% source withholding settled each May on Hometax. Both dedicated country hubs calculate exact installment and settlement schedules.</p>
        </details>
      </section>

      <section class="content-section">
        <h2>Explore Country-Specific PayTaxHub Simulators</h2>
        <div class="crawl-mesh-grid">
          <a href="/en-us/" class="mesh-card">
            <div class="mesh-card-title">US W-2 + 1099-NEC Side-Hustle Tax</div>
            <p class="mesh-card-desc">2026 IRS brackets, $184,500 OASDI wage cap interaction, QBI 20%, and 1040-ES quarterly reserve.</p>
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
            <div class="mesh-card-title">Korea 3.3% Freelance &amp; 19% Flat Tax</div>
            <p class="mesh-card-desc">Dedicated English simulator for foreign residents, E-2/F-visa contractors, and digital nomads in Korea.</p>
          </a>
          <a href="/ko-kr/" class="mesh-card">
            <div class="mesh-card-title">Korea Tax Hub (한국어 · KO-KR)</div>
            <p class="mesh-card-desc">Korean-language simulators for N-job progressive tax, NHIS KRW 20M threshold, 3.3% refund, and severance pay.</p>
          </a>
          <a href="/methodology/" class="mesh-card">
            <div class="mesh-card-title">2026 Calculation Methodology</div>
            <p class="mesh-card-desc">Statutory brackets, social insurance caps, truncation rules, and official government data sources.</p>
          </a>
        </div>
      </section>

      <aside class="disclaimer-box">
        Legal Disclaimer · PayTaxHub simulations run strictly in browser memory for educational and budgeting estimates and do not constitute licensed CPA, tax attorney, or cross-border legal advice. Authoritative statutes are published by the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">Internal Revenue Service (IRS)</a>, <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a>, <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer">HM Revenue &amp; Customs (HMRC)</a>, and the <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">National Tax Service of Korea (NTS)</a>.
      </aside>
    </article>
  `
};
