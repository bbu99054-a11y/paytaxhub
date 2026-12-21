#!/usr/bin/env node
/**
 * [ZERO-DEPENDENCY STATIC UNIVERSE ASSEMBLER]
 * Generates localized ISO routes under mvp/:
 * - / (Global EN Hub + EN legal pages)
 * - /en-us/ (US 1099+W2, Hourly Converter, US Guides)
 * - /en-kr/ (Korea Freelance & Expat 3.3% / 19% Flat Tax)
 * - /ko-kr/ (Korean N-Job, NHIS, 3.3%, Severance, Guides, KO legal pages)
 * Also regenerates mvp/sitemap.xml and .agent/route_manifest.json automatically.
 * Supports optional page.status = "draft" (adds noindex + excludes from sitemap).
 */

import fs from "node:fs";
import path from "node:path";
import { globalRootPage } from "../src/site/en/globalRoot.mjs";
import { enLegalPages } from "../src/site/en/legalPages.mjs";
import { usPages } from "../src/site/en/usPages.mjs";
import { enKrPage } from "../src/site/en/enKrPage.mjs";
import { saveRouteManifest } from "./harnessHelper.mjs";

const rootDir = process.cwd();
const mvpDir = path.join(rootDir, "mvp");
const koPagesPath = path.join(rootDir, "src", "site", "ko", "koPages.json");
const koPagesRaw = JSON.parse(fs.readFileSync(koPagesPath, "utf-8"));

const ORIGIN = "https://paytaxhub.com";
const DEFAULT_LASTMOD = "2026-11-19";
const ADSENSE_CLIENT = "ca-pub-3734423172731921";
const GA4_MEASUREMENT_ID = "G-P0EMMVV0F3";

const NAV_CONFIG = {
  global: {
    brandLabel: "PayTaxHub",
    brandHref: "/",
    navAria: "Global Navigation",
    links: [
      { label: "Global Rate Hub", href: "/" },
      { label: "US Tax Hub", href: "/en-us/" },
      { label: "Korea Tax (EN)", href: "/en-kr/korea-freelance-tax/" },
      { label: "대한민국 (KR)", href: "/ko-kr/" },
      { label: "Methodology", href: "/methodology/" }
    ]
  },
  "en-us": {
    brandLabel: "PayTaxHub · US",
    brandHref: "/en-us/",
    navAria: "US Tax Navigation",
    links: [
      { label: "W-2 + 1099 Tax", href: "/en-us/" },
      { label: "1099 Hourly Rate", href: "/en-us/1099-hourly-rate/" },
      { label: "US Tax Guides", href: "/en-us/guides/" },
      { label: "Methodology", href: "/methodology/" },
      { label: "Global Hub", href: "/" }
    ]
  },
  "en-kr": {
    brandLabel: "PayTaxHub · Korea (EN)",
    brandHref: "/en-kr/korea-freelance-tax/",
    navAria: "Korea Expat Tax Navigation",
    links: [
      { label: "Korea 3.3% & 19% Flat", href: "/en-kr/korea-freelance-tax/" },
      { label: "Korea Hub (KR)", href: "/ko-kr/" },
      { label: "Methodology", href: "/methodology/" },
      { label: "Global Rate Hub", href: "/" }
    ]
  },
  "ko-kr": {
    brandLabel: "PayTaxHub 한국",
    brandHref: "/ko-kr/",
    navAria: "주요 계산기 이동",
    links: [
      { label: "통합 시뮬레이터", href: "/ko-kr/" },
      { label: "건보료 2,000만 판독기", href: "/ko-kr/health-insurance/" },
      { label: "2.2%·3.3% 역산기", href: "/ko-kr/33-tax/" },
      { label: "퇴직금 통상임금 비교", href: "/ko-kr/severance/" },
      { label: "실전 세무 가이드", href: "/ko-kr/guides/" },
      { label: "산출 방법론", href: "/ko-kr/methodology/" }
    ]
  }
};

const REGIONS = [
  { label: "Global (EN)", href: "/", silo: "global" },
  { label: "United States (EN-US)", href: "/en-us/", silo: "en-us" },
  { label: "Korea Expat (EN-KR)", href: "/en-kr/korea-freelance-tax/", silo: "en-kr" },
  { label: "대한민국 (KO-KR)", href: "/ko-kr/", silo: "ko-kr" }
];

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822Kst(dateStr) {
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(dateStr || "") ? dateStr : DEFAULT_LASTMOD;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${days[dt.getUTCDay()]}, ${String(d).padStart(2, "0")} ${months[m - 1]} ${y} 09:00:00 +0900`;
}

const NOINDEX_POLICY_ROUTES = new Set([
  "/privacy.html",
  "/terms.html",
  "/contact.html",
  "/ko-kr/privacy.html",
  "/ko-kr/terms.html",
  "/ko-kr/contact.html"
]);

const RECIPROCAL_LEGAL_PAIRS = [
  { en: "/about.html", ko: "/ko-kr/about.html" },
  { en: "/methodology/", ko: "/ko-kr/methodology/" },
  { en: "/changelog/", ko: "/ko-kr/changelog/" }
];

function buildHreflangTags(page) {
  if (NOINDEX_POLICY_ROUTES.has(page.route)) {
    return "";
  }
  const pair = RECIPROCAL_LEGAL_PAIRS.find((p) => p.en === page.route || p.ko === page.route);
  if (pair) {
    return [
      `  <link rel="alternate" hreflang="en" href="${ORIGIN}${pair.en}">`,
      `  <link rel="alternate" hreflang="ko-KR" href="${ORIGIN}${pair.ko}">`,
      `  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${pair.en}">`
    ].join("\n");
  }
  const url = `${ORIGIN}${page.route}`;
  const hreflang = page.lang === "ko-KR" ? "ko-KR" : page.lang;
  const lines = [`  <link rel="alternate" hreflang="${hreflang}" href="${url}">`];
  if (page.route === "/") {
    lines.push(`  <link rel="alternate" hreflang="x-default" href="${ORIGIN}/">`);
  }
  return lines.join("\n");
}

function enrichToolJsonLd(page) {
  if (!page.jsonLd) return "";
  if ((page.kind || "tool") !== "tool") return page.jsonLd;
  try {
    const parsed = JSON.parse(page.jsonLd);
    const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : null;
    if (graph) {
      const isKo = page.silo === "ko-kr";
      for (const node of graph) {
        if (node && node["@type"] === "WebApplication") {
          if (!node.dateModified) {
            node.dateModified = page.updatedAt || DEFAULT_LASTMOD;
          }
          if (!node.publisher) {
            node.publisher = {
              "@type": "Organization",
              name: "PayTaxHub",
              url: isKo ? `${ORIGIN}/ko-kr/` : `${ORIGIN}/`,
              publishingPrinciples: isKo ? `${ORIGIN}/ko-kr/methodology/` : `${ORIGIN}/methodology/`
            };
          }
        }
      }
    }
    return JSON.stringify(parsed, null, 2);
  } catch {
    return page.jsonLd;
  }
}

function buildHeader(page) {
  const cfg = NAV_CONFIG[page.silo];
  const navLinksHtml = cfg.links
    .map((item) => {
      const current = item.href === page.route ? ' aria-current="page"' : "";
      return `        <a href="${item.href}"${current}>${item.label}</a>`;
    })
    .join("\n");

  const regionItemsHtml = REGIONS.map((r) => {
    const active = r.silo === page.silo ? ' aria-current="true"' : "";
    return `          <li><a href="${r.href}"${active}>${r.label}</a></li>`;
  }).join("\n");

  const regionBtnLabel = page.silo === "ko-kr" ? "국가·언어" : "Region";
  const navToggleLabel = page.silo === "ko-kr" ? "전체 메뉴 열기" : "Toggle navigation menu";

  return `  <header class="site-header">
    <div class="header-inner">
      <a href="${cfg.brandHref}" class="brand-logo">${cfg.brandLabel}</a>
      <nav id="primary-nav" class="route-nav" aria-label="${cfg.navAria}">
${navLinksHtml}
      </nav>
      <div class="header-actions">
        <div class="region-switcher">
          <button type="button" class="region-trigger" popovertarget="region-menu" popovertargetaction="toggle" aria-controls="region-menu" aria-expanded="false">${regionBtnLabel} ▾</button>
          <ul id="region-menu" class="region-popover" popover="auto">
${regionItemsHtml}
          </ul>
        </div>
        <button type="button" class="nav-toggle" aria-controls="primary-nav" aria-expanded="false" aria-label="${navToggleLabel}">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  </header>`;
}

function buildFooter(page) {
  const isKo = page.silo === "ko-kr";
  const regionRow = `    <div class="footer-regions">
      <span>${isKo ? "국가·언어 허브" : "Regions"}:</span>
      <a href="/"${page.route === "/" ? ' aria-current="page"' : ""}>Global (EN)</a>
      <a href="/en-us/"${page.route === "/en-us/" ? ' aria-current="page"' : ""}>United States (EN-US)</a>
      <a href="/en-kr/korea-freelance-tax/"${page.route === "/en-kr/korea-freelance-tax/" ? ' aria-current="page"' : ""}>Korea Expat (EN-KR)</a>
      <a href="/ko-kr/"${page.route === "/ko-kr/" ? ' aria-current="page"' : ""}>대한민국 (KO-KR)</a>
    </div>`;

  if (isKo) {
    return `  <footer class="site-footer">
    <div class="footer-inner">
      <div>© 2026–2027 PayTaxHub 한국 세무·건보료 시뮬레이터 · 운영 유영무 · 문의 <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a></div>
      <div class="footer-links">
        <a href="/ko-kr/privacy.html"${page.route === "/ko-kr/privacy.html" ? ' aria-current="page"' : ""}>개인정보처리방침</a>
        <a href="/ko-kr/terms.html"${page.route === "/ko-kr/terms.html" ? ' aria-current="page"' : ""}>이용약관</a>
        <a href="/ko-kr/about.html"${page.route === "/ko-kr/about.html" ? ' aria-current="page"' : ""}>서비스 소개</a>
        <a href="/ko-kr/methodology/"${page.route === "/ko-kr/methodology/" ? ' aria-current="page"' : ""}>산출 방법론</a>
        <a href="/ko-kr/changelog/"${page.route === "/ko-kr/changelog/" ? ' aria-current="page"' : ""}>업데이트 이력</a>
        <a href="/ko-kr/contact.html"${page.route === "/ko-kr/contact.html" ? ' aria-current="page"' : ""}>문의하기</a>
      </div>
    </div>
${regionRow}
  </footer>`;
  }

  return `  <footer class="site-footer">
    <div class="footer-inner">
      <div>© 2026–2027 PayTaxHub · Maintained by Youngmu Yu · <a href="mailto:contact@paytaxhub.com">contact@paytaxhub.com</a></div>
      <div class="footer-links">
        <a href="/privacy.html"${page.route === "/privacy.html" ? ' aria-current="page"' : ""}>Privacy Policy</a>
        <a href="/terms.html"${page.route === "/terms.html" ? ' aria-current="page"' : ""}>Terms of Service</a>
        <a href="/about.html"${page.route === "/about.html" ? ' aria-current="page"' : ""}>About</a>
        <a href="/methodology/"${page.route === "/methodology/" ? ' aria-current="page"' : ""}>Methodology</a>
        <a href="/changelog/"${page.route === "/changelog/" ? ' aria-current="page"' : ""}>Changelog</a>
        <a href="/contact.html"${page.route === "/contact.html" ? ' aria-current="page"' : ""}>Contact</a>
      </div>
    </div>
${regionRow}
  </footer>`;
}

function extractRssContentHtml(page) {
  const raw = String(page.mainInner || "");
  const aeoMatch = raw.match(
    /<section\b[^>]*class=["'][^"']*aeo-summary-box[^"']*["'][^>]*>([\s\S]*?)<\/section>/i
  );
  const articleMatch = raw.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);

  let bodyHtml = "";
  if (aeoMatch) {
    bodyHtml += `<blockquote>${aeoMatch[1].trim()}</blockquote>\n`;
  }
  if (articleMatch) {
    bodyHtml += articleMatch[1]
      .replace(/<section\b[^>]*>(?:(?!<\/section>)[\s\S])*?crawl-mesh-grid(?:(?!<\/section>)[\s\S])*?<\/section>/gi, "")
      .replace(/<div\b[^>]*class=["'][^"']*ad-slot-reserved[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "")
      .replace(/<script\b[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[\s\S]*?<\/style>/gi, "")
      .replace(/<(form|nav)\b[\s\S]*?<\/\1>/gi, "")
      .replace(/<(input|select|textarea|button)\b[^>]*\/?>(?:[\s\S]*?<\/\1>)?/gi, "")
      .trim();
  }

  bodyHtml = bodyHtml
    .replace(/\b(href|src)=["']\/(?!\/)([^"']*)["']/gi, `$1="${ORIGIN}/$2"`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const imgHtml = `<p><img src="${ORIGIN}/og-image.png" alt="${escapeAttr(page.title)}" width="1200" height="630" /></p>`;
  const leadDesc = String(page.description || "").trim();
  const leadHtml = leadDesc ? `<p>${escapeXml(leadDesc)}</p>` : "";
  const combined = bodyHtml ? `${imgHtml}\n${leadHtml}\n${bodyHtml}` : `${imgHtml}\n${leadHtml}`;
  return combined.replace(/\]\]>/g, "]]]]><![CDATA[>");
}

function renderHtml(page) {
  const canonical = `${ORIGIN}${page.route}`;
  const mainClass = page.mainClass || "main-container";
  const isDraft = page.status === "draft";
  const isNoindexPolicy = NOINDEX_POLICY_ROUTES.has(page.route);
  const isErrorOrDraft = isDraft || page.kind === "error";
  const shouldIncludeAdsenseMeta = !isErrorOrDraft;
  const shouldLoadAdsenseScript = !isErrorOrDraft && page.kind !== "policy";
  const adsenseMetaLine = shouldIncludeAdsenseMeta
    ? `\n  <meta name="google-adsense-account" content="${ADSENSE_CLIENT}">`
    : "";
  const adsenseScriptLine = shouldLoadAdsenseScript
    ? `\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`
    : "";
  const robotsMeta = isErrorOrDraft
    ? '\n  <meta name="robots" content="noindex, nofollow">'
    : isNoindexPolicy
    ? '\n  <meta name="robots" content="noindex, follow">'
    : "";
  const extraMeta = page.extraMeta ? `\n  ${page.extraMeta}` : "";
  const hreflangTags = buildHreflangTags(page);
  const hreflangLine = hreflangTags ? `\n${hreflangTags}` : "";
  const shouldIncludeRss = !isErrorOrDraft && (page.route === "/" || page.silo === "ko-kr");
  const rssLinkLine = shouldIncludeRss
    ? `\n  <link rel="alternate" type="application/rss+xml" title="PayTaxHub 한국 세무·건보료 시뮬레이터 &amp; 가이드 RSS" href="${ORIGIN}/rss.xml">`
    : "";
  const enrichedJsonLd = enrichToolJsonLd(page);
  const jsonLdBlock = enrichedJsonLd
    ? `\n  <script type="application/ld+json">\n${enrichedJsonLd
        .split("\n")
        .map((l) => "  " + l)
        .join("\n")}\n  </script>`
    : "";
  const scriptBlock = '\n  <script type="module" src="/app.js"></script>';

  return `<!DOCTYPE html>
<html lang="${page.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">${adsenseMetaLine}${robotsMeta}${extraMeta}
  <title>${page.title}</title>
  <meta name="description" content="${escapeAttr(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeAttr(page.title)}">
  <meta property="og:description" content="${escapeAttr(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="PayTaxHub">
  <meta property="og:image" content="${ORIGIN}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(page.title)}">
  <meta name="twitter:description" content="${escapeAttr(page.description)}">
  <meta name="twitter:image" content="${ORIGIN}/og-image.png">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="canonical" href="${canonical}">${hreflangLine}${rssLinkLine}
  <link rel="stylesheet" href="/styles.css">
  <script src="/ga-init.js"></script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}"></script>${adsenseScriptLine}${jsonLdBlock}
</head>
<body>
${buildHeader(page)}

  <main class="${mainClass}">
${page.mainInner}
  </main>

${buildFooter(page)}${scriptBlock}
</body>
</html>
`;
}

function writePageFile(page) {
  const rel = page.route.replace(/^\//, "");
  const outPath = rel.endsWith(".html")
    ? path.join(mvpDir, rel)
    : path.join(mvpDir, rel, "index.html");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, renderHtml(page), "utf-8");
  return outPath;
}

// Convert extracted Korean pages into build format
const koPages = koPagesRaw.map((p) => ({
  ...p,
  lang: "ko-KR",
  silo: "ko-kr",
  extraMeta:
    p.route === "/ko-kr/"
      ? '<meta name="naver-site-verification" content="aacc8631b7926c86037db5bebb57e091bb89a065" />'
      : ""
}));

// Remove legacy Korean & old /en/ directories in mvp/ before rebuilding cleanly
const obsoleteDirs = ["health-insurance", "33-tax", "severance", "guides", "en", "en-us", "en-kr", "ko-kr", "methodology", "changelog", "core"];
for (const dirName of obsoleteDirs) {
  const target = path.join(mvpDir, dirName);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

// Copy pure browser math engines from src/core -> mvp/core so Vercel outputDirectory="mvp" is 100% self-contained
const srcCoreDir = path.join(rootDir, "src", "core");
const mvpCoreDir = path.join(mvpDir, "core");
fs.cpSync(srcCoreDir, mvpCoreDir, { recursive: true });

const allPages = [globalRootPage, ...enLegalPages, ...usPages, enKrPage, ...koPages];
const manifestPages = [];

for (const page of allPages) {
  const outPath = writePageFile(page);
  manifestPages.push({
    route: page.route,
    file: path.relative(rootDir, outPath).replace(/\\/g, "/"),
    kind: page.kind || "tool",
    lang: page.lang,
    silo: page.silo,
    status: page.status === "draft" ? "draft" : "published",
    noindex: NOINDEX_POLICY_ROUTES.has(page.route),
    updatedAt: page.updatedAt || DEFAULT_LASTMOD
  });
}

// Generate sitemap.xml (published indexable pages only, excluding noindex policy routes)
const publishedPages = allPages.filter((p) => p.status !== "draft");
const indexablePages = publishedPages.filter((p) => !NOINDEX_POLICY_ROUTES.has(p.route));
const sitemapEntries = indexablePages
  .map((p) => {
    const loc = `${ORIGIN}${p.route}`;
    const priority =
      p.route === "/"
        ? "1.0"
        : p.route === "/en-us/" || p.route === "/ko-kr/" || p.route === "/en-kr/korea-freelance-tax/"
        ? "0.95"
        : p.kind === "policy"
        ? "0.4"
        : p.kind === "tool"
        ? "0.9"
        : "0.8";
    const changefreq = p.kind === "policy" ? "monthly" : p.kind === "guide" ? "monthly" : "weekly";
    const pair = RECIPROCAL_LEGAL_PAIRS.find((item) => item.en === p.route || item.ko === p.route);
    const hreflang = p.lang === "ko-KR" ? "ko-KR" : p.lang;
    let altLines = "";
    if (pair) {
      altLines =
        `\n    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${pair.en}" />` +
        `\n    <xhtml:link rel="alternate" hreflang="ko-KR" href="${ORIGIN}${pair.ko}" />` +
        `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${pair.en}" />`;
    } else if (p.kind !== "policy") {
      altLines =
        `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${loc}" />` +
        (p.route === "/" ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/" />` : "");
    }

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${p.updatedAt || DEFAULT_LASTMOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${altLines}
  </url>`;
  })
  .join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;

fs.writeFileSync(path.join(mvpDir, "sitemap.xml"), sitemapXml, "utf-8");

// Generate Naver Search Advisor RSS 2.0 feed (published ko-kr tools & guides with editorial HTML + image)
const rssPages = publishedPages
  .filter((p) => p.silo === "ko-kr" && (p.kind || "tool") !== "policy")
  .sort((a, b) => (b.updatedAt || DEFAULT_LASTMOD).localeCompare(a.updatedAt || DEFAULT_LASTMOD));
const latestRssDate = rssPages[0]?.updatedAt || DEFAULT_LASTMOD;
const ogImagePath = path.join(mvpDir, "og-image.png");
const ogImageLength = fs.existsSync(ogImagePath) ? fs.statSync(ogImagePath).size : 0;
const enclosureLine =
  ogImageLength > 0
    ? `\n      <enclosure url="${ORIGIN}/og-image.png" length="${ogImageLength}" type="image/png" />`
    : "";
const rssItemsXml = rssPages
  .map((p) => {
    const link = `${ORIGIN}${p.route}`;
    const categoryLabel =
      p.kind === "guide" ? "세무·건보료 가이드" : p.kind === "guide_hub" ? "가이드 아카이브" : "세무·건보료 계산기";
    return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${toRfc822Kst(p.updatedAt)}</pubDate>
      <category>${escapeXml(categoryLabel)}</category>${enclosureLine}
      <description><![CDATA[${extractRssContentHtml(p)}]]></description>
    </item>`;
  })
  .join("\n");

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PayTaxHub 한국 세무·건보료 시뮬레이터 &amp; 가이드</title>
    <link>${ORIGIN}/ko-kr/</link>
    <description>직장인 N잡 종합소득세, 건강보험 보수외 소득 2,000만 원 임계점, 3.3% 원천징수 역산, 퇴직금 통상임금 비교 및 2026 실전 세법 가이드 피드</description>
    <language>ko-KR</language>
    <lastBuildDate>${toRfc822Kst(latestRssDate)}</lastBuildDate>
    <atom:link href="${ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
${rssItemsXml}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(mvpDir, "rss.xml"), rssXml, "utf-8");

// Generate branded custom 404.html (noindex, excluded from sitemap & manifest)
const notFoundPage = {
  route: "/404.html",
  lang: "en",
  silo: "global",
  kind: "error",
  status: "draft",
  title: "404 · Page Not Found | PayTaxHub",
  description: "The requested PayTaxHub calculator or guide URL could not be found. Return to a regional tax hub below.",
  mainClass: "main-container content-article",
  mainInner: `
    <section class="content-section">
      <span class="badge-pill">HTTP 404 · Page Not Found</span>
      <h1>Page Not Found / 페이지를 찾을 수 없습니다</h1>
      <p>The URL you requested may have moved to a regional ISO hub or no longer exists. Choose a PayTaxHub simulator below to continue.</p>
      <p>요청하신 주소가 이동되었거나 존재하지 않습니다. 아래 국가별 세무·소득 계산기 허브에서 원하시는 도구를 바로 이용하실 수 있습니다.</p>
      <div class="crawl-mesh-grid">
        <a href="/" class="mesh-card">
          <div class="mesh-card-title">Global Freelance Rate Hub (EN)</div>
          <p class="mesh-card-desc">Compare 2026 net freelance take-home across the US, UK, and South Korea.</p>
        </a>
        <a href="/en-us/" class="mesh-card">
          <div class="mesh-card-title">US W-2 + 1099-NEC Tax Hub (EN-US)</div>
          <p class="mesh-card-desc">2026 IRS brackets, $184,500 OASDI cap, QBI 20%, and Form 1040-ES quarterly reserve.</p>
        </a>
        <a href="/en-kr/korea-freelance-tax/" class="mesh-card">
          <div class="mesh-card-title">Korea Expat 3.3% &amp; 19% Flat Tax (EN-KR)</div>
          <p class="mesh-card-desc">English simulator for foreign residents, E-2/F-visa contractors, and May Hometax refunds.</p>
        </a>
        <a href="/ko-kr/" class="mesh-card">
          <div class="mesh-card-title">대한민국 N잡·건보료·3.3%·퇴직금 허브 (KO-KR)</div>
          <p class="mesh-card-desc">2026 소득세·건보료 2,000만 임계점(7.19%)·3.3% 역산·퇴직금 통상임금 비교.</p>
        </a>
      </div>
    </section>
  `
};
writePageFile(notFoundPage);

saveRouteManifest({
  generatedAt: new Date().toISOString(),
  origin: ORIGIN,
  adsenseClient: ADSENSE_CLIENT,
  ga4MeasurementId: GA4_MEASUREMENT_ID,
  pages: manifestPages
});

const draftCount = manifestPages.length - publishedPages.length;
console.log(
  `Built ${manifestPages.length} static pages (${publishedPages.length} published${draftCount > 0 ? `, ${draftCount} draft` : ""}, ${indexablePages.length} in sitemap.xml, ${rssPages.length} in rss.xml) & updated .agent/route_manifest.json`
);
