/* Exercícios de leitura da arcada e classificação de Kennedy. */
var KENNEDY_EXERCISES = [
  {
    id: "A", arch: "upper", missing: ["16", "17", "24"], kennedy: "II", modification: "1",
    explanation: "A ausência de 16 e 17 forma uma extremidade livre atrás do 15. O espaço do 24, entre 23 e 25, é a única modificação.",
  },
  {
    id: "B", arch: "upper", missing: ["11", "21", "22"], kennedy: "IV", modification: "0",
    explanation: "Os três incisivos ausentes formam uma única área anterior que cruza a linha média. Como essa é a única área, trata-se de Classe IV, sem modificação.",
  },
  {
    id: "C", arch: "lower", missing: ["36", "37", "42", "46", "47"], kennedy: "I", modification: "1",
    explanation: "As duas extremidades livres posteriores determinam a Classe I. O espaço do 42 é a única área adicional.",
  },
  {
    id: "D", arch: "upper", missing: ["12", "16", "24", "25"], kennedy: "III", modification: "2",
    explanation: "A falha do 16 é a mais posterior e tem 15 e 17 como limites. As outras áreas são a do 12 e a de 24–25. Os dois dentes contíguos formam uma só modificação.",
  },
  {
    id: "E", arch: "upper", missing: ["15", "16", "17", "26", "27"], kennedy: "I", modification: "0",
    explanation: "As áreas atrás de 14 e 25 são extremidades livres e juntas determinam a Classe I, mesmo com comprimentos diferentes. Não há área adicional.",
  },
  {
    id: "F", arch: "lower", missing: ["36", "37", "44"], abutmentMolar: "38", kennedy: "III", modification: "1",
    scenario: "O terceiro molar 38 será usado como pilar.",
    explanation: "O 38 entra na classificação porque será usado como pilar. Assim, a área de 36–37 é intercalar, limitada por 35 e 38. O espaço do 44 conta como uma modificação.",
  },
  {
    id: "G", arch: "upper", missing: ["11", "14", "21", "26", "27"], kennedy: "II", modification: "2",
    explanation: "A extremidade livre atrás do 25 determina a Classe II. O espaço anterior de 11–21 e a falha do 14 são duas modificações. A presença da falha posterior impede a Classe IV.",
  },
  {
    id: "H", arch: "lower", missing: ["36"], kennedy: "II", modification: "0",
    scenario: "A figura mostra a situação atual. O 37 será extraído e a área será reabilitada. Classifique a situação após a extração.",
    explanation: "Após a extração do 37, o espaço de 36–37 fica aberto atrás do 35. Surge uma única extremidade livre, sem outras áreas a serem reabilitadas.",
  },
  {
    id: "I", arch: "upper", missing: ["15", "17", "23", "24"], kennedy: "III", modification: "1",
    scenario: "O segundo molar 17 está ausente e não será reposto.",
    explanation: "Exclua a ausência do 17 da classificação. A área mais posterior a reabilitar é a do 15, entre 14 e 16. O espaço de 23–24 é a única modificação.",
  },
  {
    id: "J", arch: "lower", missing: ["33", "32", "31", "41", "42"], kennedy: "IV", modification: "0",
    explanation: "O espaço anterior vai do 42 ao 33 e é contínuo através da linha média. Ele é a única área desdentada, mesmo ocupando um lado mais do que o outro.",
  },
  {
    id: "K", arch: "upper", missing: ["25", "26"], kennedy: "III", modification: "0",
    explanation: "O 24 limita a falha pela frente e o 27 limita por trás. Os dois dentes ausentes formam um único espaço intercalar, sem modificação.",
  },
  {
    id: "L", arch: "lower", missing: ["46", "47"], kennedy: "II", modification: "0",
    explanation: "Os espaços de 46 e 47 formam juntos uma extremidade livre atrás do 45. O lado oposto não apresenta falhas e não há área adicional.",
  },
  {
    id: "M", arch: "lower", missing: ["31", "32"], kennedy: "III", modification: "0",
    explanation: "A falha anterior fica entre 41 e 33 e se restringe aos dentes do lado esquerdo da paciente. Como o espaço é intercalar e não cruza a linha média, é Classe III.",
  },
  {
    id: "N", arch: "upper", missing: ["12", "16", "17", "24", "27"], kennedy: "I", modification: "2",
    explanation: "Há extremidade livre atrás do 15 à direita e atrás do 26 à esquerda. As duas definem a classe. Os espaços isolados de 12 e 24 somam duas modificações.",
  },
  {
    id: "O", arch: "lower", missing: ["32", "35", "36", "43", "44"], kennedy: "III", modification: "2",
    explanation: "O espaço mais posterior vai do 35 ao 36 e é limitado por 34 e 37. As áreas de 32 e de 43–44 são as duas modificações.",
  },
  {
    id: "P", arch: "upper", missing: ["11", "12", "13", "21", "22", "23"], kennedy: "IV", modification: "0",
    explanation: "A única falha vai de canino a canino e cruza a linha média. Os dentes posteriores permanecem dos dois lados, configurando Classe IV.",
  },
  {
    id: "Q", arch: "lower", missing: ["35", "36", "37", "47"], kennedy: "I", modification: "0",
    explanation: "A falha de 35–37 termina atrás do 34 e a do 47 termina atrás do 46. As duas extremidades livres definem a Classe I, ainda que uma envolva apenas um dente.",
  },
  {
    id: "R", arch: "upper", missing: ["12", "15", "17", "23", "24"], kennedy: "II", modification: "3",
    explanation: "A falha do 17 está atrás do último dente remanescente do lado direito, o 16. Os espaços de 12, 15 e 23–24 ficam separados entre si e dão três modificações.",
  },
  {
    id: "S", arch: "lower", missing: ["31", "32", "42", "44", "46"], kennedy: "III", modification: "3",
    explanation: "O 46 é a ausência mais posterior e está entre 45 e 47. As três áreas adicionais são 44, 42 e 31–32. O 41 separa a falha de 42 da falha dos incisivos esquerdos.",
  },
  {
    id: "T", arch: "upper", missing: ["17"], abutmentMolar: "18", kennedy: "III", modification: "0",
    scenario: "O terceiro molar 18 está presente e será usado como pilar.",
    explanation: "Como o 18 entra no planejamento, a falha do 17 tem um dente de cada lado, 16 e 18. É o único espaço e, portanto, não há modificação.",
  },
  {
    id: "U", arch: "lower", missing: ["31", "41", "42", "47"], kennedy: "IV", modification: "0",
    scenario: "O segundo molar 47 está ausente, mas não será reposto.",
    explanation: "A falha do 47 fica fora da classificação. Resta uma única área a reabilitar, formada por 42, 41 e 31, que cruza a linha média.",
  },
  {
    id: "V", arch: "upper", missing: ["16", "17", "22", "26"], kennedy: "I", modification: "1",
    scenario: "A figura mostra a situação atual. O 27 será extraído e a região de 26–27 será reabilitada. Classifique após a extração.",
    explanation: "A retirada do 27 abre o espaço de 26–27 atrás do 25. Somado à extremidade livre de 16–17, isso determina Classe I. O espaço do 22 é a única modificação.",
  },
  {
    id: "W", arch: "lower", missing: ["35", "36", "37", "43", "44"], kennedy: "II", modification: "1",
    explanation: "A área de 35–37 é uma extremidade livre atrás do 34. A falha de 43–44 tem dentes dos dois lados e é contada como uma única modificação.",
  },
  {
    id: "X", arch: "upper", missing: ["12", "13", "26", "28"], kennedy: "III", modification: "1",
    scenario: "O terceiro molar 28 está ausente e não será reposto.",
    explanation: "A ausência do 28 fica fora da classificação. O espaço mais posterior a reabilitar é o do 26, entre 25 e 27. A falha contígua de 12–13 conta como uma modificação.",
  },
  {
    id: "Y", arch: "lower", missing: ["31", "34", "36", "37", "42", "46", "47"], kennedy: "I", modification: "3",
    explanation: "Os dois espaços posteriores abertos definem a Classe I. As falhas de 34, 31 e 42 estão separadas por dentes presentes e contam como três modificações.",
  },
  {
    id: "Z", arch: "upper", missing: ["11", "16", "21", "24", "27"], kennedy: "II", modification: "2",
    scenario: "O 17 será extraído e a área de 16–17 será reabilitada. O 27 ausente não será reposto. Classifique após a extração.",
    explanation: "A extração do 17 deixa 16–17 em extremidade livre. A ausência do 27 fica fora da classificação. A falha de 11–21 e a do 24 são as duas modificações.",
  },
];

function kennedyPracticeFeedback(exercise, answer) {
  if (!answer || !answer.checked) return "";
  var classCorrect = answer.kennedy === exercise.kennedy;
  var modificationCorrect = answer.modification === exercise.modification;
  var status = classCorrect && modificationCorrect ? "Correto" :
    classCorrect ? "Você acertou a classe" : modificationCorrect ? "Você acertou a modificação" : "Vale revisar";
  var expected = planningOptionLabel("kennedy", exercise.kennedy) + " · " +
    planningOptionLabel("modification", exercise.modification);
  return '<div class="kennedy-feedback ' + (classCorrect && modificationCorrect ? "correct" : "review") + '">' +
    '<strong>' + status + '</strong><p class="kennedy-expected">' + esc(expected) + '</p><p>' +
    esc(exercise.explanation) + '</p></div>';
}

function kennedyPracticeProgress() {
  var checked = 0;
  var correct = 0;
  KENNEDY_EXERCISES.forEach(function (exercise) {
    var answer = state.kennedyPractice[exercise.id];
    if (!answer || !answer.checked) return;
    checked++;
    if (answer.kennedy === exercise.kennedy && answer.modification === exercise.modification) correct++;
  });
  return checked + ' de ' + KENNEDY_EXERCISES.length + ' corrigidas' +
    (checked ? ' · ' + correct + (correct === 1 ? ' acerto completo' : ' acertos completos') : '');
}

function renderKennedyPracticePage() {
  var cards = KENNEDY_EXERCISES.map(function (exercise) {
    var answer = state.kennedyPractice[exercise.id] || {};
    var id = "kennedy-exercise-" + exercise.id;
    var omitTeeth = planningToothList(exercise.arch).filter(function (tooth) {
      return tooth.endsWith("8") && tooth !== exercise.abutmentMolar && !exercise.missing.includes(tooth);
    });

    function field(name, label) {
      var options = PLANNING_OPTIONS[name].map(function (option) {
        return '<option value="' + option.v + '"' + (option.v === answer[name] ? " selected" : "") + '>' + esc(option.l) + '</option>';
      }).join("");
      return '<div class="planning-field"><label for="' + id + '-' + name + '">' + label + '</label>' +
        '<select id="' + id + '-' + name + '" name="' + name + '" required>' +
        '<option value="">Escolha...</option>' + options + '</select></div>';
    }

    return '<article class="kennedy-exercise"><form class="kennedy-form" data-kennedy-exercise="' + exercise.id + '" aria-labelledby="' + id + '">' +
      '<div class="kennedy-exercise-head"><h2 id="' + id + '">Arcada ' + exercise.id + '</h2><span>' +
      (exercise.arch === "upper" ? "Superior" : "Inferior") + '</span></div>' +
      '<div class="kennedy-arch-view">' + renderPlanningArch(exercise, { compact: true, omitTeeth: omitTeeth }) + '</div>' +
      (exercise.scenario ? '<p class="kennedy-scenario">' + esc(exercise.scenario) + '</p>' : "") +
      '<div class="kennedy-answer-fields">' + field("kennedy", "Classe") + field("modification", "Modificação") + '</div>' +
      '<button class="btn small secondary" type="submit" aria-label="Conferir arcada ' + exercise.id + '">' +
      icon("check") + 'Conferir</button><div class="kennedy-response" role="status">' + kennedyPracticeFeedback(exercise, answer) + '</div></form></article>';
  }).join("");

  return '<a class="section-link kennedy-back" href="#/planejamento">' + icon("arrow-left") + 'Planejamento</a>' +
    pageHead("Planejamento", "Treino de Kennedy", "Observe as arcadas e indique a classe e a modificação de cada uma. As áreas em terracota mostram os dentes ausentes.",
      '<a class="btn secondary" href="#/modulo/kennedy">' + icon("book") + 'Revisar Kennedy e Applegate</a>') +
    '<div class="kennedy-practice-toolbar"><p>Considere a reposição dos dentes ausentes, salvo indicação no exercício. Os terceiros molares só aparecem quando fazem parte do caso.</p>' +
    '<span class="chip" id="kennedy-practice-progress">' + kennedyPracticeProgress() + '</span></div>' +
    '<div class="kennedy-practice-grid">' + cards + '</div>' +
    '<div class="kennedy-practice-actions"><button class="btn ghost" data-action="reset-kennedy-practice">' +
    icon("refresh") + 'Refazer atividade</button></div>';
}

function updateKennedyPractice(form, checked) {
  var exercise = KENNEDY_EXERCISES.find(function (item) { return item.id === form.dataset.kennedyExercise; });
  if (!exercise) return;
  var input = new FormData(form);
  var answer = { kennedy: input.get("kennedy"), modification: input.get("modification"), checked: checked };
  state.kennedyPractice[exercise.id] = answer;
  saveState();
  form.querySelector(".kennedy-response").innerHTML = kennedyPracticeFeedback(exercise, answer);
  document.getElementById("kennedy-practice-progress").textContent = kennedyPracticeProgress();
}
