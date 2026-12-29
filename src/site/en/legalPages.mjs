export const enLegalPages = [
  {
    route: "/about.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-21",
    title: "About PayTaxHub · Maintainer Profile, Methodology & Privacy",
    description:
      "Meet PayTaxHub maintainer Youngmu Yu and review how we build 100% browser-local 2026–2027 US, South Korea, and global freelance tax simulators.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>About PayTaxHub</h1>
        <p>PayTaxHub is an independent, multi-jurisdiction tax simulation suite built for remote freelancers, salaried side-hustlers, and cross-border professionals. Rather than forcing users to create accounts or connect sensitive payroll records to external servers, every tax calculation runs deterministically inside your web browser memory.</p>

        <div class="author-card">
          <div class="author-avatar" aria-hidden="true">YY</div>
          <div class="author-meta">
            <div class="author-name">Youngmu Yu (유영무) · Founder &amp; Tax Engine Maintainer</div>
            <p class="author-bio">Independent software engineer designing deterministic client-side tax calculators and primary-statute guides for W-2 + 1099 earners and Korean freelance/side-job taxpayers. Every formula release is verified against published IRS, SSA, NTS, and NHIS statutory schedules through an automated 18-probe mathematical test suite.</p>
            <div class="author-links">
              <a href="https://github.com/bbu99054-a11y/paytaxhub" target="_blank" rel="noopener noreferrer">Open-Source Code &amp; 18 Probes (GitHub)</a>
              <a href="/methodology/">Formula Verification Pipeline</a>
              <a href="/changelog/">Public Statutory Changelog</a>
              <a href="/contact.html">Report a Formula Edge Case</a>
            </div>
          </div>
        </div>

        <h2>1. Zero-Server Privacy &amp; Client-Side Execution</h2>
        <p>Salaries, freelance invoices, and expense deductions are highly sensitive personal financial records. PayTaxHub contains no user accounts, no backend databases, and no server-side logging of entered numbers. When you close your browser tab, all entered figures remain strictly on your device.</p>

        <h2>2. Primary Statutory Sources &amp; 2026–2027 Dual-Year Updates</h2>
        <p>Every formula in the PayTaxHub engine is tracked directly against published government statutes rather than secondary blog summaries. Our US engine models both <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS Revenue Procedure 2025-32 (2026)</a> and Revenue Procedure 2026-35 (2027) alongside <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a> wage base limits ($184,500 in 2026; $192,300 in 2027). Our South Korea engines follow the <a href="https://www.law.go.kr/법령/소득세법" target="_blank" rel="noopener noreferrer">Korean Income Tax Act</a> (including the January 1, 2027 withholding reduction from 3.3% to 2.2%), <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a> simple expense ratios, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">NHIS</a> contribution regulations (7.19% health insurance + 13.90% LTC in 2027).</p>

        <h2>3. Open Verification &amp; Public Maintenance Log</h2>
        <p>Before each release, every tax formula is checked against an automated 18-probe mathematical regression suite covering bracket boundaries, statutory caps, and truncation rules. Audit the pure JavaScript tax engines and test suite directly on <a href="https://github.com/bbu99054-a11y/paytaxhub" target="_blank" rel="noopener noreferrer">GitHub (bbu99054-a11y/paytaxhub)</a>, inspect our six-stage pipeline on the <a href="/methodology/">Methodology page</a>, follow dated statutory adjustments on the <a href="/changelog/">Changelog page</a>, or report an edge case at <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> via our <a href="/contact.html">Contact form</a>.</p>

        <h2>4. Editorial Independence &amp; Advertising Policy</h2>
        <p>PayTaxHub keeps all tax calculators and statutory guides free without registration walls or paywalls by reserving non-intrusive display advertising slots on calculator and editorial pages through Google AdSense. Legal, privacy, methodology, changelog, and contact pages remain completely ad-free. Advertising placements never influence statutory tax formulas, threshold warnings, or comparison tables.</p>

        <h2>5. Annual Review Cadence &amp; Scope Boundaries</h2>
        <p>Statutory thresholds are audited every December and January when updated federal brackets, SSA wage caps, and Korean NHIS or withholding schedules take effect, re-running all automated boundary probes prior to deployment. PayTaxHub is an automated educational simulation utility rather than a licensed CPA firm or tax-filing representative; always verify final tax returns against official <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.hometax.go.kr/" target="_blank" rel="noopener noreferrer">Hometax</a>, or credentialed advisor records.</p>
      </section>
    `
  },
  {
    route: "/methodology/",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-21",
    title: "Methodology & Statutory Verification Pipeline (2026–2027) | PayTaxHub",
    description:
      "How PayTaxHub verifies 2026–2027 US, Korea, and global tax formulas against official statutes, 18 automated boundary probes, and scope exclusions.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Methodology &amp; Statutory Verification Pipeline</h1>
        <p>Last Verified · December 21, 2026 · Maintained by <a href="/about.html">Youngmu Yu (PayTaxHub)</a> · <a href="/changelog/">View Public Changelog</a></p>
        <p>Every tax rate, social contribution ceiling, deduction threshold, and rounding rule inside PayTaxHub is traced directly to published government legislation rather than third-party summaries or crowdsourced estimates.</p>

        <h2>1. Six-Step Formula Verification Workflow</h2>
        <p>Step 1 · Primary Statute Extraction: Constants are pulled exclusively from official tax authority publications such as <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS Revenue Procedures</a>, the <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">Social Security Administration</a>, <a href="https://www.gov.uk/" target="_blank" rel="noopener noreferrer">HMRC</a>, South Korea's <a href="https://www.law.go.kr/" target="_blank" rel="noopener noreferrer">National Law Information Center</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, and <a href="https://www.nhis.or.kr/" target="_blank" rel="noopener noreferrer">NHIS</a>.</p>
        <p>Step 2 · Written Specification Contract: Before any JavaScript engine changes ship, bracket tables, phase-out spans, and truncation rules are locked in an internal mathematical specification contract.</p>
        <p>Step 3 · Deterministic Client-Side Modules: Calculations run in pure, side-effect-free JavaScript modules inside browser memory with zero server storage or hidden rounding approximations.</p>
        <p>Step 4 · Statutory Rounding &amp; Threshold Edge Cases: Korean national and local taxes apply 10-KRW floor truncation under Article 47 of the State Finance Act (covering both 2027 2.2% and legacy 3.3% withholding), while US SE tax enforces the 0.9235 net-earnings multiplier and combined W-2 + 1099 OASDI caps ($184,500 for 2026; $192,300 for 2027).</p>
        <p>Step 5 · Automated 18-Probe Regression Suite: Every deployment must pass automated boundary tests (<a href="https://github.com/bbu99054-a11y/paytaxhub/blob/main/scripts/probe.mjs" target="_blank" rel="noopener noreferrer">public probe suite on GitHub</a>) covering bracket jumps, 2.2%/3.3% reverse gross-up checks, NHIS net-income thresholds, ordinary-wage severance overrides, and static-HTML KPI parity.</p>
        <p>Step 6 · Annual Statutory Cycle &amp; Public Changelog: Constants are audited every December and January when new tax-year schedules take effect, and every update is logged publicly on our <a href="/changelog/">Changelog</a>.</p>

        <h2>2. Primary Statutory Authorities Used in 2026–2027 Engines</h2>
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Jurisdiction / Tool</th>
                <th>Primary Legal Authority</th>
                <th>2026 vs 2027 Parameters Enforced</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>US W-2 + 1099 &amp; 1040-ES</th>
                <td>IRS Rev. Proc. 2025-32 (2026) &amp; Rev. Proc. 2026-35 (2027), IRC §199A, SSA Wage Base</td>
                <td>Standard Deduction $16,100 → $16,600 (Single); OASDI Cap $184,500 → $192,300; QBI Start $201,775 → $208,300</td>
              </tr>
              <tr>
                <th>South Korea N-Job &amp; Withholding</th>
                <td>Income Tax Act Art. 14, 47, 55, 127, 129; State Finance Act Art. 47</td>
                <td>6%–45% 8 brackets, 61.7%–86.0% simple expense ratios, 2027 standard withholding 3.3% → 2.2% (exempt professions 3.3%), 10-KRW truncation</td>
              </tr>
              <tr>
                <th>Korea NHIS &amp; Expat 19%</th>
                <td>NHIS Enforcement Decree Art. 41; RSTA Art. 18-2</td>
                <td>KRW 20M net threshold, 7.19% NHIS frozen, LTC 13.14% (2026) → 13.90% (2027), KRW 4,591,740/mo cap ref, 19% flat tax</td>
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
    route: "/changelog/",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-29",
    title: "Statutory Changelog & Verification Log | PayTaxHub",
    description:
      "Public maintenance log tracking PayTaxHub 2026–2027 US and South Korea tax parameter updates, automated regression probes, and editorial revisions.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Statutory Changelog &amp; Verification Log</h1>
        <p>Maintained by <a href="/about.html">Youngmu Yu</a> · Every tax-law update, formula adjustment, and automated regression suite run is documented below alongside the public <a href="https://github.com/bbu99054-a11y/paytaxhub/commits/main" target="_blank" rel="noopener noreferrer">GitHub commit history</a> so users and reviewers can verify when statutory constants were last checked.</p>

        <div class="changelog-list">
          <article class="changelog-entry">
            <div class="changelog-date">2026-12-29 · Release v3.1.2 (2027 Korea Rent Credit Guide &amp; US State-Tax CTR Update)</div>
            <h3>Published 2027 KRW 14M Monthly Rent Tax Credit Guide &amp; Refined US State-Tax Metadata</h3>
            <ul>
              <li><strong>New Korea Guide (Type A Case Receipt):</strong> Published <a href="/ko-kr/guides/2027-monthly-rent-tax-credit-14m/">2027 Monthly Rent Tax Credit (KRW 10M to 14M) Guide</a> analyzing N-job side-income eligibility cliffs (KRW 45M/70M comprehensive income caps), tax-liability ceiling traps, and a bespoke inline SVG comparison chart.</li>
              <li><strong>US SEO CTR Refinement:</strong> Updated title, meta description, and Schema <code>dateModified</code> on <a href="/en-us/guides/state-tax-1099-comparison/">1099 State Tax Comparison</a> to highlight TX vs. CA vs. NY take-home pay, 15.3% SE tax math, and 2026–2027 QBI conformity.</li>
              <li><strong>Automated Regression Check:</strong> Re-verified 18/18 mathematical probes, HTML/SEO/security audits, and same-silo similarity thresholds with zero core formula modifications.</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-12-22 · Release v3.1.1 (2027 NHIS LTC Guide &amp; US CTR Update)</div>
            <h3>Published 2027 Korea 13.90% LTC Simulation Guide &amp; Refined W-4 vs. 1040-ES Metadata</h3>
            <ul>
              <li><strong>New Korea Guide (Type D Simulation):</strong> Published <a href="/ko-kr/guides/2027-long-term-care-1390-nhis/">2027 Long-Term Care 13.90% Rate Hike Impact Guide</a> with bespoke 2026 vs. 2027 inline SVG comparison charts and 10-KRW truncated tables for both employee non-salary income-monthly premiums and self-employed regional NHIS tiers.</li>
              <li><strong>US SEO CTR Refinement:</strong> Updated title, meta description, and Schema <code>dateModified</code> on <a href="/en-us/guides/w4-extra-withholding-vs-1040es/">W-4 Line 4(c) vs. 1040-ES</a> to reflect 2026–2027 Safe Harbor and Form 2210 penalty intent.</li>
              <li><strong>Automated Regression Check:</strong> Re-verified 18/18 mathematical probes, full HTML/SEO/security audit, and same-silo similarity thresholds with zero core formula modifications.</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-12-21 · Release v3.1 (2027 Dual-Year Statutory Upgrade)</div>
            <h3>Added 2027 US &amp; South Korea Dual-Year Engines, SVG Charts, and Maintainer Transparency</h3>
            <ul>
              <li><strong>US 2027 Engine (IRS Rev. Proc. 2026-35 &amp; SSA 2027):</strong> Added 2027 standard deductions ($16,600 Single / $33,200 MFJ / $24,925 HoH), inflation-adjusted 7 federal brackets, $208,300 / $416,600 QBI phase-in thresholds, and the $192,300 SSA OASDI wage cap alongside a 2026/2027 toggle.</li>
              <li><strong>Korea 2027 Engine (2.2% Withholding &amp; 13.90% LTC):</strong> Implemented the January 1, 2027 personal-service withholding cut (3.3% → 2.2%, keeping 3.3% for exempt categories), 2027 Long-Term Care rate increase (13.14% → 13.90%), and cash-flow vs. May settlement delta metrics.</li>
              <li><strong>Verification &amp; Trust Infrastructure:</strong> Expanded regression suite from 16 to 18 automated probes, added inline SVG visual comparisons to primary simulators, published this public changelog, and added a structured privacy-safe contact form.</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-12-15 · Release v3.0.4 (Privacy Telemetry &amp; RSS Verification)</div>
            <h3>Sanitized Analytics Query Stripping &amp; Structured Feed Expansion</h3>
            <ul>
              <li>Verified zero-financial-leak GA4 instrumentation stripping numeric share-link parameters before analytics dispatch.</li>
              <li>Refined CTR headlines across top US and Korean guides based on Search Console query diagnostics.</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-12-07 · Release v3.0.3 (Guide Depth &amp; Formula Cross-Check)</div>
            <h3>Deepened US W-4 vs. 1040-ES &amp; OASDI Cap Case Walkthroughs</h3>
            <ul>
              <li>Added biweekly paycheck withholding examples and Form 2210 Safe Harbor edge-case tables.</li>
              <li>Cross-verified Korean NHIS dependent disqualification asset thresholds and business income rules.</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-11-25 · Release v3.0.2 (Editorial Independence &amp; US State Guides)</div>
            <h3>Published Schedule C Deduction &amp; State Tax Comparison Guides</h3>
            <ul>
              <li>Documented ad-free policy page isolation and editorial independence standards on About pages.</li>
              <li>Expanded US state-level 1099 effective tax comparison tables (TX/FL/WA vs. IL/NY/CA).</li>
            </ul>
          </article>

          <article class="changelog-entry">
            <div class="changelog-date">2026-11-19 · Release v3.0.0 (ISO Silo Architecture &amp; 16-Probe Gate)</div>
            <h3>Launched Multi-Region Client-Side Simulators &amp; Automated Audit Gates</h3>
            <ul>
              <li>Launched isolated regional silos (<code>/</code>, <code>/en-us/</code>, <code>/en-kr/</code>, <code>/ko-kr/</code>) with zero server uploads and 100% static HTML SSR parity.</li>
              <li>Published initial 2026 statutory calculation methodology and 16-probe automated math contract suite.</li>
            </ul>
          </article>
        </div>

        <p>Spotted an updated statutory bulletin or a formula discrepancy? Report it via our <a href="/contact.html">Contact page</a> and we will verify against the primary <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a>, or <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a> notice.</p>
      </section>
    `
  },
  {
    route: "/privacy.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-21",
    title: "Privacy Policy | PayTaxHub",
    description:
      "PayTaxHub Privacy Policy: 100% local browser calculation, zero financial data uploads, sanitized GA4 analytics, and AdSense cookie controls.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Privacy Policy</h1>
        <p>Effective Date · January 1, 2026 (Last Updated · December 21, 2026)</p>
        <p>PayTaxHub prioritizes the protection of your financial privacy. All income, wage, freelance revenue, and expense inputs entered into our simulators are processed exclusively in your browser's local memory and are never transmitted to or stored on our servers.</p>

        <h2>1. Local-Only Calculation &amp; Anonymous Share Links</h2>
        <p>PayTaxHub does not require registration, passwords, or tax-portal logins. When you click the Copy Share Link button, the generated URL stores only numeric simulation parameters (such as tax year, hourly rate, W-2 wages, or filing status) in the URL query string and never includes names, email addresses, Social Security numbers, or bank details.</p>

        <h2>2. Cookies, Google Analytics 4 &amp; Google AdSense Notice</h2>
        <p>We use Google Analytics 4 (GA4) to understand aggregate page traffic and anonymous tool feature usage (such as button clicks or CSV exports). Before any analytics hit is transmitted, PayTaxHub strips all calculator query parameters (such as salary, freelance revenue, or tax inputs) from the reported URL so your financial figures are never sent to Google Analytics.</p>
        <p>To keep PayTaxHub free without paywalls, we may display third-party advertisements through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this website or other websites. Visitors in the EEA, UK, Switzerland, and applicable US states are presented with a Google-certified Consent Management Platform (CMP aligned with IAB TCF v2.3 and Consent Mode v2) to accept, reject, or customize advertising cookies.</p>
        <p>You may opt out of personalized advertising at any time via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or manage cookies directly through your browser preferences.</p>

        <h2>3. Hosting Logs &amp; External Government Links</h2>
        <p>Our static hosting provider (Vercel) processes standard HTTP security metadata such as timestamps and request paths to prevent abuse and ensure uptime. Links to external agencies such as the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a> or <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a> are governed by those organizations' respective privacy policies.</p>

        <h2>4. Contact Information</h2>
        <p>For privacy inquiries or data-handling questions, please write to <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> or use our <a href="/contact.html">Contact page</a>.</p>
      </section>
    `
  },
  {
    route: "/terms.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-21",
    title: "Terms of Service & Tax Disclaimer | PayTaxHub",
    description:
      "PayTaxHub Terms of Service, non-advisory disclaimer, and scope of 2026–2027 statutory simulation estimates across US and international tax calculators.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Terms of Service &amp; Non-Advisory Disclaimer</h1>
        <p>Effective Date · January 1, 2026 (Last Updated · December 21, 2026)</p>

        <h2>1. Informational &amp; Educational Scope</h2>
        <p>PayTaxHub provides free, client-side tax and income simulation tools for personal budgeting and educational comparison. Using this website does not create a CPA-client, attorney-client, or fiduciary relationship.</p>

        <h2>2. No Licensed Tax or Legal Advice</h2>
        <p>Simulated figures—including 2026–2027 US federal income tax, self-employment tax, QBI deductions, state tax estimates, and Korean Global Income Tax, 2.2%/3.3% withholding, or NHIS projections—are simplified statutory estimates. Actual tax liabilities depend on itemized deductions, tax credits, retirement contributions (401(k), HSA, Solo 401(k), IRP), bookkeeping methods, visa rules, and local municipal taxes. Always verify final filings with the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, or a licensed CPA / Enrolled Agent.</p>

        <h2>3. Permitted Use &amp; Intellectual Property</h2>
        <p>You may freely copy markdown summary tables, CSV exports, and share links generated by our calculators for personal planning or client discussions. Automated scraping, bulk mirroring, or commercial redistribution of PayTaxHub source code and editorial guides is prohibited.</p>

        <h2>4. Corrections &amp; Contact</h2>
        <p>To report a calculation discrepancy or statutory update, contact <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> via our <a href="/contact.html">Contact page</a>.</p>
      </section>
    `
  },
  {
    route: "/contact.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    updatedAt: "2026-12-21",
    title: "Contact & Formula Corrections | PayTaxHub",
    description:
      "Contact PayTaxHub maintainer Youngmu Yu to report tax formula discrepancies, request 2027 statutory updates, or ask general editorial questions.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Contact PayTaxHub</h1>
        <p>Use the structured report builder below or email us directly to flag tax calculation edge cases, suggest 2027 statutory threshold updates, or reach maintainer <a href="/about.html">Youngmu Yu</a>.</p>
        <p>Official Email · <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> · Public Bug Tracker · <a href="https://github.com/bbu99054-a11y/paytaxhub/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a></p>

        <form id="pthContactForm" class="contact-form" novalidate>
          <div class="form-group">
            <label for="contactTopic">Inquiry Category</label>
            <select id="contactTopic" class="select-control">
              <option value="Formula Edge Case / Math Discrepancy">Formula Edge Case / Math Discrepancy</option>
              <option value="2027 Statutory Rate Update Request">2027 Statutory Rate Update Request</option>
              <option value="Guide Correction or Citation Feedback">Guide Correction or Citation Feedback</option>
              <option value="General Editorial or Partnership Inquiry">General Editorial or Partnership Inquiry</option>
            </select>
          </div>
          <div class="form-group">
            <label for="contactPageUrl">Related Calculator or Guide URL (Optional)</label>
            <input type="url" id="contactPageUrl" class="input-control" placeholder="https://paytaxhub.com/en-us/">
          </div>
          <div class="form-group">
            <label for="contactDetails">Details (Sample Numeric Inputs &amp; Statutory Citation)</label>
            <textarea id="contactDetails" placeholder="Example: On /en-us/ with 2027 selected, Single $95k W-2 + $35k 1099..."></textarea>
          </div>
          <p class="privacy-guard-note">Privacy Notice: Never enter SSNs, passport numbers, tax return attachments, or bank account details. This form runs locally in your browser and prepares a plain-text email without storing data on PayTaxHub servers.</p>
          <div class="action-row">
            <button type="submit" class="btn-primary">Open in Email App</button>
            <button type="button" id="contactCopyBtn" class="btn-secondary">Copy Formatted Report</button>
          </div>
          <div id="contactFeedback" class="feedback-Banner" aria-live="polite"></div>
        </form>

        <h2>1. Formula Bug Reports &amp; Statutory Updates</h2>
        <p>If an output differs from an official worksheet published by the <a href="https://www.irs.gov/" target="_blank" rel="noopener noreferrer">IRS</a>, <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer">SSA</a>, or <a href="https://www.nts.go.kr/" target="_blank" rel="noopener noreferrer">NTS</a>, please include the calculator URL, your sample numeric inputs, and the relevant statutory citation. Verified adjustments are added to our automated probe suite and logged on the <a href="/changelog/">Changelog</a>.</p>

        <h2>2. No Individual Tax Preparation Support</h2>
        <p>PayTaxHub is an automated software utility, not a licensed CPA firm or tax preparation agency. We cannot review personal W-2s, 1099-NEC forms, Hometax filings, or provide individualized tax advice by email.</p>

        <h2>3. Response Window &amp; Data Safety</h2>
        <p>Technical reports and general inquiries are typically reviewed within 2 to 3 business days. Please do not attach tax returns, passport scans, SSNs, or Alien Registration Numbers to support emails.</p>
      </section>
    `
  }
];
