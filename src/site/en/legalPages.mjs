export const enLegalPages = [
  {
    route: "/about.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-11-25",
    title: "About PayTaxHub · Methodology & Zero-Server Privacy Architecture",
    description:
      "How PayTaxHub builds 100% browser-local US, South Korea, and global freelance tax calculators backed by primary government statutes.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>About PayTaxHub</h1>
        <p>PayTaxHub is an independent, multi-jurisdiction financial utility suite built for remote freelancers, salaried side-hustlers, and cross-border professionals. Rather than forcing users to create accounts or connect sensitive payroll records to external servers, every tax calculation runs deterministically inside your web browser memory.</p>

        <h2>1. Zero-Server Privacy & Client-Side Execution</h2>
        <p>Salaries, freelance invoices, and expense deductions are highly sensitive personal financial records. PayTaxHub contains no user accounts, no backend databases, and no server-side logging of entered numbers. When you close your browser tab, all entered figures remain strictly on your device.</p>

        <h2>2. Primary Statutory Sources & Annual Updates</h2>
        <p>Every formula in the PayTaxHub engine is tracked directly against published government statutes rather than secondary blog summaries. For 2026 calculations, our US engine incorporates <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS Revenue Procedure 2025-32</a> and <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a> wage base limits, while our South Korea engines follow the <a href="https://www.law.go.kr/법령/소득세법" target="_blank" rel="noopener noreferrer">Korean Income Tax Act</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a> simple expense ratios, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">NHIS</a> contribution regulations.</p>

        <h2>3. Open Verification & Error Reporting</h2>
        <p>Before each release, every tax formula is checked against an automated mathematical test suite covering bracket boundaries, statutory caps, and rounding rules. Review our full six-stage verification process and scope boundaries on the <a href="/methodology/">Methodology page</a>, or report an edge case at <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> via our <a href="/contact.html">Contact page</a>.</p>

        <h2>4. Editorial Independence &amp; Advertising Policy</h2>
        <p>PayTaxHub keeps all tax calculators and statutory guides free without registration walls or paywalls by reserving non-intrusive display advertising slots on calculator and editorial pages through Google AdSense. Legal, privacy, methodology, and policy pages remain completely ad-free. Advertising placements never influence statutory tax formulas, threshold warnings, or comparison tables, and PayTaxHub does not alter calculation outcomes for commercial tax-filing software or financial product sponsors.</p>

        <h2>5. Annual Review Cadence &amp; Scope Boundaries</h2>
        <p>PayTaxHub Tax Formula Maintainers review statutory thresholds every December and January when updated federal brackets, SSA wage caps, and Korean NHIS contribution rates take effect, re-running all 16 automated mathematical boundary probes prior to deployment. PayTaxHub is an automated educational simulation utility rather than a licensed CPA firm or tax-filing representative; always verify final tax returns against official <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.hometax.go.kr/" target="_blank" rel="noopener noreferrer">Hometax</a>, or credentialed advisor records.</p>
      </section>
    `
  },
  {
    route: "/methodology/",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-11-19",
    title: "Methodology & Statutory Verification Pipeline | PayTaxHub",
    description:
      "How PayTaxHub verifies 2026 US, Korea, and global tax formulas against official statutes, automated boundary probes, and scope exclusions.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Methodology &amp; Statutory Verification Pipeline</h1>
        <p>Last Verified · November 19, 2026 · Editorial &amp; Engineering Review by PayTaxHub Tax Formula Maintainers</p>
        <p>Every tax rate, social contribution ceiling, deduction threshold, and rounding rule inside PayTaxHub is traced directly to published government legislation rather than third-party summaries or crowdsourced estimates.</p>

        <h2>1. Six-Step Formula Verification Workflow</h2>
        <p>Step 1 · Primary Statute Extraction: Constants are pulled exclusively from official tax authority publications such as <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS Revenue Procedures</a>, the <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration</a>, <a href="https://www.gov.uk/" target="_blank" rel="noopener noreferrer">HMRC</a>, South Korea's <a href="https://www.law.go.kr/" target="_blank" rel="noopener noreferrer">National Law Information Center</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">NHIS</a>.</p>
        <p>Step 2 · Written Specification Contract: Before any JavaScript engine changes ship, bracket tables, phase-out spans, and truncation rules are locked in an internal specification contract.</p>
        <p>Step 3 · Deterministic Client-Side Modules: Calculations run in pure, side-effect-free JavaScript modules inside browser memory with zero server storage or hidden rounding approximations.</p>
        <p>Step 4 · Statutory Rounding &amp; Threshold Edge Cases: Korean national and local taxes apply 10-KRW floor truncation under Article 47 of the State Finance Act, while US SE tax enforces the 0.9235 net-earnings multiplier and the $184,500 OASDI combined W-2 + 1099 cap.</p>
        <p>Step 5 · Automated 16-Probe Regression Suite: Every deployment must pass automated boundary tests covering bracket jumps, 3.3% reverse gross-up checks, NHIS net-income thresholds, and ordinary-wage severance overrides.</p>
        <p>Step 6 · Annual Statutory Cycle &amp; User Audits: Constants are audited every December and January when new tax-year schedules take effect, and reader-reported discrepancies are re-tested before deployment.</p>

        <h2>2. Primary Statutory Authorities Used in 2026 Engines</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Jurisdiction / Tool</th>
                <th>Primary Legal Authority</th>
                <th>Key 2026 Parameters Enforced</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>US W-2 + 1099 &amp; 1040-ES</th>
                <td>IRS Rev. Proc. 2025-32, IRC §199A, SSA 2026 Wage Base</td>
                <td>$16,100 / $32,200 standard deduction, $184,500 OASDI cap, 20% QBI phase-out</td>
              </tr>
              <tr>
                <th>South Korea N-Job &amp; 3.3%</th>
                <td>Income Tax Act Art. 14, 47, 55, 127; State Finance Act Art. 47</td>
                <td>6%–45% 8 brackets, 61.7%–86.0% simple expense ratios, 10-KRW truncation</td>
              </tr>
              <tr>
                <th>Korea NHIS &amp; Expat 19%</th>
                <td>NHIS Enforcement Decree Art. 41; RSTA Art. 18-2</td>
                <td>KRW 20M net threshold, 7.19% + 13.14% LTC (KRW 4,591,740/mo cap), 19% flat tax</td>
              </tr>
              <tr>
                <th>Korea Severance Pay</th>
                <td>Labor Standards Act Art. 2(2); Retirement Benefit Security Act</td>
                <td>Automatic override when 1-day ordinary wage exceeds 3-month average wage</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>3. Explicit Scope Exclusions (What Is Not Modeled)</h2>
        <p>To keep simulations transparent and fast, PayTaxHub intentionally excludes specialized filings that require full personal tax returns: US itemized Schedule A deductions, multi-state residency splits, capital gains, crypto events, AMT, tax-treaty exemptions, Korean double-entry bookkeeping deductions, and household-property regional NHIS assessments. Treat every figure as a planning estimate and confirm final filings via <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.hometax.go.kr/" target="_blank" rel="noopener noreferrer">Hometax</a>, or a licensed CPA.</p>
      </section>
    `
  },
  {
    route: "/privacy.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-11-19",
    title: "Privacy Policy | PayTaxHub",
    description:
      "PayTaxHub Privacy Policy: 100% local browser calculation, zero financial data uploads, sanitized GA4 analytics, and AdSense cookie controls.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Privacy Policy</h1>
        <p>Effective Date · January 1, 2026 (Last Updated · November 19, 2026)</p>
        <p>PayTaxHub prioritizes the protection of your financial privacy. All income, wage, freelance revenue, and expense inputs entered into our simulators are processed exclusively in your browser's local memory and are never transmitted to or stored on our servers.</p>

        <h2>1. Local-Only Calculation & Anonymous Share Links</h2>
        <p>PayTaxHub does not require registration, passwords, or tax-portal logins. When you click the Copy Share Link button, the generated URL stores only numeric simulation parameters (such as hourly rate, W-2 wages, or filing status) in the URL query string and never includes names, email addresses, Social Security numbers, or bank details.</p>

        <h2>2. Cookies, Google Analytics 4 & Google AdSense Notice</h2>
        <p>We use Google Analytics 4 (GA4) to understand aggregate page traffic and anonymous tool feature usage (such as button clicks or CSV exports). Before any analytics hit is transmitted, PayTaxHub strips all calculator query parameters (such as salary, freelance revenue, or tax inputs) from the reported URL so your financial figures are never sent to Google Analytics.</p>
        <p>To keep PayTaxHub free without paywalls, we may display third-party advertisements through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this website or other websites. Visitors in the EEA, UK, Switzerland, and applicable US states are presented with a Google-certified Consent Management Platform (CMP aligned with IAB TCF v2.3 and Consent Mode v2) to accept, reject, or customize advertising cookies.</p>
        <p>You may opt out of personalized advertising at any time via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or manage cookies directly through your browser preferences.</p>

        <h2>3. Hosting Logs & External Government Links</h2>
        <p>Our static hosting provider (Vercel) processes standard HTTP security metadata such as timestamps and request paths to prevent abuse and ensure uptime. Links to external agencies such as the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> or <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a> are governed by those organizations' respective privacy policies.</p>

        <h2>4. Contact Information</h2>
        <p>For privacy inquiries or data-handling questions, please write to <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> or visit our <a href="/contact.html">Contact page</a>.</p>
      </section>
    `
  },
  {
    route: "/terms.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-11-14",
    title: "Terms of Service & Tax Disclaimer | PayTaxHub",
    description:
      "PayTaxHub Terms of Service, non-advisory disclaimer, and scope of statutory simulation estimates across US and international tax calculators.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Terms of Service &amp; Non-Advisory Disclaimer</h1>
        <p>Effective Date · January 1, 2026 (Last Updated · November 14, 2026)</p>

        <h2>1. Informational & Educational Scope</h2>
        <p>PayTaxHub provides free, client-side tax and income simulation tools for personal budgeting and educational comparison. Using this website does not create a CPA-client, attorney-client, or fiduciary relationship.</p>

        <h2>2. No Licensed Tax or Legal Advice</h2>
        <p>Simulated figures—including US federal income tax, self-employment tax, QBI deductions, state tax estimates, and Korean Global Income Tax or NHIS projections—are simplified statutory estimates. Actual tax liabilities depend on itemized deductions, tax credits, retirement contributions (401(k), HSA, Solo 401(k), IRP), bookkeeping methods, visa rules, and local municipal taxes. Always verify final filings with the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, or a licensed CPA / Enrolled Agent.</p>

        <h2>3. Permitted Use & Intellectual Property</h2>
        <p>You may freely copy markdown summary tables, CSV exports, and share links generated by our calculators for personal planning or client discussions. Automated scraping, bulk mirroring, or commercial redistribution of PayTaxHub source code and editorial guides is prohibited.</p>

        <h2>4. Corrections & Contact</h2>
        <p>To report a calculation discrepancy or statutory update, contact <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> via our <a href="/contact.html">Contact page</a>.</p>
      </section>
    `
  },
  {
    route: "/contact.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-11-16",
    title: "Contact & Formula Corrections | PayTaxHub",
    description:
      "Contact PayTaxHub to report tax formula discrepancies, request new jurisdiction coverage, or inquire about editorial and partnership matters.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Contact PayTaxHub</h1>
        <p>Use this channel to report tax calculation edge cases, flag annual statutory threshold updates, or reach the PayTaxHub editorial team.</p>
        <p>Official Email · <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a></p>

        <h2>1. Formula Bug Reports & Statutory Updates</h2>
        <p>If an output differs from an official worksheet published by the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a>, or <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, please include the calculator URL, your sample numeric inputs, and the relevant statutory citation. Verified adjustments are added to our automated probe suite before deployment.</p>

        <h2>2. No Individual Tax Preparation Support</h2>
        <p>PayTaxHub is an automated software utility, not a licensed CPA firm or tax preparation agency. We cannot review personal W-2s, 1099-NEC forms, Hometax filings, or provide individualized tax advice by email.</p>

        <h2>3. Response Window & Data Safety</h2>
        <p>Technical reports and general inquiries are typically reviewed within 2 to 3 business days. Please do not attach tax returns, passport scans, SSNs, or Alien Registration Numbers to support emails.</p>
      </section>
    `
  }
];
