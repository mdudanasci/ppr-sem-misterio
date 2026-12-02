/* =========================================================
   Sessions — flashcards e questões
   ========================================================= */
var flashFilters = { deck: "PPR", moduleId: "all", status: "due", limit: 20 };
var flashSession = null;
var quizSetup = { deck: "PPR", moduleId: "all", difficulty: "all", status: "all" };
var quizSession = null;

function shuffle(list) {
  var arr = list.slice();
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function formatTime(seconds) {
  seconds = Math.max(0, seconds);
  var m = Math.floor(seconds / 60);
  var s = seconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

/* =========================================================
   Flashcards
   ========================================================= */
function ensureFlashSession(force) {
  if (!force && flashSession && flashSession.deck === flashFilters.deck && flashSession.moduleId === flashFilters.moduleId && flashSession.status === flashFilters.status && flashSession.limit === flashFilters.limit) return;
  flashSession = buildFlashSession(flashFilters);
}
function flashPool() {
  return cardsOf(flashFilters.deck).filter(function (c) { return flashFilters.moduleId === "all" || c.moduleId === flashFilters.moduleId; });
}
function buildFlashSession(filters) {
  var pool = cardsOf(filters.deck).filter(function (c) {
    if (filters.moduleId !== "all" && c.moduleId !== filters.moduleId) return false;
    var s = state.cards[c.id];
    if (filters.status === "new") return !s || !s.reps;
    if (filters.status === "learned") return s && s.reps > 0;
    if (filters.status === "due") return !s || !s.reps || !s.due || s.due <= todayISO();
    return true;
  });
  var dueExisting = pool.filter(function (c) { var s = state.cards[c.id]; return s && s.reps > 0; }).sort(function (a, b) {
    return String((state.cards[a.id] || {}).due || "").localeCompare(String((state.cards[b.id] || {}).due || ""));
  });
  var fresh = shuffle(pool.filter(function (c) { var s = state.cards[c.id]; return !s || !s.reps; }));
  var queue;
  if (filters.status === "due") queue = dueExisting.concat(fresh);
  else if (filters.status === "new") queue = fresh;
  else queue = shuffle(pool);
  if (filters.limit !== "all") queue = queue.slice(0, Number(filters.limit) || 20);
  return { deck: filters.deck, moduleId: filters.moduleId, status: filters.status, limit: filters.limit, queue: queue.map(function (c) { return c.id; }), index: 0, flipped: false, finished: queue.length === 0, grades: { again: 0, hard: 0, good: 0, easy: 0 }, wrong: [], startedAt: Date.now() };
}
function renderFlashcardsPage(params) {
  params = params || {};
  if (params.deck && params.deck !== flashFilters.deck) {
    flashFilters.deck = params.deck === "PT" ? "PT" : "PPR";
    flashFilters.moduleId = "all";
    flashSession = null;
  }
  if (params.module && params.module !== flashFilters.moduleId) {
    flashFilters.moduleId = params.module;
    flashSession = null;
  }
  if (flashFilters.moduleId !== "all" && !MODULE_MAP[flashFilters.moduleId]) flashFilters.moduleId = "all";
  ensureFlashSession(false);
  var pool = flashPool();
  var total = pool.length;
  var studied = pool.filter(function (c) { var s = state.cards[c.id]; return s && s.reps > 0; }).length;
  var due = pool.filter(function (c) { var s = state.cards[c.id]; return !s || !s.reps || !s.due || s.due <= todayISO(); }).length;
  var newCount = pool.filter(function (c) { var s = state.cards[c.id]; return !s || !s.reps; }).length;
  var moduleOptions = modulesOf(flashFilters.deck).filter(function (m) { return moduleCards(m.id).length; });
  var html = pageHead("Flashcards", "Vire, responda, repita", "Tente responder em voz alta antes de revelar. Depois diga com honestidade como foi: o algoritmo decide quando o cartão volta.", '<a class="btn secondary" href="#/questoes">' + icon("quiz") + 'Questões</a><a class="btn" href="#/modulo/cola">' + icon("spark") + 'Cola de véspera</a>');
  html += '<div class="flash-layout"><div class="flash-stage"><div class="flash-toolbar"><div class="deck-tabs"><button data-action="flash-deck" data-deck="PPR" class="' + (flashFilters.deck === "PPR" ? "active" : "") + '">PPR · foco</button><button data-action="flash-deck" data-deck="PT" class="' + (flashFilters.deck === "PT" ? "active" : "") + '">PT · apoio</button></div>' +
    '<div style="display:flex;gap:7px;flex-wrap:wrap"><select class="filter-select" data-flash-select="module" aria-label="Filtrar por módulo"><option value="all">Todos os módulos</option>' + moduleOptions.map(function (m) { return '<option value="' + m.id + '" ' + (flashFilters.moduleId === m.id ? "selected" : "") + '>' + esc(m.title) + '</option>'; }).join("") + '</select>' +
    '<select class="filter-select" data-flash-select="status" aria-label="Filtrar por status"><option value="due" ' + (flashFilters.status === "due" ? "selected" : "") + '>Para revisar</option><option value="new" ' + (flashFilters.status === "new" ? "selected" : "") + '>Novos</option><option value="learned" ' + (flashFilters.status === "learned" ? "selected" : "") + '>Aprendidos</option><option value="all" ' + (flashFilters.status === "all" ? "selected" : "") + '>Todos</option></select>' +
    '<select class="filter-select" data-flash-select="limit" aria-label="Tamanho da sessão"><option value="10" ' + (Number(flashFilters.limit) === 10 ? "selected" : "") + '>10 cartões</option><option value="20" ' + (Number(flashFilters.limit) === 20 ? "selected" : "") + '>20 cartões</option><option value="30" ' + (Number(flashFilters.limit) === 30 ? "selected" : "") + '>30 cartões</option><option value="all" ' + (flashFilters.limit === "all" ? "selected" : "") + '>Todos</option></select>' +
    '<button class="btn small ghost" data-action="new-flash-session">' + icon("refresh") + 'Nova sessão</button></div></div>' +
    '<div class="flash-progress-line"><span id="flash-count">' + (flashSession.finished ? flashSession.queue.length : Math.min(flashSession.index + 1, flashSession.queue.length)) + ' / ' + flashSession.queue.length + '</span><div class="bar"><span id="flash-bar" style="width:' + (flashSession.queue.length ? Math.round((flashSession.index / flashSession.queue.length) * 100) : 0) + '%"></span></div><span>' + flashFilters.deck + '</span></div>' +
    '<div id="flash-stage">' + renderFlashStage() + '</div></div>' +
    '<aside class="flash-side" id="flash-side">' + renderFlashSide(total, studied, due, newCount) + '</aside></div>';
  return html;
}
function renderFlashStage() {
  if (!flashSession) return "";
  if (!flashSession.queue.length) {
    return '<div class="empty-state">' + icon("cards") + '<h3>Nada para revisar agora</h3><p>Você já limpou os cartões deste filtro. Troque para "Todos" ou "Novos" para continuar estudando.</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn" data-action="flash-status" data-status="all">Estudar todos</button><button class="btn secondary" data-action="flash-status" data-status="new">Ver novos</button></div></div>';
  }
  if (flashSession.finished) return renderFlashSummary();
  var card = CARD_MAP[flashSession.queue[flashSession.index]];
  if (!card) return "";
  var module = MODULE_MAP[card.moduleId];
  var flipped = flashSession.flipped;
  return '<div class="flash-card-wrap"><div class="flash-card ' + (flipped ? "flipped" : "") + '" data-action="flip-card" role="button" tabindex="0" aria-label="Virar cartão">' +
    '<div class="flash-face front"><div class="flash-face-top"><span class="flash-topic">' + esc(card.topic || (module ? module.title : (card.deck === "PT" ? "Prótese total" : "PPR"))) + '</span><span class="flash-index">' + String(flashSession.index + 1).padStart(2, "0") + " / " + String(flashSession.queue.length).padStart(2, "0") + '</span></div>' +
    '<div class="flash-question">' + esc(card.front) + '</div><div class="flash-face-bottom"><span class="flash-hint">' + icon("eye") + 'clique ou aperte espaço para ver</span><span class="flash-source">' + esc(card.source || "") + '</span></div></div>' +
    '<div class="flash-face back"><div class="flash-face-top"><span class="flash-topic">resposta</span><span class="flash-index">' + (module ? "módulo " + esc(module.number) : "") + '</span></div>' +
    '<div class="flash-answer">' + esc(card.back) + '</div><div class="flash-face-bottom"><span class="flash-hint">' + icon("refresh") + 'como foi?</span><span class="flash-source">' + esc(card.source || "") + '</span></div></div></div></div>' +
    '<div class="flash-controls">' + (flipped
      ? '<div class="flash-grade-grid"><button class="grade-btn again" data-action="grade-card" data-grade="0">Errei<small>revisar hoje</small></button><button class="grade-btn hard" data-action="grade-card" data-grade="1">Difícil<small>1 dia</small></button><button class="grade-btn good" data-action="grade-card" data-grade="2">Bom<small>1–3 dias</small></button><button class="grade-btn easy" data-action="grade-card" data-grade="3">Fácil<small>3–7 dias</small></button></div>'
      : '<button class="flash-reveal" data-action="flip-card">Mostrar resposta</button>') +
    '<div class="flash-shortcuts"><span><kbd>espaço</kbd> virar</span><span><kbd>1</kbd> errei</span><span><kbd>2</kbd> difícil</span><span><kbd>3</kbd> bom</span><span><kbd>4</kbd> fácil</span></div></div>';
}
function renderFlashSummary() {
  var g = flashSession.grades;
  var total = g.again + g.hard + g.good + g.easy;
  return '<div class="flash-session-summary">' + icon("spark") + '<h2>Sessão concluída</h2><p>Você revisou ' + total + ' cartão' + (total === 1 ? "" : "es") + '. O que marcou como difícil volta em breve.</p><div class="summary-stats"><div><strong>' + g.again + '</strong><span>errei</span></div><div><strong>' + g.hard + '</strong><span>difícil</span></div><div><strong>' + g.good + '</strong><span>bom</span></div><div><strong>' + g.easy + '</strong><span>fácil</span></div></div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn" data-action="new-flash-session">' + icon("refresh") + 'Nova sessão</button>' + (flashSession.wrong.length ? '<button class="btn secondary" data-action="flash-retry-wrong">' + icon("alert") + 'Repetir os que errei</button>' : "") + '<a class="btn ghost" href="#/questoes">' + icon("quiz") + 'Ir para questões</a></div></div>';
}
function renderFlashSide(total, studied, due, newCount) {
  var boxes = [0, 0, 0, 0, 0];
  flashPool().forEach(function (c) { boxes[Math.min(5, cardBox(c.id))] += 1; });
  var max = Math.max.apply(null, boxes) || 1;
  var g = flashSession ? flashSession.grades : { again: 0, hard: 0, good: 0, easy: 0 };
  var scope = flashFilters.moduleId !== "all" && MODULE_MAP[flashFilters.moduleId] ? MODULE_MAP[flashFilters.moduleId].title : "Baralho " + flashFilters.deck;
  return '<div class="flash-stat-card"><h3>' + esc(scope) + '</h3><div class="flash-stat-row"><span>Total</span><strong>' + total + '</strong></div><div class="flash-stat-row"><span>Estudados</span><strong>' + studied + '</strong></div><div class="flash-stat-row"><span>Para revisar</span><strong>' + due + '</strong></div><div class="flash-stat-row"><span>Novos</span><strong>' + newCount + '</strong></div></div>' +
    '<div class="flash-stat-card"><h3>Distribuição</h3><div class="box-bars">' + boxes.map(function (n, i) { return '<div class="box-bar"><em>' + n + '</em><span style="height:' + Math.max(5, Math.round((n / max) * 58)) + 'px"></span><small>' + (i === 0 ? "novo" : "cx " + i) + '</small></div>'; }).join("") + '</div><p class="small muted" style="margin:9px 0 0">Caixas maiores = revisões mais espaçadas.</p></div>' +
    '<div class="flash-stat-card"><h3>Sessão</h3><div class="flash-stat-row"><span>Errei</span><strong>' + g.again + '</strong></div><div class="flash-stat-row"><span>Difícil</span><strong>' + g.hard + '</strong></div><div class="flash-stat-row"><span>Bom</span><strong>' + g.good + '</strong></div><div class="flash-stat-row"><span>Fácil</span><strong>' + g.easy + '</strong></div></div>' +
    '<div class="flash-stat-card"><h3>Como funciona</h3><p class="small muted" style="margin:0;line-height:1.6">“Errei” volta hoje. “Difícil” em 1 dia. “Bom” em 1–3 dias. “Fácil” em 3–7 dias. O intervalo cresce conforme você acerta.</p></div>';
}
function flipCard() {
  if (!flashSession || flashSession.finished || !flashSession.queue.length) return;
  flashSession.flipped = !flashSession.flipped;
  var stage = document.getElementById("flash-stage");
  if (stage) stage.innerHTML = renderFlashStage();
}
function gradeCard(grade) {
  if (!flashSession || flashSession.finished || !flashSession.queue.length) return;
  var id = flashSession.queue[flashSession.index];
  var s = state.cards[id] || { box: 0, reps: 0, lapses: 0 };
  var box = s.box || 0;
  var intervals = [0, 1, 3, 7, 14, 30];
  var intervalDays = 0;
  if (grade === 0) { box = 1; intervalDays = 0; flashSession.grades.again += 1; if (flashSession.wrong.indexOf(id) < 0) flashSession.wrong.push(id); }
  else if (grade === 1) { box = Math.max(1, box); intervalDays = 1; flashSession.grades.hard += 1; if (flashSession.wrong.indexOf(id) < 0) flashSession.wrong.push(id); }
  else if (grade === 2) { box = Math.min(5, box + 1); intervalDays = intervals[box] || 3; flashSession.grades.good += 1; }
  else { box = Math.min(5, box + 2); intervalDays = intervals[box] || 7; flashSession.grades.easy += 1; }
  s.box = box;
  s.reps = (s.reps || 0) + 1;
  s.lapses = (s.lapses || 0) + (grade === 0 ? 1 : 0);
  s.last = todayISO();
  s.due = addDaysISO(intervalDays);
  s.lastGrade = grade;
  state.cards[id] = s;
  saveState();
  touchStreak();
  flashSession.flipped = false;
  flashSession.index += 1;
  if (flashSession.index >= flashSession.queue.length) flashSession.finished = true;
  var stage = document.getElementById("flash-stage");
  if (stage) stage.innerHTML = renderFlashStage();
  var countEl = document.getElementById("flash-count");
  if (countEl) countEl.textContent = (flashSession.finished ? flashSession.queue.length : Math.min(flashSession.index + 1, flashSession.queue.length)) + " / " + flashSession.queue.length;
  var barEl = document.getElementById("flash-bar");
  if (barEl) barEl.style.width = Math.round((flashSession.index / flashSession.queue.length) * 100) + "%";
  var side = document.getElementById("flash-side");
  if (side) {
    var pool = flashPool();
    side.innerHTML = renderFlashSide(
      pool.length,
      pool.filter(function (c) { var cs = state.cards[c.id]; return cs && cs.reps > 0; }).length,
      pool.filter(function (c) { var cs = state.cards[c.id]; return !cs || !cs.reps || !cs.due || cs.due <= todayISO(); }).length,
      pool.filter(function (c) { var cs = state.cards[c.id]; return !cs || !cs.reps; }).length
    );
  }
  updateLayout();
  if (flashSession.finished) toast("Sessão concluída — " + (flashSession.grades.good + flashSession.grades.easy) + " cartões firmes.");
}
function setFlashFilter(field, value) {
  flashFilters[field] = value;
  if (field === "deck") flashFilters.moduleId = "all";
  flashSession = null;
  ensureFlashSession(true);
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderFlashcardsPage();
}
function newFlashSession() {
  flashSession = null;
  ensureFlashSession(true);
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderFlashcardsPage();
}
function retryFlashWrong() {
  if (!flashSession || !flashSession.wrong.length) return;
  flashSession = { deck: flashFilters.deck, moduleId: flashFilters.moduleId, status: "all", limit: "all", queue: flashSession.wrong.slice(), index: 0, flipped: false, finished: false, grades: { again: 0, hard: 0, good: 0, easy: 0 }, wrong: [], startedAt: Date.now() };
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderFlashcardsPage();
}

/* =========================================================
   Questões
   ========================================================= */
function ensureQuizSetupFromParams(params) {
  if (params.deck) quizSetup.deck = params.deck === "PT" ? "PT" : "PPR";
  if (params.module && MODULE_MAP[params.module]) quizSetup.moduleId = params.module;
  if (quizSetup.deck === "PT" && quizSetup.moduleId !== "all") quizSetup.moduleId = "all";
}
function renderQuestionsPage() {
  if (quizSession && quizSession.finished) return renderQuizReportPage();
  if (quizSession) return renderQuizActivePage();
  return renderQuizSetupPage();
}
function renderQuizSetupPage() {
  var deck = quizSetup.deck;
  var modules = modulesOf(deck).filter(function (m) { return ALL_QUESTIONS.some(function (q) { return q.moduleId === m.id; }); });
  var pool = questionsOf(deck);
  var seen = seenQuestionCount(deck);
  var stats = questionStats();
  var bookmarks = state.bookmarks.filter(function (id) { return QUESTION_MAP[id]; }).length;
  var wrong = pool.filter(function (q) { var s = state.questions[q.id]; return s && s.wrong > 0; }).length;
  var html = pageHead("Questões", "Treine, erre, entenda", "No treino, cada resposta vem com explicação. No simulado, o relógio corre e o feedback fica para o final. Escolha o seu modo.", '<a class="btn secondary" href="#/flashcards">' + icon("cards") + 'Flashcards</a><a class="btn" href="#/casos">' + icon("cases") + 'Casos clínicos</a>');
  html += '<div class="quiz-layout"><div class="quiz-main"><div class="quiz-setup"><h2>Montar sessão</h2><p>Filtre o que quer estudar agora. O treino usa até 20 questões por rodada.</p><div class="setup-grid">' +
    '<div class="setup-field"><label>Baralho</label><select data-quiz-select="deck" aria-label="Baralho"><option value="PPR" ' + (deck === "PPR" ? "selected" : "") + '>PPR · foco</option><option value="PT" ' + (deck === "PT" ? "selected" : "") + '>Prótese total · apoio</option></select></div>' +
    '<div class="setup-field"><label>Módulo</label><select data-quiz-select="module" aria-label="Módulo"><option value="all">Todos os módulos</option>' + modules.map(function (m) { return '<option value="' + m.id + '" ' + (quizSetup.moduleId === m.id ? "selected" : "") + '>' + esc(m.title) + '</option>'; }).join("") + '</select></div>' +
    '<div class="setup-field"><label>Dificuldade</label><select data-quiz-select="difficulty" aria-label="Dificuldade"><option value="all">Todas</option><option value="facil" ' + (quizSetup.difficulty === "facil" ? "selected" : "") + '>Fácil</option><option value="media" ' + (quizSetup.difficulty === "media" ? "selected" : "") + '>Média</option><option value="dificil" ' + (quizSetup.difficulty === "dificil" ? "selected" : "") + '>Difícil</option></select></div>' +
    '<div class="setup-field"><label>Status</label><select data-quiz-select="status" aria-label="Status"><option value="all">Todas</option><option value="unseen" ' + (quizSetup.status === "unseen" ? "selected" : "") + '>Não respondidas</option><option value="wrong" ' + (quizSetup.status === "wrong" ? "selected" : "") + '>Que eu errei</option><option value="bookmarked" ' + (quizSetup.status === "bookmarked" ? "selected" : "") + '>Salvas</option></select></div></div>' +
    '<div class="setup-actions"><button class="btn" data-action="start-quiz" data-mode="treino">' + icon("quiz") + 'Começar treino</button><button class="btn terra" data-action="start-quiz" data-mode="simulado">' + icon("clock") + 'Iniciar simulado</button></div>' +
    '<div class="pt-note" style="margin-top:16px;background:var(--paper);border-color:var(--line);color:var(--ink-faint)">' + icon("alert") + '<span>O simulado usa 20 questões aleatórias do baralho selecionado e 25 minutos. Sem feedback até o fim — como na prova.</span></div></div>' +
    '<div class="section-head"><div><h2>Seu histórico</h2><p>O que você já respondeu neste navegador.</p></div></div>' +
    '<div class="metrics-grid"><div class="metric"><span>Respondidas</span><strong>' + seen + '</strong><small>de ' + pool.length + ' no baralho</small></div><div class="metric"><span>Acerto</span><strong>' + stats.accuracy + '%</strong><small>geral, todos os baralhos</small></div><div class="metric"><span>Para revisar</span><strong>' + wrong + '</strong><small>questões erradas</small></div></div></div>' +
    '<aside class="quiz-side"><div class="quiz-side-card"><h3>Por que treinar por questão</h3><p class="small muted" style="line-height:1.6;margin:0">Cada questão tem explicação e fonte. O objetivo não é acertar por sorte, mas reconstruir o raciocínio clínico.</p></div>' +
    '<div class="quiz-side-card"><h3>Atalhos</h3><div class="side-stat"><span>Responder</span><strong>1–4</strong></div><div class="side-stat"><span>Confirmar / avançar</span><strong>Enter</strong></div><div class="side-stat"><span>Salvar questão</span><strong>B</strong></div></div>' +
    '<div class="quiz-side-card"><h3>Salvas</h3><div class="side-stat"><span>Questões salvas</span><strong>' + bookmarks + '</strong></div><p class="small muted" style="margin:7px 0 0">Use o marcador dentro da questão para revisar depois.</p></div></aside></div>';
  return html;
}
function renderQuizActivePage() {
  var q = quizSession ? QUESTION_MAP[quizSession.queue[quizSession.index]] : null;
  if (!q) return "";
  return '<div class="quiz-layout"><div class="quiz-main"><div id="quiz-main">' + renderQuizMain() + '</div></div>' +
    '<aside class="quiz-side" id="quiz-side">' + renderQuizSide() + '</aside></div>';
}
function renderQuizMeta() {
  var q = QUESTION_MAP[quizSession.queue[quizSession.index]];
  var timer = quizSession.mode === "simulado" ? '<span class="quiz-timer" id="quiz-timer">' + formatTime(Math.max(0, quizSession.timeLimit - Math.floor((Date.now() - quizSession.startedAt) / 1000))) + '</span>' : "";
  return '<div class="quiz-meta-bar"><span>' + icon(quizSession.mode === "simulado" ? "clock" : "quiz") + (quizSession.mode === "simulado" ? "Simulado" : "Treino") + '</span><span>' + icon("layers") + esc(q.deck) + '</span><span>' + icon("target") + (q.difficulty === "facil" ? "Fácil" : q.difficulty === "media" ? "Média" : "Difícil") + '</span><span class="spacer"></span>' + timer + '<span>' + (quizSession.index + 1) + ' / ' + quizSession.queue.length + '</span></div>' +
    '<div class="quiz-progress"><span style="width:' + Math.round((quizSession.index / quizSession.queue.length) * 100) + '%"></span></div>';
}
function questionImageHTML(q) {
  if (!q.image || !q.image.src) return "";
  return '<figure class="question-image"><img src="' + esc(q.image.src) + '" alt="' + esc(q.image.alt || "Ilustração da questão") + '" loading="lazy" /><figcaption>' + esc(q.image.caption || "Ilustração esquemática.") + '</figcaption></figure>';
}
function renderQuizMain() {
  var q = QUESTION_MAP[quizSession.queue[quizSession.index]];
  if (!q) return "";
  var checked = quizSession.checked;
  var selected = quizSession.selected;
  var isBookmarked = state.bookmarks.indexOf(q.id) >= 0;
  var options = q.options.map(function (opt, i) {
    var cls = "option-btn";
    if (checked) {
      if (i === q.answer) cls += " correct";
      else if (i === selected) cls += " wrong";
    } else if (i === selected) cls += " selected";
    return '<button class="' + cls + '" data-action="select-option" data-index="' + i + '" ' + (checked ? "disabled" : "") + '><span class="option-letter">' + String.fromCharCode(65 + i) + '</span><span>' + esc(opt) + '</span></button>';
  }).join("");
  var feedback = "";
  if (checked) {
    var isCorrect = selected === q.answer;
    feedback = '<div class="quiz-feedback ' + (isCorrect ? "correct" : "wrong") + '"><strong>' + (isCorrect ? "Correto." : "Ainda não.") + '</strong>' + esc(q.explanation) + '<span class="source-line">' + esc(q.source) + '</span></div>';
  }
  var footerLeft = '<div class="left"><button class="btn small ghost" data-action="toggle-bookmark" data-id="' + q.id + '">' + icon("bookmark", isBookmarked ? "fill" : "") + (isBookmarked ? "Salva" : "Salvar") + '</button></div>';
  var footerRight = "";
  if (quizSession.mode === "simulado") {
    footerRight = '<button class="btn" data-action="next-question">' + (quizSession.index === quizSession.queue.length - 1 ? "Finalizar simulado" : "Próxima") + icon("arrow") + '</button>';
  } else if (!checked) {
    footerRight = '<button class="btn" data-action="confirm-answer" ' + (selected === null ? "disabled" : "") + '>Confirmar resposta' + icon("check") + '</button>';
  } else {
    footerRight = '<button class="btn" data-action="next-question">' + (quizSession.index === quizSession.queue.length - 1 ? "Ver resultado" : "Próxima questão") + icon("arrow") + '</button>';
  }
  return renderQuizMeta() + '<div class="question-card"><div class="question-top"><div class="question-tags"><span class="chip">' + esc(q.topic) + '</span><span class="chip ' + (q.difficulty === "dificil" ? "terra" : q.difficulty === "media" ? "mustard" : "green") + '">' + (q.difficulty === "facil" ? "fácil" : q.difficulty === "media" ? "média" : "difícil") + '</span></div><span class="question-num">' + esc(q.id) + '</span></div>' +
    '<h2 class="question-prompt">' + esc(q.prompt) + '</h2>' + questionImageHTML(q) + '<div class="options">' + options + '</div>' + feedback +
    '<div class="quiz-footer">' + footerLeft + footerRight + '</div></div>';
}
function renderQuizSide() {
  var stats = questionStats();
  var answered = Object.keys(quizSession ? quizSession.answers : {}).length;
  var total = quizSession ? quizSession.queue.length : 0;
  var correct = 0;
  if (quizSession) {
    quizSession.queue.forEach(function (id) {
      if (quizSession.answers[id] === QUESTION_MAP[id].answer) correct += 1;
    });
  }
  var seen = seenQuestionCount(quizSession ? quizSession.deck : "PPR");
  var bookmarks = state.bookmarks.filter(function (id) { return QUESTION_MAP[id]; }).length;
  return '<div class="quiz-side-card"><h3>Sessão</h3><div class="side-stat"><span>Respondidas</span><strong>' + answered + '/' + total + '</strong></div><div class="side-stat"><span>Acertos</span><strong>' + correct + '</strong></div><div class="side-stat"><span>Modo</span><strong>' + (quizSession && quizSession.mode === "simulado" ? "Prova" : "Treino") + '</strong></div></div>' +
    '<div class="quiz-side-card"><h3>No baralho</h3><div class="side-stat"><span>Vistas</span><strong>' + seen + '</strong></div><div class="side-stat"><span>Acerto geral</span><strong>' + stats.accuracy + '%</strong></div><div class="side-stat"><span>Salvas</span><strong>' + bookmarks + '</strong></div></div>' +
    '<div class="quiz-side-card"><h3>Dica</h3><p class="small muted" style="margin:0;line-height:1.6">' + (quizSession && quizSession.mode === "simulado" ? "Não há feedback agora. Marque a melhor alternativa e siga; no fim você vê tudo." : "Leia todas as alternativas antes de confirmar. A explicação é a parte mais importante.") + '</p></div>' +
    '<div class="quiz-side-card"><h3>Atalhos</h3><div class="side-stat"><span>Alternativas</span><strong>1–4</strong></div><div class="side-stat"><span>Confirmar / avançar</span><strong>Enter</strong></div><div class="side-stat"><span>Salvar</span><strong>B</strong></div></div>' +
    '<div class="quiz-side-card"><button class="btn small ghost" data-action="reset-quiz" style="width:100%">' + icon("close") + 'Encerrar sessão</button><p class="small muted" style="margin:7px 0 0">Volta para a montagem de uma nova sessão.</p></div>';
}
function startQuiz(mode) {
  var deck = quizSetup.deck;
  var pool = questionsOf(deck).filter(function (q) {
    if (quizSetup.moduleId !== "all" && q.moduleId !== quizSetup.moduleId) return false;
    if (quizSetup.difficulty !== "all" && q.difficulty !== quizSetup.difficulty) return false;
    if (quizSetup.status === "unseen") { var s = state.questions[q.id]; return !s || !s.seen; }
    if (quizSetup.status === "wrong") { var s2 = state.questions[q.id]; return s2 && s2.wrong > 0; }
    if (quizSetup.status === "bookmarked") return state.bookmarks.indexOf(q.id) >= 0;
    return true;
  });
  if (!pool.length) { toast("Nenhuma questão com esses filtros. Tente outro módulo."); return; }
  var queue = shuffle(pool).slice(0, 20);
  if (mode === "simulado") {
    queue = shuffle(questionsOf(deck)).slice(0, 20);
    if (queue.length < 10) queue = shuffle(pool).slice(0, 20);
  }
  quizSession = { mode: mode, deck: deck, queue: queue.map(function (q) { return q.id; }), index: 0, answers: {}, selected: null, checked: false, finished: false, startedAt: Date.now(), timeLimit: mode === "simulado" ? 25 * 60 : 0 };
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderQuestionsPage();
  ensureQuizTimer();
  window.scrollTo(0, 0);
}
function selectOption(index) {
  if (!quizSession || quizSession.checked) return;
  quizSession.selected = index;
  var main = document.getElementById("quiz-main");
  if (main) main.innerHTML = renderQuizMain();
}
function confirmAnswer() {
  if (!quizSession || quizSession.mode === "simulado") return;
  if (quizSession.selected === null) { toast("Escolha uma alternativa primeiro."); return; }
  var q = QUESTION_MAP[quizSession.queue[quizSession.index]];
  quizSession.answers[q.id] = quizSession.selected;
  quizSession.checked = true;
  var isCorrect = quizSession.selected === q.answer;
  var s = state.questions[q.id] || { seen: 0, correct: 0, wrong: 0 };
  s.seen = (s.seen || 0) + 1;
  if (isCorrect) s.correct = (s.correct || 0) + 1; else s.wrong = (s.wrong || 0) + 1;
  s.last = todayISO();
  s.lastAnswer = quizSession.selected;
  state.questions[q.id] = s;
  saveState();
  touchStreak();
  var main = document.getElementById("quiz-main");
  if (main) main.innerHTML = renderQuizMain();
  var side = document.getElementById("quiz-side");
  if (side) side.innerHTML = renderQuizSide();
  updateLayout();
}
function nextQuestion() {
  if (!quizSession) return;
  if (quizSession.mode === "simulado") {
    if (quizSession.selected === null) { toast("Marque uma alternativa para avançar."); return; }
    quizSession.answers[quizSession.queue[quizSession.index]] = quizSession.selected;
    if (quizSession.index >= quizSession.queue.length - 1) { finishQuiz(false); return; }
    quizSession.index += 1;
    quizSession.selected = quizSession.answers[quizSession.queue[quizSession.index]] != null ? quizSession.answers[quizSession.queue[quizSession.index]] : null;
    quizSession.checked = false;
    var main = document.getElementById("quiz-main");
    if (main) main.innerHTML = renderQuizMain();
    var side = document.getElementById("quiz-side");
    if (side) side.innerHTML = renderQuizSide();
    return;
  }
  if (!quizSession.checked) { confirmAnswer(); return; }
  if (quizSession.index >= quizSession.queue.length - 1) { finishQuiz(false); return; }
  quizSession.index += 1;
  quizSession.selected = null;
  quizSession.checked = false;
  var main2 = document.getElementById("quiz-main");
  if (main2) main2.innerHTML = renderQuizMain();
  var side2 = document.getElementById("quiz-side");
  if (side2) side2.innerHTML = renderQuizSide();
}
function finishQuiz(timeout) {
  if (!quizSession || quizSession.finished) return;
  stopQuizTimer();
  if (quizSession.mode === "simulado") {
    quizSession.queue.forEach(function (id) {
      var q = QUESTION_MAP[id];
      var selected = quizSession.answers[id];
      var s = state.questions[id] || { seen: 0, correct: 0, wrong: 0 };
      s.seen = (s.seen || 0) + 1;
      if (selected === q.answer) s.correct = (s.correct || 0) + 1; else s.wrong = (s.wrong || 0) + 1;
      s.last = todayISO();
      s.lastAnswer = selected == null ? null : selected;
      state.questions[id] = s;
    });
  }
  quizSession.finished = true;
  var correct = 0;
  quizSession.queue.forEach(function (id) {
    if (quizSession.answers[id] === QUESTION_MAP[id].answer) correct += 1;
  });
  var percent = Math.round((correct / quizSession.queue.length) * 100);
  state.attempts.unshift({ date: todayISO(), mode: quizSession.mode, deck: quizSession.deck, total: quizSession.queue.length, correct: correct, percent: percent });
  state.attempts = state.attempts.slice(0, 25);
  saveState();
  touchStreak();
  updateLayout();
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderQuizReportPage(timeout);
  window.scrollTo(0, 0);
}
function renderQuizReportPage(timeout) {
  var q = quizSession;
  var correct = 0;
  q.queue.forEach(function (id) { if (q.answers[id] === QUESTION_MAP[id].answer) correct += 1; });
  var percent = Math.round((correct / q.queue.length) * 100);
  var items = q.queue.map(function (id, i) {
    var question = QUESTION_MAP[id];
    var selected = q.answers[id];
    var isCorrect = selected === question.answer;
    return '<div class="report-item ' + (isCorrect ? "correct" : "wrong") + '"><strong>' + (i + 1) + '. ' + esc(question.prompt) + '</strong>' + questionImageHTML(question).replace('class="question-image"', 'class="question-image report-image"') + '<p>' + (isCorrect ? '<span class="right">Você acertou: ' + esc(question.options[question.answer]) + '</span>' : (selected == null ? '<span class="your">Em branco.</span> ' : '<span class="your">Sua resposta: ' + esc(question.options[selected]) + '.</span> ') + '<span class="right">Correta: ' + esc(question.options[question.answer]) + '.</span>') + '</p><p style="margin-top:4px">' + esc(question.explanation) + '</p></div>';
  }).join("");
  var wrongCount = q.queue.filter(function (id) { return q.answers[id] !== QUESTION_MAP[id].answer; }).length;
  var elapsed = Math.max(1, Math.round((Date.now() - q.startedAt) / 1000));
  var timeText = q.mode === "simulado" ? "concluído em " + formatTime(elapsed) : "sem cronômetro";
  return '<div class="quiz-report"><div class="report-head">' + renderReportScore(percent) + '<div class="report-copy"><div class="eyebrow">' + (q.mode === "simulado" ? "Simulado finalizado" : "Treino finalizado") + (timeout ? " · tempo esgotado" : "") + '</div><h2>' + (percent >= 80 ? "Mandou bem." : percent >= 60 ? "Está no caminho." : "Hora de revisar.") + '</h2><p>' + correct + ' de ' + q.queue.length + ' corretas · ' + timeText + '</p></div></div>' +
    '<div class="report-stats"><div><strong>' + correct + '</strong><span>acertos</span></div><div><strong>' + wrongCount + '</strong><span>para revisar</span></div><div><strong>' + percent + '%</strong><span>aproveitamento</span></div></div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px"><button class="btn" data-action="retry-wrong">' + icon("refresh") + 'Refazer os erros</button><button class="btn secondary" data-action="reset-quiz">' + icon("quiz") + 'Novo treino</button><button class="btn ghost" data-action="new-simulado">' + icon("clock") + 'Novo simulado</button></div>' +
    '<div class="section-head" style="margin-top:0"><div><h3 style="font-size:22px">Revisão comentada</h3><p>Leia todas — inclusive as que acertou.</p></div></div><div class="report-list">' + items + '</div></div>';
}
function retryWrong() {
  if (!quizSession) return;
  var wrong = quizSession.queue.filter(function (id) { return quizSession.answers[id] !== QUESTION_MAP[id].answer; });
  if (!wrong.length) { toast("Você não errou nenhuma. Tente um simulado novo."); return; }
  quizSession = { mode: "treino", deck: quizSession.deck, queue: wrong, index: 0, answers: {}, selected: null, checked: false, finished: false, startedAt: Date.now(), timeLimit: 0 };
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderQuestionsPage();
  window.scrollTo(0, 0);
}
function resetQuiz() {
  quizSession = null;
  stopQuizTimer();
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderQuestionsPage();
  window.scrollTo(0, 0);
}
function startNewSimulado() {
  quizSession = null;
  quizSetup.deck = "PPR";
  quizSetup.moduleId = "all";
  quizSetup.difficulty = "all";
  quizSetup.status = "all";
  startQuiz("simulado");
}
function ensureQuizTimer() {
  stopQuizTimer();
  if (!quizSession || quizSession.mode !== "simulado" || quizSession.finished) return;
  updateTimerDisplay();
  activeQuizTimer = setInterval(function () {
    if (!quizSession || quizSession.finished || quizSession.mode !== "simulado") { stopQuizTimer(); return; }
    updateTimerDisplay();
    var remaining = quizSession.timeLimit - Math.floor((Date.now() - quizSession.startedAt) / 1000);
    if (remaining <= 0) { stopQuizTimer(); finishQuiz(true); }
  }, 1000);
}
function stopQuizTimer() {
  if (activeQuizTimer) { clearInterval(activeQuizTimer); activeQuizTimer = null; }
}
function updateTimerDisplay() {
  var el = document.getElementById("quiz-timer");
  if (!el || !quizSession) return;
  var remaining = quizSession.timeLimit - Math.floor((Date.now() - quizSession.startedAt) / 1000);
  el.textContent = formatTime(remaining);
  el.classList.toggle("warning", remaining <= 300);
}
function toggleBookmark(id) {
  var i = state.bookmarks.indexOf(id);
  if (i >= 0) state.bookmarks.splice(i, 1); else state.bookmarks.push(id);
  saveState();
  var main = document.getElementById("quiz-main");
  if (main) main.innerHTML = renderQuizMain();
  var side = document.getElementById("quiz-side");
  if (side) side.innerHTML = renderQuizSide();
  toast(i >= 0 ? "Questão removida das salvas." : "Questão salva para revisar.");
}
function setQuizFilter(field, value) {
  quizSetup[field] = value;
  if (field === "deck") quizSetup.moduleId = "all";
  var app = document.getElementById("app");
  if (app) app.innerHTML = renderQuestionsPage();
}
