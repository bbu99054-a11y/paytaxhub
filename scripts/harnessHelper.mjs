/**
 * PayTaxHub Verification Harness Helpers
 * - Lightweight regression contrast via .agent/.last_run.json (untracked, ~300B)
 * - Structured failure emission to .agent/failures.json on errors only
 * - Quiet-first CLI output (--verbose / -v / HARNESS_VERBOSE=1 for full logs)
 * - Route manifest loader (.agent/route_manifest.json) & multilingual 2-gram Jaccard engine
 */

import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const agentDir = path.join(rootDir, ".agent");
const failuresPath = path.join(agentDir, "failures.json");
const lastRunPath = path.join(agentDir, ".last_run.json");
const manifestPath = path.join(agentDir, "route_manifest.json");

export function isVerboseMode() {
  return (
    process.argv.includes("--verbose") ||
    process.argv.includes("-v") ||
    process.env.HARNESS_VERBOSE === "1"
  );
}

function ensureAgentDir() {
  if (!fs.existsSync(agentDir)) {
    fs.mkdirSync(agentDir, { recursive: true });
  }
}

export function loadRouteManifest() {
  if (!fs.existsSync(manifestPath)) {
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  } catch {
    return null;
  }
}

export function saveRouteManifest(manifest) {
  ensureAgentDir();
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf-8");
}

export function loadFailures() {
  if (!fs.existsSync(failuresPath)) {
    return { timestamp: new Date().toISOString(), totalFailed: 0, failures: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(failuresPath, "utf-8"));
  } catch {
    return { timestamp: new Date().toISOString(), totalFailed: 0, failures: [] };
  }
}

function loadLastRuns() {
  if (!fs.existsSync(lastRunPath)) {
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(lastRunPath, "utf-8"));
  } catch {
    return {};
  }
}

/**
 * Compares the current gate execution against the previous run in .agent/.last_run.json
 * without storing thousands of redundant passedIds.
 */
export function recordBehavioralContrast(gate, passedIds = [], failedItems = []) {
  ensureAgentDir();
  const lastRuns = loadLastRuns();
  const prev = lastRuns[gate] || null;

  const currentFailedIds = failedItems.map((f) => f.testId);
  const passedSet = new Set(passedIds);
  let resolvedSinceLastRun = [];
  let newlyRegressed = [];

  if (prev) {
    const prevFailedSet = new Set(prev.failedIds || []);
    resolvedSinceLastRun = [...prevFailedSet].filter((id) => passedSet.has(id));
    newlyRegressed = currentFailedIds.filter((id) => !prevFailedSet.has(id));
  }

  lastRuns[gate] = {
    timestamp: new Date().toISOString(),
    passedCount: passedIds.length,
    failedCount: currentFailedIds.length,
    failedIds: currentFailedIds
  };

  fs.writeFileSync(lastRunPath, JSON.stringify(lastRuns, null, 2), "utf-8");
  return { resolvedSinceLastRun, newlyRegressed };
}

/**
 * Synchronizes gate failures to .agent/failures.json and records regression contrast.
 */
export function saveGateResult(gate, gateFailures, passedIds = []) {
  const contrast = recordBehavioralContrast(gate, passedIds, gateFailures);
  const current = loadFailures();
  const otherFailures = current.failures.filter((f) => f.gate !== gate);
  const enrichedGateFailures = gateFailures.map((f) => ({
    ...f,
    isRegression: contrast.newlyRegressed.includes(f.testId)
  }));
  const combinedFailures = [...otherFailures, ...enrichedGateFailures];

  if (combinedFailures.length === 0) {
    if (fs.existsSync(failuresPath)) {
      fs.unlinkSync(failuresPath);
    }
    return contrast;
  }

  ensureAgentDir();
  const payload = {
    harnessVersion: "PayTaxHub-v3",
    timestamp: new Date().toISOString(),
    totalFailed: combinedFailures.length,
    behavioralContrast: contrast,
    failures: combinedFailures
  };

  fs.writeFileSync(failuresPath, JSON.stringify(payload, null, 2), "utf-8");
  return contrast;
}

/**
 * Deterministic numeric delta helper for tax & health insurance math verification.
 */
export function computeNumericDiff(expected, actual) {
  if (typeof expected !== "number" || typeof actual !== "number") {
    return { exactMatch: expected === actual, delta: null };
  }
  const delta = actual - expected;
  return {
    exactMatch: delta === 0,
    delta,
    formattedDelta: delta === 0 ? "0원 (오차 없음)" : `${delta > 0 ? "+" : ""}${delta.toLocaleString("ko-KR")}원 오차`
  };
}

/**
 * 다국어 2-gram 셔블 생성기 (pSEO 고유율 검증용)
 * - 한글 어절: 2음절 문자 바이그램
 * - 영문·라틴 단어: 2단어 바이그램(word 2-gram)
 */
export function getKoreanBigrams(text) {
  const clean = text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\w\s가-힣]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const shingles = new Set();
  const tokens = clean.split(" ").filter(Boolean);
  const latinWords = [];

  for (const tok of tokens) {
    if (/[가-힣]/.test(tok)) {
      for (let i = 0; i < tok.length - 1; i++) {
        shingles.add(tok.substring(i, i + 2));
      }
    } else {
      latinWords.push(tok.toLowerCase());
    }
  }

  for (let i = 0; i < latinWords.length - 1; i++) {
    shingles.add(`${latinWords[i]} ${latinWords[i + 1]}`);
  }

  return shingles;
}

/**
 * 두 텍스트 간 자카드 유사도(0.0 ~ 1.0) 연산
 */
export function computeJaccardSimilarity(textA, textB) {
  const setA = getKoreanBigrams(textA);
  const setB = getKoreanBigrams(textB);
  if (setA.size === 0 && setB.size === 0) return 0;

  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) {
      intersection++;
    }
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : Number((intersection / union).toFixed(4));
}
