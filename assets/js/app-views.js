/* =========================================================
   Views — dashboard, resumos, casos, glossário, plano, biblioteca
   ========================================================= */
var modulesFilter = { deck: "PPR", query: "" };
var caseFilter = "all";
var glossaryQuery = "";
var glossaryLetter = "";
var planOpen = {};

function pageHead(kicker, title, sub, actions) {
  return '<div class="page-head"><div class="page-head-copy"><div class="page-kicker">' + esc(kicker) + '</div><h1 class="page-title">' + title + '</h1>' + (sub ? '<p class="page-sub">' + sub + "</p>" : "") + '</div>' + (actions ? '<div class="page-actions">' + actions + "</div>" : "") + "</div>";
}

/* ---------------- dashboard ---------------- */
var EXAM_START = "2026-12-03T19:00:00-03:00";
var EXAM_START_TIME = Date.parse(EXAM_START);
var EXAM_DAY_END = Date.parse("2026-12-04T00:00:00-03:00");

function renderExamCountdown() {
  if (Date.now() >= EXAM_DAY_END) return "";
  return '<section class="exam-countdown" id="exam-countdown" aria-labelledby="exam-countdown-title">' +
    '<div class="exam-countdown-details"><span class="exam-countdown-icon">' + icon("clock") + '</span>' +
    '<div><h2 id="exam-countdown-title">Contagem regressiva para a prova</h2>' +
    '<p><time datetime="' + EXAM_START + '">Hoje, às 19h</time> · horário de Brasília</p></div></div>' +
    '<div class="exam-countdown-clock" role="timer" aria-label="Tempo até o início da prova">' +
    ["Horas", "Minutos", "Segundos"].map(function (unit) {
      return '<div><strong>00</strong><span>' + unit + '</span></div>';
    }).join("") + '</div>' +
    '<p class="exam-countdown-status" role="status" hidden>O horário da prova chegou.</p></section>';
}

function renderDashboard() {
  var overall = overallProgress();
  var focus = pprFocusProgress();
  var due = dueCards("PPR").length;
  var read = readCount("PPR");
  var studied = studiedCardCount("PPR");
  var qstats = questionStats();
  var last = state.lastModule && MODULE_MAP[state.lastModule] ? MODULE_MAP[state.lastModule] : null;
  if (!last) last = PPR_MODULES.filter(function (m) { return !state.readModules[m.id]; })[0] || PPR_MODULES[0];
  var lastProgress = last ? (state.readModules[last.id] ? 100 : 0) : 0;
  var featuredCases = PPR_CASES.slice(0, 3);
  var planningDone = PLANNING_CASES.filter(function (c) { return state.planning[c.id]; }).length;
  var planningAvg = planningAverageScore();

  var hero = '<section class="hero">' +
    '<div class="hero-copy"><div class="eyebrow">Sua prova de reabilitação oral</div>' +
    '<h1>PPR,<br><em>sem mistério.</em></h1>' +
    '<p>Biomecânica, elementos, planejamento e confecção explicados para você entender o porquê de cada componente — e não só decorar nomes.</p>' +
    '<div class="hero-chips"><span>Foco em PPR</span><span>Biomecânica</span><span>Elementos</span><span>Planejamento</span><span>Confecção</span><span>+ revisão de PT</span></div>' +
    '<div class="hero-actions"><a class="btn" href="#/planejamento">' + icon("cases") + 'Treinar planejamento</a><a class="btn ghost-light" href="#/modulo/planejamento">' + icon("book") + 'Rever a teoria</a></div></div>' +
    '<div class="hero-card"><div class="hero-progress-top"><span>Seu avanço no PPR</span><strong>' + focus + '%</strong></div>' +
    '<div class="hero-progress"><div class="ring" style="--p:' + focus + '"><div class="ring-inner"><strong>' + focus + '%</strong><span>do foco</span></div></div>' +
    '<div class="hero-mini-stats"><div><span>Resumos lidos</span><strong>' + read + '/' + modulesOf("PPR").length + '</strong></div><div><span>Cartões estudados</span><strong>' + studied + '/' + cardsOf("PPR").length + '</strong></div><div><span>Questões vistas</span><strong>' + seenQuestionCount("PPR") + '/' + questionsOf("PPR").length + '</strong></div><div><span>Planejamentos</span><strong>' + planningDone + '/' + PLANNING_CASES.length + '</strong></div></div></div>' +
    '<div class="hero-foot">' + icon("spark") + 'Meta de hoje: 20 cartões + 1 resumo + 10 questões</div></div></section>';

  var continueCard = '<div class="dash-card"><div class="dash-card-head"><div><h2>Continuar de onde parou</h2><p>Retome a leitura sem perder o fio.</p></div>' + icon("chevron", "muted") + '</div>' +
    '<div class="continue-card"><div class="continue-icon">' + icon("book") + '</div><div class="continue-copy"><span>' + (last.deck === "PT" ? "Revisão de apoio · PT" : "Foco PPR · módulo " + last.number) + '</span><strong>' + esc(last.title) + '</strong><small>' + (lastProgress ? "Concluído — vale revisar" : "Ainda não lido · " + last.minutes + " min") + '</small></div><a class="btn small" href="#/modulo/' + last.id + '">' + (lastProgress ? "Revisar" : "Continuar") + icon("arrow") + '</a></div>' +
    '<div class="metrics-grid" style="margin-top:12px"><div class="metric"><span>Resumos</span><strong>' + read + '</strong><small>de ' + modulesOf("PPR").length + ' módulos PPR</small></div><div class="metric"><span>Cartões</span><strong>' + studied + '</strong><small>de ' + cardsOf("PPR").length + ' no baralho PPR</small></div><div class="metric"><span>Questões</span><strong>' + qstats.seen + '</strong><small>' + qstats.accuracy + '% de acerto geral</small></div></div></div>';

  var dueCard = '<div class="due-card"><div class="due-number">' + due + '</div><div class="due-card-copy"><strong>' + plural(due, "cartão para revisar", "cartões para revisar") + '</strong><small>Repetição espaçada · PPR</small></div><a class="btn" href="#/flashcards">Revisar</a></div>';

  var focusMap = '<div class="dash-card"><div class="dash-card-head"><div><h2>Mapa da prova</h2><p>Onde vale colocar o seu tempo.</p></div><span class="chip terra">foco PPR</span></div>' +
    '<div class="focus-map">' +
    focusItem("Planejamento", 25, "planejamento", "#/planejamento") +
    focusItem("Elementos", 25, "elementos") +
    focusItem("Biomecânica", 20, "biomecanica") +
    focusItem("Confecção", 20, "confecao") +
    focusItem("Prótese total", 10, "pt-2") +
    '</div></div>';

  var quote = '<div class="dash-quote"><span>Lema do caderno</span><p>“Não é só saber o nome do grampo. É saber por que ele está ali.”</p><small>Se você consegue justificar, você aprendeu.</small></div>';

  var quick = '<div class="dash-card"><div class="dash-card-head"><div><h2>Acesso rápido</h2><p>Para estudar em qualquer buraco do dia.</p></div></div><div class="quick-grid">' +
    '<a class="quick-link" href="#/planejamento">' + icon("cases") + '<span>Planejamento</span></a>' +
    '<a class="quick-link" href="#/pt">' + icon("book") + '<span>Prótese total</span></a>' +
    '<a class="quick-link" href="#/flashcards">' + icon("cards") + '<span>Flashcards</span></a>' +
    '<a class="quick-link" href="#/questoes">' + icon("quiz") + '<span>Questões</span></a>' +
    '<a class="quick-link" href="#/casos">' + icon("stethoscope") + '<span>Casos clínicos</span></a>' +
    '<a class="quick-link" href="#/modulo/cola">' + icon("spark") + '<span>Cola de véspera</span></a>' +
    '</div></div>';
  var planningSpotlight = '<div class="planning-spotlight"><div><span class="eyebrow">Novo · treino corrigido</span><h2>Receba a arcada. Monte a PPR. Veja a correção.</h2><p>Seis casos com mapa de dentes: classificação, pilares, apoios, conector, retenção, base e moldagem. O site corrige decisão por decisão.</p><div class="planning-spotlight-meta"><span>' + PLANNING_CASES.length + ' arcadas</span><span>' + planningDone + ' concluídas</span><span>média ' + planningAvg + '%</span></div></div><a class="btn" href="#/planejamento">' + icon("cases") + 'Planejar agora</a></div>';

  var cases = '<div class="section-head"><div><h2>Treine o raciocínio</h2><p>Casos no estilo PPR Challenge: leia, pense e só depois abra a resposta.</p></div><a class="section-link" href="#/casos">Todos os casos ' + icon("arrow") + '</a></div>' +
    '<div class="case-grid">' + featuredCases.map(caseCardHTML).join("") + '</div>';

  return renderExamCountdown() + hero + '<div class="dash-grid"><div class="dash-main">' + continueCard + planningSpotlight + '<div class="section-head"><div><h2>Seu mapa de estudo</h2><p>O que mais pesa na prova de PPR.</p></div><a class="section-link" href="#/resumos">Ver resumos ' + icon("arrow") + '</a></div>' + focusMap + cases + '</div>' +
    '<div class="dash-side">' + dueCard + quote + quick + '<div class="dash-card"><div class="dash-card-head"><div><h2>Como usar</h2></div></div><ol class="small" style="margin:0;padding-left:18px;color:var(--ink-soft);line-height:1.7"><li>Leia o resumo e marque como estudado.</li><li>Vire os flashcards até acertar sem esforço.</li><li>Faça questões e leia a explicação de cada erro.</li><li>Treine os casos em voz alta.</li></ol></div></div></div>';
}
function focusItem(label, weight, moduleId, href) {
  return '<a class="focus-item" href="' + (href || "#/modulo/" + moduleId) + '"><span>' + label + '</span><div class="bar terra"><span style="width:' + weight * 4 + '%"></span></div><strong>' + weight + '%</strong></a>';
}

/* ---------------- resumos ---------------- */
function renderModulesPage() {
  var deck = modulesFilter.deck;
  var query = modulesFilter.query.trim().toLowerCase();
  var mods = modulesOf(deck === "all" ? "all" : deck).filter(function (m) {
    if (!query) return true;
    return (m.title + " " + m.subtitle + " " + (m.tags || []).join(" ") + " " + (m.overview || "")).toLowerCase().indexOf(query) >= 0;
  });
  var ppr = mods.filter(function (m) { return m.deck === "PPR"; });
  var pt = mods.filter(function (m) { return m.deck === "PT"; });
  var firstUnread = PPR_MODULES.filter(function (m) { return !state.readModules[m.id]; })[0];

  function grid(list) {
    return '<div class="module-grid">' + list.map(function (m) { return moduleCardHTML(m, firstUnread && firstUnread.id === m.id); }).join("") + "</div>";
  }
  var html = pageHead("Resumos", "Um capítulo de cada vez", "Leia o resumo, reconheça os pontos essenciais, veja as pegadinhas e só depois vá para os cartões e as questões.", '<a class="btn secondary" href="#/flashcards">' + icon("cards") + 'Flashcards</a><a class="btn" href="#/questoes">' + icon("quiz") + 'Questões</a>');
  html += '<div class="module-toolbar"><div class="deck-tabs" role="tablist"><button data-action="module-deck" data-deck="PPR" class="' + (deck === "PPR" ? "active" : "") + '">PPR · foco</button><button data-action="module-deck" data-deck="PT" class="' + (deck === "PT" ? "active" : "") + '">Prótese total</button><button data-action="module-deck" data-deck="all" class="' + (deck === "all" ? "active" : "") + '">Tudo</button></div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input class="filter-select" id="module-search" type="search" placeholder="Buscar módulo..." aria-label="Buscar módulo" value="' + esc(modulesFilter.query) + '" style="width:190px;padding-right:12px" /><span class="chip">' + readCount(deck === "all" ? "all" : deck) + '/' + modulesOf(deck === "all" ? "all" : deck).length + ' lidos</span></div></div>';

  if (deck !== "PT") {
    html += '<div class="section-head" style="margin-top:6px"><div><h2>PPR — foco da prova</h2><p>Biomecânica, elementos, planejamento e confecção.</p></div></div>';
    html += grid(ppr);
    if (!ppr.length) html += '<div class="empty-state">' + icon("search") + '<h3>Nada encontrado</h3><p>Tente outro termo ou volte para todos os módulos.</p></div>';
    html += '<div class="pt-note">' + icon("target") + '<span>Quer treinar o desenho da PPR? <a class="text-link" href="#/planejamento">Abrir a área de planejamento com correção</a>.</span></div>';
  }
  if (deck !== "PPR") {
    html += '<div class="section-head"><div><h2>Prótese Total — revisão de apoio</h2><p>Capítulos do Telles para complementar a prova, sem perder o foco em PPR.</p></div></div>';
    html += grid(pt);
    html += '<div class="pt-note" style="background:var(--blue-soft);border-color:#c8dde1;color:#396572">' + icon("book") + '<span>Prefere um resumão direto? <a class="text-link" href="#/pt">Abrir o hub de Prótese Total</a> com resumão, flashcards e questões.</span></div>';
  }
  return html;
}
function moduleCardHTML(m, featured) {
  var isRead = !!state.readModules[m.id];
  var cards = moduleCards(m.id).length;
  var qs = moduleQuestions(m.id).length;
  return '<a class="module-card ' + (featured ? "featured" : "") + '" data-deck="' + m.deck + '" href="#/modulo/' + m.id + '"><div class="module-top"><span class="module-number">' + esc(m.number) + '</span>' + (isRead ? '<span class="done-pill">' + icon("check") + 'estudado</span>' : (featured ? '<span class="chip terra">comece aqui</span>' : '<span class="chip ' + (m.deck === "PT" ? "blue" : "green") + '">' + (m.deck === "PT" ? "PT" : "PPR") + '</span>')) + '</div>' +
    '<h3>' + esc(m.title) + '</h3><p>' + esc(m.subtitle) + '</p><div class="module-tags">' + (m.tags || []).slice(0, 3).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + '</div>' +
    '<div class="module-meta">' + icon("clock") + '<span>' + m.minutes + ' min</span>' + (cards ? '<span>' + icon("cards") + cards + '</span>' : "") + (qs && m.deck === "PPR" ? '<span>' + icon("quiz") + qs + '</span>' : "") + '<span class="module-progress"><span class="bar ' + (isRead ? "" : "terra") + '"><span style="width:' + (isRead ? 100 : 0) + '%"></span></span></span></div></a>';
}

/* ---------------- module detail ---------------- */
function renderConnectorFlashcards() {
  var cards = moduleCards("conectores").filter(function (card) { return card.connector; });
  return ["lower", "upper"].map(function (arch) {
    var title = arch === "lower" ? "Mandíbula" : "Maxila";
    var items = cards.filter(function (card) { return card.arch === arch; }).map(function (card) {
      return '<details class="connector-flashcard"><summary><span>' + esc(card.front) + '</span>' + icon("chevron-down") + '</summary>' +
        '<div class="connector-flashcard-answer"><div><strong>' + esc(card.answer) + '</strong><p>' + esc(card.reason) + '</p></div>' +
        '<div class="connector-flashcard-art">' + summaryConnectorFigure(arch, card.connector, card.answer + " em vista oclusal") +
        '</div></div></details>';
    }).join("");
    return '<div class="connector-flashcard-group"><h3 class="h3">' + title + '</h3>' + items + '</div>';
  }).join("") + '<p class="table-note">Baseado em McCracken, 12ª ed., cap. 5.</p>';
}

function renderModulePage(id) {
  var m = MODULE_MAP[id];
  if (!m) return emptyPage("Módulo não encontrado", "Volte para a lista de resumos.", "#/resumos");
  state.lastModule = m.id;
  state.lastRoute = "#/modulo/" + m.id;
  saveState();
  var isRead = !!state.readModules[m.id];
  var cards = moduleCards(m.id);
  var qs = moduleQuestions(m.id);
  var source = esc(m.source);
  if (IS_LOCAL_SITE && m.sourceUrl) {
    source = '<a class="text-link" href="' + esc(m.sourceUrl) + '" target="_blank" rel="noopener">' + source + '</a>';
  }
  var idx = ALL_MODULES.indexOf(m);
  var next = ALL_MODULES[idx + 1];
  var toc = m.sections.map(function (s) {
    return '<button class="toc-link" data-action="scroll-to" data-target="sec-' + m.id + "-" + s.id + '">' + esc(s.title) + '</button>';
  }).join("");
  var sections = m.sections.map(function (s) {
    return '<section class="reader-section" id="sec-' + m.id + "-" + s.id + '"><h2>' + esc(s.title) + '</h2><div class="prose">' + renderBlocks(s.blocks) + "</div></section>";
  }).join("");
  var keypoints = (m.keyPoints || []).length ? '<div class="keypoints-card"><h3>O que não pode esquecer</h3><ul>' + m.keyPoints.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + "</ul></div>" : "";
  var pitfalls = (m.pitfalls || []).length ? '<div class="pitfalls-card"><h3>Pegadinhas de prova</h3><ul>' + m.pitfalls.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "";
  var mnemonics = (m.mnemonics || []).length ? '<div class="mnemonic-card"><h3>Para memorizar</h3><ul>' + m.mnemonics.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "";
  var kennedyPractice = m.id === "kennedy" ? '<div class="end-card kennedy-practice-link"><div><h3>Treino de Kennedy</h3><p>Aplique a classificação a ' + KENNEDY_EXERCISES.length + ' arcadas ilustradas.</p></div>' +
    '<a class="btn secondary" href="#/planejamento/kennedy">' + icon("quiz") + 'Treinar classificação</a></div>' : "";
  var actions = '<div class="reader-actions"><button class="btn ' + (isRead ? "secondary" : "") + '" data-action="toggle-read" data-id="' + m.id + '">' + icon(isRead ? "check-circle" : "check") + (isRead ? "Marcar como não lido" : "Marcar como estudado") + '</button>' +
    (cards.length ? '<a class="btn secondary" href="#/flashcards?deck=' + m.deck + '&module=' + m.id + '">' + icon("cards") + 'Flashcards do módulo</a>' : "") +
    (qs.length ? '<a class="btn secondary" href="#/questoes?deck=' + m.deck + (m.deck === "PT" ? "" : "&module=" + m.id) + '">' + icon("quiz") + (m.deck === "PT" ? "Questões de PT" : "Questões do módulo") + '</a>' : "") +
    '<button class="btn ghost" data-action="print">' + icon("print") + 'Imprimir resumo</button></div>';
  var endActions = '<div class="end-card"><div><h3>Fechou o capítulo?</h3><p>Siga para o próximo ou teste o que ficou.</p></div><div class="end-actions">' + (cards.length ? '<a class="btn small secondary" href="#/flashcards?deck=' + m.deck + '&module=' + m.id + '">' + icon("cards") + 'Cartões</a>' : "") + (qs.length ? '<a class="btn small secondary" href="#/questoes?deck=' + m.deck + (m.deck === "PT" ? "" : "&module=" + m.id) + '">' + icon("quiz") + 'Questões</a>' : "") + (next ? '<a class="btn small" href="#/modulo/' + next.id + '">Próximo ' + icon("arrow") + '</a>' : "") + "</div></div>";

  return '<div class="reader-layout"><div class="reader-main">' +
    '<div class="reader-hero"><div class="reader-top"><span class="reader-number">MÓDULO ' + esc(m.number) + '</span><span class="chip ' + (m.deck === "PT" ? "blue" : "green") + '">' + (m.deck === "PT" ? "Prótese total" : "PPR") + '</span></div>' +
    '<h1>' + esc(m.title) + '</h1><p class="reader-sub">' + esc(m.subtitle) + '</p>' +
    '<div class="reader-meta"><span>' + icon("clock") + m.minutes + ' min</span><span>' + icon("book") + m.sections.length + ' seções</span><span>' + icon("cards") + cards.length + ' cartões</span><span>' + icon("quiz") + qs.length + ' questões</span><span class="source">' + source + '</span></div></div>' +
    ((m.objectives || []).length ? '<div class="reader-objectives"><strong>Ao terminar, você deve saber</strong><ul>' + m.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" : "") +
    '<div class="reader-overview"><p>' + esc(m.overview) + "</p></div>" + kennedyPractice + sections +
    '<div class="module-end">' + keypoints + pitfalls + mnemonics + endActions + '</div></div>' +
    '<aside class="reader-aside"><div class="toc"><strong>Neste capítulo</strong>' + toc + '</div>' + actions + '<div class="reader-note"><strong>Como estudar</strong>Leia uma seção, feche o resumo e explique em voz alta. Se travar, volte ao ponto específico.</div></aside></div>';
}
function emptyPage(title, text, href) {
  return '<div class="empty-state">' + icon("search") + '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p><a class="btn" href="' + href + '">Voltar</a></div>';
}

/* ---------------- cases ---------------- */
function caseCardHTML(c) {
  return '<a class="case-card" href="#/caso/' + c.id + '"><div class="case-card-top"><span class="case-level">' + esc(c.level) + '</span><span class="chip ' + (c.deck === "PT" ? "blue" : "green") + '">' + (c.deck === "PT" ? "PT" : "PPR") + '</span></div><h3>' + esc(c.title) + '</h3><p>' + esc(c.summary) + '</p><div class="case-foot">' + icon("cases") + '<span>' + c.questions.length + ' pergunta' + (c.questions.length > 1 ? "s" : "") + '</span>' + (state.casesDone[c.id] ? '<span class="chip green" style="margin-left:auto">' + icon("check") + 'feito</span>' : "") + '</div></a>';
}
function renderCasesPage() {
  var list = ALL_CASES.filter(function (c) { return caseFilter === "all" || c.deck === caseFilter; });
  return pageHead("Casos clínicos", "Pense como quem planeja", "Casos no estilo PPR Challenge. Leia o cenário, responda mentalmente ou em voz alta e só então abra o raciocínio esperado.", '<a class="btn secondary" href="#/flashcards">' + icon("cards") + 'Flashcards</a>') +
    '<div class="module-toolbar"><div class="deck-tabs"><button data-action="case-filter" data-deck="all" class="' + (caseFilter === "all" ? "active" : "") + '">Todos</button><button data-action="case-filter" data-deck="PPR" class="' + (caseFilter === "PPR" ? "active" : "") + '">PPR</button><button data-action="case-filter" data-deck="PT" class="' + (caseFilter === "PT" ? "active" : "") + '">PT</button></div><span class="chip">' + list.length + ' casos</span></div>' +
    '<div class="case-grid">' + list.map(caseCardHTML).join("") + '</div>';
}

function renderClinicalArch(illustration) {
  var title = illustration.arch === "upper" ? "Arcada superior" : "Arcada inferior";
  var omitTeeth = planningToothList(illustration.arch).filter(function (tooth) {
    return tooth.endsWith("8") && tooth !== illustration.thirdMolar;
  });
  return '<div class="case-arch"><h2>' + title + '</h2>' +
    '<p class="case-arch-view">' + (illustration.schematic ? "Esquema em vista oclusal" : "Vista oclusal") + '</p>' +
    renderPlanningArch(illustration, { compact: true, omitTeeth: omitTeeth, selected: illustration.highlight, showNumbers: !illustration.schematic }) +
    '<div class="case-arch-orientation"><span>Direita do paciente</span><span>Esquerda do paciente</span></div>' +
    '<div class="planning-legend"><span class="lg-present">Presente</span><span class="lg-missing">Ausente</span>' +
    (illustration.highlight ? '<span class="lg-selected">Destaque do caso</span>' : '') + '</div>' +
    '<p class="case-arch-caption">' + esc(illustration.caption) + '</p></div>';
}

function renderCasePage(id) {
  var c = CASE_MAP[id];
  if (!c) return emptyPage("Caso não encontrado", "Volte para a lista de casos.", "#/casos");
  var scenario = '<div class="case-scenario"><strong>Cenário clínico</strong>' + esc(c.scenario) + '</div>';
  if (c.archIllustration) scenario = '<div class="case-intake">' + scenario + renderClinicalArch(c.archIllustration) + '</div>';
  if (c.caseDiagram) scenario += renderDiagramBlock(c.caseDiagram);
  var questions = c.questions.map(function (q, i) {
    return '<div class="case-question"><h3><span>' + (i + 1) + '</span>' + esc(q.q) + '</h3><button class="case-reveal" data-action="reveal-case" data-index="' + i + '">' + icon("eye") + 'Mostrar raciocínio esperado</button><div class="case-answer" id="case-answer-' + i + '"><ul>' + q.answer.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div></div>";
  }).join("");
  return '<div class="case-detail"><a class="section-link" href="#/casos" style="margin-bottom:12px">' + icon("arrow-left") + 'Todos os casos</a>' +
    '<div class="case-hero"><div class="eyebrow">' + esc(c.deck) + ' · ' + esc(c.level) + '</div><h1>' + esc(c.title) + '</h1><p>' + esc(c.summary) + '</p><div class="case-findings">' + (c.findings || []).map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("") + '</div></div>' +
    scenario + questions +
    '<div class="case-learning"><strong>O que este caso ensina</strong><p>' + esc(c.keyLearning) + '</p></div>' +
    '<div class="end-card" style="margin-top:18px"><div><h3>Finalizou o raciocínio?</h3><p>Marque como feito e volte depois para revisar.</p></div><div class="end-actions"><button class="btn ' + (state.casesDone[c.id] ? "secondary" : "") + '" data-action="toggle-case-done" data-id="' + c.id + '">' + icon("check") + (state.casesDone[c.id] ? "Feito" : "Marcar como feito") + '</button><a class="btn secondary" href="#/casos">Outros casos</a></div></div></div>';
}

/* ---------------- glossary ---------------- */
function renderGlossaryPage() {
  var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  return pageHead("Glossário", "O vocabulário da PPR", "Definições curtas para consultar no meio da leitura. Clique no termo para voltar ao módulo relacionado.", '<a class="btn secondary" href="#/resumos">' + icon("book") + 'Resumos</a>') +
    '<div class="glossary-search">' + icon("search") + '<input id="glossary-search" type="search" placeholder="Buscar termo ou definição..." aria-label="Buscar termo ou definição" value="' + esc(glossaryQuery) + '" /></div>' +
    '<div class="alpha-bar"><button data-action="glossary-letter" data-letter="" class="' + (glossaryLetter === "" ? "active" : "") + '">Todos</button>' + letters.map(function (l) { return '<button data-action="glossary-letter" data-letter="' + l + '" class="' + (glossaryLetter === l ? "active" : "") + '">' + l + "</button>"; }).join("") + '</div>' +
    '<div class="glossary-count" id="glossary-count"></div><dl class="glossary-list" id="glossary-list"></dl>';
}
function normalizeLetter(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();
}
function renderGlossaryList() {
  var list = document.getElementById("glossary-list");
  var count = document.getElementById("glossary-count");
  if (!list) return;
  var q = glossaryQuery.trim().toLowerCase();
  var items = GLOSSARY.filter(function (g) {
    var okLetter = !glossaryLetter || normalizeLetter(g.term) === glossaryLetter;
    var okQuery = !q || (g.term + " " + g.def).toLowerCase().indexOf(q) >= 0;
    return okLetter && okQuery;
  });
  if (count) count.textContent = items.length + " termo" + (items.length === 1 ? "" : "s");
  if (!items.length) {
    list.innerHTML = '<div class="empty-state">' + icon("search") + '<h3>Nenhum termo</h3><p>Tente outra palavra ou remova o filtro de letra.</p></div>';
    return;
  }
  list.innerHTML = items.map(function (g) {
    var mod = g.moduleId && MODULE_MAP[g.moduleId] ? '<a href="#/modulo/' + g.moduleId + '">ver módulo ' + icon("arrow") + '</a>' : "";
    return '<div class="glossary-item"><dt>' + esc(g.term) + '</dt><dd>' + esc(g.def) + '</dd>' + mod + "</div>";
  }).join("");
}

/* ---------------- plan ---------------- */
function planKey(day, idx) { return day + "-" + idx; }
function planStats() {
  var total = 0, done = 0;
  STUDY_PLAN.forEach(function (d) {
    d.tasks.forEach(function (t, i) {
      total += 1;
      if (state.plan[planKey(d.day, i)]) done += 1;
    });
  });
  return { total: total, done: done, percent: pct(done, total) };
}
function renderPlanPage() {
  var stats = planStats();
  var examDate = state.examDate;
  var daysLeft = examDate ? daysBetween(todayISO(), examDate) : null;
  var examBox = '<div class="plan-progress-card"><div><span style="font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-faint);font-weight:800">Data da prova</span><div><input type="date" id="exam-date" aria-label="Data da prova" value="' + esc(examDate) + '" style="margin-top:5px;border:1px solid var(--line);border-radius:8px;background:var(--paper);padding:7px 9px;font-size:11px" /></div></div><div style="flex:1"></div><strong>' + (daysLeft === null ? "—" : daysLeft) + '</strong><span>' + (daysLeft === null ? "defina a data" : daysLeft === 0 ? "é hoje" : "dias restantes") + '</span></div>';
  var grid = '<div class="plan-grid">' + STUDY_PLAN.map(function (d) {
    var doneTasks = d.tasks.filter(function (t, i) { return state.plan[planKey(d.day, i)]; }).length;
    var dayDone = doneTasks === d.tasks.length;
    return '<div class="plan-day ' + (dayDone ? "done" : "") + '"><div class="plan-day-head"><div><div class="plan-day-num">' + String(d.day).padStart(2, "0") + '</div><h3>' + esc(d.title) + '</h3><div class="focus">' + esc(d.focus) + '</div></div>' + icon(dayDone ? "check-circle" : "calendar") + '</div><div class="plan-tasks">' + d.tasks.map(function (t, i) {
      var key = planKey(d.day, i);
      var checked = !!state.plan[key];
      return '<label class="plan-task ' + (checked ? "done" : "") + '"><input type="checkbox" data-action="toggle-plan" data-key="' + key + '" ' + (checked ? "checked" : "") + ' /><span>' + esc(t.label) + '</span><span class="task-kind">' + esc(t.type) + '</span></label>';
    }).join("") + '</div><div class="plan-day-foot"><span>' + doneTasks + '/' + d.tasks.length + ' tarefas</span>' + (dayDone ? '<span class="chip green">' + icon("check") + 'dia concluído</span>' : '<span class="chip">' + (d.tasks.length - doneTasks) + ' restantes</span>') + '</div></div>';
  }).join("") + '</div>';
  return pageHead("Plano de estudo", "Sete dias, um foco", "Uma trilha curta para chegar na prova com o mapa inteiro na cabeça. Marque as tarefas conforme concluir.", '<span class="chip terra">' + stats.done + '/' + stats.total + ' tarefas</span>') +
    examBox + '<div class="plan-progress-card"><span>Progresso do plano</span><div class="bar"><span style="width:' + stats.percent + '%"></span></div><strong>' + stats.percent + '%</strong></div>' + grid +
    '<div class="plan-alt"><h3>Se só tiver 3 dias</h3><p>Priorize o que mais cai: biomecânica, elementos, planejamento e a cola de véspera.</p><ol><li><strong>Dia 1:</strong> módulos 3, 4 e 7 + 30 flashcards + 15 questões.</li><li><strong>Dia 2:</strong> módulos 8, 10 e 11 + casos 1 e 2 + 15 questões.</li><li><strong>Dia 3:</strong> módulos 13 e 15 + simulado de 20 questões + revisão dos erros.</li></ol></div>';
}

/* ---------------- prótese total hub ---------------- */
function renderPTHubPage() {
  var sections = PT_SUMMARY.sections || [];
  var tellesAction = IS_LOCAL_SITE
    ? ' <a class="text-link" href="livros/telles-pt.pdf" target="_blank" rel="noopener">abrir o PDF do Telles</a>'
    : ' O PDF completo está disponível na versão local do projeto.';
  var toc = sections.map(function (s) {
    return '<button class="toc-link" data-action="scroll-to" data-target="pt-sec-' + s.id + '">' + esc(s.title) + '</button>';
  }).join("");
  var summary = sections.map(function (s) {
    return '<section class="pt-summary-section" id="pt-sec-' + s.id + '"><h2>' + esc(s.title) + '</h2><div class="prose">' + renderBlocks(s.blocks) + '</div></section>';
  }).join("");
  var chapters = PT_MODULES.map(function (m) {
    return '<a class="pt-chapter" href="#/modulo/' + m.id + '"><span class="pt-chapter-num">' + esc(m.number) + '</span><span><strong>' + esc(m.title) + '</strong><small>' + esc(m.subtitle) + '</small></span>' + icon("chevron") + '</a>';
  }).join("");
  var hero = '<section class="pt-hub-hero"><div class="pt-hub-copy"><div class="eyebrow">Revisão de apoio · Telles</div><h1>Prótese total,<br><em>do exame à manutenção.</em></h1><p>Um resumão direto para revisar antes da prova, com os pontos que conversam com a PPR: suporte, moldagem, DVO, oclusão, instalação e manutenção.</p><div class="hero-chips"><span>Resumão</span><span>Flashcards PT</span><span>Questões PT</span><span>Casos</span></div></div><div class="pt-hub-stats"><div><strong>' + PT_MODULES.length + '</strong><span>capítulos completos</span></div><div><strong>' + PT_CARDS.length + '</strong><span>flashcards</span></div><div><strong>' + PT_QUESTIONS.length + '</strong><span>questões comentadas</span></div><div><strong>' + PT_CASES.length + '</strong><span>casos discursivos</span></div></div></section>';
  var quick = '<div class="pt-quick-grid"><button class="pt-quick" data-action="scroll-to" data-target="pt-resumao"><span class="pt-quick-icon">' + icon("book") + '</span><span><strong>Ler o resumão</strong><small>Português direto, do diagnóstico à manutenção</small></span>' + icon("arrow") + '</button><a class="pt-quick" href="#/flashcards?deck=PT"><span class="pt-quick-icon">' + icon("cards") + '</span><span><strong>Flashcards de PT</strong><small>' + PT_CARDS.length + ' cartões com repetição espaçada</small></span>' + icon("arrow") + '</a><a class="pt-quick" href="#/questoes?deck=PT"><span class="pt-quick-icon">' + icon("quiz") + '</span><span><strong>Questões de PT</strong><small>' + PT_QUESTIONS.length + ' questões com explicação</small></span>' + icon("arrow") + '</a><a class="pt-quick" href="#/casos?deck=PT"><span class="pt-quick-icon">' + icon("stethoscope") + '</span><span><strong>Casos de PT</strong><small>Discursivas para treinar resposta</small></span>' + icon("arrow") + '</a></div>';
  return pageHead("Prótese total", "Revisão de Prótese Total", "O essencial do Telles em uma página, mais o banco de PT para treinar. A PPR continua sendo o foco, mas a base de PT ajuda a responder as comparações da prova.", '<a class="btn secondary" href="#/flashcards?deck=PT">' + icon("cards") + 'Flashcards PT</a><a class="btn" href="#/questoes?deck=PT">' + icon("quiz") + 'Questões PT</a>') +
    hero +
    '<div class="end-card pt-exam-entry"><div><h3>Simulados de Prótese Total e PPR</h3><p>' + PT_ALL_MIXED_EXAMS.length + ' provas com 7 afirmações de verdadeiro ou falso e uma arcada de PPR para classificar e planejar.</p></div>' +
    '<div class="end-actions"><a class="btn" href="#/pt/simulados">' + icon("quiz") + 'Abrir simulados</a><a class="btn secondary" href="#/pt/verdadeiro-falso">Banco de ' + PT_TRUE_FALSE.length + ' V/F</a></div></div>' +
    quick +
    '<div class="pt-hub-layout"><div class="pt-summary-main" id="pt-resumao"><div class="pt-summary-intro"><span class="eyebrow">Resumão</span><h2>O que você precisa ter na cabeça</h2><p>' + esc(PT_SUMMARY.intro) + '</p></div>' + summary + '</div>' +
    '<aside class="pt-hub-aside"><div class="toc"><strong>No resumão</strong>' + toc + '</div><div class="pt-aside-card"><h3>Treine agora</h3><a href="#/flashcards?deck=PT"><span>' + icon("cards") + 'Flashcards PT</span><strong>' + PT_CARDS.length + '</strong></a><a href="#/questoes?deck=PT"><span>' + icon("quiz") + 'Questões PT</span><strong>' + PT_QUESTIONS.length + '</strong></a><a href="#/casos?deck=PT"><span>' + icon("stethoscope") + 'Casos PT</span><strong>' + PT_CASES.length + '</strong></a></div><div class="pt-aside-card"><h3>Capítulos completos</h3><div class="pt-chapters">' + chapters + '</div></div><div class="reader-note"><strong>Como usar</strong>Leia o resumão primeiro. Depois faça os cartões de PT e responda as questões. Se errar, volte à seção correspondente.</div></aside></div>' +
    '<div class="library-note">' + icon("alert") + '<div><strong>Base:</strong> Daniel Telles et al., <em>Prótese Total Convencional — Livro do Estudante</em>, e o material de apoio da disciplina. O resumão é um guia de revisão;' + tellesAction + '.</div></div>';
}

/* ---------------- library ---------------- */
var BOOKS = [
  { title: "McCracken — Prótese Parcial Removível", coverTitle: "McCracken", author: "Alan B. Carr & David T. Brown · 12ª edição", desc: "A base principal deste caderno: biomecânica, componentes, delineamento, moldagem, confecção e manutenção.", file: "livros/mccracken.pdf", size: "139 MB", cover: "", tag: "fonte principal" },
  { title: "Prótese Parcial Removível", coverTitle: "PPR", author: "Livro digitalizado — material de aula", desc: "Livro de PPR usado na disciplina. Digitalizado em imagens; ótimo para acompanhar as figuras e o texto original.", file: "livros/ppr-livro.pdf", size: "32 MB", cover: "terra", tag: "consulta" },
  { title: "Prótese Total Convencional", coverTitle: "PT", author: "Daniel Telles et al. — Livro do Estudante", desc: "Revisão de apoio para a parte de prótese total: diagnóstico, moldagem, planos, montagem, instalação e manutenção.", file: "livros/telles-pt.pdf", size: "46 MB", cover: "mustard", tag: "PT" },
  { title: "PPR Challenge", coverTitle: "PPR", author: "Atividade da disciplina", desc: "O desafio de planejamento e biomecânica: estações com modelos de PPR, 10 minutos por caso e justificativa das decisões.", file: "livros/ppr-challenge.pdf", size: "25 KB", cover: "blue", tag: "atividade" },
];
function renderLibraryPage() {
  var books = BOOKS.map(function (b) {
    var actions = IS_LOCAL_SITE
      ? '<a class="btn small" href="' + b.file + '" target="_blank" rel="noopener">' + icon("pdf") + 'Abrir PDF</a><a class="btn small ghost" href="' + b.file + '" download>' + icon("download") + 'Baixar</a>'
      : '<span class="book-local">PDF disponível na versão local do projeto</span>';
    return '<div class="book-card"><div class="book-cover ' + b.cover + '"><span>' + esc(b.tag) + '</span><strong>' + esc(b.coverTitle) + '</strong><span>PDF</span></div><div class="book-info"><h3>' + esc(b.title) + '</h3><p>' + esc(b.author) + '</p><p>' + esc(b.desc) + '</p><div class="book-meta"><span class="chip">' + esc(b.size) + '</span><span class="chip ' + (b.tag === "fonte principal" ? "green" : b.tag === "PT" ? "blue" : "mustard") + '">' + esc(b.tag) + '</span></div><div class="book-actions">' + actions + '</div></div></div>';
  }).join("");
  var publicNote = IS_LOCAL_SITE ? "" : '<div class="library-note">' + icon("alert") + '<div><strong>Versão pública do site.</strong> Os PDFs completos dos livros não são publicados aqui por tamanho e direitos autorais. Eles continuam disponíveis na sua cópia local, na pasta <span class="mono">livros/</span>.</div></div>';
  var refs = PPR_MODULES.map(function (m) {
    return "<tr><td>" + esc(m.number) + " · " + esc(m.title) + "</td><td>" + esc(m.source) + "</td><td><a class='text-link' href='#/modulo/" + m.id + "'>abrir</a></td></tr>";
  }).join("");
  return pageHead("Biblioteca", "As fontes do caderno", "Os PDFs que você já usa, reunidos no mesmo lugar. O resumo é um guia; a fonte continua sendo a referência.", '<a class="btn secondary" href="#/resumos">' + icon("book") + 'Voltar aos resumos</a>') +
    '<div class="library-intro"><p><strong>Como este caderno foi montado:</strong> o eixo de PPR segue o McCracken (12ª edição), com ênfase em biomecânica, elementos, planejamento e confecção. A revisão de Prótese Total usa o Telles e o material de apoio da disciplina. As questões e flashcards são autorais, com referência ao capítulo correspondente.</p></div>' +
    publicNote + '<div class="library-grid">' + books + '</div>' +
    '<div class="section-head"><div><h2>Referência por módulo</h2><p>Para conferir a fonte de cada resumo.</p></div></div>' +
    '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Módulo</th><th>Fonte</th><th></th></tr></thead><tbody>' + refs + '</tbody></table></div>' +
    '<div class="library-note">' + icon("alert") + '<div><strong>Uso pessoal.</strong> Os PDFs ficam na pasta <span class="mono">livros/</span> do projeto. Este site é um material de estudo e não substitui a leitura das fontes, as aulas ou a orientação da professora. Se algum link não abrir, confira se o arquivo ainda está na pasta.</div></div>';
}
