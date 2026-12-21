/**
 * [CLIENT-SIDE INTERACTIVE CONTROLLER]
 * PayTaxHub 글로벌 ISO 로케일(/, /en-us/, /en-kr/, /ko-kr/) 전 라우트를
 * 외부 서버 전송 0바이트로 구동하는 브라우저 컨트롤러.
 * 2026 / 2027 듀얼 연도 세법 전환 및 구조화 문의 제보 지원.
 * DOM XSS 방어 준수 (textContent 및 createElement 안전 API만 사용).
 */

import {
  simulateSideJobTax,
  calculateWithholding,
  calculateSeverancePay,
  buildCsvWithBom,
  deserializeShareQuery,
  KRW_PER_USD_REFERENCE
} from "./core/kr/taxEngine.mjs";

import {
  simulateUsSideHustleTax,
  calculateUsHourlyEquivalent,
  buildUsCsv,
  deserializeUsShareQuery,
  US_TAX_BY_YEAR
} from "./core/us/usTaxEngine.mjs";

import {
  simulateGlobalFreelanceRate,
  buildGlobalCsv,
  deserializeGlobalShareQuery
} from "./core/global/globalRateEngine.mjs";

function isEnglishPage() {
  return document.documentElement.lang.toLowerCase().startsWith("en");
}

function getInitialShareQuery() {
  return window.__PTH_SHARED_QUERY__ || window.location.search || "";
}

function detectSilo() {
  const p = window.location.pathname || "/";
  if (p.startsWith("/ko-kr")) return "ko-kr";
  if (p.startsWith("/en-us")) return "en-us";
  if (p.startsWith("/en-kr")) return "en-kr";
  return "global";
}

/**
 * Privacy-safe GA4 custom telemetry: strictly structural metadata (tool_id, silo, action).
 * Never transmits user salary, revenue, expense, or tax amounts.
 */
function trackToolEvent(eventName, params = {}) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, {
    silo: detectSilo(),
    page_path: window.location.pathname,
    ...params
  });
}

/**
 * Fires a single debounced calc_action("input_calculate") per page load
 * strictly on user input/change events (never on initial SSR hydration),
 * without ever reading or transmitting numeric form values.
 */
function createInputActionTracker(toolId, delayMs = 1500) {
  let timer = null;
  let fired = false;
  return function markUserInput() {
    if (fired) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fired = true;
      trackToolEvent("calc_action", { tool_id: toolId, action: "input_calculate" });
    }, delayMs);
  };
}

function formatWon(n, isEn = false) {
  const num = Math.round(Number(n) || 0);
  return isEn ? `KRW ${num.toLocaleString("en-US")}` : `${num.toLocaleString("ko-KR")}원`;
}

function formatUsd(n, decimals = 0) {
  const num = Number(n) || 0;
  return (
    "$" +
    num.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })
  );
}

function formatReadableUnit(val, mode = "krw_ko") {
  const num = Math.round(Number(val) || 0);
  if (mode === "usd") {
    if (num <= 0) return "$0";
    if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
    if (num >= 1_000) return `$${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    return formatUsd(num);
  }
  if (mode === "krw_en") {
    if (num <= 0) return "KRW 0 (~$0)";
    const usdApprox = Math.round(num / KRW_PER_USD_REFERENCE);
    const krwShort =
      num >= 1_000_000 ? `KRW ${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M` : `KRW ${num.toLocaleString("en-US")}`;
    return `${krwShort} (~${formatUsd(usdApprox)})`;
  }
  if (num <= 0) return "0원";
  const eok = Math.floor(num / 100_000_000);
  const man = Math.floor((num % 100_000_000) / 10_000);
  const rest = num % 10_000;
  const parts = [];
  if (eok > 0) parts.push(`${eok.toLocaleString("ko-KR")}억`);
  if (man > 0) parts.push(`${man.toLocaleString("ko-KR")}만`);
  if (rest > 0 && eok === 0) parts.push(`${rest.toLocaleString("ko-KR")}`);
  return `${parts.join(" ")}원`;
}

function bindLiveUnitBadge(inputEl, mode = "krw_ko") {
  if (!inputEl || inputEl.type === "hidden") return null;
  const group = inputEl.closest(".form-group");
  if (!group) return null;
  const label = group.querySelector("label");
  if (!label) return null;

  let badge = group.querySelector(".kr-unit-badge");
  if (!badge) {
    const row = document.createElement("div");
    row.className = "label-row";
    label.parentNode.insertBefore(row, label);
    row.appendChild(label);
    badge = document.createElement("span");
    badge.className = "kr-unit-badge tabular-nums";
    row.appendChild(badge);
  }

  const updateBadge = () => {
    if (mode === "days") {
      const days = Math.max(0, Number(inputEl.value) || 0);
      const years = (days / 365).toFixed(1).replace(/\.0$/, "");
      badge.textContent = `약 ${years}년 (${days.toLocaleString()}일)`;
    } else if (mode === "persons_ko") {
      const cnt = Math.max(1, Number(inputEl.value) || 1);
      badge.textContent = `기본공제 ${(cnt * 150).toLocaleString()}만 원`;
    } else if (mode === "persons_en") {
      const cnt = Math.max(1, Number(inputEl.value) || 1);
      badge.textContent = `${cnt} person(s) · KRW ${(cnt * 1.5).toFixed(1)}M deduct`;
    } else {
      badge.textContent = formatReadableUnit(inputEl.value, mode);
    }
  };

  inputEl.addEventListener("input", updateBadge);
  updateBadge();
  return updateBadge;
}

function syncPresetChips(attrName, currentVal) {
  const targetStr = String(currentVal);
  document.querySelectorAll(`[${attrName}]`).forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute(attrName) === targetStr);
  });
}

function bindSegmentedToggle(containerId, attrName, initialVal, onSelect) {
  const wrap = document.getElementById(containerId);
  let activeVal = String(initialVal);
  const syncUi = (val) => {
    activeVal = String(val);
    if (!wrap) return;
    wrap.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      const matched = btn.getAttribute(attrName) === activeVal;
      btn.setAttribute("aria-pressed", String(matched));
    });
  };
  if (wrap) {
    wrap.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute(attrName);
        if (!next || next === activeVal) return;
        syncUi(next);
        onSelect(next);
      });
    });
    syncUi(activeVal);
  }
  return {
    get: () => activeVal,
    set: (val) => syncUi(val)
  };
}

function showFeedback(msg) {
  const el = document.getElementById("actionFeedback");
  if (!el) return;
  el.textContent = msg;
  setTimeout(() => {
    if (el.textContent === msg) el.textContent = "";
  }, 3500);
}

async function copyToClipboard(text, successMsg) {
  const isEn = isEnglishPage();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showFeedback(successMsg);
  } catch {
    showFeedback(
      isEn
        ? "Clipboard copy failed. Please check browser permissions."
        : "클립보드 복사에 실패했습니다. 브라우저 권한을 확인해 주세요."
    );
  }
}

function triggerCsvDownload(csvText, filename) {
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

function closeMobileNavMenu() {
  const nav = document.getElementById("primary-nav");
  const btn = document.querySelector(".nav-toggle");
  if (!nav || !btn) return;
  nav.classList.remove("is-open");
  btn.setAttribute("aria-expanded", "false");
}

function closeRegionMenu() {
  const trigger = document.querySelector(".region-trigger");
  const menu = document.getElementById("region-menu");
  if (!trigger || !menu) return;
  if (typeof menu.hidePopover === "function" && menu.matches(":popover-open")) {
    menu.hidePopover();
  }
  menu.classList.remove("is-open");
  trigger.setAttribute("aria-expanded", "false");
}

/**
 * Region Switcher Popover (native Popover + Anchor Positioning fallback)
 */
function initRegionSwitcher() {
  const trigger = document.querySelector(".region-trigger");
  const menu = document.getElementById("region-menu");
  if (!trigger || !menu) return;

  const hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
  if (!hasNativePopover) {
    menu.removeAttribute("popover");
    trigger.addEventListener("click", () => {
      const next = !menu.classList.contains("is-open");
      if (next) closeMobileNavMenu();
      menu.classList.toggle("is-open", next);
      trigger.setAttribute("aria-expanded", String(next));
    });
    document.addEventListener("click", (e) => {
      if (!trigger.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
    return;
  }

  menu.addEventListener("toggle", (event) => {
    const isOpen = event.newState === "open";
    if (isOpen) closeMobileNavMenu();
    trigger.setAttribute("aria-expanded", String(isOpen));
    if (isOpen && !CSS.supports("position-area", "block-end")) {
      const rect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const left = Math.max(12, Math.min(window.innerWidth - menuRect.width - 12, rect.right - menuRect.width));
      menu.style.top = `${Math.round(rect.bottom + 6)}px`;
      menu.style.left = `${Math.round(left)}px`;
      menu.style.right = "auto";
    }
  });
}

/**
 * Mobile Hamburger Navigation Menu (<= 860px)
 */
function initMobileNavMenu() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const next = !nav.classList.contains("is-open");
    if (next) closeRegionMenu();
    nav.classList.toggle("is-open", next);
    btn.setAttribute("aria-expanded", String(next));
  });

  document.addEventListener("click", (e) => {
    if (!btn.contains(e.target) && !nav.contains(e.target)) {
      closeMobileNavMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMobileNavMenu();
      btn.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 861px)");
  desktopQuery.addEventListener("change", (e) => {
    if (e.matches) closeMobileNavMenu();
  });
}

/**
 * 1. Global Root (/) Controller
 */
function initGlobalRatePage() {
  const rateEl = document.getElementById("glHourlyRateInput");
  const hrsEl = document.getElementById("glHoursWeekInput");
  const wksEl = document.getElementById("glWeeksYearInput");
  const expEl = document.getElementById("glExpenseRatioInput");
  const ccEl = document.getElementById("glCountrySelect");
  const customGroup = document.getElementById("glCustomRateGroup");
  const customInput = document.getElementById("glCustomTaxInput");
  if (!rateEl || !hrsEl || !wksEl) return;

  let initialYear = 2027;
  const initGlSearch = getInitialShareQuery();
  if (initGlSearch) {
    const sp = new URLSearchParams(initGlSearch);
    const r = deserializeGlobalShareQuery(initGlSearch);
    if (r.taxYear) initialYear = r.taxYear;
    if (sp.has("rate") && Number.isFinite(r.hourlyRate)) rateEl.value = String(Math.min(2500, Math.max(0, r.hourlyRate)));
    if (sp.has("hrs") && Number.isFinite(r.hoursPerWeek)) hrsEl.value = String(Math.min(80, Math.max(1, r.hoursPerWeek)));
    if (sp.has("wks") && Number.isFinite(r.weeksPerYear)) wksEl.value = String(Math.min(52, Math.max(1, r.weeksPerYear)));
    if (sp.has("exp") && Number.isFinite(r.expenseRatio) && expEl) {
      expEl.value = String(Math.min(80, Math.max(0, Math.round(r.expenseRatio * 100))));
    }
    if (sp.has("cc") && ccEl) {
      const hasOpt = Array.from(ccEl.options).some((o) => o.value === r.benchmarkCountry);
      if (hasOpt) ccEl.value = r.benchmarkCountry;
    }
    if (sp.has("ctr") && customInput && Number.isFinite(r.customTaxRate)) {
      customInput.value = String(Number((r.customTaxRate * 100).toFixed(1)));
    }
  }

  let latest = null;
  const yearToggle = bindSegmentedToggle("glTaxYearGroup", "data-tax-year", initialYear, () => {
    renderGlobal();
    trackToolEvent("calc_action", { tool_id: "global_rate", action: "year_toggle" });
  });

  function renderGlobal() {
    const taxYear = Number(yearToggle.get()) || 2027;
    const cc = ccEl ? ccEl.value : "us";
    if (customGroup) customGroup.hidden = cc !== "custom";

    const hourlyRate = Math.min(2500, Math.max(0, Number(rateEl.value) || 0));
    syncPresetChips("data-gl-rate", hourlyRate);

    const rawCtr = customInput ? customInput.value.trim() : "";
    const parsedCtr = rawCtr === "" ? 25 : Number(rawCtr);
    const customTaxRate = Math.min(60, Math.max(0, Number.isFinite(parsedCtr) ? parsedCtr : 25)) / 100;

    latest = simulateGlobalFreelanceRate({
      taxYear,
      hourlyRate,
      hoursPerWeek: Number(hrsEl.value) || 35,
      weeksPerYear: Number(wksEl.value) || 48,
      expenseRatio: Math.min(80, Math.max(0, Number(expEl?.value) || 0)) / 100,
      benchmarkCountry: cc,
      customTaxRate
    });

    const netOut = document.getElementById("glNetAnnualOut");
    const netHrOut = document.getElementById("glNetHourlyOut");
    const grossOut = document.getElementById("glGrossAnnualOut");
    const taxOut = document.getElementById("glActiveTaxOut");

    if (netOut) netOut.textContent = formatUsd(latest.netAnnualTakeHomeUsd);
    if (netHrOut) netHrOut.textContent = `${formatUsd(latest.effectiveNetHourlyUsd, 2)} / hr`;
    if (grossOut) grossOut.textContent = formatUsd(latest.annualGrossUsd);
    if (taxOut) taxOut.textContent = `${formatUsd(latest.activeTaxUsd)} (${latest.effectiveBurdenOnGrossPct}%)`;

    const setRow = (prefix, b) => {
      const t = document.getElementById(`${prefix}Tax`);
      const p = document.getElementById(`${prefix}Pct`);
      const n = document.getElementById(`${prefix}Net`);
      if (t) t.textContent = formatUsd(b.totalTaxUsd);
      if (p) p.textContent = `${b.effectiveTaxOnProfitPct}%`;
      if (n) n.textContent = formatUsd(b.netTakeHomeUsd);
    };
    setRow("glBenchUs", latest.benchmarks.us);
    setRow("glBenchUk", latest.benchmarks.uk);
    setRow("glBenchKr", latest.benchmarks.kr);
  }

  const trackGlobalInput = createInputActionTracker("global_rate");
  const onGlobalInput = () => {
    renderGlobal();
    trackGlobalInput();
  };
  [rateEl, hrsEl, wksEl, expEl, customInput].forEach((el) => el && el.addEventListener("input", onGlobalInput));
  if (ccEl) ccEl.addEventListener("change", onGlobalInput);
  document.querySelectorAll("[data-gl-rate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rateEl.value = btn.getAttribute("data-gl-rate");
      renderGlobal();
      trackToolEvent("calc_action", { tool_id: "global_rate", action: "preset_click" });
    });
  });

  const calcBtn = document.getElementById("glCalcBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      renderGlobal();
      trackToolEvent("calc_action", { tool_id: "global_rate", action: "calculate" });
    });
  }

  const resetBtn = document.getElementById("glResetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      yearToggle.set(2027);
      rateEl.value = "75";
      hrsEl.value = "35";
      wksEl.value = "48";
      if (expEl) expEl.value = "15";
      if (ccEl) ccEl.value = "us";
      if (customInput) customInput.value = "25";
      renderGlobal();
      showFeedback("Reset to default 2027 freelance benchmark values.");
      trackToolEvent("calc_action", { tool_id: "global_rate", action: "reset" });
    });
  }

  const csvBtn = document.getElementById("glCsvBtn");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      if (!latest) renderGlobal();
      triggerCsvDownload(buildGlobalCsv(latest), `paytaxhub-global-freelance-benchmark-${latest.taxYear}.csv`);
      showFeedback(`${latest.taxYear} CSV report downloaded.`);
      trackToolEvent("csv_download", { tool_id: "global_rate" });
    });
  }

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (!latest) renderGlobal();
      copyToClipboard(`${window.location.origin}/?${latest.shareUrlQuery}`, "Share link copied to clipboard.");
      trackToolEvent("share_copy", { tool_id: "global_rate", share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!latest) renderGlobal();
      copyToClipboard(latest.markdownReport, "Markdown benchmark report copied.");
      trackToolEvent("share_copy", { tool_id: "global_rate", share_type: "markdown" });
    });
  }

  renderGlobal();
}

/**
 * 2. US W-2 + 1099-NEC Side-Hustle Simulator (/en-us/)
 */
function initUsSideHustlePage() {
  const w2El = document.getElementById("usW2Input");
  const g1099El = document.getElementById("us1099GrossInput");
  const expEl = document.getElementById("us1099ExpInput");
  const statusEl = document.getElementById("usFilingStatusSelect");
  const stateEl = document.getElementById("usStateSelect");
  const customStateGroup = document.getElementById("usCustomStateGroup");
  const customStateInput = document.getElementById("usCustomStateInput");
  if (!w2El || !g1099El) return;

  let initialYear = 2027;
  const initUsSearch = getInitialShareQuery();
  if (initUsSearch) {
    const sp = new URLSearchParams(initUsSearch);
    const r = deserializeUsShareQuery(initUsSearch);
    if (r.taxYear) initialYear = r.taxYear;
    if (sp.has("w2") && Number.isFinite(r.w2Gross)) w2El.value = String(Math.max(0, Math.floor(r.w2Gross)));
    if (sp.has("g1099") && Number.isFinite(r.gross1099)) g1099El.value = String(Math.max(0, Math.floor(r.gross1099)));
    if (sp.has("exp") && Number.isFinite(r.expenses1099) && expEl) expEl.value = String(Math.max(0, Math.floor(r.expenses1099)));
    if (sp.has("status") && statusEl && US_TAX_BY_YEAR[2027].brackets[r.filingStatus]) statusEl.value = r.filingStatus;
    if (sp.has("st") && stateEl && Number.isFinite(r.stateTaxRate)) {
      const matched = Array.from(stateEl.options).find((o) => o.value !== "custom" && Math.abs(Number(o.value) - r.stateTaxRate) < 0.0001);
      if (matched) {
        stateEl.value = matched.value;
      } else {
        stateEl.value = "custom";
        if (customStateInput) customStateInput.value = String((r.stateTaxRate * 100).toFixed(2));
      }
    }
  }

  const upW2 = bindLiveUnitBadge(w2El, "usd");
  const up1099 = bindLiveUnitBadge(g1099El, "usd");
  const upExp = bindLiveUnitBadge(expEl, "usd");
  let latest = null;

  const yearToggle = bindSegmentedToggle("usTaxYearGroup", "data-tax-year", initialYear, () => {
    renderUs();
    trackToolEvent("calc_action", { tool_id: "us_w2_1099", action: "year_toggle" });
  });

  function syncUsYearLabels(taxYear) {
    const cfg = US_TAX_BY_YEAR[taxYear] || US_TAX_BY_YEAR[2027];
    if (statusEl) {
      const labels = {
        single: `Single ($${cfg.standardDeductions.single.toLocaleString("en-US")} Standard Deduction)`,
        mfj: `Married Filing Jointly ($${cfg.standardDeductions.mfj.toLocaleString("en-US")} Standard Deduction)`,
        hoh: `Head of Household ($${cfg.standardDeductions.hoh.toLocaleString("en-US")} Standard Deduction)`
      };
      Array.from(statusEl.options).forEach((opt) => {
        if (labels[opt.value]) opt.textContent = labels[opt.value];
      });
    }
    const statusLabel = document.getElementById("usFilingStatusLabel");
    if (statusLabel) statusLabel.textContent = `Federal Filing Status (${taxYear} Standard Deduction)`;
    const capTitle = document.getElementById("usCapTitle");
    if (capTitle) capTitle.textContent = `${taxYear} SSA $${cfg.oasdiWageCap.toLocaleString("en-US")} OASDI Wage Cap Usage`;
  }

  function renderUs() {
    const taxYear = Number(yearToggle.get()) || 2027;
    const cfg = US_TAX_BY_YEAR[taxYear] || US_TAX_BY_YEAR[2027];
    syncUsYearLabels(taxYear);

    if (upW2) upW2();
    if (up1099) up1099();
    if (upExp) upExp();

    const w2Val = Math.max(0, Number(w2El.value) || 0);
    const g1099Val = Math.max(0, Number(g1099El.value) || 0);
    syncPresetChips("data-us-w2", w2Val);
    syncPresetChips("data-us-g1099", g1099Val);

    const isCustomState = stateEl && stateEl.value === "custom";
    if (customStateGroup) customStateGroup.hidden = !isCustomState;
    const stateTaxRate = isCustomState
      ? Math.min(15, Math.max(0, Number(customStateInput?.value) || 0)) / 100
      : Number(stateEl?.value || 0.05);

    latest = simulateUsSideHustleTax({
      taxYear,
      w2Gross: w2Val,
      gross1099: g1099Val,
      expenses1099: Number(expEl?.value) || 0,
      filingStatus: statusEl?.value || "single",
      stateTaxRate
    });

    const totalOut = document.getElementById("usTotalTaxOut");
    const qtrOut = document.getElementById("usQuarterlyOut");
    const seOut = document.getElementById("usSeTaxOut");
    const takeOut = document.getElementById("usTakeHomeOut");
    const bracketOut = document.getElementById("usBracketOut");
    const fedOut = document.getElementById("usFedTaxOut");
    const qbiOut = document.getElementById("usQbiOut");
    const stOut = document.getElementById("usStateTaxOut");
    const capPctOut = document.getElementById("usCapPercentOut");
    const capFill = document.getElementById("usCapFill");
    const capCaption = document.getElementById("usCapCaption");

    if (totalOut) totalOut.textContent = formatUsd(latest.total1099TaxLiability);
    if (qtrOut) qtrOut.textContent = `${formatUsd(latest.quarterlyEstimated1040Es)} / qtr`;
    if (seOut) seOut.textContent = formatUsd(latest.totalSeTax);
    if (takeOut) takeOut.textContent = formatUsd(latest.net1099TakeHome);
    if (bracketOut) {
      const wRate = Math.round(latest.w2MarginalRate * 100);
      const cRate = Math.round(latest.combinedMarginalRate * 100);
      bracketOut.textContent = `${wRate}% -> ${cRate}% (${latest.isBracketJumped ? "Bracket Jump" : "Unchanged"})`;
    }
    if (fedOut) fedOut.textContent = formatUsd(latest.incrementalFederalTax);
    if (qbiOut) qbiOut.textContent = formatUsd(latest.qbiDeduction);
    if (stOut) stOut.textContent = formatUsd(latest.stateTaxOn1099);

    const combinedCapUsed = Math.min(cfg.oasdiWageCap, latest.input.w2Gross + latest.nese);
    const capPct = Number(((combinedCapUsed / cfg.oasdiWageCap) * 100).toFixed(1));
    if (capPctOut) capPctOut.textContent = `${capPct}%`;
    if (capFill) {
      capFill.style.width = `${Math.min(100, capPct)}%`;
      capFill.style.backgroundColor = capPct >= 100 ? "#057a55" : "#0d7a5f";
    }
    if (capCaption) {
      if (latest.oasdiSavedByW2Cap > 0) {
        capCaption.textContent = `${taxYear} OASDI cap reached! W-2 wages shielded ${formatUsd(latest.oasdiSavedByW2Cap)} in 12.4% Social Security tax.`;
      } else {
        const roomLeft = Math.max(0, cfg.oasdiWageCap - combinedCapUsed);
        capCaption.textContent = `${formatUsd(roomLeft)} remaining below the $${cfg.oasdiWageCap.toLocaleString("en-US")} ${taxYear} OASDI wage base limit.`;
      }
    }
  }

  const trackUsInput = createInputActionTracker("us_w2_1099");
  const onUsInput = () => {
    renderUs();
    trackUsInput();
  };
  [w2El, g1099El, expEl, customStateInput].forEach((el) => el && el.addEventListener("input", onUsInput));
  [statusEl, stateEl].forEach((el) => el && el.addEventListener("change", onUsInput));

  document.querySelectorAll("[data-us-w2]").forEach((btn) => {
    btn.addEventListener("click", () => {
      w2El.value = btn.getAttribute("data-us-w2");
      renderUs();
      trackToolEvent("calc_action", { tool_id: "us_w2_1099", action: "preset_click" });
    });
  });
  document.querySelectorAll("[data-us-g1099]").forEach((btn) => {
    btn.addEventListener("click", () => {
      g1099El.value = btn.getAttribute("data-us-g1099");
      renderUs();
      trackToolEvent("calc_action", { tool_id: "us_w2_1099", action: "preset_click" });
    });
  });

  const calcBtn = document.getElementById("usCalcBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      renderUs();
      trackToolEvent("calc_action", { tool_id: "us_w2_1099", action: "calculate" });
    });
  }

  const resetBtn = document.getElementById("usResetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      yearToggle.set(2027);
      w2El.value = "95000";
      g1099El.value = "35000";
      if (expEl) expEl.value = "5000";
      if (statusEl) statusEl.value = "single";
      if (stateEl) stateEl.value = "0.05";
      renderUs();
      showFeedback("Reset to 2027 US W-2 + 1099 baseline.");
      trackToolEvent("calc_action", { tool_id: "us_w2_1099", action: "reset" });
    });
  }

  const csvBtn = document.getElementById("usCsvBtn");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      if (!latest) renderUs();
      triggerCsvDownload(buildUsCsv(latest), `paytaxhub-us-1099-tax-${latest.taxYear}.csv`);
      showFeedback(`${latest.taxYear} US 1099 CSV downloaded.`);
      trackToolEvent("csv_download", { tool_id: "us_w2_1099" });
    });
  }

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (!latest) renderUs();
      copyToClipboard(`${window.location.origin}/en-us/?${latest.shareUrlQuery}`, "Share link copied to clipboard.");
      trackToolEvent("share_copy", { tool_id: "us_w2_1099", share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!latest) renderUs();
      copyToClipboard(latest.markdownReport, "Markdown tax summary copied.");
      trackToolEvent("share_copy", { tool_id: "us_w2_1099", share_type: "markdown" });
    });
  }

  renderUs();
}

/**
 * 3. US 1099 vs W-2 Hourly Rate Converter (/en-us/1099-hourly-rate/)
 */
function initUsHourlyPage() {
  const modeEl = document.getElementById("usHrModeSelect");
  const amtEl = document.getElementById("usHrAmountInput");
  const amtLabel = document.getElementById("usHrAmountLabel");
  const wksEl = document.getElementById("usHrWeeksInput");
  const hrsEl = document.getElementById("usHrHoursInput");
  const expEl = document.getElementById("usHrExpInput");
  const stEl = document.getElementById("usHrStateInput");
  if (!modeEl || !amtEl) return;

  let initialYear = 2027;
  const initHrSearch = getInitialShareQuery();
  if (initHrSearch) {
    const sp = new URLSearchParams(initHrSearch);
    if (sp.get("year") === "2026" || sp.get("year") === "2027") initialYear = Number(sp.get("year"));
    if (sp.get("mode") === "w2_to_hourly" || sp.get("mode") === "hourly_to_w2") modeEl.value = sp.get("mode");
    if (sp.has("amt") && Number.isFinite(Number(sp.get("amt")))) amtEl.value = String(Math.max(0, Number(sp.get("amt"))));
    if (sp.has("wks") && wksEl && Number.isFinite(Number(sp.get("wks")))) wksEl.value = String(Math.min(52, Math.max(1, Number(sp.get("wks")))));
    if (sp.has("hrs") && hrsEl && Number.isFinite(Number(sp.get("hrs")))) hrsEl.value = String(Math.min(80, Math.max(1, Number(sp.get("hrs")))));
    if (sp.has("exp") && expEl && Number.isFinite(Number(sp.get("exp")))) expEl.value = String(Math.max(0, Number(sp.get("exp"))));
    if (sp.has("st") && stEl && Number.isFinite(Number(sp.get("st")))) stEl.value = String(Math.min(15, Math.max(0, Number(sp.get("st")))));
  }

  let latest = null;
  const yearToggle = bindSegmentedToggle("usHrTaxYearGroup", "data-tax-year", initialYear, () => {
    renderHr();
    trackToolEvent("calc_action", { tool_id: "us_1099_hourly", action: "year_toggle" });
  });

  function renderHr() {
    const taxYear = Number(yearToggle.get()) || 2027;
    const mode = modeEl.value;
    if (amtLabel) {
      amtLabel.textContent = mode === "w2_to_hourly" ? "Target W-2 Annual Salary (USD)" : "1099 Billable Hourly Rate (USD)";
    }
    latest = calculateUsHourlyEquivalent({
      taxYear,
      mode,
      amount: Number(amtEl.value) || 0,
      billableWeeksPerYear: Number(wksEl?.value) || 48,
      billableHoursPerWeek: Number(hrsEl?.value) || 35,
      annualExpenses: Number(expEl?.value) || 0,
      stateTaxRate: (Number(stEl?.value) || 0) / 100
    });

    const mainLabel = document.getElementById("usHrMainLabel");
    const mainOut = document.getElementById("usHrMainOut");
    const grossOut = document.getElementById("usHrGrossOut");
    const netOut = document.getElementById("usHrNetOut");
    const qtrOut = document.getElementById("usHrQtrOut");

    if (mode === "w2_to_hourly") {
      if (mainLabel) mainLabel.textContent = "Required 1099 Hourly Rate";
      if (mainOut) mainOut.textContent = `${formatUsd(latest.hourlyRate1099, 2)} / hr`;
    } else {
      if (mainLabel) mainLabel.textContent = "Equivalent W-2 Package Value";
      if (mainOut) mainOut.textContent = formatUsd(latest.equivalentW2Salary);
    }
    if (grossOut) grossOut.textContent = formatUsd(latest.gross1099Annual);
    if (netOut) netOut.textContent = formatUsd(latest.net1099TakeHome);
    if (qtrOut) qtrOut.textContent = `${formatUsd(latest.quarterlySetAside)} / qtr`;
  }

  const trackHrInput = createInputActionTracker("us_1099_hourly");
  const onHrInput = () => {
    renderHr();
    trackHrInput();
  };
  modeEl.addEventListener("change", () => {
    if (modeEl.value === "w2_to_hourly" && Number(amtEl.value) < 5000) amtEl.value = "100000";
    if (modeEl.value === "hourly_to_w2" && Number(amtEl.value) > 5000) amtEl.value = "85";
    onHrInput();
  });
  [amtEl, wksEl, hrsEl, expEl, stEl].forEach((el) => el && el.addEventListener("input", onHrInput));

  const calcBtn = document.getElementById("usHrCalcBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      renderHr();
      trackToolEvent("calc_action", { tool_id: "us_1099_hourly", action: "calculate" });
    });
  }

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const year = yearToggle.get();
      const q = `year=${year}&mode=${modeEl.value}&amt=${amtEl.value}&wks=${wksEl?.value || 48}&hrs=${hrsEl?.value || 35}&exp=${expEl?.value || 4000}&st=${stEl?.value || 5}`;
      copyToClipboard(`${window.location.origin}${window.location.pathname}?${q}`, "Share link copied to clipboard.");
      trackToolEvent("share_copy", { tool_id: "us_1099_hourly", share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!latest) renderHr();
      const md = [
        `### ${latest.taxYear} US 1099 vs W-2 Hourly Rate Summary`,
        "",
        "| Metric | Value |",
        "| :--- | :--- |",
        `| 1099 Hourly Rate | ${formatUsd(latest.hourlyRate1099, 2)} / hr (${latest.hoursPerYear} hrs/yr) |`,
        `| Gross Annual 1099 Billing | ${formatUsd(latest.gross1099Annual)} |`,
        `| Equivalent W-2 Compensation | ${formatUsd(latest.equivalentW2Salary)} |`,
        `| Net Annual 1099 Take-Home | ${formatUsd(latest.net1099TakeHome)} |`,
        `| Quarterly 1040-ES Reserve | ${formatUsd(latest.quarterlySetAside)} / qtr |`,
        "",
        "> Powered by [PayTaxHub US 1099 Hourly Converter](https://paytaxhub.com/en-us/1099-hourly-rate/)"
      ].join("\n");
      copyToClipboard(md, "Markdown rate summary copied.");
      trackToolEvent("share_copy", { tool_id: "us_1099_hourly", share_type: "markdown" });
    });
  }

  renderHr();
}

/**
 * 4. Korea Tax & NHIS Combined Simulator (/ko-kr/, /ko-kr/health-insurance/, /en-kr/korea-freelance-tax/)
 */
function initCombinedSimulator() {
  const salaryEl = document.getElementById("annualSalaryInput");
  const sideEl = document.getElementById("sideRevenueInput");
  const catEl = document.getElementById("expenseCategorySelect");
  const customExpGroup = document.getElementById("customExpenseGroup");
  const customExpInput = document.getElementById("customExpenseInput");
  const depEl = document.getElementById("dependentsInput");
  const wrateEl = document.getElementById("krWithholdingRateSelect");
  if (!salaryEl || !sideEl) return;

  const isEn = isEnglishPage();
  let initialYear = 2027;

  const initCombSearch = getInitialShareQuery();
  if (initCombSearch) {
    const sp = new URLSearchParams(initCombSearch);
    const restored = deserializeShareQuery(initCombSearch);
    if (restored.taxYear) initialYear = restored.taxYear;
    if (sp.has("salary") && Number.isFinite(restored.annualSalaryGross)) {
      salaryEl.value = String(Math.min(1_000_000_000, Math.max(0, Math.floor(restored.annualSalaryGross))));
    }
    if (sp.has("side") && Number.isFinite(restored.sideAnnualRevenueGross)) {
      sideEl.value = String(Math.min(1_000_000_000, Math.max(0, Math.floor(restored.sideAnnualRevenueGross))));
    }
    if (catEl && sp.has("cat")) {
      const hasOption = Array.from(catEl.options).some((opt) => opt.value === restored.category);
      if (hasOption) catEl.value = restored.category;
    }
    if (customExpInput && sp.has("expRate") && Number.isFinite(restored.customExpenseRate)) {
      customExpInput.value = String(Number((restored.customExpenseRate * 100).toFixed(1)));
    }
    if (depEl && sp.has("dep") && Number.isFinite(restored.dependentsCount)) {
      depEl.value = String(Math.min(15, Math.max(1, Math.floor(restored.dependentsCount))));
    }
    if (wrateEl && restored.withholdingRateType) {
      wrateEl.value = restored.withholdingRateType;
    } else if (wrateEl && restored.taxYear === 2026) {
      wrateEl.value = "3.3";
    }
  }

  const updateSalaryBadge = bindLiveUnitBadge(salaryEl, isEn ? "krw_en" : "krw_ko");
  const updateSideBadge = bindLiveUnitBadge(sideEl, isEn ? "krw_en" : "krw_ko");
  const updateDepBadge = bindLiveUnitBadge(depEl, isEn ? "persons_en" : "persons_ko");

  const combinedToolId = isEn
    ? "en_kr_tax"
    : window.location.pathname.includes("health-insurance")
    ? "ko_nhis"
    : "ko_njob";

  let latestResult = null;
  const yearToggle = bindSegmentedToggle("krTaxYearGroup", "data-tax-year", initialYear, (nextYear) => {
    if (wrateEl) {
      wrateEl.value = nextYear === "2026" ? "3.3" : "2.2";
    }
    render();
    trackToolEvent("calc_action", { tool_id: combinedToolId, action: "year_toggle" });
  });

  function render() {
    const taxYear = Number(yearToggle.get()) || 2027;
    const withholdingRateType = wrateEl ? wrateEl.value : taxYear === 2027 ? "2.2" : "3.3";
    const salary = Math.min(1_000_000_000, Math.max(0, Number(salaryEl.value) || 0));
    const side = Math.min(1_000_000_000, Math.max(0, Number(sideEl.value) || 0));
    const category = catEl ? catEl.value : "it_creator";
    const isCustomCat = category === "custom";
    if (customExpGroup) customExpGroup.hidden = !isCustomCat;

    const rawCustomExp = customExpInput ? customExpInput.value.trim() : "";
    const parsedExpPct = rawCustomExp === "" ? 60 : Number(rawCustomExp);
    const customExpenseRate = isCustomCat
      ? Math.min(95, Math.max(0, Number.isFinite(parsedExpPct) ? parsedExpPct : 60)) / 100
      : undefined;
    const dependentsCount = depEl ? Math.max(1, Number(depEl.value) || 1) : 1;

    if (updateSalaryBadge) updateSalaryBadge();
    if (updateSideBadge) updateSideBadge();
    if (updateDepBadge) updateDepBadge();

    syncPresetChips("data-preset-salary", salary);
    syncPresetChips("data-preset-side", side);

    latestResult = simulateSideJobTax({
      taxYear,
      withholdingRateType,
      annualSalaryGross: salary,
      sideAnnualRevenueGross: side,
      category,
      customExpenseRate,
      dependentsCount,
      locale: isEn ? "en" : "ko"
    });

    const netIncomeEl = document.getElementById("resNetSideIncome");
    const settlementEl = document.getElementById("resMaySettlement");
    const settlementBox = document.getElementById("kpiSettlementBox");
    const nhisMonthlyEl = document.getElementById("resNhisMonthly");
    const realTakeHomeEl = document.getElementById("resRealTakeHome");
    const bracketInfoEl = document.getElementById("resBracketInfo");
    const withheldLabelEl = document.getElementById("resWithheldLabel");
    const withheldInfoEl = document.getElementById("resWithheldInfo");
    const delta33El = document.getElementById("resDelta33Info");
    const ltcNoteEl = document.getElementById("resLtcRateNote");
    const flat19El = document.getElementById("resFlat19Info");
    const gaugeFill = document.getElementById("nhisGaugeFill");
    const gaugePercentEl = document.getElementById("nhisGaugePercent");
    const gaugeCaptionEl = document.getElementById("nhisGaugeCaption");

    if (netIncomeEl) netIncomeEl.textContent = formatWon(latestResult.netSideIncome, isEn);

    if (settlementEl) {
      const absVal = Math.abs(latestResult.mayFinalSettlementTax);
      if (latestResult.isRefundInMay) {
        settlementEl.textContent = isEn
          ? `- ${formatWon(absVal, true)} (Refund)`
          : `${formatWon(absVal)} 환급 예상`;
        if (settlementBox) settlementBox.className = "kpi-box highlight-refund";
      } else {
        settlementEl.textContent = isEn
          ? `+ ${formatWon(absVal, true)} (Due)`
          : `${formatWon(absVal)} 추가 납부`;
        if (settlementBox) settlementBox.className = "kpi-box highlight-pay";
      }
    }

    if (nhisMonthlyEl) nhisMonthlyEl.textContent = formatWon(latestResult.healthInsurance.additionalMonthlyTotal, isEn);
    if (realTakeHomeEl) realTakeHomeEl.textContent = formatWon(latestResult.realNetSideTakeHome, isEn);

    if (bracketInfoEl) {
      const sRate = Math.round(latestResult.salaryBracketRate * 100);
      const cRate = Math.round(latestResult.combinedBracketRate * 100);
      bracketInfoEl.textContent = isEn
        ? `${sRate}% -> ${cRate}% (${latestResult.isBracketJumped ? "Bracket Jump" : "Unchanged"})`
        : `본업 ${sRate}% · 합산 ${cRate}% (${latestResult.isBracketJumped ? "세율 구간 상승" : "동일 구간 유지"})`;
    }

    if (withheldLabelEl) {
      withheldLabelEl.textContent = isEn
        ? `${latestResult.withholdingRateLabel} Tax Already Withheld`
        : `기납부 ${latestResult.withholdingRateLabel} 원천징수세액`;
    }
    if (withheldInfoEl) withheldInfoEl.textContent = formatWon(latestResult.alreadyWithheldTax, isEn);

    if (delta33El) {
      if (latestResult.withholdingRateType === "2.2") {
        delta33El.textContent = isEn
          ? `+${formatWon(latestResult.cashflowDeltaVs33, true)} more upfront cash vs 3.3% (reduces May refund / raises May balance by same amount)`
          : `3.3% 대비 월중 선납 -${formatWon(latestResult.cashflowDeltaVs33)} (연간 실수령 동일, 5월 정산액 +${formatWon(latestResult.cashflowDeltaVs33)})`;
      } else {
        delta33El.textContent = isEn
          ? "3.3% withholding selected (2026 filing or exempt categories)"
          : "기존 3.3% 적용 (2026 귀속 5월 신고 또는 의료·보험모집·방판 예외 직종)";
      }
    }

    if (ltcNoteEl) {
      const ltcPct = (latestResult.healthInsurance.ltcRate * 100).toFixed(2);
      ltcNoteEl.textContent = `${taxYear} 귀속 적용 요율 · 건보료 7.19% + 장기요양 ${ltcPct}%`;
    }

    if (flat19El && latestResult.flatTax19Comparison) {
      const f = latestResult.flatTax19Comparison;
      if (f.annualSalaryGross <= 0) {
        flat19El.textContent = "Enter Korean salary > 0 to compare 20.9% flat vs progressive";
      } else if (f.recommendedOption === "flat19") {
        flat19El.textContent = `19% Flat wins (saves ${formatWon(f.annualSavingsAmount, true)}/yr vs progressive)`;
      } else {
        flat19El.textContent = `Progressive wins (saves ${formatWon(f.annualSavingsAmount, true)}/yr vs 20.9% flat)`;
      }
    }

    const pct = latestResult.healthInsurance.gaugePercentage;
    if (gaugePercentEl) gaugePercentEl.textContent = `${pct}%`;
    if (gaugeFill) {
      gaugeFill.style.width = `${Math.min(100, pct)}%`;
      gaugeFill.style.backgroundColor = pct > 100 ? "#c81e1e" : pct >= 80 ? "#b45309" : "#0d7a5f";
    }
    if (gaugeCaptionEl) {
      if (latestResult.healthInsurance.isExceeded) {
        gaugeCaptionEl.textContent = isEn
          ? `Exceeds KRW 20M threshold by ${formatWon(latestResult.healthInsurance.excessIncomeAnnual, true)}. Billed to home address only (HR not notified).`
          : `연 2,000만 원 기준을 ${formatWon(latestResult.healthInsurance.excessIncomeAnnual)} 초과했습니다. 회사에는 통보되지 않으며 자택으로 월 ${formatWon(latestResult.healthInsurance.additionalMonthlyTotal)}이 개별 고지됩니다.`;
      } else {
        gaugeCaptionEl.textContent = isEn
          ? `Safe margin: ${formatWon(latestResult.healthInsurance.safeMarginNetIncome, true)} net income remaining before extra NHIS charge.`
          : `임계점까지 순소득 여유분 ${formatWon(latestResult.healthInsurance.safeMarginNetIncome)} 남음 (현재 경비율 기준 연 매출 ${formatWon(latestResult.healthInsurance.safeMaxGrossRevenue)}까지 추가 건보료 0원)`;
      }
    }
  }

  const trackCombinedInput = createInputActionTracker(combinedToolId);
  const onCombinedInput = () => {
    render();
    trackCombinedInput();
  };

  salaryEl.addEventListener("input", onCombinedInput);
  sideEl.addEventListener("input", onCombinedInput);
  if (catEl) catEl.addEventListener("change", onCombinedInput);
  if (wrateEl) wrateEl.addEventListener("change", onCombinedInput);
  if (customExpInput) customExpInput.addEventListener("input", onCombinedInput);
  if (depEl) depEl.addEventListener("input", onCombinedInput);

  const calcBtn = document.getElementById("calcTriggerBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      render();
      trackToolEvent("calc_action", { tool_id: combinedToolId, action: "calculate" });
    });
  }

  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      yearToggle.set(2027);
      if (wrateEl) wrateEl.value = "2.2";
      salaryEl.value = salaryEl.defaultValue !== "" ? salaryEl.defaultValue : isEn ? "0" : "50000000";
      sideEl.value = sideEl.defaultValue !== "" ? sideEl.defaultValue : isEn ? "36000000" : "15000000";
      if (catEl) catEl.value = "it_creator";
      if (customExpInput) customExpInput.value = customExpInput.defaultValue || "60.0";
      if (depEl) depEl.value = depEl.defaultValue || "1";
      render();
      showFeedback(isEn ? "Reset to default 2027 values." : "2027 기본 시뮬레이션 값으로 초기화했습니다.");
      trackToolEvent("calc_action", { tool_id: combinedToolId, action: "reset" });
    });
  }

  document.querySelectorAll("[data-preset-salary]").forEach((btn) => {
    btn.addEventListener("click", () => {
      salaryEl.value = btn.getAttribute("data-preset-salary");
      render();
      trackToolEvent("calc_action", { tool_id: combinedToolId, action: "preset_click" });
    });
  });

  document.querySelectorAll("[data-preset-side]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sideEl.value = btn.getAttribute("data-preset-side");
      render();
      trackToolEvent("calc_action", { tool_id: combinedToolId, action: "preset_click" });
    });
  });

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (!latestResult) render();
      const url = `${window.location.origin}${window.location.pathname}?${latestResult.shareUrlQuery}`;
      copyToClipboard(url, isEn ? "Share link copied to clipboard!" : "현재 입력 조건이 담긴 공유 링크를 복사했습니다.");
      trackToolEvent("share_copy", { tool_id: combinedToolId, share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!latestResult) render();
      copyToClipboard(latestResult.markdownReport, isEn ? "Markdown report copied!" : "노션·슬랙용 마크다운 리포트와 출처 링크를 복사했습니다.");
      trackToolEvent("share_copy", { tool_id: combinedToolId, share_type: "markdown" });
    });
  }

  const csvBtn = document.getElementById("downloadCsvBtn");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      if (!latestResult) render();
      const locale = isEn ? "en" : "ko";
      const filename = isEn
        ? `korea-freelance-tax-${latestResult.taxYear}.csv`
        : `njob-tax-simulation-${latestResult.taxYear}.csv`;
      triggerCsvDownload(buildCsvWithBom(latestResult, locale), filename);
      showFeedback(isEn ? "UTF-8 CSV downloaded." : "엑셀 한글 깨짐 방지(UTF-8 BOM) CSV 파일을 저장했습니다.");
      trackToolEvent("csv_download", { tool_id: combinedToolId });
    });
  }

  render();
}

/**
 * 5. Korea 2.2% (2027) & 3.3% (2026/Exempt) Reverse Calculator (/ko-kr/33-tax/)
 */
function initWithholding33Page() {
  const amountEl = document.getElementById("w33AmountInput");
  const dirEl = document.getElementById("w33DirectionSelect");
  if (!amountEl || !dirEl) return;

  let initialRate = "2.2";
  const init33Search = getInitialShareQuery();
  if (init33Search) {
    const sp = new URLSearchParams(init33Search);
    if (sp.get("rate") === "3.3" || sp.get("year") === "2026") initialRate = "3.3";
    if (sp.get("rate") === "2.2" || sp.get("year") === "2027") initialRate = "2.2";
    if (sp.has("amt")) {
      const parsedAmt = Number(sp.get("amt"));
      if (Number.isFinite(parsedAmt)) {
        amountEl.value = String(Math.min(1_000_000_000, Math.max(0, Math.floor(parsedAmt))));
      }
    }
    if (sp.has("dir")) {
      const dirVal = sp.get("dir");
      if (dirVal === "gross_to_net" || dirVal === "net_to_gross") dirEl.value = dirVal;
    }
  }

  const updateAmtBadge = bindLiveUnitBadge(amountEl, "krw_ko");
  let lastRes = null;

  const rateToggle = bindSegmentedToggle("w33RateGroup", "data-wrate", initialRate, () => {
    update33();
    trackToolEvent("calc_action", { tool_id: "ko_33_tax", action: "rate_toggle" });
  });

  function update33() {
    if (updateAmtBadge) updateAmtBadge();
    const amount = Math.max(0, Number(amountEl.value) || 0);
    const direction = dirEl.value;
    const rateType = rateToggle.get() === "3.3" ? "3.3" : "2.2";
    lastRes = calculateWithholding({ amount, direction, rateType });

    const grossEl = document.getElementById("w33GrossOut");
    const tax30Label = document.getElementById("w33Tax30Label");
    const tax03Label = document.getElementById("w33Tax03Label");
    const totalLabel = document.getElementById("w33TotalTaxLabel");
    const tax30El = document.getElementById("w33Tax30Out");
    const tax03El = document.getElementById("w33Tax03Out");
    const totalTaxEl = document.getElementById("w33TotalTaxOut");
    const netEl = document.getElementById("w33NetOut");
    const gainEl = document.getElementById("w33GainOut");

    if (tax30Label) tax30Label.textContent = rateType === "2.2" ? "원천징수 소득세 (2.0%)" : "원천징수 소득세 (3.0%)";
    if (tax03Label) tax03Label.textContent = rateType === "2.2" ? "원천징수 지방소득세 (0.2%)" : "원천징수 지방소득세 (0.3%)";
    if (totalLabel) totalLabel.textContent = rateType === "2.2" ? "공제 원천징수 합계 (2.2%)" : "공제 원천징수 합계 (3.3%)";

    if (grossEl) grossEl.textContent = formatWon(lastRes.grossContractAmount);
    if (tax30El) tax30El.textContent = formatWon(lastRes.incomeTax);
    if (tax03El) tax03El.textContent = formatWon(lastRes.localTax);
    if (totalTaxEl) totalTaxEl.textContent = formatWon(lastRes.totalWithheld);
    if (netEl) netEl.textContent = formatWon(lastRes.netPayoutAmount);
    if (gainEl) {
      gainEl.textContent =
        rateType === "2.2"
          ? `+${formatWon(lastRes.payoutGainVs33)} (기존 3.3% 대비 월 실수령 증가 · 내년 5월 정산 반영)`
          : "기존 3.3% 기준 (2026 지급분 또는 의료·보험모집·방판 예외 직종)";
    }
  }

  const track33Input = createInputActionTracker("ko_33_tax");
  const on33Input = () => {
    update33();
    track33Input();
  };
  amountEl.addEventListener("input", on33Input);
  dirEl.addEventListener("change", on33Input);

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const rate = rateToggle.get();
      const url = `${window.location.origin}${window.location.pathname}?rate=${rate}&amt=${amountEl.value}&dir=${dirEl.value}`;
      copyToClipboard(url, `${rate}% 원천징수 역산 결과 공유 링크를 복사했습니다.`);
      trackToolEvent("share_copy", { tool_id: "ko_33_tax", share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!lastRes) update33();
      const natLabel = lastRes.rateType === "2.2" ? "2.0%" : "3.0%";
      const locLabel = lastRes.rateType === "2.2" ? "0.2%" : "0.3%";
      const md = [
        `### 📋 프리랜서 ${lastRes.rateLabel} 원천징수 정산표`,
        "",
        "| 항목 | 금액 |",
        "| :--- | :--- |",
        `| 적용 원천징수율 | ${lastRes.rateLabel} (${lastRes.rateType === "2.2" ? "2027 일반 인적용역" : "2026·예외직종"}) |`,
        `| 세전 계약 금액 | ${formatWon(lastRes.grossContractAmount)} |`,
        `| 원천징수 소득세 (${natLabel}) | ${formatWon(lastRes.incomeTax)} |`,
        `| 원천징수 지방소득세 (${locLabel}) | ${formatWon(lastRes.localTax)} |`,
        `| 공제 세액 합계 (${lastRes.rateLabel}) | ${formatWon(lastRes.totalWithheld)} |`,
        `| 세후 실제 입금액 | ${formatWon(lastRes.netPayoutAmount)} |`,
        "",
        "> Powered by [2.2%·3.3% 원천징수 양방향 역산기](https://paytaxhub.com/ko-kr/33-tax/)"
      ].join("\n");
      copyToClipboard(md, `${lastRes.rateLabel} 정산 마크다운 표를 복사했습니다.`);
      trackToolEvent("share_copy", { tool_id: "ko_33_tax", share_type: "markdown" });
    });
  }

  update33();
}

/**
 * 6. Korea Severance Pay Comparator (/ko-kr/severance/)
 */
function initSeverancePage() {
  const daysEl = document.getElementById("sevServiceDays");
  const sal3mEl = document.getElementById("sevLast3MonthsSalary");
  const bonusEl = document.getElementById("sevAnnualBonus");
  const ordEl = document.getElementById("sevOrdinaryWage");
  if (!daysEl || !sal3mEl || !ordEl) return;

  const initSevSearch = getInitialShareQuery();
  if (initSevSearch) {
    const sp = new URLSearchParams(initSevSearch);
    const clampQuery = (key, min, max, targetEl) => {
      if (!targetEl || !sp.has(key)) return;
      const val = Number(sp.get(key));
      if (Number.isFinite(val)) targetEl.value = String(Math.min(max, Math.max(min, Math.floor(val))));
    };
    clampQuery("days", 1, 18250, daysEl);
    clampQuery("sal3m", 0, 500_000_000, sal3mEl);
    clampQuery("bonus", 0, 500_000_000, bonusEl);
    clampQuery("ord", 0, 100_000_000, ordEl);
  }

  const updateDaysBadge = bindLiveUnitBadge(daysEl, "days");
  const updateSal3mBadge = bindLiveUnitBadge(sal3mEl, "krw_ko");
  const updateBonusBadge = bindLiveUnitBadge(bonusEl, "krw_ko");
  const updateOrdBadge = bindLiveUnitBadge(ordEl, "krw_ko");

  let lastSev = null;

  function updateSev() {
    if (updateDaysBadge) updateDaysBadge();
    if (updateSal3mBadge) updateSal3mBadge();
    if (updateBonusBadge) updateBonusBadge();
    if (updateOrdBadge) updateOrdBadge();

    lastSev = calculateSeverancePay({
      serviceDays: Number(daysEl.value) || 365,
      last3MonthsSalaryTotal: Number(sal3mEl.value) || 0,
      last3MonthsDays: 90,
      annualBonusTotal: Number(bonusEl ? bonusEl.value : 0) || 0,
      unusedAnnualLeavePay: 0,
      monthlyOrdinaryWage: Number(ordEl.value) || 0,
      monthlyPaidHours: 209
    });

    const avgOut = document.getElementById("sevAvgDailyOut");
    const ordOut = document.getElementById("sevOrdDailyOut");
    const badgeOut = document.getElementById("sevRuleBadgeOut");
    const totalOut = document.getElementById("sevGrossTotalOut");

    if (avgOut) avgOut.textContent = formatWon(lastSev.dailyAverageWage);
    if (ordOut) ordOut.textContent = formatWon(lastSev.dailyOrdinaryWage);
    if (totalOut) totalOut.textContent = formatWon(lastSev.grossSeverancePay);
    if (badgeOut) {
      badgeOut.textContent = lastSev.isOrdinaryWageApplied
        ? `통상임금 특례 자동 적용 (+${formatWon(lastSev.ordinaryAdvantageAmount)} 유리)`
        : "평균임금 기준 정상 산정";
    }
  }

  const trackSevInput = createInputActionTracker("ko_severance");
  const onSevInput = () => {
    updateSev();
    trackSevInput();
  };
  [daysEl, sal3mEl, bonusEl, ordEl].forEach((el) => el && el.addEventListener("input", onSevInput));

  const shareBtn = document.getElementById("copyShareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const bonusVal = bonusEl ? bonusEl.value : "0";
      const url = `${window.location.origin}${window.location.pathname}?days=${daysEl.value}&sal3m=${sal3mEl.value}&bonus=${bonusVal}&ord=${ordEl.value}`;
      copyToClipboard(url, "퇴직금 비교 시뮬레이션 공유 링크를 복사했습니다.");
      trackToolEvent("share_copy", { tool_id: "ko_severance", share_type: "permalink" });
    });
  }

  const mdBtn = document.getElementById("copyMarkdownBtn");
  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      if (!lastSev) updateSev();
      const md = [
        "### 📋 통상임금 vs 평균임금 비교 퇴직금 산정 리포트",
        "",
        "| 구분 | 산출 내역 |",
        "| :--- | :--- |",
        `| 1일 평균임금 | ${formatWon(lastSev.dailyAverageWage)} |`,
        `| 1일 통상임금 (209시간 기준) | ${formatWon(lastSev.dailyOrdinaryWage)} |`,
        `| 채택된 법정 기준일급 | ${formatWon(lastSev.appliedDailyWage)} (${lastSev.isOrdinaryWageApplied ? "근로기준법 제2조 제2항 통상임금 적용" : "평균임금 적용"}) |`,
        `| 세전 예상 퇴직금 총액 | ${formatWon(lastSev.grossSeverancePay)} |`,
        "",
        "> Powered by [통상임금·평균임금 자동 비교 퇴직금 계산기](https://paytaxhub.com/ko-kr/severance/)"
      ].join("\n");
      copyToClipboard(md, "퇴직금 비교 마크다운 리포트를 복사했습니다.");
      trackToolEvent("share_copy", { tool_id: "ko_severance", share_type: "markdown" });
    });
  }

  updateSev();
}

/**
 * 7. Structured Privacy-Safe Contact / Formula Correction Form (/contact.html, /ko-kr/contact.html)
 */
function initContactForm() {
  const form = document.getElementById("pthContactForm");
  if (!form) return;

  const isEn = isEnglishPage();
  const topicEl = document.getElementById("contactTopic");
  const pageUrlEl = document.getElementById("contactPageUrl");
  const detailsEl = document.getElementById("contactDetails");
  const copyBtn = document.getElementById("contactCopyBtn");
  const feedbackEl = document.getElementById("contactFeedback");

  const setMsg = (msg) => {
    if (feedbackEl) feedbackEl.textContent = msg;
  };

  const buildReportBody = () => {
    const topic = topicEl ? topicEl.value : "General Inquiry";
    const pageUrl = pageUrlEl && pageUrlEl.value.trim() ? pageUrlEl.value.trim() : window.location.origin;
    const details = detailsEl && detailsEl.value.trim() ? detailsEl.value.trim() : "";
    return {
      subject: `[PayTaxHub] ${topic}`,
      body: isEn
        ? `Category: ${topic}\nCalculator / Guide URL: ${pageUrl}\n\nDetails:\n${details}\n\n(Sent via PayTaxHub static contact template — no personal tax documents attached.)`
        : `문의 유형: ${topic}\n관련 페이지 URL: ${pageUrl}\n\n상세 내용:\n${details}\n\n(PayTaxHub 정적 문의 양식으로 작성 — 주민등록번호·신고서 첨부 없음)`
    };
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const details = detailsEl ? detailsEl.value.trim() : "";
    if (details.length < 10) {
      setMsg(
        isEn
          ? "Please enter at least 10 characters describing the formula check or question."
          : "확인할 수식 경계값이나 문의 내용을 10자 이상 입력해 주세요."
      );
      if (detailsEl) detailsEl.focus();
      return;
    }
    const { subject, body } = buildReportBody();
    const mailtoUrl = `mailto:contact@paytaxhub.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMsg(
      isEn
        ? "Opening your email client with the structured report. You can also copy the text below if you use webmail."
        : "작성한 내용을 담아 기본 이메일 앱을 엽니다. 웹메일을 쓰신다면 '문의 내용 복사' 버튼으로 바로 붙여넣어 주세요."
    );
    window.location.href = mailtoUrl;
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const { subject, body } = buildReportBody();
      const fullText = `To: contact@paytaxhub.com\nSubject: ${subject}\n\n${body}`;
      copyToClipboard(
        fullText,
        isEn
          ? "Formatted inquiry copied — paste into Gmail or your email app and send to contact@paytaxhub.com."
          : "문의 양식을 클립보드에 복사했습니다. 사용 중인 메일 앱에서 contact@paytaxhub.com으로 붙여넣어 발송해 주세요."
      );
      setMsg(
        isEn
          ? "Formatted inquiry copied to clipboard."
          : "정형 문의 내용을 클립보드에 복사했습니다."
      );
    });
  }
}

/**
 * 8. Guide Articles Generic Viral Loop (/ko-kr/guides/..., /en-us/guides/...)
 */
function initGuideGenericViralLoop() {
  const shareBtn = document.getElementById("copyShareBtn");
  const mdBtn = document.getElementById("copyMarkdownBtn");
  const hasCalc =
    document.getElementById("glHourlyRateInput") ||
    document.getElementById("usW2Input") ||
    document.getElementById("usHrAmountInput") ||
    document.getElementById("annualSalaryInput") ||
    document.getElementById("w33AmountInput") ||
    document.getElementById("sevServiceDays");

  if (hasCalc) return;
  const isEn = isEnglishPage();

  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = `${window.location.origin}${window.location.pathname}`;
      copyToClipboard(
        url,
        isEn ? "Guide permalink copied to clipboard." : "이 세무 가이드의 고유 퍼머링크를 클립보드에 복사했습니다."
      );
      trackToolEvent("share_copy", { tool_id: "guide", share_type: "permalink" });
    });
  }

  if (mdBtn) {
    mdBtn.addEventListener("click", () => {
      const h1 = document.querySelector("h1")?.textContent?.trim() || document.title;
      const summary = document.querySelector(".aeo-summary-box p")?.textContent?.trim() || "";
      const url = `https://paytaxhub.com${window.location.pathname}`;
      const md = [
        `### ${h1}`,
        "",
        summary,
        "",
        isEn ? `> Powered by [PayTaxHub Guide](${url})` : `> Powered by [PayTaxHub 한국 세무 가이드](${url})`
      ].join("\n");
      copyToClipboard(
        md,
        isEn ? "Markdown summary copied!" : "노션·슬랙 공유용 마크다운 요약 리포트와 출처 링크를 복사했습니다."
      );
      trackToolEvent("share_copy", { tool_id: "guide", share_type: "markdown" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initRegionSwitcher();
  initMobileNavMenu();
  initGlobalRatePage();
  initUsSideHustlePage();
  initUsHourlyPage();
  initCombinedSimulator();
  initWithholding33Page();
  initSeverancePage();
  initContactForm();
  initGuideGenericViralLoop();
});
