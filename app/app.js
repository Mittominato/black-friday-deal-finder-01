// DealScout app logic — renders the deal list, the search and filter
// controls, sorting, and the per-deal detail view (hash routes #/deal/<id>).
// All deal data comes from deals.js; nothing is fetched over the network.
// Discounts are computed here from sale and usual prices, so the numbers
// shown on the page always add up.

import { DEALS, META, CATEGORIES, VERDICTS } from "./deals.js";
import { iconFor } from "./icons.js";

const $ = (sel, root = document) => root.querySelector(sel);
const grid = $("#deal-grid");
const countLine = $("#result-count");
const emptyBox = $("#empty-state");

// ---------- price math (single source of truth for every figure shown) ----------

function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function saved(deal) {
  return deal.usual - deal.sale;
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function verdictRank(deal) {
  return deal.verdict === "new-low" ? 0 : deal.verdict === "strong" ? 1 : 2;
}

// ---------- state: filters come from the controls, and from the URL ----------

const state = {
  query: "",
  category: "All",
  store: "All",
  minPct: 0,
  sort: "pct",
};

function readParamsFromUrl() {
  const p = new URLSearchParams(location.search);
  if (p.get("q")) state.query = p.get("q");
  if (p.get("category") && (p.get("category") === "All" || CATEGORIES.includes(p.get("category")))) {
    state.category = p.get("category");
  }
  if (p.get("store")) state.store = p.get("store");
  const min = Number(p.get("minPct"));
  if (Number.isFinite(min) && min > 0) state.minPct = min;
  if (["pct", "saved", "price", "verdict"].includes(p.get("sort"))) state.sort = p.get("sort");
}

const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

// ---------- filtering and sorting ----------

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (pctOff(d) < state.minPct) return false;
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    pct: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a) || pctOff(b) - pctOff(a),
    price: (a, b) => a.sale - b.sale,
    verdict: (a, b) => verdictRank(a) - verdictRank(b) || pctOff(b) - pctOff(a),
  };
  return list.sort(by[state.sort]);
}

// ---------- rendering ----------

function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${v.hint}">${v.label}</span>`;
}

function dealCard(deal) {
  const pct = pctOff(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="card-icon">${iconFor(deal.category)}</span>
      <span class="card-cat">${deal.category}</span>
      <span class="card-store">${deal.store}</span>
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <div class="card-prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="card-save">You save ${money(saved(deal))}</p>
    <div class="card-verdict">${verdictBadge(deal)}</div>
    <p class="card-evidence">${deal.evidence}</p>
    ${deal.alsoAt ? `<p class="card-also">${deal.alsoAt}</p>` : ""}
    <p class="card-meta">Checked ${META.checkedDate} · ${deal.source}</p>
    <div class="card-actions">
      <a class="btn-store" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
      <a class="btn-detail" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

function renderList() {
  const list = visibleDeals();
  grid.innerHTML = list.map(dealCard).join("");
  const total = DEALS.length;
  // The count line always names both numbers, so a filtered view never
  // looks like the whole catalogue.
  countLine.textContent =
    list.length === total
      ? `Showing all ${total} deals — sorted by ${sortLabel()}`
      : `Showing ${list.length} of ${total} deals — sorted by ${sortLabel()}`;
  emptyBox.hidden = list.length !== 0;
  grid.hidden = list.length === 0;
}

function sortLabel() {
  return { pct: "biggest % off", saved: "biggest $ saving", price: "lowest price", verdict: "best verdict" }[state.sort];
}

function renderStats() {
  const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
  const best = Math.max(...DEALS.map(pctOff));
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  $("#stat-deals").textContent = DEALS.length;
  $("#stat-saved").textContent = money(totalSaved);
  $("#stat-best").textContent = "−" + best + "%";
  $("#stat-newlows").textContent = newLows;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  const detail = $("#deal-detail");
  if (!deal) {
    detail.hidden = true;
    $("#deal-list").hidden = false;
    return;
  }
  const pct = pctOff(deal);
  detail.innerHTML = `
    <p class="detail-back"><a href="#/">← Back to all deals</a></p>
    <article class="detail-card">
      <div class="card-top">
        <span class="card-icon">${iconFor(deal.category)}</span>
        <span class="card-cat">${deal.category}</span>
        <span class="card-store">${deal.store}</span>
      </div>
      <h2>${deal.name}</h2>
      <div class="card-prices big">
        <span class="sale">${money(deal.sale)}</span>
        <span class="usual"><s>${money(deal.usual)}</s></span>
        <span class="pct">−${pct}%</span>
      </div>
      <p class="card-save">You save ${money(saved(deal))} off the usual price of ${money(deal.usual)}.</p>
      <div class="card-verdict">${verdictBadge(deal)} <span class="verdict-hint">${VERDICTS[deal.verdict].hint}</span></div>
      <h3>Why this verdict</h3>
      <p>${deal.evidence}</p>
      ${deal.alsoAt ? `<h3>Same product elsewhere</h3><p>${deal.alsoAt}</p>` : ""}
      <h3>Checked</h3>
      <p>Price read on ${META.checkedDate} from ${deal.source}. Prices move fast on Black Friday — check the price at checkout before you buy.</p>
      <div class="card-actions">
        <a class="btn-store" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
        <a class="btn-detail" href="#/">Back to all deals</a>
      </div>
    </article>`;
  detail.hidden = false;
  $("#deal-list").hidden = true;
  window.scrollTo(0, 0);
}

// ---------- routing ----------

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else {
    $("#deal-detail").hidden = true;
    $("#deal-list").hidden = false;
    renderList();
  }
}

// ---------- controls ----------

function buildControls() {
  const catRow = $("#category-chips");
  ["All", ...CATEGORIES].forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (state.category === c ? " active" : "");
    b.textContent = c;
    b.setAttribute("aria-pressed", state.category === c ? "true" : "false");
    b.addEventListener("click", () => {
      state.category = c;
      syncControls();
      renderList();
    });
    catRow.appendChild(b);
  });

  const storeSel = $("#filter-store");
  ["All", ...STORES].forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s === "All" ? "All stores" : s;
    storeSel.appendChild(o);
  });
}

function syncControls() {
  $("#search").value = state.query;
  $("#filter-store").value = state.store;
  $("#filter-discount").value = String(state.minPct);
  $("#sort").value = state.sort;
  document.querySelectorAll("#category-chips .chip").forEach((chip) => {
    const on = chip.textContent === state.category;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function wireControls() {
  $("#search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderList();
  });
  $("#filter-store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  $("#filter-discount").addEventListener("change", (e) => {
    state.minPct = Number(e.target.value);
    renderList();
  });
  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  $("#clear-filters").addEventListener("click", () => {
    state.query = "";
    state.category = "All";
    state.store = "All";
    state.minPct = 0;
    state.sort = "pct";
    syncControls();
    renderList();
  });
}

// ---------- boot ----------

readParamsFromUrl();
$("#site-tagline").textContent = META.tagline;
$("#checked-line").textContent = `All ${DEALS.length} prices checked ${META.checkedDate} · ${META.note}`;
buildControls();
syncControls();
wireControls();
renderStats();
route();
window.addEventListener("hashchange", route);
