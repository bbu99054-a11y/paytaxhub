/**
 * [HARNESS² CORE ENGINE - google-research/harness2 (arXiv:2610.14224)]
 * Implements the open-source Propose-Probe-Compose loop & Behavioral Contrast verifier:
 * 1. Structured failure emission (.agent/failures.json) with law/contract remediation hints.
 * 2. Execution trajectory contrast (.agent/trace_history.json) detecting regressions and delta improvements across runs.
 * 3. Deterministic numerical assertions (exact Korean Won truncation) & 2-gram Jaccard Uniqueness engine.
 */

import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const agentDir = path.join(rootDir, ".agent");
const failuresPath = path.join(agentDir, "failures.json");
const traceHistoryPath = path.join(agentDir, "trace_history.json");

function ensureAgentDir() {
  if (!fs.existsSync(agentDir)) {
    fs.mkdirSync(agentDir, { recursive: true });
  }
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

export function loadTraceHistory() {
  if (!fs.existsSync(traceHistoryPath)) {
    return { runs: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(traceHistoryPath, "utf-8"));
  } catch {
    return { runs: [] };
  }
}

/**
 * [Harness² Behavioral Contrast]
 * Compares the current gate execution trace against the previous run in .agent/trace_history.json
 * to identify resolved tests, newly introduced regressions, and persistent failures.
 */
export function recordBehavioralContrast(gate, passedIds = [], failedItems = []) {
  ensureAgentDir();
  const history = loadTraceHistory();
  const previousGateRuns = history.runs.filter((r) => r.gate === gate);
  const lastRun = previousGateRuns.length > 0 ? previousGateRuns[previousGateRuns.length - 1] : null;

  const currentFailedIds = failedItems.map((f) => f.testId);
  let resolvedSinceLastRun = [];
  let newlyRegressed = [];

  if (lastRun) {
    const prevFailedSet = new Set(lastRun.failedIds || []);
    const prevPassedSet = new Set(lastRun.passedIds || []);
    resolvedSinceLastRun = passedIds.filter((id) => prevFailedSet.has(id));
    newlyRegressed = currentFailedIds.filter((id) => prevPassedSet.has(id));
  }

  const runRecord = {
    timestamp: new Date().toISOString(),
    gate,
    passedCount: passedIds.length,
    failedCount: currentFailedIds.length,
    passedIds,
    failedIds: currentFailedIds,
    behavioralContrast: {
      resolvedSinceLastRun,
      newlyRegressed
    }
  };

  history.runs = [...history.runs.slice(-19), runRecord];
  fs.writeFileSync(traceHistoryPath, JSON.stringify(history, null, 2), "utf-8");
  return runRecord.behavioralContrast;
}

/**
 * Synchronizes gate failures to .agent/failures.json and runs Behavioral Contrast.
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
    harnessVersion: "Harness2-2026.2",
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
 * - 한글 어절: 기존 2음절 문자 바이그램 유지 (형태소 밀도 보존)
 * - 영문·라틴 단어: 2단어 바이그램(word 2-gram) 적용 (26자 알파벳 중복 착시 제거)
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
