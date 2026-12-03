/* =========================================================
   Área de planejamento — arcadas interativas + correção
   ========================================================= */
var planningSession = null;
var PLANNING_TOOTH_IDS = {
  upper: ["18", "17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24", "25", "26", "27", "28"],
  lower: ["48", "47", "46", "45", "44", "43", "42", "41", "31", "32", "33", "34", "35", "36", "37", "38"],
};

function planningCaseById(id) {
  if (Object.hasOwn(PLANNING_MAP, id)) return PLANNING_MAP[id];
  return Object.hasOwn(PT_EXAM_PLANNING_CASES, id) ? PT_EXAM_PLANNING_CASES[id] : null;
}
function planningBlankAnswers() {
  return { kennedy: "", modification: "", support: "", abutments: [], rests: [], connector: "", direct: "", indirect: "", base: "", impression: "", justification: "" };
}
function planningClone(obj) { return JSON.parse(JSON.stringify(obj)); }
function planningToothList(arch) { return (PLANNING_TOOTH_IDS[arch] || []).slice(); }
function planningFormatTeeth(ids, arch) {
  if (!ids || !ids.length) return "Nenhum";
  return ids.slice().sort(function (a, b) { return Number(a) - Number(b); }).join(", ");
}
function planningOptionLabel(group, value) {
  var list = PLANNING_OPTIONS[group] || [];
  for (var i = 0; i < list.length; i++) if (list[i].v === value) return list[i].l;
  return value || "—";
}
function planningConnectorOptions(c) { return c.arch === "upper" ? PLANNING_OPTIONS.connectorUpper : PLANNING_OPTIONS.connectorLower; }
function planningConnectorLabel(c, value) {
  var list = planningConnectorOptions(c);
  for (var i = 0; i < list.length; i++) if (list[i].v === value) return list[i].l;
  return value || "—";
}
function planningAcceptedLabels(c, group, values) {
  return (values || []).map(function (v) {
    if (group === "connector") return planningConnectorLabel(c, v);
    return planningOptionLabel(group, v);
  }).join(" ou ");
}
function planningDoneCount() {
  return PLANNING_CASES.filter(function (c) { return state.planning && state.planning[c.id]; }).length;
}
function planningAverageScore() {
  var scores = PLANNING_CASES.map(function (c) { return state.planning && state.planning[c.id] ? state.planning[c.id].score : null; }).filter(function (v) { return v != null; });
  if (!scores.length) return 0;
  return Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length);
}

/* ---------- hub ---------- */
function renderPlanningHubPage() {
  var done = planningDoneCount();
  var avg = planningAverageScore();
  var cards = PLANNING_CASES.map(function (c) {
    var saved = state.planning && state.planning[c.id];
    return '<a class="planning-card" href="#/planejamento/' + c.id + '"><div class="planning-card-top"><span class="case-level">' + esc(c.level) + '</span>' + (saved ? '<span class="chip green">' + saved.score + '%</span>' : '<span class="chip">' + c.missing.length + ' ausentes</span>') + '</div>' +
      '<div class="planning-card-arch">' + renderPlanningArch(c, { compact: true, interactive: false }) + '</div>' +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.findings.join(" · ")) + '</p>' +
      '<div class="planning-card-foot"><span>' + (saved ? "Última tentativa em " + esc(saved.date) : "Ainda não planejado") + '</span><span class="section-link">' + (saved ? "refazer" : "planejar") + icon("arrow") + '</span></div></a>';
  }).join("");
  return pageHead("Planejamento", "Leia a arcada. Planeje. Corrija.", "A professora dá a arcada; aqui você decide classificação, suporte, pilares, apoios, conector, retenção, base e moldagem. O site corrige decisão por decisão e mostra o porquê.", '<a class="btn" href="#/planejamento/' + PLANNING_CASES[0].id + '">' + icon("cases") + 'Começar pelo caso 01</a>') +
    '<div class="end-card kennedy-practice-link"><div><h3>Treino de Kennedy</h3><p>Classifique ' + KENNEDY_EXERCISES.length + ' arcadas ilustradas e confira o raciocínio de cada resposta.</p></div>' +
    '<a class="btn secondary" href="#/planejamento/kennedy">' + icon("quiz") + 'Treinar classificação</a></div>' +
    '<div class="planning-stats"><div class="planning-stat"><span>Casos</span><strong>' + PLANNING_CASES.length + '</strong><small>arcadas para planejar</small></div><div class="planning-stat"><span>Concluídos</span><strong>' + done + '</strong><small>com correção salva</small></div><div class="planning-stat"><span>Média</span><strong>' + avg + '%</strong><small>das tentativas</small></div><div class="planning-stat"><span>Correção</span><strong>1 a 1</strong><small>item por item</small></div></div>' +
    '<div class="planning-intro"><div><span class="eyebrow">Como funciona</span><h2>É o treino da prova, sem a pressão da cadeira.</h2><p>Você recebe uma arcada com dentes ausentes. Escolhe o desenho e o site compara com um planejamento esperado — mostrando o que você acertou, o que ficou parcial e o que precisa rever.</p></div><ol><li>Classifique a arcada e o tipo de suporte.</li><li>Selecione pilares e apoios no mapa.</li><li>Escolha conector, retenção, base e moldagem.</li><li>Receba nota e feedback com o planejamento ideal.</li></ol></div>' +
    '<div class="section-head"><div><h2>Arcadas para planejar</h2><p>Comece pelas classes mais cobradas. Cada caso tem um nível e um placar salvo.</p></div><span class="chip terra">' + done + '/' + PLANNING_CASES.length + ' concluídos</span></div>' +
    '<div class="planning-grid">' + cards + '</div>' +
    '<div class="planning-note">' + icon("bulb") + '<div><strong>Dica de prova:</strong> não basta escolher o componente. A correção também considera a justificativa do desenho: por que aquele apoio, aquele conector e aquele tipo de moldagem. Use o campo de justificativa para treinar a fala.</div></div>';
}

/* ---------- case / form ---------- */
function ensurePlanningSession(id, draft) {
  if (planningSession && planningSession.caseId === id) return;
  planningSession = { caseId: id, answers: Object.assign(planningBlankAnswers(), planningClone(draft || {})), result: null, showIdeal: false };
}
function renderPlanningCasePage(id, draft) {
  var c = planningCaseById(id);
  if (!c) return emptyPage("Caso não encontrado", "Volte para a área de planejamento.", "#/planejamento");
  ensurePlanningSession(id, draft);
  var isExam = Boolean(c.examNumber);
  var answers = planningSession.answers;
  var saved = state.planning && state.planning[c.id];
  var result = planningSession.result;
  var connectorOptions = planningConnectorOptions(c);
  var directOptions = PLANNING_OPTIONS.direct.filter(function (option) { return c.advancedExam || option.v !== "anel"; });
  var indirectOptions = PLANNING_OPTIONS.indirect.filter(function (option) { return c.advancedExam || option.v !== "posteriores"; });

  function selectField(field, label, options, current, hint) {
    var preview = "";
    if (["connector", "direct", "indirect"].indexOf(field) >= 0) {
      var art = renderPlanningComponent(field, current, c);
      preview = '<div class="planning-component-preview" data-plan-preview="' + field + '"' + (art ? "" : " hidden") + '>' + art + '</div>';
    }
    return '<div class="planning-field"><label for="plan-' + field + '">' + esc(label) + '</label><select id="plan-' + field + '" data-plan-field="' + field + '"><option value="">Escolha...</option>' + options.map(function (o) { return '<option value="' + o.v + '" ' + (current === o.v ? "selected" : "") + '>' + esc(o.l) + '</option>'; }).join("") + '</select>' + (hint ? '<small>' + esc(hint) + '</small>' : '') + preview + '</div>';
  }
  function radioField(field, options) {
    return '<div class="plan-radio-grid">' + options.map(function (o) {
      var checked = answers[field] === o.v;
      var art = field === "base" ? renderPlanningComponent(field, o.v, c) : "";
      return '<label class="plan-radio ' + (checked ? "selected" : "") + '"><input type="radio" name="plan-' + field + '" data-plan-field="' + field + '" value="' + o.v + '" ' + (checked ? "checked" : "") + ' /><span><strong>' + esc(o.l) + '</strong><small>' + esc(o.d || "") + '</small>' + art + '</span></label>';
    }).join("") + '</div>';
  }
  var resultHTML = result ? renderPlanningResult(c, result) : "";
  var lastScore = saved ? '<div class="planning-last"><span>Última tentativa</span><strong>' + saved.score + '%</strong><small>' + esc(saved.date) + '</small></div>' : '<div class="planning-last empty"><span>Primeira tentativa</span><strong>—</strong><small>sem correção ainda</small></div>';
  var idealHTML = "";
  if (planningSession.showIdeal) {
    var exp = c.expected;
    idealHTML = '<div class="planning-ideal"><div class="planning-ideal-head"><div><span class="eyebrow">Gabarito comentado</span><h3>Planejamento esperado</h3></div><button class="btn small ghost" data-action="show-planning-gabarito">' + icon("close") + 'Ocultar</button></div>' +
      '<div class="planning-ideal-grid"><div><span>Classificação</span><strong>Classe ' + esc(exp.kennedy) + ', modificação ' + esc(exp.modification) + '</strong></div><div><span>Suporte</span><strong>' + esc(planningOptionLabel("support", exp.support)) + '</strong></div><div><span>Pilares</span><strong>' + esc(planningFormatTeeth(exp.abutments, c.arch)) + '</strong></div><div><span>Apoios</span><strong>' + esc(planningFormatTeeth(exp.rests, c.arch)) + '</strong></div><div><span>Conector</span><strong>' + esc(planningAcceptedLabels(c, "connector", exp.connector)) + '</strong></div><div><span>Retenção direta</span><strong>' + esc(planningAcceptedLabels(c, "direct", exp.direct)) + '</strong></div><div><span>Retenção indireta</span><strong>' + esc(planningAcceptedLabels(c, "indirect", exp.indirect)) + '</strong></div><div><span>Base</span><strong>' + esc(planningAcceptedLabels(c, "base", exp.base)) + '</strong></div><div><span>Moldagem</span><strong>' + esc(planningAcceptedLabels(c, "impression", exp.impression)) + '</strong></div></div><p class="planning-ideal-text">' + esc(c.ideal) + '</p></div>';
  }
  var abutmentCount = answers.abutments.length;
  var restCount = answers.rests.length;

  return (isExam ? "" : '<a class="section-link" href="#/planejamento" style="margin-bottom:12px">' + icon("arrow-left") + 'Todos os casos de planejamento</a>') +
    '<div class="planning-case-layout"><div class="planning-case-main">' +
    resultHTML +
    '<div class="planning-case-head"><div class="planning-case-kicker"><span class="eyebrow">' + (isExam ? "Parte 2 · PPR" : "Caso de planejamento · " + esc(c.level)) + '</span><span class="chip">' + c.missing.length + ' dentes ausentes</span></div>' +
    (isExam ? '<h2>' + esc(c.title) + '</h2>' : '<h1>' + esc(c.title) + '</h1><div class="case-findings">' + c.findings.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("") + '</div>') +
    '<p class="planning-scenario">' + esc(c.scenario) + '</p></div>' +
    '<div class="planning-form"><div class="planning-form-head"><div><span class="eyebrow">Seu planejamento</span><h2>Decida como você trataria esta arcada.</h2></div><span class="chip ' + (result ? "green" : "mustard") + '">' + (result ? "corrigido" : "em andamento") + '</span></div>' +

    '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">1</span><div><h3>Classificação e suporte</h3><p>Olhe primeiro para a área desdentada mais posterior.</p></div></div><div class="planning-field-grid">' +
    selectField("kennedy", "Classe de Kennedy", PLANNING_OPTIONS.kennedy, answers.kennedy) +
    selectField("modification", "Modificação", PLANNING_OPTIONS.modification, answers.modification) +
    '</div><div class="planning-subhead">Tipo de suporte</div>' + radioField("support", PLANNING_OPTIONS.support) + '</section>' +

    '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">2</span><div><h3>Pilares e apoios</h3><p>Clique ou toque nos dentes que você usaria. Os números em terracota marcam as ausências.</p></div></div>' +
    '<div class="planning-map-card"><div class="planning-map-head"><div><h4>Pilares diretos</h4><p>Quais dentes vão receber os retentores diretos?</p></div><span class="chip green" id="abutment-count">' + abutmentCount + ' selecionado' + (abutmentCount === 1 ? "" : "s") + '</span></div>' + renderPlanningArch(c, { selected: answers.abutments, expected: result ? c.expected.abutments : [], interactive: true, action: "abutment" }) + '</div>' +
    '<div class="planning-map-card"><div class="planning-map-head"><div><h4>Apoios principais</h4><p>Onde ficam os apoios que recebem a carga vertical?</p></div><span class="chip blue" id="rest-count">' + restCount + ' selecionado' + (restCount === 1 ? "" : "s") + '</span></div>' + renderPlanningArch(c, { selected: answers.rests, expected: result ? c.expected.rests : [], interactive: true, action: "rest" }) + '</div></section>' +

    '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">3</span><div><h3>Conexão e retenção</h3><p>Selecione uma opção para ver o formato do componente.</p></div></div><div class="planning-field-grid">' +
    selectField("connector", "Conector maior", connectorOptions, answers.connector, c.arch === "upper" ? "Considere tórus, rafe e cobertura palatina." : "Considere altura do assoalho e gengiva.") +
    selectField("direct", "Retenção direta principal", directOptions, answers.direct, isExam ? "" : (c.expected.kennedy === "I" || c.expected.kennedy === "II" ? "Foco no pilar terminal da extremidade livre." : "Foco nos pilares adjacentes ao espaço.")) +
    selectField("indirect", "Retenção indireta", indirectOptions, answers.indirect, "Considere se a base pode girar e se afastar do rebordo.") +
    '</div></section>' +

    '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">4</span><div><h3>Base e moldagem</h3><p>O material e o registro precisam acompanhar o tipo de suporte.</p></div></div><div class="planning-subhead">Base da prótese</div>' + radioField("base", PLANNING_OPTIONS.base) + '<div class="planning-subhead">Moldagem final</div>' + radioField("impression", PLANNING_OPTIONS.impression) + '</section>' +

    (isExam ? renderMixedExamWrittenFields(c, answers) :
      '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">5</span><div><h3>Justificativa</h3><p>Opcional, mas é o que treina a sua fala na prova.</p></div></div><div class="planning-field"><label for="plan-justification">Por que esse desenho?</label><textarea id="plan-justification" data-plan-field="justification" rows="4" placeholder="Ex.: Classe I, extremidade livre, apoio mesial e RPI para reduzir alavanca...">' + esc(answers.justification || "") + '</textarea></div></section>') +

    '<div class="planning-actions">' + (isExam
      ? '<button class="btn" type="button" data-action="submit-mixed-exam" data-exam-number="' + c.examNumber + '">' + icon("check-circle") + 'Entregar simulado</button>'
      : '<button class="btn" data-action="correct-planning">' + icon("check-circle") + 'Corrigir planejamento</button><button class="btn secondary" data-action="reset-planning">' + icon("refresh") + 'Limpar</button><button class="btn ghost" data-action="show-planning-gabarito">' + icon("eye") + (planningSession.showIdeal ? "Ocultar gabarito" : "Ver gabarito comentado") + '</button>') + '</div></div>' +
    idealHTML + '</div>' +
    '<aside class="planning-case-aside"><div class="planning-arch-card"><div class="planning-map-head"><div><h4>Arcada ' + (c.arch === "upper" ? "superior" : "inferior") + '</h4><p>Dentes ausentes em terracota.</p></div></div>' + renderPlanningArch(c, { compact: true, interactive: false }) + '</div>' +
    (isExam ? '' :
    lastScore +
    '<div class="planning-tips"><h3>O que a correção avalia</h3><ul><li>Classificação e modificação</li><li>Tipo de suporte</li><li>Pilares e apoios</li><li>Conector maior</li><li>Retenção direta e indireta</li><li>Base e tipo de moldagem</li></ul></div>' +
    '<div class="planning-tip"><strong>Dica de prova</strong><p>Antes de escolher o grampo, responda: onde está o suporte? onde está o fulcro? quem vai resistir à rotação?</p></div>' +
    '<div class="planning-tip"><strong>Fonte</strong><p>' + esc(c.source) + '</p></div>') +
    '</aside></div>';
}

/* ---------- correction ---------- */
function planningSetScore(selected, expected) {
  if (!expected || !expected.length) return 0;
  var hits = expected.filter(function (x) { return selected.indexOf(x) >= 0; }).length;
  var extras = selected.filter(function (x) { return expected.indexOf(x) < 0; }).length;
  if (hits === expected.length && extras === 0) return 1;
  if (hits === expected.length && extras > 0) return 0.7;
  if (hits > 0) return Math.max(0.25, (0.7 * hits) / expected.length - Math.min(0.2, extras * 0.05));
  return 0;
}
function planningStatus(score) {
  if (score >= 0.999) return "correct";
  if (score >= 0.35) return "partial";
  return "wrong";
}
function planningSetNote(label, selected, expected, arch) {
  var missing = expected.filter(function (x) { return selected.indexOf(x) < 0; });
  var extra = selected.filter(function (x) { return expected.indexOf(x) < 0; });
  var bits = [];
  if (missing.length) bits.push("Faltou: " + planningFormatTeeth(missing, arch) + ".");
  if (extra.length) bits.push("Selecionou a mais: " + planningFormatTeeth(extra, arch) + ".");
  if (!missing.length && !extra.length) bits.push("Seleção exata.");
  return bits.join(" ");
}
function evaluatePlanning(c, answers) {
  var exp = c.expected;
  var items = [];
  function add(field, label, weight, score, selectedText, expectedText, feedback, extra) {
    items.push({ field: field, label: label, weight: weight, score: score, status: planningStatus(score), selectedText: selectedText, expectedText: expectedText, feedback: feedback, extra: extra || "" });
  }
  var classScore = (answers.kennedy === exp.kennedy ? 0.7 : 0) + (answers.modification === exp.modification ? 0.3 : 0);
  add("classification", "Classificação de Kennedy", 20, classScore, (answers.kennedy ? "Classe " + answers.kennedy : "—") + ", modificação " + (answers.modification || "—"), "Classe " + exp.kennedy + ", modificação " + exp.modification, c.feedback.classification);
  add("support", "Tipo de suporte", 10, answers.support && exp.support.indexOf(answers.support) >= 0 ? 1 : 0, planningOptionLabel("support", answers.support), planningOptionLabel("support", exp.support), c.feedback.support);
  var abScore = planningSetScore(answers.abutments, exp.abutments);
  add("abutments", "Pilares diretos", 15, abScore, planningFormatTeeth(answers.abutments, c.arch), planningFormatTeeth(exp.abutments, c.arch), c.feedback.abutments, planningSetNote("pilares", answers.abutments, exp.abutments, c.arch));
  var restScore = planningSetScore(answers.rests, exp.rests);
  add("rests", "Apoios principais", 10, restScore, planningFormatTeeth(answers.rests, c.arch), planningFormatTeeth(exp.rests, c.arch), c.feedback.rests, planningSetNote("apoios", answers.rests, exp.rests, c.arch));
  add("connector", "Conector maior", 15, exp.connector.indexOf(answers.connector) >= 0 ? 1 : 0, planningConnectorLabel(c, answers.connector), planningAcceptedLabels(c, "connector", exp.connector), c.feedback.connector);
  add("direct", "Retenção direta", 10, exp.direct.indexOf(answers.direct) >= 0 ? 1 : 0, planningOptionLabel("direct", answers.direct), planningAcceptedLabels(c, "direct", exp.direct), c.feedback.direct);
  add("indirect", "Retenção indireta", 10, exp.indirect.indexOf(answers.indirect) >= 0 ? 1 : 0, planningOptionLabel("indirect", answers.indirect), planningAcceptedLabels(c, "indirect", exp.indirect), c.feedback.indirect);
  add("base", "Base da prótese", 5, exp.base.indexOf(answers.base) >= 0 ? 1 : 0, planningOptionLabel("base", answers.base), planningAcceptedLabels(c, "base", exp.base), c.feedback.base);
  add("impression", "Moldagem final", 5, exp.impression.indexOf(answers.impression) >= 0 ? 1 : 0, planningOptionLabel("impression", answers.impression), planningAcceptedLabels(c, "impression", exp.impression), c.feedback.impression);
  var total = Math.round(items.reduce(function (sum, item) { return sum + item.score * item.weight; }, 0));
  var message = total >= 90 ? "Planejamento muito consistente." : total >= 75 ? "Bom caminho; ajuste os detalhes." : total >= 50 ? "O núcleo está começando, mas há decisões a rever." : "Vale revisar o planejamento e tentar de novo.";
  return { score: total, items: items, message: message, date: todayISO() };
}
function renderPlanningResult(c, result, examAnswers) {
  var answers = examAnswers || planningSession.answers;
  var items = result.items.map(function (item) {
    var statusLabel = item.status === "correct" ? "Correto" : item.status === "partial" ? "Parcial" : "Rever";
    return '<div class="planning-result-item ' + item.status + '"><div class="planning-result-item-top"><strong>' + esc(item.label) + '</strong><span class="chip ' + (item.status === "correct" ? "green" : item.status === "partial" ? "mustard" : "terra") + '">' + statusLabel + '</span></div><div class="planning-answer-line"><span>Você:</span> ' + esc(item.selectedText) + '</div><div class="planning-answer-line expected"><span>Esperado:</span> ' + esc(item.expectedText) + '</div>' + (item.extra ? '<p class="planning-extra">' + esc(item.extra) + '</p>' : "") + '<p class="planning-feedback-text">' + esc(item.feedback) + '</p></div>';
  }).join("");
  return '<section class="planning-result" id="planning-result"><div class="planning-result-head">' + renderReportScore(result.score) + '<div class="planning-result-copy"><span class="eyebrow">Correção do planejamento</span><h2>' + esc(result.message) + '</h2><p>Você fez ' + result.score + ' de 100 pontos. Leia cada decisão abaixo e compare com o esperado.</p></div></div>' +
    '<div class="planning-result-arches"><div><h3>Seus pilares</h3>' + renderPlanningArch(c, { selected: answers.abutments, compact: true, interactive: false }) + '</div><div><h3>Pilares esperados</h3>' + renderPlanningArch(c, { selected: c.expected.abutments, expected: c.expected.abutments, compact: true, interactive: false }) + '</div></div>' +
    '<div class="planning-answer-summary"><span>Apoios esperados: <strong>' + planningFormatTeeth(c.expected.rests, c.arch) + '</strong></span><span>Apoios selecionados: <strong>' + planningFormatTeeth(answers.rests, c.arch) + '</strong></span></div>' +
    '<div class="planning-result-items">' + items + '</div>' +
    '<div class="planning-ideal-result"><span class="eyebrow">' + (c.advancedExam ? "Plano de referência" : "Plano ideal") + '</span><p>' + esc(c.ideal) + '</p></div>' +
    (examAnswers ? "" : '<div class="planning-result-actions"><button class="btn" data-action="reset-planning">' + icon("refresh") + 'Tentar novamente</button><button class="btn secondary" data-action="show-planning-gabarito">' + icon("eye") + 'Ver gabarito</button><a class="btn ghost" href="#/planejamento">Voltar aos casos</a></div>') + '</section>';
}
function correctPlanning() {
  if (!planningSession) return;
  var c = planningCaseById(planningSession.caseId);
  if (!c) return;
  planningSession.result = evaluatePlanning(c, planningSession.answers);
  if (!state.planning) state.planning = {};
  state.planning[c.id] = { score: planningSession.result.score, date: todayISO(), answers: planningClone(planningSession.answers) };
  saveState();
  touchStreak();
  updateLayout();
  var y = window.scrollY;
  renderRoute(true);
  window.scrollTo(0, y);
  var result = document.getElementById("planning-result");
  if (result) result.scrollIntoView({ behavior: "smooth", block: "start" });
}
function resetPlanning() {
  if (!planningSession) return;
  planningSession.answers = planningBlankAnswers();
  planningSession.result = null;
  planningSession.showIdeal = false;
  renderRoute(true);
  window.scrollTo(0, 0);
}
function planningMarkDirty() {
  if (!planningSession) return;
  if (planningSession.result) {
    planningSession.result = null;
    var stale = document.getElementById("planning-result");
    if (stale) stale.remove();
    document.querySelectorAll(".plan-tooth.expected").forEach(function (tooth) { tooth.classList.remove("expected"); });
    document.querySelectorAll(".lg-expected").forEach(function (label) { label.remove(); });
  }
  var chip = document.querySelector(".planning-form-head > .chip");
  if (chip) { chip.className = "chip mustard"; chip.textContent = "em andamento"; }
}
function togglePlanningTooth(tooth, field) {
  if (!planningSession) return;
  planningMarkDirty();
  var arr = planningSession.answers[field];
  var i = arr.indexOf(tooth);
  if (i >= 0) arr.splice(i, 1); else arr.push(tooth);
  storeMixedPlanningDraft(planningSession);
  var action = field === "abutments" ? "toggle-abutment" : "toggle-rest";
  document.querySelectorAll('[data-action="' + action + '"]').forEach(function (g) {
    var selected = planningSession.answers[field].indexOf(g.dataset.tooth) >= 0;
    g.classList.toggle("selected", selected);
    g.setAttribute("aria-pressed", String(selected));
  });
  var count = document.getElementById(field === "abutments" ? "abutment-count" : "rest-count");
  if (count) count.textContent = arr.length + " selecionado" + (arr.length === 1 ? "" : "s");
}
function setPlanningField(field, value) {
  if (!planningSession) return;
  planningMarkDirty();
  planningSession.answers[field] = value;
  storeMixedPlanningDraft(planningSession);
  if (["connector", "direct", "indirect"].indexOf(field) >= 0) {
    var preview = document.querySelector('[data-plan-preview="' + field + '"]');
    if (preview) {
      preview.innerHTML = renderPlanningComponent(field, value, planningCaseById(planningSession.caseId));
      preview.hidden = !preview.firstElementChild;
    }
  }
  if (field === "support" || field === "base" || field === "impression") {
    document.querySelectorAll('.plan-radio input[name="plan-' + field + '"]').forEach(function (input) {
      input.closest(".plan-radio").classList.toggle("selected", input.value === value);
    });
  }
}
