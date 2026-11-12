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
  path.join(rootDir, "mvp", "health-insurance", "index.html"),
  path.join(rootDir, "mvp", "33-tax", "index.html"),
  path.join(rootDir, "mvp", "severance", "index.html"),
  path.join(rootDir, "mvp", "en", "korea-freelance-tax", "index.html")
];

const policyPages = [
  path.join(rootDir, "mvp", "privacy.html"),
  path.join(rootDir, "mvp", "terms.html"),
  path.join(rootDir, "mvp", "about.html")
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
  const isEnglish = relativePath.includes("en");

  // Title & Meta Description
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  check(`AUDIT-TITLE-${pageTag}`, `[${pageTag}] 타이틀 태그 존재`, title.length > 0, "타이틀이 비어 있습니다.", true, "Non-empty string", title);
  check(`AUDIT-TITLE-LEN-${pageTag}`, `[${pageTag}] 타이틀 적정 길이 (18~85자)`, title.length >= 18 && title.length <= 85, `현재 ${title.length}자`, false, "18~85자", `${title.length}자`);

  const metaDescMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  const metaDesc = metaDescMatch ? metaDescMatch[1].trim() : "";
  check(`AUDIT-DESC-${pageTag}`, `[${pageTag}] 메타 디스크립션 존재`, metaDesc.length > 0, "메타 설명이 없습니다.", true, "Non-empty string", metaDesc);

  // Canonical & Hreflang
  const hasCanonical = content.includes('rel="canonical"');
  const hasHreflang = content.includes('rel="alternate"') && content.includes("hreflang=");
  check(`AUDIT-CANON-${pageTag}`, `[${pageTag}] Canonical URL 명시`, hasCanonical, "Canonical 링크가 누락되었습니다.", true);
  check(`AUDIT-HREF-${pageTag}`, `[${pageTag}] 다국어 Hreflang 상호 교차 태그 명시`, hasHreflang, "Hreflang 태그가 누락되었습니다.", true);

  // Schema.org JSON-LD (WebApplication + FAQPage)
  const hasJsonLd = content.includes("application/ld+json");
  const hasWebAppSchema = content.includes('"@type": "WebApplication"') || content.includes('"@type":"WebApplication"');
  const hasFaqSchema = content.includes('"@type": "FAQPage"') || content.includes('"@type":"FAQPage"');
  check(`AUDIT-SCHEMA-${pageTag}`, `[${pageTag}] Schema.org WebApplication & FAQPage 탑재`, hasJsonLd && hasWebAppSchema && hasFaqSchema, "JSON-LD 구조화 데이터가 누락되었습니다.", true);

  // 정량 텍스트 규격 (Thin Content 원천 방지)
  const cleanText = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const textLength = cleanText.length;
  check(
    `AUDIT-TEXT-LEN-${pageTag}`,
    `[${pageTag}] 정량 텍스트 볼륨 (최소 1,800자 이상)`,
    textLength >= 1800,
    `현재 순수 텍스트 ${textLength}자`,
    true,
    ">= 1800자",
    `${textLength}자`,
    "세법·건보료 법령 근거 해설, 구간별 비교표, 3단계 가이드, FAQ를 보강하여 1,800자 이상 확보하세요."
  );

  // YMYL 세무 면책조항(Disclaimer) 및 법령 기준 명시 확인
  const hasDisclaimer = isEnglish
    ? /disclaimer|informational purposes|not tax advice|National Tax Service/i.test(cleanText)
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

  // 정책 문서 링크 및 푸터 확인
  const hasPrivacy = content.includes("개인정보처리방침") || content.includes("Privacy Policy");
  const hasTerms = content.includes("이용약관") || content.includes("Terms of Service");
  const hasAbout = (content.includes("서비스 소개") || content.includes("About")) && content.includes("contact@");
  check(`AUDIT-POLICIES-${pageTag}`, `[${pageTag}] 필수 정책 문서 (개인정보/약관/소개+이메일) 완비`, hasPrivacy && hasTerms && hasAbout, "필수 정책 문서 링크 또는 문의처가 누락되었습니다.", true);

  // 시맨틱 랜드마크 & 단일 H1
  const hasHeader = /<header\b[^>]*>/i.test(content) && /<\/header>/i.test(content);
  const hasMain = /<main\b[^>]*>/i.test(content) && /<\/main>/i.test(content);
  const hasFooter = /<footer\b[^>]*>/i.test(content) && /<\/footer>/i.test(content);
  check(`AUDIT-SEMANTIC-${pageTag}`, `[${pageTag}] 시맨틱 랜드마크 (header, main, footer) 완비`, hasHeader && hasMain && hasFooter, "시맨틱 태그가 누락되었습니다.", true);

  const h1Matches = content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  check(`AUDIT-H1-${pageTag}`, `[${pageTag}] 단일 H1 메인 제목 규격`, h1Matches.length === 1, `H1 태그가 ${h1Matches.length}개 발견되었습니다.`, true, "1개", `${h1Matches.length}개`);

  // 미완성 슬롭(Lazy Stubs) 및 마크다운 볼드 기호(**) 노출 배제
  const hasLazyStubs = /\b(TODO|FIXME|Lorem ipsum|임시 텍스트)\b/i.test(content);
  const hasRawBoldMarkdown = /\*\*[^*]+\*\*/.test(cleanText);
  check(`AUDIT-SLOP-${pageTag}`, `[${pageTag}] 미완성 슬롭 및 본문 **볼드** 기호 노출 배제`, !hasLazyStubs && !hasRawBoldMarkdown, "미완성 텍스트 또는 ** 마크다운 기호가 노출되었습니다.", true);

  // 4대 필수 섹션 (도구, 3단계 가이드, FAQ, 실측 비교 테이블)
  const hasGuide = content.includes("step-guide") || content.includes("Step 1") || content.includes("3단계");
  const hasFaq = content.includes("faq-accordion") || content.includes("<details");
  const hasTable = content.includes("<table");
  check(`AUDIT-4SECT-${pageTag}`, `[${pageTag}] 4대 필수 섹션 (가이드/FAQ/실측 테이블) 탑재`, hasGuide && hasFaq && hasTable, "필수 콘텐츠 섹션이 누락되었습니다.", true);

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
  const tag = path.basename(policyPath, ".html").toUpperCase();
  check(`AUDIT-LEGAL-${tag}`, `독립 정적 정책 페이지 존재 (${rel})`, exists, `${rel} 파일이 없습니다.`, true);
  if (exists) {
    const raw = fs.readFileSync(policyPath, "utf-8");
    const hasCanonical = raw.includes('rel="canonical"');
    const hasContact = raw.includes("contact@");
    check(`AUDIT-LEGAL-VALID-${tag}`, `${rel} Canonical 및 공식 연락처 완비`, hasCanonical && hasContact, "정책 페이지 규격 미달", true);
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
