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
  return '<div class="diagram-card">' + renderDiagram(b.name) + (b.caption ? '<p class="diagram-caption">' + esc(b.caption) + "</p>" : "") + "</div>";
}
function toothPositions(cx, cy, rx, ry, count) {
  var out = [];
  count = count || 16;
  for (var i = 0; i < count; i++) {
    var t = i / (count - 1);
    var a = Math.PI + t * Math.PI;
    out.push({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), deg: (a * 180) / Math.PI + 90 });
  }
  return out;
}
function archTeeth(missing, cx, cy, rx, ry, size) {
  size = size || 1;
  return toothPositions(cx, cy, rx, ry).map(function (p, i) {
    var isMissing = missing.indexOf(i) >= 0;
    var w = 9 * size, h = 14 * size;
    return '<rect x="' + (-w / 2).toFixed(1) + '" y="' + (-h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (2.6 * size).toFixed(1) + '" transform="translate(' + p.x.toFixed(1) + "," + p.y.toFixed(1) + ") rotate(" + p.deg.toFixed(1) + ')" fill="' + (isMissing ? "#c46547" : "#fffdf8") + '" stroke="' + (isMissing ? "#a94f35" : "#4c7a6d") + '" stroke-width="1.1"/>';
  }).join("");
}
function renderDiagram(name) {
  if (name === "kennedy") return kennedyDiagram();
  if (name === "movements") return movementsDiagram();
  if (name === "components") return componentsDiagram();
  if (name === "rpi") return rpiDiagram();
  return "";
}
function kennedyDiagram() {
  function panel(cls, missing, x, y, label, sub) {
    return '<g transform="translate(' + x + "," + y + ')"><rect x="0" y="0" width="350" height="220" rx="14" fill="#fbf7ee" stroke="#e3d8c5"/><text x="18" y="28" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#1c2a25">' + label + '</text><text x="18" y="44" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84" letter-spacing=".8">' + sub + '</text><g transform="translate(0,12)">' + archTeeth(missing, 175, 102, 116, 62, 1.15) + '</g><text x="175" y="205" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="9" fill="#a94f35">dentes ausentes em terracota</text></g>';
  }
  return '<svg viewBox="0 0 760 470" role="img" aria-label="As quatro classes de Kennedy"><g>' +
    panel("I", [0, 1, 2, 13, 14, 15], 15, 10, "Classe I", "bilateral posterior · 2 extremidades livres") +
    panel("II", [13, 14, 15], 395, 10, "Classe II", "unilateral posterior · 1 extremidade livre") +
    panel("III", [2], 15, 240, "Classe III", "intercalar unilateral · dentossuportada") +
    panel("IV", [6, 7, 8, 9], 395, 240, "Classe IV", "anterior única · cruza a linha média") +
    '</g></svg>';
}
function movementsDiagram() {
  var defs = '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#c46547"/></marker></defs>';
  function frame(x, title, caption, body) {
    return '<g transform="translate(' + x + ',0)"><rect x="0" y="0" width="240" height="290" rx="14" fill="#fbf7ee" stroke="#e3d8c5"/><text x="16" y="26" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#1c2a25">' + title + '</text>' + body + '<text x="120" y="272" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84">' + caption + '</text></g>';
  }
  var vertical = '<path d="M35 190 Q120 138 205 190" fill="none" stroke="#7e9b86" stroke-width="10" stroke-linecap="round"/><rect x="58" y="120" width="125" height="23" rx="8" fill="#e8dcc2" stroke="#b79a62"/><circle cx="72" cy="155" r="6" fill="#c46547"/><text x="72" y="150" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e3c27">fulcro</text><path d="M185 150 L185 185" stroke="#c46547" stroke-width="2" marker-end="url(#arr)"/><path d="M58 125 L58 100" stroke="#c46547" stroke-width="2" marker-end="url(#arr)"/><text x="120" y="105" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e3c27">base afunda / sobe</text>';
  var longitudinal = '<ellipse cx="120" cy="175" rx="82" ry="34" fill="none" stroke="#7e9b86" stroke-width="10"/><rect x="65" y="147" width="110" height="22" rx="8" fill="#e8dcc2" stroke="#b79a62"/><path d="M55 215 Q120 250 190 208" fill="none" stroke="#c46547" stroke-width="2" marker-end="url(#arr)"/><text x="120" y="248" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e3c27">gira em torno do rebordo</text><text x="120" y="120" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e8b84">eixo longitudinal</text>';
  var horizontal = '<ellipse cx="120" cy="160" rx="80" ry="55" fill="none" stroke="#7e9b86" stroke-width="2" stroke-dasharray="4 4"/><rect x="78" y="148" width="84" height="24" rx="8" fill="#e8dcc2" stroke="#b79a62"/><circle cx="120" cy="160" r="5" fill="#c46547"/><path d="M160 112 Q205 160 160 210" fill="none" stroke="#c46547" stroke-width="2" marker-end="url(#arr)"/><text x="120" y="105" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e3c27">giro no plano horizontal</text><text x="120" y="245" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="8" fill="#7e8b84">eixo vertical</text>';
  return '<svg viewBox="0 0 760 300" role="img" aria-label="Três movimentos da extremidade livre">' + defs + frame(10, "Vertical", "a base se aproxima ou se afasta do rebordo", vertical) + frame(260, "Longitudinal", "a base gira de um lado para o outro", longitudinal) + frame(510, "Horizontal", "a prótese desliza no plano horizontal", horizontal) + '</svg>';
}
function componentsDiagram() {
  var teeth = archTeeth([], 380, 120, 230, 92, 1);
  function marker(x, y, n, color) {
    return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + color + '"/><text x="' + x + '" y="' + (y + 3.6) + '" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#fffdf8">' + n + '</text>';
  }
  return '<svg viewBox="0 0 760 390" role="img" aria-label="Componentes de uma prótese parcial removível">' +
    '<rect x="0" y="0" width="760" height="390" rx="14" fill="#fbf7ee" stroke="#e3d8c5"/>' +
    '<text x="20" y="28" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#1c2a25">Mapa dos componentes</text>' +
    '<text x="20" y="44" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84">vista esquemática da arcada inferior</text>' +
    '<g opacity=".95">' + teeth + '</g>' +
    '<path d="M170 150 C195 265 565 265 590 150" fill="none" stroke="#17453f" stroke-width="10" stroke-linecap="round"/>' +
    '<rect x="105" y="82" width="68" height="48" rx="16" fill="#f7ebc9" stroke="#d2a03c" stroke-width="1.4"/>' +
    '<rect x="587" y="82" width="68" height="48" rx="16" fill="#f7ebc9" stroke="#d2a03c" stroke-width="1.4"/>' +
    '<path d="M205 100 q22 -22 44 0" fill="none" stroke="#c46547" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M511 100 q22 -22 44 0" fill="none" stroke="#c46547" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="249" cy="142" r="6" fill="#c46547"/>' +
    '<circle cx="511" cy="142" r="6" fill="#c46547"/>' +
    '<rect x="369" y="218" width="22" height="15" rx="3" fill="#4d7d89"/>' +
    marker(139, 70, "1", "#b79a62") +
    marker(238, 70, "2", "#c46547") +
    marker(272, 176, "3", "#c46547") +
    marker(380, 300, "4", "#17453f") +
    marker(480, 246, "5", "#4d7d89") +
    '<text x="380" y="360" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="9.5" fill="#52615a">1 base · 2 grampo/retentor direto · 3 apoio · 4 conector maior · 5 retentor indireto</text>' +
    '</svg>';
}
function rpiDiagram() {
  return '<svg viewBox="0 0 760 380" role="img" aria-label="Sistema RPI">' +
    '<rect x="0" y="0" width="760" height="380" rx="14" fill="#fbf7ee" stroke="#e3d8c5"/>' +
    '<text x="20" y="28" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#1c2a25">RPI — apoio mesial, placa proximal e I-bar</text>' +
    '<text x="20" y="44" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84">o apoio mesial muda o fulcro; o I-bar fica no terço cervical</text>' +
    '<ellipse cx="390" cy="190" rx="92" ry="108" fill="#fffdf8" stroke="#739884" stroke-width="2"/>' +
    '<path d="M315 248 C330 320 450 320 465 248" fill="none" stroke="#dfe9e1" stroke-width="12"/>' +
    '<rect x="308" y="78" width="62" height="17" rx="7" fill="#c46547"/>' +
    '<path d="M312 78 L312 62" stroke="#c46547" stroke-width="1" stroke-dasharray="3 3"/>' +
    '<text x="280" y="55" font-family="Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#9a4b31">apoio mesial</text>' +
    '<rect x="470" y="112" width="15" height="145" rx="5" fill="#4d7d89"/>' +
    '<path d="M485 124 L530 105" stroke="#4d7d89" stroke-width="1" stroke-dasharray="3 3"/>' +
    '<text x="535" y="101" font-family="Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#396572">placa proximal</text>' +
    '<path d="M300 210 C275 245 288 292 318 300" fill="none" stroke="#c46547" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="318" cy="300" r="5" fill="#c46547"/>' +
    '<path d="M300 218 L265 238" stroke="#c46547" stroke-width="1" stroke-dasharray="3 3"/>' +
    '<text x="150" y="252" font-family="Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#9a4b31">I-bar</text>' +
    '<text x="330" y="326" font-family="Segoe UI,sans-serif" font-size="9" fill="#a94f35">retenção 0,25 mm · ≥ 4 mm da gengiva</text>' +
    '<path d="M390 330 L390 300" stroke="#17453f" stroke-width="2" marker-end="url(#arr2)"/>' +
    '<defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#17453f"/></marker></defs>' +
    '<text x="330" y="355" font-family="Segoe UI,sans-serif" font-size="9" fill="#17453f">direção de inserção</text>' +
    '<text x="260" y="190" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84">mesial</text>' +
    '<text x="495" y="190" font-family="Segoe UI,sans-serif" font-size="9" fill="#7e8b84">distal</text>' +
    '</svg>';
}
function renderReportScore(percent) {
  return '<div class="report-score" style="--p:' + percent + '"><div><strong>' + percent + '%</strong><span>acertos</span></div></div>';
}
