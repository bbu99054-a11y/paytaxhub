export const enLegalPages = [
  {
    route: "/about.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    title: "About PayTaxHub · Methodology & Zero-Server Privacy Architecture",
    description:
      "Learn how PayTaxHub builds deterministic, 100% browser-local tax and freelance rate calculators across the US, South Korea, and global benchmarks using primary tax law sources.",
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
        <p>Before each release, every tax formula is checked against an automated mathematical test suite covering bracket boundaries, statutory caps, and rounding rules. If you spot an edge case or statutory revision, please contact our team at <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a> or visit our <a href="/contact.html">Contact page</a>.</p>
      </section>
    `
  },
  {
    route: "/privacy.html",
    lang: "en",
    silo: "global",
    kind: "policy",
    title: "Privacy Policy | PayTaxHub",
    description:
      "PayTaxHub Privacy Policy explaining 100% local browser calculation, zero server collection of financial inputs, share-link parameters, and Google AdSense cookie controls.",
    mainClass: "main-container content-article",
    mainInner: `
      <section class="content-section">
        <h1>Privacy Policy</h1>
        <p>Effective Date · January 1, 2026 (Last Updated · November 14, 2026)</p>
        <p>PayTaxHub prioritizes the protection of your financial privacy. All income, wage, freelance revenue, and expense inputs entered into our simulators are processed exclusively in your browser's local memory and are never transmitted to or stored on our servers.</p>

        <h2>1. Local-Only Calculation & Anonymous Share Links</h2>
        <p>PayTaxHub does not require registration, passwords, or tax-portal logins. When you click the Copy Share Link button, the generated URL stores only numeric simulation parameters (such as hourly rate, W-2 wages, or filing status) in the URL query string and never includes names, email addresses, Social Security numbers, or bank details.</p>

        <h2>2. Cookies, Analytics & Google AdSense Notice</h2>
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
