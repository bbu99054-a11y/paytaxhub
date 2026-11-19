#!/usr/bin/env node
/**
 * Gate 3: Same-Silo pSEO 2-gram Jaccard Uniqueness Gate
 * - Reads published non-policy routes from .agent/route_manifest.json
 * - Compares only pages within the same locale/silo (eliminates cross-language O(N^2) noise)
 * - Enforces pairwise similarity <= 40% (uniqueness >= 60%), warns above 32%
 * - Quiet-first output (--verbose for all pair scores)
 */

import fs from "node:fs";
import path from "node:path";
import { computeJaccardSimilarity, saveGateResult, loadRouteManifest, isVerboseMode } from "./harnessHelper.mjs";

const rootDir = process.cwd();
const verbose = isVerboseMode();

let passed = 0;
let warnings = 0;
let errors = 0;
const passedIds = [];
const failures = [];

function check(testId, label, ok, msg = "", expected = "<= 40.0%", actual = "") {
  if (ok) {
    if (verbose) console.log(` \x1b[32m✔ OK\x1b[0m   : [${testId}] ${label}`);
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
      hint: "템플릿 문구 복제를 줄이고 페이지별 고유 법령·수치 테이블(Information Gain >= 60%)을 보강하세요."
    });
  }
}

// 1. 코어 자카드 연산기 자체 검증
const sampleTaxA = "직장인 부업 종합소득세 합산 과세표준과 건강보험 보수외 소득 2,000만 원 임계점 시뮬레이터입니다.";
const sampleTaxB = "직장인 부업 종합소득세 합산 과세표준과 건강보험 보수외 소득 2,000만 원 임계점 시뮬레이터입니다.";
const sampleSeveranceC = "퇴직 전 3개월 평균임금과 통상임금을 교차 비교하여 근로기준법상 유리한 퇴직금을 산정합니다.";

const simIdentical = computeJaccardSimilarity(sampleTaxA, sampleTaxB);
check("SIM-01", "동일 텍스트 자카드 유사도 1.0 산출", simIdentical === 1.0, `산출값: ${simIdentical}`, 1.0, simIdentical);

const simDisjoint = computeJaccardSimilarity(sampleTaxA, sampleSeveranceC);
check("SIM-02", "이질 텍스트 자카드 유사도 15% 미만 산출", simDisjoint < 0.15, `산출값: ${simDisjoint}`, "< 0.15", simDisjoint);

// 2. 발행된 콘텐츠 페이지 수집 (manifest 기반, 실로별 그룹핑)
function extractMainContent(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const mainMatch = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return mainMatch ? mainMatch[1] : raw;
}

const manifest = loadRouteManifest();
const targetPages = manifest
  ? manifest.pages.filter((p) => p.kind !== "policy" && p.status !== "draft")
  : [];

if (targetPages.length === 0) {
  check(
    "SIM-ROUTES-EXIST",
    "유사도 검증 대상 발행 라우트 존재 여부",
    false,
    ".agent/route_manifest.json에 발행된 콘텐츠 라우트가 없습니다. npm run build를 먼저 실행하세요.",
    ">= 1 route",
    "0 routes"
  );
} else {
  const bySilo = new Map();
  for (const page of targetPages) {
    const list = bySilo.get(page.silo) || [];
    list.push(page);
    bySilo.set(page.silo, list);
  }

  let globalMaxSim = 0;
  let globalWorstPair = "N/A";
  let totalPairs = 0;

  for (const [silo, pages] of bySilo.entries()) {
    if (pages.length < 2) continue;

    const contents = pages.map((p) => ({
      route: p.route,
      main: extractMainContent(path.join(rootDir, p.file))
    }));

    for (let i = 0; i < contents.length; i++) {
      for (let j = i + 1; j < contents.length; j++) {
        totalPairs++;
        const similarity = computeJaccardSimilarity(contents[i].main, contents[j].main);
        const simPercent = (similarity * 100).toFixed(1);
        const uniqueness = ((1 - similarity) * 100).toFixed(1);

        if (similarity > globalMaxSim) {
          globalMaxSim = similarity;
          globalWorstPair = `${contents[i].route} <-> ${contents[j].route}`;
        }

        if (similarity > 0.32 && similarity <= 0.40) {
          console.warn(` \x1b[33m▲ WARN\x1b[0m : [${silo}] 근접 유사도 (${simPercent}%) ${contents[i].route} <-> ${contents[j].route}`);
          warnings++;
        }

        check(
          `SIM-${silo.toUpperCase()}-${i}-${j}`,
          `[${silo}] ${contents[i].route} vs ${contents[j].route} -> 고유율 ${uniqueness}% (유사도 ${simPercent}%)`,
          similarity <= 0.40,
          `유사도 ${simPercent}% > 40% 임계치 초과`,
          "<= 40.0%",
          `${simPercent}%`
        );
      }
    }
  }

  const contrast = saveGateResult("SIMILARITY", failures, passedIds);
  if (contrast.resolvedSinceLastRun.length > 0) {
    console.log(`\x1b[32m[SIMILARITY Delta] Resolved: ${contrast.resolvedSinceLastRun.join(", ")}\x1b[0m`);
  }
  if (contrast.newlyRegressed.length > 0) {
    console.error(`\x1b[31m[SIMILARITY Delta] Regressed: ${contrast.newlyRegressed.join(", ")}\x1b[0m`);
  }

  if (errors > 0) {
    console.error(
      `\x1b[31m✖ [Gate 3 SIMILARITY] FAIL: ${errors} pairs exceeded 40% across ${totalPairs} same-silo pairs (max: ${(globalMaxSim * 100).toFixed(1)}% @ ${globalWorstPair})\x1b[0m`
    );
    process.exit(1);
  } else {
    console.log(
      `\x1b[32m✔ [Gate 3 SIMILARITY] PASS: ${totalPairs} same-silo pairs across ${targetPages.length} pages (max: ${(globalMaxSim * 100).toFixed(1)}% @ ${globalWorstPair}, ${warnings} warnings)\x1b[0m`
    );
    process.exit(0);
  }
}

saveGateResult("SIMILARITY", failures, passedIds);
process.exit(1);
