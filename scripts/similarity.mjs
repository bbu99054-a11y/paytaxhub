#!/usr/bin/env node
/**
 * [HARNESS² SIMILARITY PROBE - google-research/harness2]
 * Gate 3: 2026 pSEO Jaccard Uniqueness Ratio Quality Gate (Scaled Content Abuse 방어)
 * Enforces: Pairwise Content Similarity <= 40% (Information Gain Uniqueness >= 60%).
 */

import fs from "node:fs";
import path from "node:path";
import { computeJaccardSimilarity, saveGateResult } from "./harnessHelper.mjs";

console.log("\x1b[33m%s\x1b[0m", "=========================================================");
console.log("\x1b[33m%s\x1b[0m", " 🧬 GATE 3: 2026 pSEO JACCARD UNIQUENESS & INFORMATION GAIN GATE");
console.log("\x1b[33m%s\x1b[0m", "=========================================================");

const rootDir = process.cwd();
let passed = 0;
let errors = 0;
const passedIds = [];
const failures = [];

function check(testId, label, ok, msg = "", isFatal = true, expected = "<= 40%", actual = "") {
  if (ok) {
    console.log(` \x1b[32m✔ OK\x1b[0m   : [${testId}] ${label}`);
    passed++;
    passedIds.push(testId);
  } else {
    console.error(` \x1b[31m✖ ERROR\x1b[0m: [${testId}] ${label} -> ${msg}`);
    errors++;
    failures.push({
      gate: "SIMILARITY",
      testId,
      description: label,
      expected: String(expected),
      actual: String(actual),
      details: String(msg),
      hint: "구글의 Scaled Content Abuse(대량 생성 어뷰징) 방지를 위해 라우트별 고유 세법·건보료 데이터(Information Gain)를 60% 이상 확보하세요."
    });
  }
}

// 1. 코어 자카드 유사도 수학 연산기 자체 검증 (세무·건보료 도메인 샘플)
const sampleTaxA = "직장인 부업 종합소득세 합산 과세표준과 건강보험 보수외 소득 2,000만 원 임계점 시뮬레이터입니다.";
const sampleTaxB = "직장인 부업 종합소득세 합산 과세표준과 건강보험 보수외 소득 2,000만 원 임계점 시뮬레이터입니다.";
const sampleSeveranceC = "퇴직 전 3개월 평균임금과 통상임금을 교차 비교하여 근로기준법상 유리한 퇴직금을 산정합니다.";

const simIdentical = computeJaccardSimilarity(sampleTaxA, sampleTaxB);
check("SIM-01", "동일 세무 텍스트 자카드 유사도 1.0 (100%) 산출", simIdentical === 1.0, `산출값: ${simIdentical}`, true, 1.0, simIdentical);

const simDisjoint = computeJaccardSimilarity(sampleTaxA, sampleSeveranceC);
check("SIM-02", "이질적 세무·노무 텍스트 자카드 유사도 15% 이하 산출", simDisjoint < 0.15, `산출값: ${simDisjoint}`, true, "< 0.15", simDisjoint);

// 2. mvp 디렉토리 내 정적 도구 페이지 수집 (정책 문서 제외)
function findToolHtmlFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findToolHtmlFiles(fullPath, fileList);
    } else if (entry.isFile() && entry.name === "index.html") {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const htmlFiles = findToolHtmlFiles(path.join(rootDir, "mvp"));

function extractMainContent(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const mainMatch = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return mainMatch ? mainMatch[1] : raw;
}

console.log(`\n\x1b[34m[분석 대상 도구 라우트 수: ${htmlFiles.length}개]\x1b[0m`);

if (htmlFiles.length === 0) {
  check(
    "SIM-ROUTES-EXIST",
    "유사도 검증 대상 도구 라우트(mvp/**/index.html) 존재 여부",
    false,
    "mvp/ 디렉토리에 생성된 index.html 라우트가 없습니다.",
    true,
    ">= 5 routes",
    "0 routes"
  );
} else {
  let maxSimilarity = 0;
  let worstPair = "";

  for (let i = 0; i < htmlFiles.length; i++) {
    for (let j = i + 1; j < htmlFiles.length; j++) {
      const fileA = htmlFiles[i];
      const fileB = htmlFiles[j];
      const contentA = extractMainContent(fileA);
      const contentB = extractMainContent(fileB);
      const similarity = computeJaccardSimilarity(contentA, contentB);

      const relA = path.relative(rootDir, fileA);
      const relB = path.relative(rootDir, fileB);

      if (similarity > maxSimilarity) {
        maxSimilarity = similarity;
        worstPair = `${relA} <-> ${relB}`;
      }

      const uniqueness = ((1 - similarity) * 100).toFixed(1);
      const simPercent = (similarity * 100).toFixed(1);

      check(
        `SIM-PAIR-${i}-${j}`,
        `라우트 고유성 [${relA} vs ${relB}] -> 고유율 ${uniqueness}% (유사도 ${simPercent}%)`,
        similarity <= 0.40,
        `유사도가 40%를 초과했습니다 (${simPercent}%). 템플릿 문구 복제를 줄이고 고유 세법 수치 테이블을 보강하세요.`,
        true,
        "<= 40.0%",
        `${simPercent}%`
      );
    }
  }

  console.log(`\n\x1b[36m[최대 유사도 쌍]: ${worstPair || "N/A"} (${(maxSimilarity * 100).toFixed(1)}%)\x1b[0m`);
}

const contrast = saveGateResult("SIMILARITY", failures, passedIds);

console.log("\n---------------------------------------------------------");
console.log(`유사도 게이트 요약: 통과 ${passed}건 / 오류 ${errors}건`);
if (contrast.resolvedSinceLastRun.length > 0) {
  console.log(`\x1b[32m[Behavioral Contrast] 직전 실행 대비 해결된 항목: ${contrast.resolvedSinceLastRun.join(", ")}\x1b[0m`);
}
console.log("---------------------------------------------------------");

if (errors > 0) {
  console.error("\x1b[31m✖ pSEO 고유성 게이트 실패! .agent/failures.json을 확인하세요.\x1b[0m\n");
  process.exit(1);
} else {
  console.log("\x1b[32m✔ 모든 정적 라우트가 고유 정보 비율(Uniqueness Ratio) >= 60% 기준을 통과했습니다.\x1b[0m\n");
  process.exit(0);
}
