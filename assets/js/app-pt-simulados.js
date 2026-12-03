/* Provas de Prótese Total e planejamento de PPR. */
var PT_EXAM_WRITTEN_FIELDS = [
  { id: "restPosition", label: "Posição dos apoios", hint: "Diga em que face ou crista marginal cada apoio ficará. Inclua os apoios auxiliares se forem indicados." },
  { id: "minorConnector", label: "Conectores menores", hint: "Explique onde unem os componentes e como a base se prende à armação." },
  { id: "stability", label: "Estabilização e reciprocidade", hint: "Indique os elementos rígidos de oposição, os contatos com planos-guia e a escolha no lado oposto, se houver." },
  { id: "artificialTeeth", label: "Dentes artificiais e oclusão", hint: "Indique quais dentes serão repostos e o que você avaliaria nos contatos oclusais." },
];

var PT_ADVANCED_WRITTEN_FIELDS = [
  { id: "retainersByTooth", label: "Retentores diretos por pilar", hint: "Identifique pelo número do dente que grampo usaria e como a ponta alcançaria a área retentiva." },
  { id: "impressionTechnique", label: "Técnica e material de moldagem", hint: "Diga quando moldaria, o que registraria e qual material escolheria." },
];

var PT_TRUE_FALSE_MAP = Object.fromEntries(PT_TRUE_FALSE.concat(PT_ADVANCED_TRUE_FALSE).map(function (item) { return [item.id, item]; }));
var PT_TRUE_FALSE_PREVIOUS_MAP = Object.fromEntries(PT_TRUE_FALSE_PREVIOUS.map(function (item) { return [item.id, item]; }));
var PT_ALL_MIXED_EXAMS = PT_MIXED_EXAMS.concat(PT_ADVANCED_EXAMS);
var PT_MIXED_EXAM_MAP = Object.fromEntries(PT_ALL_MIXED_EXAMS.map(function (exam) { return [exam.number, exam]; }));
var PT_EXAM_PLANNING_CASES = Object.fromEntries(PT_ALL_MIXED_EXAMS.map(function (exam) {
  var base = exam.planning || PLANNING_MAP[exam.caseId];
  var c = Object.assign({}, base, {
    id: "simulado-" + exam.number,
    title: "Arcada " + exam.letter,
    examNumber: exam.number,
    advancedExam: Boolean(exam.planning),
    findings: [],
    scenario: exam.scenario,
    missing: base.missing.filter(function (tooth) { return !tooth.endsWith("8"); }),
    omitTeeth: planningToothList(base.arch).filter(function (tooth) { return tooth.endsWith("8"); }),
  });
  if (exam.letter === "F") {
    c.expected = Object.assign({}, base.expected, { abutments: ["35", "37", "45"], rests: ["35", "37", "45"] });
    c.feedback = Object.assign({}, base.feedback, {
      abutments: "O pré-molar 45 é o pilar terminal do lado livre. Os dentes 35 e 37 delimitam o espaço do 36 e participam do suporte e do controle desse vão.",
      rests: "Considere apoio mesial no 45 após avaliar a inclinação e a coroa curta. Coloque apoios oclusais nas bordas do vão do 36.",
    });
    c.ideal = "Classe II modificação 1, dentomucosossuportada. Pilares 35, 37 e 45, com apoios junto ao espaço do 36 e apoio mesial no 45, se o preparo permitir. Barra ou placa lingual, retenção direta flexível no 45, retenção indireta afastada do fulcro, base de resina e moldagem funcional no lado livre.";
  }
  return [c.id, c];
}));

function mixedExamAttempt(number) {
  return state.mixedExams[number] || (state.mixedExams[number] = { ptAnswers: {}, planning: {}, submitted: false });
}

function getMixedExam(number) {
  return Object.hasOwn(PT_MIXED_EXAM_MAP, number) ? PT_MIXED_EXAM_MAP[number] : null;
}

function trueFalseLabel(value) { return value === "V" ? "Verdadeiro" : "Falso"; }

function renderTrueFalseExplanation(item) {
  var source = IS_LOCAL_SITE
    ? '<a class="text-link" href="livros/telles-pt.pdf#page=' + item.page + '" target="_blank" rel="noopener">Telles, cap. ' + item.chapter + '</a>'
    : 'Telles, cap. ' + item.chapter;
  return '<p><strong>' + trueFalseLabel(item.correct) + '.</strong> ' + esc(item.explanation) + '</p>' +
    '<small>' + source + ' · <a class="text-link" href="#/modulo/' + item.moduleId + '">Revisar capítulo</a></small>';
}

function renderTrueFalseBank() {
  return pageHead("Prótese total", "Banco de verdadeiro ou falso", "Treine com 60 afirmações inspiradas no estilo da prova de Reabilitação Oral. Cada item tem gabarito comentado com base no Telles.", '<a class="btn" href="#/pt/simulados">' + icon("quiz") + 'Fazer um simulado</a>') +
    '<div class="mixed-exam-list">' + PT_TRUE_FALSE.map(function (item) {
      return '<details class="connector-flashcard mixed-exam-bank-item"><summary><span>' + item.id + '. ' + esc(item.statement) + '</span>' + icon("chevron-down") + '</summary>' +
        '<div class="mixed-exam-explanation">' + renderTrueFalseExplanation(item) + '</div></details>';
    }).join("") + '</div>';
}

function mixedExamPTAnswers(exam, attempt) {
  if (attempt.ptAnswers) return attempt.ptAnswers;
  if (!attempt.ptChoice) return {};
  return Object.fromEntries(exam.questions.map(function (id, index) { return [id, attempt.ptChoice[index]]; }));
}

function mixedExamPTReview(exam, attempt) {
  if (!attempt.ptAnswers && !attempt.ptChoice) {
    return exam.previousQuestions.map(function (id) { return { item: PT_TRUE_FALSE_PREVIOUS_MAP[id], selected: attempt.pt[id] }; });
  }
  var answers = mixedExamPTAnswers(exam, attempt);
  return exam.questions.map(function (id) {
    return { item: PT_TRUE_FALSE_MAP[id], selected: answers[id] };
  });
}

function renderMixedExamHub() {
  function examCard(exam) {
    var c = PT_EXAM_PLANNING_CASES["simulado-" + exam.number];
    var attempt = state.mixedExams[exam.number];
    var status = "Começar";
    if (attempt && attempt.submitted) status = "Rever correção";
    else if (attempt && (Object.keys(mixedExamPTAnswers(exam, attempt)).length || Object.keys(attempt.planning).length)) status = "Continuar";
    return '<a class="planning-card mixed-exam-card" href="#/pt/simulados/' + exam.number + '">' +
      '<div class="planning-card-top"><span class="case-level">Simulado ' + exam.number + '</span><span class="chip">' + (c.arch === "upper" ? "Maxila" : "Mandíbula") + '</span></div>' +
      '<h2>' + esc(c.title) + '</h2><div class="planning-card-arch">' + renderPlanningArch(c, { compact: true }) + '</div>' +
      '<div class="planning-card-foot"><span>7 afirmações de V/F + planejamento</span><span class="section-link">' + status + icon("arrow") + '</span></div></a>';
  }
  function examSection(title, exams) {
    return '<section class="mixed-exam-level"><h2>' + title + '</h2><div class="planning-grid mixed-exam-grid">' +
      exams.map(examCard).join("") + '</div></section>';
  }
  return '<a class="section-link" href="#/pt">' + icon("arrow-left") + 'Prótese total</a>' +
    pageHead("Prótese total e PPR", "Simulados de Reabilitação Oral", "Em cada prova, marque Verdadeiro ou Falso em 7 afirmações de Prótese Total e planeje uma arcada de PPR.", '<a class="btn secondary" href="#/pt/verdadeiro-falso">' + icon("book") + 'Banco de 60 V/F</a>') +
    examSection("Nível avançado", PT_ADVANCED_EXAMS) + examSection("Simulados 01 a 06", PT_MIXED_EXAMS);
}

function mixedExamWrittenFields(exam) {
  return exam.planning ? PT_EXAM_WRITTEN_FIELDS.concat(PT_ADVANCED_WRITTEN_FIELDS) : PT_EXAM_WRITTEN_FIELDS;
}

function renderMixedExamWrittenFields(c, answers) {
  return '<section class="planning-section"><div class="planning-section-head"><span class="planning-num">5</span><div><h3>Detalhes do desenho</h3><p>Descreva como cada elemento será usado nesta arcada.</p></div></div>' +
    mixedExamWrittenFields(PT_MIXED_EXAM_MAP[c.examNumber]).map(function (field) {
      return '<div class="planning-field mixed-written-field"><label for="plan-' + field.id + '">' + esc(field.label) + '</label>' +
        '<textarea id="plan-' + field.id + '" data-plan-field="' + field.id + '" rows="2" aria-describedby="plan-hint-' + field.id + '">' + esc(answers[field.id] || "") + '</textarea>' +
        '<small id="plan-hint-' + field.id + '">' + esc(field.hint) + '</small></div>';
    }).join("") + '</section>';
}

function renderMixedExamPT(exam, attempt, review) {
  var partHeading = '<section class="mixed-exam-pt" id="mixed-exam-pt"><h2>Parte 1 · Prótese Total</h2>';
  if (review) {
    return partHeading + review.map(function (answer, index) {
      var correct = answer.selected === answer.item.correct;
      return '<article class="case-question mixed-exam-vf"><h3><span>' + (index + 1) + '</span>' + esc(answer.item.statement) + '</h3>' +
        '<span class="chip ' + (correct ? "green" : "terra") + '">' + (correct ? "Acertou" : "Rever") + '</span> <span class="small">Sua resposta: ' + trueFalseLabel(answer.selected) + '</span>' +
        '<div class="mixed-exam-explanation">' + renderTrueFalseExplanation(answer.item) + '</div></article>';
    }).join("") + '</section>';
  }
  var answers = mixedExamPTAnswers(exam, attempt);
  return partHeading + exam.questions.map(function (id, index) {
    return '<fieldset class="mixed-exam-vf"><legend><span class="mixed-exam-question-number">' + (index + 1) + '.</span> ' +
      esc(PT_TRUE_FALSE_MAP[id].statement) + '</legend><div class="mixed-exam-options">' +
      ["V", "F"].map(function (value) {
        return '<label><input type="radio" name="vf-' + id + '" value="' + value + '" data-mixed-exam="' + exam.number + '" data-vf-id="' + id + '"' +
          (answers[id] === value ? " checked" : "") + '><span>' + trueFalseLabel(value) + '</span></label>';
      }).join("") + '</div></fieldset>';
  }).join("") + '</section>';
}

function renderMixedExamPage(number) {
  var exam = getMixedExam(number);
  if (!exam) return emptyPage("Simulado não encontrado", "Escolha uma das provas disponíveis.", "#/pt/simulados");
  var attempt = mixedExamAttempt(number);
  var c = PT_EXAM_PLANNING_CASES["simulado-" + number];
  var review = attempt.submitted ? mixedExamPTReview(exam, attempt) : null;
  var correction = "";
  if (review) {
    var result = evaluatePlanning(c, attempt.planning);
    var ptHits = review.filter(function (answer) { return answer.selected === answer.item.correct; }).length;
    correction = '<div class="mixed-exam-scores" id="mixed-exam-result" tabindex="-1"><div><span>Prótese Total</span><strong>' +
      ptHits + '/' + review.length + '</strong></div><div><span>Planejamento de PPR</span><strong>' + result.score + '/100</strong></div>' +
      '<button class="btn secondary" type="button" data-action="retry-mixed-exam" data-exam-number="' + number + '">' + icon("refresh") + 'Refazer simulado</button></div>';
  }
  var planning = attempt.submitted
    ? '<section class="mixed-exam-planning-review"><h2>Parte 2 · ' + esc(c.title) + '</h2>' + renderPlanningResult(c, result, attempt.planning) +
      '<div class="planning-ideal"><h3>Compare os detalhes do desenho</h3><p>Use as referências abaixo para revisar as respostas descritivas.</p>' + mixedExamWrittenFields(exam).map(function (field, index) {
        return '<div class="mixed-written-review"><h4>' + esc(field.label) + '</h4><p><strong>Sua resposta</strong> ' + esc(attempt.planning[field.id]) +
          '</p><p><strong>Referência</strong> ' + esc(exam.written[index]) + '</p></div>';
      }).join("") + '</div></section>'
    : renderPlanningCasePage(c.id, attempt.planning);
  return '<a class="section-link" href="#/pt/simulados">' + icon("arrow-left") + 'Todos os simulados</a>' +
    pageHead(c.advancedExam ? "Reabilitação Oral · Nível avançado" : "Reabilitação Oral", "Simulado " + number, "Sete afirmações de verdadeiro ou falso e a " + c.title.toLowerCase() + " para classificar e planejar. Desconsidere os terceiros molares.") +
    correction + renderMixedExamPT(exam, attempt, review) + planning;
}

function setMixedExamPT(number, id, value) {
  var exam = getMixedExam(number);
  if (!exam || !exam.questions.includes(Number(id)) || (value !== "V" && value !== "F")) return;
  var attempt = mixedExamAttempt(number);
  if (attempt.submitted) return;
  attempt.ptAnswers = mixedExamPTAnswers(exam, attempt);
  attempt.ptAnswers[id] = value;
  saveState();
}

function storeMixedPlanningDraft(session) {
  var c = PT_EXAM_PLANNING_CASES[session.caseId];
  if (!c) return;
  var attempt = mixedExamAttempt(c.examNumber);
  if (attempt.submitted) return;
  attempt.planning = planningClone(session.answers);
  saveState();
}

function submitMixedExam(number) {
  var exam = getMixedExam(number);
  if (!exam || !planningSession || planningSession.caseId !== "simulado-" + number) return;
  var attempt = mixedExamAttempt(number);
  if (attempt.submitted) return;
  var answers = planningSession.answers;
  var ptAnswers = mixedExamPTAnswers(exam, attempt);
  var firstBlank = exam.questions.find(function (id) { return ptAnswers[id] !== "V" && ptAnswers[id] !== "F"; });
  if (firstBlank) {
    toast("Marque Verdadeiro ou Falso nas sete afirmações.");
    document.querySelector('[data-vf-id="' + firstBlank + '"]').focus();
    return;
  }
  var unfinished = ["kennedy", "modification", "support", "connector", "direct", "indirect", "base", "impression"].find(function (field) { return !answers[field]; });
  if (unfinished || !answers.abutments.length || !answers.rests.length) {
    toast("Complete a classificação e selecione os pilares, os apoios e as opções de planejamento.");
    var next = unfinished ? document.querySelector('[data-plan-field="' + unfinished + '"]') :
      document.querySelector('[data-action="' + (!answers.abutments.length ? "toggle-abutment" : "toggle-rest") + '"]');
    if (next) next.focus();
    return;
  }
  var blank = mixedExamWrittenFields(exam).find(function (field) { return !(answers[field.id] || "").trim(); });
  if (blank) {
    toast("Preencha o campo " + blank.label.toLowerCase() + " antes de entregar.");
    document.getElementById("plan-" + blank.id).focus();
    return;
  }
  storeMixedPlanningDraft(planningSession);
  attempt.submitted = true;
  saveState();
  renderRoute(true);
  var result = document.getElementById("mixed-exam-result");
  result.focus({ preventScroll: true });
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

function retryMixedExam(number) {
  if (!getMixedExam(number) || !mixedExamAttempt(number).submitted) return;
  delete state.mixedExams[number];
  if (planningSession && planningSession.caseId === "simulado-" + number) planningSession = null;
  saveState();
  renderRoute();
}
