/* =========================================================
   Routing, eventos, busca e inicialização
   ========================================================= */
var activeTocObserver = null;
var examCountdownTimeout = null;

function syncExamCountdown() {
  clearTimeout(examCountdownTimeout);
  var banner = document.getElementById("exam-countdown");
  if (!banner) return;
  var clock = banner.querySelector('[role="timer"]');
  var digits = clock.querySelectorAll("strong");
  var status = banner.querySelector(".exam-countdown-status");

  function update() {
    var now = Date.now();
    if (now >= EXAM_DAY_END) {
      banner.remove();
      return;
    }

    var remaining = EXAM_START_TIME - now;
    var started = remaining <= 0;
    clock.hidden = started;
    status.hidden = !started;
    if (started) {
      examCountdownTimeout = setTimeout(update, EXAM_DAY_END - now);
      return;
    }

    var seconds = Math.ceil(remaining / 1000);
    [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].forEach(function (value, index) {
      digits[index].textContent = String(value).padStart(2, "0");
    });
    examCountdownTimeout = setTimeout(update, remaining % 1000 || 1000);
  }

  update();
}

function parseHash() {
  var raw = location.hash.replace(/^#/, "") || "/";
  var qIndex = raw.indexOf("?");
  var pathPart = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  var queryPart = qIndex >= 0 ? raw.slice(qIndex + 1) : "";
  var params = {};
  try {
    new URLSearchParams(queryPart).forEach(function (value, key) { params[key] = value; });
  } catch (e) { /* ignore */ }
  if (!pathPart) pathPart = "/";
  if (pathPart.charAt(0) !== "/") pathPart = "/" + pathPart;
  if (pathPart.length > 1) pathPart = pathPart.replace(/\/+$/, "");
  return { path: pathPart, params: params };
}
function navKey(path) {
  if (path === "/" || path === "") return "inicio";
  if (path === "/prova") return "prova";
  if (path === "/resumos" || path.indexOf("/modulo/") === 0) return "resumos";
  if (path === "/flashcards") return "flashcards";
  if (path === "/questoes") return "questoes";
  if (path === "/planejamento" || path.indexOf("/planejamento/") === 0) return "planejamento";
  if (path === "/casos" || path.indexOf("/caso/") === 0) return "casos";
  if (path === "/pt" || path.indexOf("/pt/") === 0) return "pt";
  if (path === "/glossario") return "glossario";
  if (path === "/plano") return "plano";
  if (path === "/biblioteca") return "biblioteca";
  return "inicio";
}
function updateNav(path) {
  var key = navKey(path);
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    a.classList.toggle("active", a.dataset.nav === key);
  });
}
function renderRoute(skipScroll) {
  var route = parseHash();
  var path = route.path;
  var previous = state.lastRoute || "";
  closeSearch();
  if (path !== "/questoes") stopQuizTimer();
  if (path === "/flashcards" && !route.params.deck && !route.params.module && previous.indexOf("#/flashcards") !== 0) {
    flashFilters = { deck: "PPR", moduleId: "all", status: "due", limit: 20 };
    flashSession = null;
  }
  if (path === "/casos" && !route.params.deck && previous.indexOf("#/casos") !== 0) caseFilter = "all";
  touchStreak();
  var app = document.getElementById("app");
  if (!app) return;
  var title = "Início";
  var html = "";
  if (path === "/") {
    html = renderDashboard();
    title = "Início";
  } else if (path === "/prova") {
    html = renderProvaPage();
    title = "Prova";
  } else if (path === "/resumos") {
    html = renderModulesPage();
    title = "Resumos";
  } else if (path.indexOf("/modulo/") === 0) {
    var id = decodeURIComponent(path.slice("/modulo/".length));
    var mod = MODULE_MAP[id];
    html = renderModulePage(id);
    title = mod ? mod.title : "Módulo";
  } else if (path === "/flashcards") {
    html = renderFlashcardsPage(route.params);
    title = "Flashcards";
  } else if (path === "/questoes") {
    if (route.params.deck || route.params.module) {
      quizSession = null;
      ensureQuizSetupFromParams(route.params);
    }
    html = renderQuestionsPage();
    title = "Questões";
  } else if (path === "/planejamento") {
    html = renderPlanningHubPage();
    title = "Planejamento";
  } else if (path === "/planejamento/kennedy") {
    html = renderKennedyPracticePage();
    title = "Treino de Kennedy";
  } else if (path.indexOf("/planejamento/") === 0) {
    var planId = decodeURIComponent(path.slice("/planejamento/".length));
    var planCase = Object.hasOwn(PLANNING_MAP, planId) ? PLANNING_MAP[planId] : null;
    html = planCase ? renderPlanningCasePage(planId) : emptyPage("Caso não encontrado", "Volte para a área de planejamento.", "#/planejamento");
    title = planCase ? planCase.title : "Planejamento";
  } else if (path === "/pt/simulados") {
    html = renderMixedExamHub();
    title = "Simulados de Reabilitação Oral";
  } else if (path.indexOf("/pt/simulados/") === 0) {
    var examNumber = path.slice("/pt/simulados/".length);
    html = renderMixedExamPage(examNumber);
    title = getMixedExam(examNumber) ? "Simulado " + examNumber : "Simulados";
  } else if (path === "/pt/verdadeiro-falso") {
    html = renderTrueFalseBank();
    title = "Banco de verdadeiro ou falso";
  } else if (path === "/pt") {
    html = renderPTHubPage();
    title = "Prótese total";
  } else if (path === "/casos") {
    if (route.params.deck) caseFilter = route.params.deck === "PT" ? "PT" : route.params.deck === "PPR" ? "PPR" : "all";
    html = renderCasesPage();
    title = "Casos clínicos";
  } else if (path.indexOf("/caso/") === 0) {
    var caseId = decodeURIComponent(path.slice("/caso/".length));
    var caso = CASE_MAP[caseId];
    html = renderCasePage(caseId);
    title = caso ? caso.title : "Caso clínico";
  } else if (path === "/glossario") {
    html = renderGlossaryPage();
    title = "Glossário";
  } else if (path === "/plano") {
    html = renderPlanPage();
    title = "Plano de 7 dias";
  } else if (path === "/biblioteca") {
    html = renderLibraryPage();
    title = "Biblioteca";
  } else {
    html = renderDashboard();
    title = "Início";
  }
  app.innerHTML = html;
  syncExamCountdown();
  document.getElementById("topbar-title").textContent = title;
  document.title = title + " · PPR, sem mistério";
  updateNav(path);
  updateLayout();
  state.lastRoute = location.hash || "#/";
  saveState();
  if (path === "/questoes") ensureQuizTimer();
  if (path === "/glossario") renderGlossaryList();
  if (path.indexOf("/modulo/") === 0) setupTocObserver();
  if (!skipScroll) {
    window.scrollTo(0, 0);
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
  }
}
function rerenderPreserveScroll() {
  var y = window.scrollY;
  renderRoute(true);
  window.scrollTo(0, y);
}
function setupTocObserver() {
  if (activeTocObserver) { activeTocObserver.disconnect(); activeTocObserver = null; }
  var sections = Array.prototype.slice.call(document.querySelectorAll(".reader-section"));
  if (!sections.length || !("IntersectionObserver" in window)) return;
  activeTocObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.id;
      document.querySelectorAll(".toc-link").forEach(function (b) { b.classList.toggle("active", b.dataset.target === id); });
    });
  }, { rootMargin: "-90px 0px -62% 0px", threshold: 0.01 });
  sections.forEach(function (s) { activeTocObserver.observe(s); });
}

/* ---------- search ---------- */
function openSearch() {
  var root = document.getElementById("modal-root");
  if (!root) return;
  root.hidden = false;
  document.body.classList.add("no-scroll");
  var input = document.getElementById("search-input");
  if (input) {
    setTimeout(function () { input.focus(); input.select(); }, 40);
  }
  renderSearchResults(input ? input.value : "");
}
function closeSearch() {
  var root = document.getElementById("modal-root");
  if (!root) return;
  root.hidden = true;
  document.body.classList.remove("no-scroll");
}
function highlight(text, q) {
  var safe = esc(text);
  var query = q.trim();
  if (!query) return safe;
  try {
    var re = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  } catch (e) { return safe; }
}
function renderSearchResults(q) {
  var box = document.getElementById("search-results");
  if (!box) return;
  var query = String(q || "").trim();
  if (query.length < 2) {
    box.innerHTML = '<div class="search-hint">Busque por um tema, componente ou definição.<br><br><span style="font-size:10px">Sugestões:</span><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px">' +
      ["Kennedy", "biomecânica", "RPI", "planejamento", "grampo", "moldagem", "retentor indireto"].map(function (s) { return '<button class="chip" data-search-suggestion="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") + "</div></div>";
    return;
  }
  var low = query.toLowerCase();
  var mods = ALL_MODULES.filter(function (m) {
    return (m.title + " " + m.subtitle + " " + (m.tags || []).join(" ") + " " + (m.overview || "")).toLowerCase().indexOf(low) >= 0;
  }).slice(0, 5);
  var terms = GLOSSARY.filter(function (g) { return (g.term + " " + g.def).toLowerCase().indexOf(low) >= 0; }).slice(0, 5);
  var plans = PLANNING_CASES.filter(function (c) { return (c.title + " " + c.scenario + " " + (c.findings || []).join(" ")).toLowerCase().indexOf(low) >= 0; }).slice(0, 4);
  var cases = ALL_CASES.filter(function (c) { return (c.title + " " + c.summary + " " + (c.findings || []).join(" ")).toLowerCase().indexOf(low) >= 0; }).slice(0, 4);
  if (!mods.length && !terms.length && !plans.length && !cases.length) {
    box.innerHTML = '<div class="search-hint">Nada encontrado para “' + esc(query) + '”. Tente outra palavra ou navegue pelos resumos.</div>';
    return;
  }
  var html = "";
  if (mods.length) {
    html += '<div class="search-group"><div class="search-group-label">Resumos</div>' + mods.map(function (m) {
      return '<button class="search-item" data-search-hash="#/modulo/' + m.id + '">' + icon("book") + '<span><strong>' + highlight(m.title, query) + '</strong><small>Módulo ' + esc(m.number) + ' · ' + esc(m.subtitle) + '</small></span></button>';
    }).join("") + "</div>";
  }
  if (terms.length) {
    html += '<div class="search-group"><div class="search-group-label">Glossário</div>' + terms.map(function (g) {
      return '<button class="search-item" data-search-hash="#/glossario">' + icon("glossary") + '<span><strong>' + highlight(g.term, query) + '</strong><small>' + highlight(g.def, query) + '</small></span></button>';
    }).join("") + "</div>";
  }
  if (plans.length) {
    html += '<div class="search-group"><div class="search-group-label">Planejamento</div>' + plans.map(function (c) {
      return '<button class="search-item" data-search-hash="#/planejamento/' + c.id + '">' + icon("target") + '<span><strong>' + highlight(c.title, query) + '</strong><small>' + esc(c.level) + ' · ' + highlight(c.findings.join(" · "), query) + '</small></span></button>';
    }).join("") + "</div>";
  }
  if (cases.length) {
    html += '<div class="search-group"><div class="search-group-label">Casos clínicos</div>' + cases.map(function (c) {
      return '<button class="search-item" data-search-hash="#/caso/' + c.id + '">' + icon("cases") + '<span><strong>' + highlight(c.title, query) + '</strong><small>' + esc(c.level) + ' · ' + highlight(c.summary, query) + '</small></span></button>';
    }).join("") + "</div>";
  }
  box.innerHTML = html;
}
function navigateHash(hash) {
  closeSearch();
  if (location.hash === hash) renderRoute();
  else location.hash = hash;
}

/* ---------- plan / case internals ---------- */
function toggleCaseAnswer(button) {
  var idx = button.dataset.index;
  var answer = document.getElementById("case-answer-" + idx);
  if (!answer) return;
  var open = answer.classList.toggle("open");
  button.innerHTML = icon(open ? "close" : "eye") + (open ? "Ocultar raciocínio" : "Mostrar raciocínio esperado");
}
function filterModuleCards(q) {
  var query = String(q || "").trim().toLowerCase();
  document.querySelectorAll(".module-card").forEach(function (card) {
    card.style.display = !query || card.textContent.toLowerCase().indexOf(query) >= 0 ? "" : "none";
  });
}
function updatePlanAndRerender() {
  saveState();
  rerenderPreserveScroll();
}

/* ---------- action handler ---------- */
function handleAction(el, event) {
  var action = el.dataset.action;
  if (!action) return;
  if (action === "toggle-plan") return;
  event.preventDefault();
  switch (action) {
    case "module-deck":
      modulesFilter.deck = el.dataset.deck;
      renderRoute(true);
      window.scrollTo(0, 0);
      break;
    case "case-filter":
      caseFilter = el.dataset.deck;
      if (location.hash.indexOf("?") >= 0) {
        try { history.replaceState(null, "", "#/casos"); } catch (e) { /* ignore */ }
      }
      renderRoute(true);
      break;
    case "glossary-letter":
      glossaryLetter = el.dataset.letter || "";
      document.querySelectorAll(".alpha-bar button").forEach(function (b) { b.classList.toggle("active", (b.dataset.letter || "") === glossaryLetter); });
      renderGlossaryList();
      break;
    case "toggle-read": {
      var id = el.dataset.id;
      state.readModules[id] = !state.readModules[id];
      saveState();
      touchStreak();
      updateLayout();
      rerenderPreserveScroll();
      toast(state.readModules[id] ? "Módulo marcado como estudado." : "Módulo desmarcado.");
      break;
    }
    case "print":
      window.print();
      break;
    case "scroll-to": {
      var target = document.getElementById(el.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      document.querySelectorAll(".toc-link").forEach(function (b) { b.classList.toggle("active", b === el); });
      break;
    }
    case "flash-deck":
      setFlashFilter("deck", el.dataset.deck);
      break;
    case "flash-status":
      setFlashFilter("status", el.dataset.status);
      break;
    case "new-flash-session":
      newFlashSession();
      break;
    case "flip-card":
      flipCard();
      break;
    case "grade-card":
      gradeCard(Number(el.dataset.grade));
      break;
    case "flash-retry-wrong":
      retryFlashWrong();
      break;
    case "start-quiz":
      startQuiz(el.dataset.mode);
      break;
    case "select-option":
      selectOption(Number(el.dataset.index));
      break;
    case "confirm-answer":
      confirmAnswer();
      break;
    case "next-question":
      nextQuestion();
      break;
    case "toggle-bookmark":
      toggleBookmark(el.dataset.id);
      break;
    case "retry-wrong":
      retryWrong();
      break;
    case "reset-quiz":
      resetQuiz();
      break;
    case "new-simulado":
      startNewSimulado();
      break;
    case "submit-mixed-exam":
      submitMixedExam(el.dataset.examNumber);
      break;
    case "retry-mixed-exam":
      retryMixedExam(el.dataset.examNumber);
      break;
    case "reveal-case":
      toggleCaseAnswer(el);
      break;
    case "toggle-abutment":
      togglePlanningTooth(el.dataset.tooth, "abutments");
      break;
    case "toggle-rest":
      togglePlanningTooth(el.dataset.tooth, "rests");
      break;
    case "correct-planning":
      correctPlanning();
      break;
    case "reset-planning":
      resetPlanning();
      break;
    case "reset-kennedy-practice":
      state.kennedyPractice = {};
      renderRoute();
      document.querySelector(".kennedy-form select").focus({ preventScroll: true });
      break;
    case "show-planning-gabarito":
      if (planningSession) {
        planningSession.showIdeal = !planningSession.showIdeal;
        rerenderPreserveScroll();
      }
      break;
    case "toggle-case-done": {
      var cid = el.dataset.id;
      state.casesDone[cid] = !state.casesDone[cid];
      saveState();
      rerenderPreserveScroll();
      toast(state.casesDone[cid] ? "Caso marcado como feito." : "Caso desmarcado.");
      break;
    }
    case "close-modal":
      closeSearch();
      break;
    default:
      break;
  }
}

/* ---------- events ---------- */
document.addEventListener("click", function (e) {
  var searchItem = e.target.closest("[data-search-hash]");
  if (searchItem) {
    e.preventDefault();
    navigateHash(searchItem.dataset.searchHash);
    return;
  }
  var suggestion = e.target.closest("[data-search-suggestion]");
  if (suggestion) {
    e.preventDefault();
    var input = document.getElementById("search-input");
    if (input) { input.value = suggestion.dataset.searchSuggestion; renderSearchResults(input.value); input.focus(); }
    return;
  }
  var close = e.target.closest("[data-close-modal]");
  if (close) { e.preventDefault(); closeSearch(); return; }
  var el = e.target.closest("[data-action]");
  if (el) handleAction(el, e);
});
document.addEventListener("change", function (e) {
  var t = e.target;
  if (t.matches("[data-mixed-exam][data-vf-id]")) {
    setMixedExamPT(t.dataset.mixedExam, t.dataset.vfId, t.value);
    return;
  }
  if (t.matches(".kennedy-form select")) {
    updateKennedyPractice(t.form, false);
    return;
  }
  if (t.matches("[data-flash-select]")) {
    setFlashFilter(t.dataset.flashSelect, t.value);
    return;
  }
  if (t.matches("[data-quiz-select]")) {
    setQuizFilter(t.dataset.quizSelect, t.value);
    return;
  }
  if (t.matches("[data-plan-field]")) {
    setPlanningField(t.dataset.planField, t.value);
    return;
  }
  if (t.matches('[data-action="toggle-plan"]')) {
    state.plan[t.dataset.key] = t.checked;
    saveState();
    touchStreak();
    updatePlanAndRerender();
    return;
  }
  if (t.id === "exam-date") {
    state.examDate = t.value;
    saveState();
    rerenderPreserveScroll();
    if (t.value) toast("Data da prova salva.");
    return;
  }
});
document.addEventListener("submit", function (e) {
  if (!e.target.matches(".kennedy-form")) return;
  e.preventDefault();
  updateKennedyPractice(e.target, true);
});
document.addEventListener("input", function (e) {
  var t = e.target;
  if (t.id === "module-search") {
    modulesFilter.query = t.value;
    filterModuleCards(t.value);
    return;
  }
  if (t.id === "glossary-search") {
    glossaryQuery = t.value;
    renderGlossaryList();
    return;
  }
  if (t.id === "search-input") {
    renderSearchResults(t.value);
    return;
  }
  if (t.matches("textarea[data-plan-field]")) {
    setPlanningField(t.dataset.planField, t.value);
    return;
  }
});
document.addEventListener("keydown", function (e) {
  var tag = (e.target.tagName || "").toLowerCase();
  var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openSearch();
    return;
  }
  if (e.key === "Escape") {
    if (!document.getElementById("modal-root").hidden) { e.preventDefault(); closeSearch(); return; }
    if (document.body.classList.contains("nav-open")) { document.body.classList.remove("nav-open"); return; }
  }
  if (!document.getElementById("modal-root").hidden) {
    if (e.key === "Enter") {
      var first = document.querySelector("#search-results .search-item");
      if (first) { e.preventDefault(); first.click(); }
    }
    return;
  }
  if (typing) return;
  var route = parseHash();
  var toothEl = e.target.closest ? e.target.closest("[data-tooth]") : null;
  if (toothEl && (e.key === "Enter" || e.key === " " || e.key === "Spacebar")) {
    e.preventDefault();
    if (toothEl.dataset.action === "toggle-abutment") togglePlanningTooth(toothEl.dataset.tooth, "abutments");
    else if (toothEl.dataset.action === "toggle-rest") togglePlanningTooth(toothEl.dataset.tooth, "rests");
    return;
  }
  if (route.path === "/flashcards" && flashSession && !flashSession.finished) {
    if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      flipCard();
      return;
    }
    if (flashSession.flipped && ["1", "2", "3", "4"].indexOf(e.key) >= 0) {
      e.preventDefault();
      gradeCard(Number(e.key) - 1);
      return;
    }
  }
  if (route.path === "/questoes" && quizSession && !quizSession.finished) {
    if (["1", "2", "3", "4"].indexOf(e.key) >= 0) {
      e.preventDefault();
      selectOption(Number(e.key) - 1);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (quizSession.mode === "simulado") nextQuestion();
      else if (quizSession.checked) nextQuestion();
      else confirmAnswer();
      return;
    }
    if (e.key.toLowerCase() === "b") {
      var q = QUESTION_MAP[quizSession.queue[quizSession.index]];
      if (q) { e.preventDefault(); toggleBookmark(q.id); }
      return;
    }
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var searchBtn = document.getElementById("search-btn");
  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  var printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  var menuBtn = document.getElementById("menu-btn");
  var overlay = document.getElementById("sidebar-overlay");
  if (menuBtn) menuBtn.addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
  if (overlay) overlay.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
  document.querySelectorAll(".side-nav a, .brand").forEach(function (a) {
    a.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
  });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash || location.hash === "#") {
    try { history.replaceState(null, "", "#/"); } catch (e) { /* file:// em alguns navegadores */ }
  }
  renderRoute();
});
window.addEventListener("hashchange", function () {
  document.body.classList.remove("nav-open");
  renderRoute();
});
