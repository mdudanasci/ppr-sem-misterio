/* =========================================================
   PPR, sem mistério — core
   ========================================================= */
var PPR_MODULES = (window.PPR_MODULES || []).map(function (m) { m.deck = m.deck || "PPR"; return m; });
var PT_DATA = window.PT_DATA || { modules: [], flashcards: [], questions: [], cases: [] };
var PT_MODULES = (PT_DATA.modules || []).map(function (m) { m.deck = "PT"; return m; });
var ALL_MODULES = PPR_MODULES.concat(PT_MODULES);
var PPR_CARDS = (window.PPR_FLASHCARDS || []).map(function (c) { c.deck = "PPR"; return c; });
var PT_CARDS = (PT_DATA.flashcards || []).map(function (c) { c.deck = "PT"; return c; });
var ALL_CARDS = PPR_CARDS.concat(PT_CARDS);
var PPR_QUESTIONS = (window.PPR_QUESTIONS || []).map(function (q) { q.deck = "PPR"; return q; });
var PT_QUESTIONS = (PT_DATA.questions || []).map(function (q) { q.deck = "PT"; return q; });
var ALL_QUESTIONS = PPR_QUESTIONS.concat(PT_QUESTIONS);
var PPR_CASES = (window.PPR_CASES || []).map(function (c) { c.deck = "PPR"; return c; });
var PT_CASES = (PT_DATA.cases || []).map(function (c) { c.deck = "PT"; return c; });
var ALL_CASES = PPR_CASES.concat(PT_CASES);
var GLOSSARY = (window.GLOSSARY || []).slice().sort(function (a, b) { return a.term.localeCompare(b.term, "pt-BR"); });
var STUDY_PLAN = window.STUDY_PLAN || [];
var PLANNING_CASES = window.PLANNING_CASES || [];
var PLANNING_OPTIONS = window.PLANNING_OPTIONS || {};
var PT_SUMMARY = window.PT_SUMMARY || { sections: [] };
var PLANNING_MAP = {};
PLANNING_CASES.forEach(function (c) { PLANNING_MAP[c.id] = c; });

var MODULE_MAP = {};
ALL_MODULES.forEach(function (m) { MODULE_MAP[m.id] = m; });
var CARD_MAP = {};
ALL_CARDS.forEach(function (c) { CARD_MAP[c.id] = c; });
var QUESTION_MAP = {};
ALL_QUESTIONS.forEach(function (q) { QUESTION_MAP[q.id] = q; });
var CASE_MAP = {};
ALL_CASES.forEach(function (c) { CASE_MAP[c.id] = c; });

var IS_LOCAL_SITE = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
var STORAGE_KEY = "ppr-caderno-v1";
var DEFAULT_STATE = {
  readModules: {},
  cards: {},
  questions: {},
  bookmarks: [],
  casesDone: {},
  planning: {},
  mixedExams: {},
  kennedyPractice: {},
  plan: {},
  examDate: "",
  lastModule: "",
  lastRoute: "",
  streak: { count: 0, last: "" },
  attempts: [],
};
var state = loadState();
var toastTimer = null;
var activeQuizTimer = null;

function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    var parsed = JSON.parse(raw);
    var merged = Object.assign({}, DEFAULT_STATE, parsed);
    merged.streak = Object.assign({ count: 0, last: "" }, parsed.streak || {});
    merged.readModules = parsed.readModules || {};
    merged.cards = parsed.cards || {};
    merged.questions = parsed.questions || {};
    merged.bookmarks = parsed.bookmarks || [];
    merged.casesDone = parsed.casesDone || {};
    merged.planning = parsed.planning || {};
    merged.mixedExams = parsed.mixedExams || {};
    merged.kennedyPractice = parsed.kennedyPractice || {};
    merged.plan = parsed.plan || {};
    merged.attempts = parsed.attempts || [];
    return merged;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* modo privado */ }
}

/* ---------- utils ---------- */
function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function icon(name, cls) {
  return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
}
function pct(part, total) { return total ? Math.round((part / total) * 100) : 0; }
function todayISO() { return toISO(new Date()); }
function toISO(d) {
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}
function addDaysISO(days) {
  var d = new Date();
  d.setDate(d.getDate() + days);
  return toISO(d);
}
function parseISODate(s) {
  if (!s) return null;
  var p = s.split("-").map(Number);
  if (p.length !== 3) return null;
  return new Date(p[0], p[1] - 1, p[2]);
}
function daysBetween(a, b) {
  var d1 = parseISODate(a), d2 = parseISODate(b);
  if (!d1 || !d2) return 0;
  return Math.round((d2 - d1) / 86400000);
}
function plural(n, s, p) { return n === 1 ? s : p; }
function toast(message) {
  var el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
}
function touchStreak() {
  var today = todayISO();
  if (state.streak.last === today) return;
  var yesterday = addDaysISO(-1);
  state.streak.count = state.streak.last === yesterday ? (state.streak.count || 0) + 1 : 1;
  state.streak.last = today;
  saveState();
}

/* ---------- progress ---------- */
function modulesOf(deck) { return ALL_MODULES.filter(function (m) { return !deck || deck === "all" || m.deck === deck; }); }
function cardsOf(deck) { return ALL_CARDS.filter(function (c) { return !deck || deck === "all" || c.deck === deck; }); }
function questionsOf(deck) { return ALL_QUESTIONS.filter(function (q) { return !deck || deck === "all" || q.deck === deck; }); }
function readCount(deck) { return modulesOf(deck).filter(function (m) { return state.readModules[m.id]; }).length; }
function studiedCardCount(deck) {
  return cardsOf(deck).filter(function (c) { var s = state.cards[c.id]; return s && s.reps > 0; }).length;
}
function seenQuestionCount(deck) {
  return questionsOf(deck).filter(function (q) { var s = state.questions[q.id]; return s && s.seen > 0; }).length;
}
function dueCards(deck) {
  return cardsOf(deck).filter(function (c) {
    var s = state.cards[c.id];
    return !s || !s.reps || !s.due || s.due <= todayISO();
  });
}
function cardBox(cardId) {
  var s = state.cards[cardId];
  return s && s.box ? s.box : 0;
}
function questionStats() {
  var seen = 0, correct = 0;
  ALL_QUESTIONS.forEach(function (q) {
    var s = state.questions[q.id];
    if (s && s.seen) { seen += 1; correct += s.correct || 0; }
  });
  return { seen: seen, correct: correct, accuracy: seen ? Math.round((correct / seen) * 100) : 0 };
}
function overallProgress() {
  var m = pct(readCount("all"), ALL_MODULES.length);
  var c = pct(studiedCardCount("all"), ALL_CARDS.length);
  var q = pct(seenQuestionCount("all"), ALL_QUESTIONS.length);
  var pl = pct(PLANNING_CASES.filter(function (x) { return state.planning[x.id]; }).length, PLANNING_CASES.length);
  return Math.round(m * 0.35 + c * 0.25 + q * 0.25 + pl * 0.15);
}
function pprFocusProgress() {
  var m = pct(readCount("PPR"), modulesOf("PPR").length);
  var c = pct(studiedCardCount("PPR"), cardsOf("PPR").length);
  var q = pct(seenQuestionCount("PPR"), questionsOf("PPR").length);
  var pl = pct(PLANNING_CASES.filter(function (x) { return state.planning[x.id]; }).length, PLANNING_CASES.length);
  return Math.round(m * 0.45 + c * 0.2 + q * 0.2 + pl * 0.15);
}
function moduleQuestions(moduleId) {
  var m = MODULE_MAP[moduleId];
  if (m && m.deck === "PT") return PT_QUESTIONS;
  return ALL_QUESTIONS.filter(function (q) { return q.moduleId === moduleId; });
}
function moduleCards(moduleId) { return ALL_CARDS.filter(function (c) { return c.moduleId === moduleId; }); }

/* ---------- layout ---------- */
function updateLayout() {
  var focus = pprFocusProgress();
  var overall = overallProgress();
  var due = dueCards("all").length;
  var read = readCount("all");
  var cardsStudied = studiedCardCount("all");
  var focusFill = document.getElementById("focus-fill");
  var focusLabel = document.getElementById("focus-label");
  var sideOverall = document.getElementById("side-overall");
  var sideProgress = document.getElementById("side-progress-fill");
  var sideRead = document.getElementById("side-read");
  var sideCards = document.getElementById("side-cards");
  var badge = document.getElementById("badge-due");
  var streak = document.getElementById("streak-count");
  var footer = document.getElementById("footer-progress");
  if (focusFill) focusFill.style.width = focus + "%";
  if (focusLabel) focusLabel.textContent = focus + "% do PPR revisado";
  if (sideOverall) sideOverall.textContent = overall + "%";
  if (sideProgress) sideProgress.style.width = overall + "%";
  if (sideRead) sideRead.textContent = read + "/" + ALL_MODULES.length + " resumos";
  if (sideCards) sideCards.textContent = cardsStudied + "/" + ALL_CARDS.length + " cartões";
  if (badge) {
    badge.textContent = due;
    badge.classList.toggle("zero", due === 0);
  }
  if (streak) streak.textContent = state.streak.count || 0;
  if (footer) footer.textContent = overall + "% concluído";
}

/* ---------- blocks / diagrams ---------- */
function renderBlocks(blocks) {
  return (blocks || []).map(function (b) {
    if (!b) return "";
    switch (b.type) {
      case "p": return "<p>" + esc(b.text) + "</p>";
      case "h3": return '<h3 class="h3">' + esc(b.text) + "</h3>";
      case "ul": return "<ul>" + (b.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + (b.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ol>";
      case "table": return renderTable(b);
      case "callout": return renderCallout(b);
      case "compare": return renderCompare(b);
      case "steps": return renderSteps(b);
      case "diagram": return renderDiagramBlock(b);
      case "connector-flashcards": return renderConnectorFlashcards();
      case "summary-image": return renderSummaryImage(b);
      case "kv": return renderKV(b);
      case "quote": return '<blockquote class="quote-block">' + esc(b.text) + (b.cite ? "<cite>" + esc(b.cite) + "</cite>" : "") + "</blockquote>";
      default: return b.text ? "<p>" + esc(b.text) + "</p>" : "";
    }
  }).join("");
}
function renderTable(b) {
  var head = (b.head || []).map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
  var rows = (b.rows || []).map(function (row) {
    return "<tr>" + row.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("") + "</tr>";
  }).join("");
  return '<div class="data-table-wrap"><table class="data-table"><thead><tr>' + head + "</tr></thead><tbody>" + rows + "</tbody></table></div>" + (b.note ? '<p class="table-note">' + esc(b.note) + "</p>" : "");
}
function renderCallout(b) {
  var kind = b.kind || "key";
  var icons = { key: "bulb", trap: "alert", exam: "target", clinic: "stethoscope" };
  return '<div class="callout ' + kind + '"><div class="callout-icon">' + icon(icons[kind] || "bulb") + "</div><div><strong>" + esc(b.title || "Ponto-chave") + "</strong><p>" + esc(b.text) + "</p></div></div>";
}
function renderCompare(b) {
  function side(s, first) {
    return '<div class="compare-card"><h4>' + esc(s.title) + "</h4><ul>" + (s.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
  }
  return '<div class="compare-grid">' + side(b.left, true) + side(b.right, false) + "</div>";
}
function renderSteps(b) {
  return '<div class="steps">' + (b.items || []).map(function (s, i) {
    return '<div class="step"><div class="step-num">' + (i + 1) + '</div><div class="step-body"><strong>' + esc(s.title) + "</strong><p>" + esc(s.text) + "</p></div></div>";
  }).join("") + "</div>";
}
function renderKV(b) {
  return '<div class="kv-grid">' + (b.items || []).map(function (i) {
    return '<div class="kv-item"><span>' + esc(i.k) + "</span><strong>" + esc(i.v) + "</strong></div>";
  }).join("") + "</div>";
}
function renderDiagramBlock(b) {
  var diagram = renderSummaryDiagram(b);
  if (!diagram) return "";
  return '<div class="diagram-card summary-diagram">' + diagram +
    (b.caption ? '<p class="diagram-caption">' + esc(b.caption) + '</p>' : '') + '</div>';
}
function renderSummaryImage(b) {
  return '<figure class="diagram-card summary-image"><img src="' + esc(b.src) + '" alt="' + esc(b.alt) + '" loading="lazy" />' +
    (b.caption ? '<figcaption class="diagram-caption">' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
}
function renderReportScore(percent) {
  return '<div class="report-score" style="--p:' + percent + '"><div><strong>' + percent + '%</strong><span>acertos</span></div></div>';
}
