#!/usr/bin/env node
/**
 * [HARNESS² YMYL & ANTI-SLOP AUDIT GATE - google-research/harness2]
 * Gate 2: 직장인 N잡·부업 합산 세금 & 건보료 시뮬레이터 5대 정적 라우트 + 3대 정책 문서 + YMYL 세무 면책조항 감사
 * 실패 시 .agent/failures.json에 오답 페이로드를 기록하고 .agent/trace_history.json에 Behavioral Contrast를 남깁니다.
 */

import fs from "node:fs";
import path from "node:path";
import { saveGateResult } from "./harnessHelper.mjs";

const rootDir = process.cwd();
const toolPages = [
  path.join(rootDir, "mvp", "index.html"),
  path.join(rootDir, "mvp", "en-us", "index.html"),
  path.join(rootDir, "mvp", "en-us", "1099-hourly-rate", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "w2-1099-social-security-cap", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "quarterly-1040es-safe-harbor", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "qbi-20-deduction-w2-1099", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "schedule-c-deductions-1099", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "w4-extra-withholding-vs-1040es", "index.html"),
  path.join(rootDir, "mvp", "en-us", "guides", "state-tax-1099-comparison", "index.html"),
  path.join(rootDir, "mvp", "en-kr", "korea-freelance-tax", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "health-insurance", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "33-tax", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "severance", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "company-side-job-catch", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "simple-vs-standard-expense", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "other-income-88-tax", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "freelancer-hometax-may", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "nhis-dependent-disqualification", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "guides", "irp-pension-tax-credit", "index.html")
];

const policyPages = [
  path.join(rootDir, "mvp", "privacy.html"),
  path.join(rootDir, "mvp", "terms.html"),
  path.join(rootDir, "mvp", "about.html"),
  path.join(rootDir, "mvp", "contact.html"),
  path.join(rootDir, "mvp", "methodology", "index.html"),
  path.join(rootDir, "mvp", "ko-kr", "privacy.html"),
  path.join(rootDir, "mvp", "ko-kr", "terms.html"),
  path.join(rootDir, "mvp", "ko-kr", "about.html"),
  path.join(rootDir, "mvp", "ko-kr", "contact.html"),
  path.join(rootDir, "mvp", "ko-kr", "methodology", "index.html")
];

console.log("\x1b[35m%s\x1b[0m", "=========================================================");
console.log("\x1b[35m%s\x1b[0m", " 🛡  GATE 2: 2026 YMYL TAX ADSENSE & ANTI-SLOP QUALITY AUDIT GATE");
console.log("\x1b[35m%s\x1b[0m", "=========================================================");

let warnings = 0;
let errors = 0;
let passed = 0;
const passedIds = [];
const failures = [];

function check(testId, label, ok, msg = "", isFatal = false, expected = "Valid", actual = "Invalid", hint = "") {
  if (ok) {
    console.log(` \x1b[32m✔ OK\x1b[0m   : [${testId}] ${label}`);
    passed++;
    passedIds.push(testId);
  } else {
    if (isFatal) {
      console.error(` \x1b[31m✖ ERROR\x1b[0m: [${testId}] ${label} -> ${msg}`);
      errors++;
      failures.push({
        gate: "AUDIT",
        testId,
        description: label,
        expected: String(expected),
        actual: String(actual),
        details: String(msg),
        hint: hint || "AGENTS.md 마스터 헌법 및 .agent/SPEC.md YMYL 품질 규격을 확인하세요."
      });
    } else {
      console.warn(` \x1b[33m▲ WARN\x1b[0m : [${testId}] ${label} -> ${msg}`);
      warnings++;
    }
  }
}

// 1. 5대 세무·건보료 정적 라우트 정밀 오딧 (국문 4종 + 영문 1종)
for (const filePath of toolPages) {
  const relativePath = path.relative(rootDir, filePath);
  const pageTag =
    relativePath
      .replace(/[\\/]/g, "_")
      .replace(/index\.html$/, "")
      .replace(/^mvp_?/, "")
      .replace(/_$/, "")
      .toUpperCase() || "ROOT";

  if (!fs.existsSync(filePath)) {
    check(
      `AUDIT-EXISTS-${pageTag}`,
      `[${pageTag}] 필수 정적 라우트 파일 존재 (${relativePath})`,
      false,
      "파일이 아직 생성되지 않았습니다.",
      true,
      "File exists",
      "Missing",
      `${relativePath} 정적 HTML 파일을 생성하세요.`
    );
    continue;
  }

  console.log(`\n\x1b[34m[Inspecting Tax Route: ${relativePath}]\x1b[0m`);
  const content = fs.readFileSync(filePath, "utf-8");
  const isEnglish = /<html\b[^>]*lang=["']en/i.test(content);

  // Title & Meta Description
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  check(`AUDIT-TITLE-${pageTag}`, `[${pageTag}] 타이틀 태그 존재`, title.length > 0, "타이틀이 비어 있습니다.", true, "Non-empty string", title);
  check(`AUDIT-TITLE-LEN-${pageTag}`, `[${pageTag}] 타이틀 적정 길이 (18~85자)`, title.length >= 18 && title.length <= 85, `현재 ${title.length}자`, false, "18~85자", `${title.length}자`);

  const metaDescMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  const metaDesc = metaDescMatch ? metaDescMatch[1].trim() : "";
  check(`AUDIT-DESC-${pageTag}`, `[${pageTag}] 메타 디스크립션 존재`, metaDesc.length > 0, "메타 설명이 없습니다.", true, "Non-empty string", metaDesc);

  // Canonical & Hreflang (paytaxhub.com 프로덕션 도메인 정합성 포함)
  const hasCanonical = content.includes('rel="canonical"') && content.includes("https://paytaxhub.com") && !content.includes("njob-tax.kr");
  const hasHreflang = content.includes('rel="alternate"') && content.includes("hreflang=");
  check(`AUDIT-CANON-${pageTag}`, `[${pageTag}] Canonical URL 명시 (https://paytaxhub.com)`, hasCanonical, "Canonical 링크가 누락되었거나 구형 도메인이 남아 있습니다.", true);
  check(`AUDIT-HREF-${pageTag}`, `[${pageTag}] 다국어 Hreflang 상호 교차 태그 명시`, hasHreflang, "Hreflang 태그가 누락되었습니다.", true);

  // Schema.org JSON-LD (계산기 5종: WebApplication+Offer+FAQPage, 가이드 허브: CollectionPage+BreadcrumbList+FAQPage, 가이드 칼럼: Article+BreadcrumbList+FAQPage / 가이드에 WebApplication 삽입 금지)
  const isGuideRoute = relativePath.includes(`${path.sep}guides${path.sep}`);
  const isGuideHub = relativePath.endsWith(`guides${path.sep}index.html`);
  const hasJsonLd = content.includes("application/ld+json");
  const hasWebAppSchema = content.includes('"@type": "WebApplication"') || content.includes('"@type":"WebApplication"');
  const hasOfferSchema = content.includes('"@type": "Offer"') || content.includes('"@type":"Offer"');
  const hasFaqSchema = content.includes('"@type": "FAQPage"') || content.includes('"@type":"FAQPage"');
  const hasGuideSchema = !isGuideRoute
    ? hasWebAppSchema && hasOfferSchema
    : !hasWebAppSchema &&
      (isGuideHub ? content.includes('"@type": "CollectionPage"') : content.includes('"@type": "Article"')) &&
      content.includes('"@type": "BreadcrumbList"');
  check(
    `AUDIT-SCHEMA-${pageTag}`,
    `[${pageTag}] Schema.org 구조화 데이터 (${isGuideRoute ? (isGuideHub ? "CollectionPage/Breadcrumb/FAQ" : "Article/Breadcrumb/FAQ") : "WebApp+Offer/FAQ"}) 정합성`,
    hasJsonLd && hasFaqSchema && hasGuideSchema,
    isGuideRoute && hasWebAppSchema
      ? "계산기가 없는 가이드 페이지에 WebApplication 스키마가 남아 있습니다."
      : "JSON-LD 필수 구조화 데이터 또는 Offer 속성이 누락되었습니다.",
    true
  );

  // 정량 텍스트 규격 (Thin Content 원천 방지)
  const cleanText = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const textLength = cleanText.length;
  const wordCount = cleanText.split(/\s+/).filter(Boolean).length;
  const volumeOk = isEnglish ? textLength >= 1800 && wordCount >= 450 : textLength >= 1800;
  check(
    `AUDIT-TEXT-LEN-${pageTag}`,
    `[${pageTag}] 정량 텍스트 볼륨 (${isEnglish ? "영문 450단어·1,800자 이상" : "국문 1,800자 이상"})`,
    volumeOk,
    `현재 순수 텍스트 ${textLength}자 / ${wordCount}단어`,
    true,
    isEnglish ? ">= 450 words & 1800 chars" : ">= 1800자",
    `${textLength}자 / ${wordCount}단어`,
    "법령 근거 해설, 구간별 비교표, 3단계 가이드, FAQ를 보강하여 최소 정량 텍스트 규격을 확보하세요."
  );

  // YMYL 세무 면책조항(Disclaimer) 및 법령 기준 명시 확인
  const hasDisclaimer = isEnglish
    ? /disclaimer|informational purposes|not tax advice|National Tax Service|IRS/i.test(cleanText)
    : /면책|모의계산|법적 효력|소득세법|국민건강보험법/.test(cleanText);
  check(
    `AUDIT-YMYL-DISCLAIMER-${pageTag}`,
    `[${pageTag}] YMYL 세무 법령 근거 및 모의계산 면책조항 명시`,
    hasDisclaimer,
    "세무·금융 도메인 필수 면책조항 또는 법령 근거가 누락되었습니다.",
    true,
    "법령 근거 및 면책조항 포함",
    "누락"
  );

  // 애드센스 승인 전 더미 광고판 배제
  const hasDummyPlaceholder =
    content.includes("ad-placeholder") ||
    content.includes("스폰서 광고 영역") ||
    content.includes("광고 영역") ||
    content.includes("광고 준비");
  check(`AUDIT-AD-SAFE-${pageTag}`, `[${pageTag}] 애드센스 승인 전 더미 광고판 배제`, !hasDummyPlaceholder, "승인 전 더미 광고 박스가 존재합니다.", true);

  // 정책 문서 링크 및 푸터 확인 (로케일별 4대 신뢰 페이지 완비)
  const policyPrefix = isEnglish ? "" : "/ko-kr";
  const hasPrivacy = (content.includes("개인정보처리방침") || content.includes("Privacy")) && content.includes(`${policyPrefix}/privacy.html`);
  const hasTerms = (content.includes("이용약관") || content.includes("Terms")) && content.includes(`${policyPrefix}/terms.html`);
  const hasAbout = (content.includes("서비스 소개") || content.includes("About")) && content.includes(`${policyPrefix}/about.html`);
  const hasContact = (content.includes("문의하기") || content.includes("Contact")) && content.includes(`${policyPrefix}/contact.html`) && content.includes("contact@");
  check(`AUDIT-POLICIES-${pageTag}`, `[${pageTag}] 4대 신뢰 문서 링크 (개인정보/약관/소개/문의하기+이메일) 완비`, hasPrivacy && hasTerms && hasAbout && hasContact, "4대 신뢰 문서 푸터 링크 또는 문의처가 누락되었습니다.", true);

  // YMYL 1차 공신력 기관·법령 원문 링크 확인
  const govHrefMatches = [...content.matchAll(/<a\s+[^>]*href=["'](https:\/\/[^"']*(?:law\.go\.kr|nts\.go\.kr|hometax\.go\.kr|nhis\.or\.kr|moel\.go\.kr|irs\.gov|ssa\.gov|gov\.uk)[^"']*)["'][^>]*>/gi)];
  const allGovSafeRel = govHrefMatches.length > 0 && govHrefMatches.every((m) => /noopener/i.test(m[0]) && /noreferrer/i.test(m[0]));
  check(
    `AUDIT-PRIMARY-SOURCES-${pageTag}`,
    `[${pageTag}] YMYL 1차 공신력 법령·기관 출처 링크 및 rel=noopener noreferrer 적용`,
    allGovSafeRel,
    govHrefMatches.length === 0 ? "law.go.kr/국세청/건보공단 등 1차 공신력 원문 링크가 없습니다." : "외부 링크에 rel=\"noopener noreferrer\"가 누락되었습니다.",
    true
  );

  // 계산기 숫자 입력 필드 inputmode="numeric" 확인
  const numberInputs = content.match(/<input\b[^>]*type=["']number["'][^>]*>/gi) || [];
  if (numberInputs.length > 0) {
    const allHaveInputmode = numberInputs.every((tag) => /inputmode=["']numeric["']/i.test(tag));
    check(
      `AUDIT-INPUTMODE-${pageTag}`,
      `[${pageTag}] 모바일 숫자 키패드(inputmode="numeric") 적용 (${numberInputs.length}개 입력창)`,
      allHaveInputmode,
      "일부 숫자 <input>에 inputmode=\"numeric\" 속성이 누락되었습니다.",
      true
    );
  }

  // 시맨틱 랜드마크 & 단일 H1
  const hasHeader = /<header\b[^>]*>/i.test(content) && /<\/header>/i.test(content);
  const hasMain = /<main\b[^>]*>/i.test(content) && /<\/main>/i.test(content);
  const hasFooter = /<footer\b[^>]*>/i.test(content) && /<\/footer>/i.test(content);
  check(`AUDIT-SEMANTIC-${pageTag}`, `[${pageTag}] 시맨틱 랜드마크 (header, main, footer) 완비`, hasHeader && hasMain && hasFooter, "시맨틱 태그가 누락되었습니다.", true);

  const h1Matches = content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  check(`AUDIT-H1-${pageTag}`, `[${pageTag}] 단일 H1 메인 제목 규격`, h1Matches.length === 1, `H1 태그가 ${h1Matches.length}개 발견되었습니다.`, true, "1개", `${h1Matches.length}개`);

  // 미완성 슬롭(Lazy Stubs), 마크다운 볼드 기호(**), 한자(CJK) 오타 노출 배제
  const hasLazyStubs = /\b(TODO|FIXME|Lorem ipsum|임시 텍스트)\b/i.test(content);
  const hasRawBoldMarkdown = /\*\*[^*]+\*\*/.test(cleanText);
  const hasCjkTypo = /[\u4E00-\u9FFF]/.test(content);
  check(
    `AUDIT-SLOP-${pageTag}`,
    `[${pageTag}] 미완성 슬롭·본문 **볼드**·한자(CJK) 오타 배제`,
    !hasLazyStubs && !hasRawBoldMarkdown && !hasCjkTypo,
    "미완성 텍스트, ** 마크다운 기호 또는 한자 오타가 노출되었습니다.",
    true
  );

  // 4대 필수 섹션 (도구, 3단계 가이드, FAQ, 실측 비교 테이블) 및 1-Hop 내부 링크 그물망(.crawl-mesh-grid)
  const hasGuide = content.includes("step-guide") || content.includes("Step 1") || content.includes("3단계");
  const hasFaq = content.includes("faq-accordion") || content.includes("<details");
  const hasTable = content.includes("<table");
  const hasCrawlMesh = content.includes("crawl-mesh-grid");
  check(
    `AUDIT-4SECT-${pageTag}`,
    `[${pageTag}] 4대 필수 섹션 (가이드/FAQ/실측 테이블) 및 1-Hop 크롤 메쉬 탑재`,
    hasGuide && hasFaq && hasTable && hasCrawlMesh,
    "필수 콘텐츠 섹션 또는 .crawl-mesh-grid 내부 링크 그물망이 누락되었습니다.",
    true
  );

  // 2대 바이럴 백링크 루프 버튼 확인
  const hasShareBtn = content.includes("copyShareBtn");
  const hasMarkdownBtn = content.includes("copyMarkdownBtn");
  check(`AUDIT-VIRAL-${pageTag}`, `[${pageTag}] 2대 바이럴 백링크 루프 버튼 탑재`, hasShareBtn && hasMarkdownBtn, "공유 링크 또는 마크다운 복사 버튼이 누락되었습니다.", true);
}

// 2. 단독 정적 정책 페이지 무결성 검증
console.log(`\n\x1b[34m[Inspecting Standalone Legal Policy Pages]\x1b[0m`);
for (const policyPath of policyPages) {
  const exists = fs.existsSync(policyPath);
  const rel = path.relative(rootDir, policyPath);
  const isKoPolicy = rel.includes(`${path.sep}ko-kr${path.sep}`);
  const prefix = isKoPolicy ? "/ko-kr" : "";
  const tag = rel.replace(/[\\/]/g, "_").replace(/^mvp_/, "").replace(/\.html$/, "").toUpperCase();
  check(`AUDIT-LEGAL-${tag}`, `독립 정적 정책 페이지 존재 (${rel})`, exists, `${rel} 파일이 없습니다.`, true);
  if (exists) {
    const raw = fs.readFileSync(policyPath, "utf-8");
    const hasCanonical = raw.includes('rel="canonical"');
    const hasContact = raw.includes("contact@");
    const hasFooter4 =
      raw.includes(`${prefix}/privacy.html`) &&
      raw.includes(`${prefix}/terms.html`) &&
      raw.includes(`${prefix}/about.html`) &&
      raw.includes(`${prefix}/contact.html`);
    check(`AUDIT-LEGAL-VALID-${tag}`, `${rel} Canonical, 연락처 및 4대 푸터 링크 완비`, hasCanonical && hasContact && hasFooter4, "정책 페이지 규격 미달", true);
  }
}

// 3. CSS 렌더링 및 한국어 조판 헌법 검증 (mvp/styles.css)
const cssPath = path.join(rootDir, "mvp", "styles.css");
if (!fs.existsSync(cssPath)) {
  check("AUDIT-CSS-EXISTS", "스타일시트(mvp/styles.css) 존재 여부", false, "mvp/styles.css 파일이 없습니다.", true);
} else {
  console.log(`\n\x1b[34m[Inspecting: mvp/styles.css]\x1b[0m`);
  const cssContent = fs.readFileSync(cssPath, "utf-8");

  const hasKoreanWrap = cssContent.includes("word-break: keep-all") && cssContent.includes("overflow-wrap: break-word");
  check("AUDIT-CSS-WRAP", "한국어 조판: word-break: keep-all & overflow-wrap 적용", hasKoreanWrap, "한국어 줄바꿈 CSS 규칙이 누락되었습니다.", true);

  const hasBalance = cssContent.includes("text-wrap: balance") || cssContent.includes("text-wrap: pretty");
  check("AUDIT-CSS-BALANCE", "텍스트 래핑: text-wrap balance/pretty 적용", hasBalance, "텍스트 래핑 규칙이 누락되었습니다.", true);

  const hasTabularNums = cssContent.includes("tabular-nums");
  check("AUDIT-CSS-TABULAR", "세무 숫자 정렬: font-variant-numeric: tabular-nums 적용", hasTabularNums, "숫자 등폭 정렬 CSS 규칙이 누락되었습니다.", true);

  const hasClsSlot = cssContent.includes("contain: layout") && cssContent.includes("min-height:");
  check("AUDIT-CSS-CLS", "애드센스 CLS 0 방어 CSS 규격 준비 (min-height & contain)", hasClsSlot, "광고 슬롯 CLS 방어 CSS가 누락되었습니다.", true);
}

// 4. 검색엔진 색인용 robots.txt, sitemap.xml 및 1:1 Hreflang 양방향 대칭 검증
console.log(`\n\x1b[34m[Inspecting Search Console Indexing Assets: robots.txt & sitemap.xml]\x1b[0m`);
const robotsPath = path.join(rootDir, "mvp", "robots.txt");
const sitemapPath = path.join(rootDir, "mvp", "sitemap.xml");
const hasRobots = fs.existsSync(robotsPath) && fs.readFileSync(robotsPath, "utf-8").includes("https://paytaxhub.com/sitemap.xml");
const sitemapRaw = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, "utf-8") : "";
const sitemapLocMatches = sitemapRaw.match(/<loc>https:\/\/paytaxhub\.com[^<]*<\/loc>/g) || [];
const hasSitemap =
  sitemapLocMatches.length >= 32 &&
  sitemapRaw.includes("https://paytaxhub.com/en-us/") &&
  sitemapRaw.includes("https://paytaxhub.com/en-us/guides/qbi-20-deduction-w2-1099/") &&
  sitemapRaw.includes("https://paytaxhub.com/en-us/guides/state-tax-1099-comparison/") &&
  sitemapRaw.includes("https://paytaxhub.com/en-kr/korea-freelance-tax/") &&
  sitemapRaw.includes("https://paytaxhub.com/ko-kr/guides/") &&
  sitemapRaw.includes("https://paytaxhub.com/methodology/") &&
  sitemapRaw.includes("https://paytaxhub.com/ko-kr/methodology/") &&
  sitemapRaw.includes("https://paytaxhub.com/contact.html") &&
  sitemapRaw.includes("https://paytaxhub.com/ko-kr/contact.html");
check("AUDIT-SEO-ROBOTS", "검색엔진·AI 검색 크롤러 허용 및 학습 봇 분리(mvp/robots.txt)", hasRobots && fs.readFileSync(robotsPath, "utf-8").includes("Claude-SearchBot"), "mvp/robots.txt 파일이 없거나 검색/AI 크롤러 규칙이 불완전합니다.", true);
check("AUDIT-SEO-SITEMAP", `표준 XML 사이트맵(mvp/sitemap.xml) 및 32개 이상 라우트 등록 (현재 ${sitemapLocMatches.length}개)`, hasSitemap, "mvp/sitemap.xml 라우트가 32개 미만이거나 필수 ISO 로케일·가이드·방법론 경로가 누락되었습니다.", true, ">= 32 URLs", `${sitemapLocMatches.length} URLs`);

const adsTxtPath = path.join(rootDir, "mvp", "ads.txt");
const hasAdsTxt = fs.existsSync(adsTxtPath) && fs.readFileSync(adsTxtPath, "utf-8").includes("pub-3734423172731921");
check("AUDIT-ADS-TXT", "구글 애드센스 mvp/ads.txt 게시자 ID 정합성", hasAdsTxt, "mvp/ads.txt 파일이 없거나 게시자 ID가 누락되었습니다.", true);

const faviconPath = path.join(rootDir, "mvp", "favicon.svg");
const rootHtml = fs.existsSync(path.join(rootDir, "mvp", "index.html")) ? fs.readFileSync(path.join(rootDir, "mvp", "index.html"), "utf-8") : "";
const hasHeadAssets =
  fs.existsSync(faviconPath) &&
  rootHtml.includes('rel="icon"') &&
  rootHtml.includes('property="og:title"') &&
  rootHtml.includes('name="google-adsense-account" content="ca-pub-3734423172731921"') &&
  rootHtml.includes("adsbygoogle.js?client=ca-pub-3734423172731921");
check("AUDIT-ADSENSE-HEAD", "파비콘·OG 메타태그 및 애드센스 소유확인/심사 스크립트 탑재", hasHeadAssets, "파비콘, OG 태그 또는 애드센스 메타/스크립트가 누락되었습니다.", true);

const vercelJsonPath = path.join(rootDir, "vercel.json");
const vercelConfig = fs.existsSync(vercelJsonPath) ? JSON.parse(fs.readFileSync(vercelJsonPath, "utf-8")) : {};
const hasTrailingSlashMatch = vercelConfig.trailingSlash === true && vercelConfig.cleanUrls === false;
const redirects = Array.isArray(vercelConfig.redirects) ? vercelConfig.redirects : [];
const hasLegacy301 =
  redirects.some((r) => r.source === "/health-insurance/" && r.destination === "/ko-kr/health-insurance/" && r.permanent === true) &&
  redirects.some((r) => r.source === "/en/korea-freelance-tax/" && r.destination === "/en-kr/korea-freelance-tax/" && r.permanent === true) &&
  redirects.some((r) => r.source === "/en-kr/" && r.destination === "/en-kr/korea-freelance-tax/" && r.permanent === true) &&
  redirects.some((r) => r.source === "/en/" && r.destination === "/" && r.permanent === true) &&
  !redirects.some((r) => r.source === "/");
const headerList = Array.isArray(vercelConfig.headers) ? vercelConfig.headers.flatMap((h) => h.headers || []) : [];
const cspHeader = headerList.find((h) => h.key === "Content-Security-Policy")?.value || "";
const hasSecurityHeaders =
  headerList.some((h) => h.key === "X-Content-Type-Options" && h.value === "nosniff") &&
  cspHeader.includes("default-src 'self'") &&
  cspHeader.includes("https://pagead2.googlesyndication.com") &&
  cspHeader.includes("https://fundingchoicesmessages.google.com") &&
  cspHeader.includes("frame-src");
check(
  "AUDIT-VERCEL-ROUTING",
  "Vercel 라우팅(trailingSlash: true, cleanUrls: false), 301/빈경로 리다이렉트 및 AdSense 허용 CSP 헤더 적용",
  hasTrailingSlashMatch && hasLegacy301 && hasSecurityHeaders,
  "vercel.json의 trailingSlash/cleanUrls, 리다이렉트(/en-kr/, /en/) 또는 AdSense CSP 화이트리스트 설정이 누락되었습니다.",
  true
);

// 클라이언트 JS 보안 및 전 계산기 공유 쿼리 복원 검증 (mvp/app.js)
const appJsPath = path.join(rootDir, "mvp", "app.js");
const appJsRaw = fs.existsSync(appJsPath) ? fs.readFileSync(appJsPath, "utf-8") : "";
const isSafeJs = !/(innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new\s+Function\s*\()/i.test(appJsRaw);
const hasAllQueryRestore =
  /initWithholding33Page[\s\S]*location\.search/.test(appJsRaw) &&
  /initSeverancePage[\s\S]*location\.search/.test(appJsRaw);
check(
  "AUDIT-CLIENT-JS-SECURITY",
  "클라이언트 JS DOM XSS 방어 및 /33-tax/·/severance/ 공유 링크 쿼리 복원 무결성",
  isSafeJs && hasAllQueryRestore,
  "app.js에 위험 DOM API가 있거나 /33-tax/·/severance/ 공유 링크 복원이 누락되었습니다.",
  true
);

// Hreflang ISO 자기참조·교차 무결성 검증 (구형 /en/korea-freelance-tax/ 잔존 차단)
const hasLegacyEnLink = toolPages.some(
  (p) => fs.existsSync(p) && fs.readFileSync(p, "utf-8").includes("paytaxhub.com/en/korea-freelance-tax/")
);
const selfRefRoutesOk = [
  { file: path.join(rootDir, "mvp", "index.html"), lang: "en", url: "https://paytaxhub.com/" },
  { file: path.join(rootDir, "mvp", "en-us", "index.html"), lang: "en-US", url: "https://paytaxhub.com/en-us/" },
  { file: path.join(rootDir, "mvp", "en-kr", "korea-freelance-tax", "index.html"), lang: "en", url: "https://paytaxhub.com/en-kr/korea-freelance-tax/" },
  { file: path.join(rootDir, "mvp", "ko-kr", "index.html"), lang: "ko-KR", url: "https://paytaxhub.com/ko-kr/" }
].every(({ file, lang, url }) => {
  if (!fs.existsSync(file)) return false;
  const html = fs.readFileSync(file, "utf-8");
  return html.includes(`hreflang="${lang}" href="${url}"`);
});
check(
  "AUDIT-HREFLANG-RECIPROCAL",
  "ISO 로케일 Hreflang 자기참조 무결성 및 구형 /en/ 링크 완전 제거",
  !hasLegacyEnLink && selfRefRoutesOk,
  "구형 /en/ 링크가 남아 있거나 ISO 로케일 자기참조 hreflang 태그가 누락되었습니다.",
  true
);

const contrast = saveGateResult("AUDIT", failures, passedIds);

console.log("\n---------------------------------------------------------");
console.log(`오딧 결과 요약: 통과 ${passed}건 / 경고 ${warnings}건 / 오류 ${errors}건`);
if (contrast.resolvedSinceLastRun.length > 0) {
  console.log(`\x1b[32m[Behavioral Contrast] 직전 실행 대비 해결된 항목: ${contrast.resolvedSinceLastRun.join(", ")}\x1b[0m`);
}
if (contrast.newlyRegressed.length > 0) {
  console.log(`\x1b[31m[Behavioral Contrast] 직전 실행 대비 신규 퇴행 항목: ${contrast.newlyRegressed.join(", ")}\x1b[0m`);
}
console.log("---------------------------------------------------------");

if (errors > 0) {
  console.error("\x1b[31m✖ 품질 오딧 실패! .agent/failures.json 에러 페이로드를 확인하고 수정하세요.\x1b[0m\n");
  process.exit(1);
} else {
  console.log("\x1b[32m✔ 2026 구글 애드센스(YMYL) & SEO/GEO/AEO 품질 심사를 100% 통과했습니다.\x1b[0m\n");
  process.exit(0);
}
