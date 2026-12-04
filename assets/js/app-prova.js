/* Revisão dos esboços da prova. Inclua novos casos conforme forem enviados. */
var PROVA_CASES = [
  {
    number: "01",
    title: "Planejamento de PPR mandibular",
    context: "A lista de dentes que você lembrou é compatível com Classe I de Kennedy, modificação 2, se o 37 e o 47 forem repostos e os sisos estiverem fora do planejamento.",
    sketch: {
      title: "Arcada reconstruída pela sua lembrança",
      arch: "lower",
      omitTeeth: ["38", "48"],
      missing: ["37", "34", "33", "32", "31", "41", "42", "44", "45", "47"],
      terminal: ["36", "46"],
      auxiliary: ["43"],
      regions: [
        { label: "Extremidades livres", teeth: "37 atrás do 36 e 47 atrás do 46" },
        { label: "Modificação 1 · vão anterior", teeth: "34, 33, 32, 31, 41 e 42, entre os pilares 35 e 43" },
        { label: "Modificação 2 · vão posterior direito", teeth: "44 e 45, entre os pilares 43 e 46" },
      ],
    },
    elements: [
      {
        title: "Classificação e suporte",
        credit: { earned: 15, max: 15, reason: "Classe I, modificação 2, correta se 37 e 47 forem repostos e os sisos ficarem fora do planejamento." },
        draft: "Classe I com duas modificações. O esboço cita espaços anteriores e posteriores.",
        feedback: "Os vãos de 37 e 47 são as extremidades livres e têm suporte dentomucoso. O vão anterior cruza a linha média e conta como uma única modificação porque todos os dentes ausentes ali são consecutivos. O 43 separa esse vão do espaço de 44 e 45.",
        answer: "Considerando a reposição de 37 e 47 e os sisos fora do planejamento, classifico como Kennedy I, modificação 2. As duas extremidades livres definem a classe. Os vãos entre 35 e 43 e entre 43 e 46 definem as duas modificações.",
      },
      {
        title: "Apoios e nichos",
        credit: { earned: 10, max: 15, reason: "Acertou o suporte vertical e descreveu o nicho convencional. Faltou justificar a extensão do apoio e indicar os dentes." },
        draft: "O apoio oferece suporte vertical, resiste à intrusão e distribui cargas. Você propôs um apoio oclusal estendido na mesial do pilar, com forma triangular arredondada.",
        feedback: "Você acertou a função de suporte. O triângulo arredondado, com base na crista marginal e ápice em direção ao centro da oclusal, descreve o nicho convencional. Um apoio estendido exige uma razão específica, como um molar inclinado que precisa de suporte sobre uma área maior. Nos pilares posteriores vizinhos às selas livres, o ponto de partida é avaliar um apoio oclusal mesial.",
        answer: "Avalio apoios oclusais mesiais em 36 e 46 nas extremidades livres. Para a sela anterior, considero apoio mesio-oclusal em 35 e apoio lingual em nicho no 43. Confirmo os nichos no modelo delineado e reservo o apoio estendido para uma indicação específica.",
      },
      {
        title: "Retentores diretos e reciprocidade",
        credit: { earned: 10, max: 15, reason: "Explicou os dois braços. Faltou designar o pilar do circunferencial e justificar como os grampos de 36 e 46 lidariam com a rotação das selas livres." },
        draft: "Você distinguiu retentores intracoronários e extracoronários. Escolheu um grampo circunferencial com braço de retenção vestibular e braço de oposição lingual. Descreveu que a retenção segura a prótese e a oposição protege o pilar.",
        feedback: "As funções dos braços estão corretas. A ponta flexível resiste à desinserção, enquanto a parte rígida neutraliza a força lateral no pilar quando a ponta flexiona. O circunferencial é uma boa opção em pilares de vãos intercalados, se a retenção estiver acessível pela oclusal. Nos pilares terminais das selas livres, justifique como o grampo permite a rotação funcional sem transmitir torque excessivo ao dente.",
        answer: "Considero um circunferencial no 35 se o delineamento mostrar retenção acessível pela oclusal. Em 36 e 46, avalio grampo em I com apoio mesial e placa proximal distal se o trajeto vestibular e a área retentiva forem favoráveis. Se a abordagem gengival for inviável, avalio um braço retentivo de fio, mais flexível. Para o 43, avalio a necessidade de grampo conforme a retenção e a estética.",
      },
      {
        title: "Retenção indireta e linha de fulcro",
        credit: { earned: 5, max: 15, reason: "Acertou a finalidade e relacionou o apoio ao fulcro. O grampo em I é retenção direta e os segundos molares 37 e 47 estão ausentes na arcada lembrada." },
        draft: "Você vinculou o retentor indireto à prevenção da rotação. Como exemplos, propôs um grampo em I na região anterior e um apoio oclusal no segundo molar.",
        feedback: "Você acertou a finalidade. O grampo em I exerce retenção direta. Pela arcada lembrada, os segundos molares 37 e 47 estão ausentes. O canino 43 fica à frente da linha que passa pelo 36 e pelo 46 e pode receber um apoio auxiliar se tiver suporte adequado e permitir um nicho lingual.",
        answer: "Traço a linha de fulcro pelos apoios principais de 36 e 46. Avalio um apoio lingual no 43, unido por um conector menor rígido, para resistir ao levantamento das selas distais. A distância do apoio ao eixo é medida perpendicularmente.",
      },
      {
        title: "Conector maior",
        credit: { earned: 13, max: 15, reason: "Escolheu barra lingual com espaço suficiente ao final. A expressão «até 8 mm» contradiz o limite correto e a referência ao palato é inadequada na mandíbula." },
        draft: "Você escolheu barra lingual, supondo espaço de pelo menos 8 mm, e mencionou a placa lingual quando faltasse espaço. Em outro trecho, escreveu «até 8 mm» e citou uma área palatina.",
        feedback: "Sua justificativa final usa o limite correto. Na mandíbula, a barra lingual convencional precisa de pelo menos 8 mm de espaço funcional entre a margem gengival e o assoalho. São cerca de 4 mm para a altura da barra e 4 mm de afastamento da gengiva. Em uma PPR inferior, descreva a região lingual. O conector deve ser rígido para unir os dois lados e distribuir cargas.",
        answer: "Indico barra lingual se a medição em função confirmar pelo menos 8 mm. Sem esse espaço, avalio a placa lingual. Mantenho o afastamento gengival e o alívio sobre os tecidos de acordo com o desenho.",
      },
      {
        title: "Conectores menores",
        credit: { earned: 8, max: 10, reason: "Acertou a união e a transmissão de forças. Faltou indicar os contatos com planos-guia e onde a grade prende a resina." },
        draft: "Você explicou que unem os componentes ao conector maior, transmitem forças e precisam ser resistentes.",
        feedback: "A ideia está correta. O termo mais preciso é rigidez. Eles interligam apoios, retentores e bases ao conector maior. Quando contatam planos-guia, também ajudam a estabilizar a PPR. A grade ou malha é a parte que prende mecanicamente a resina da sela à armação.",
        answer: "Uso conectores menores rígidos para unir os apoios, os retentores e as selas ao conector maior e transmitir forças entre eles. Planejo contato com planos-guia e retenção da resina por grade sobre as áreas desdentadas que receberão base acrílica.",
      },
      {
        title: "Selas",
        credit: { earned: 14, max: 15, reason: "Justificou a resina com estética anterior e possibilidade de reembasamento posterior. Faltou localizar as selas nos quatro espaços." },
        draft: "A sela sustenta os dentes artificiais. Você escolheu resina acrílica pela estética na região anterior e pela possibilidade de reembasamento na posterior.",
        feedback: "A justificativa é adequada. Nas extremidades livres, a resina acrílica presa à grade metálica permite reembasar caso o rebordo mude. Na região anterior, a resina ajuda quando houver necessidade de repor volume gengival e recuperar o suporte do lábio. Nos vãos intercalados, o material também depende do rebordo e da necessidade de adaptação futura.",
        answer: "Planejo selas de resina sobre grade metálica no 37 e no 47 para distribuir carga no rebordo e facilitar o reembasamento. No vão entre 35 e 43, a resina pode recompor o contorno gengival e o suporte do lábio. No vão de 44 e 45, indico a base conforme o rebordo e a necessidade de ajuste, com grade se usar resina.",
      },
    ],
    checklist: [
      "Anote os dentes ausentes, marque os dois espaços de modificação e identifique os pilares pelo número FDI.",
      "Para cada pilar, informe o tipo de grampo, por onde ele alcança a área retentiva e em qual face ficará o apoio.",
      "Desenhe a linha de fulcro e identifique o apoio auxiliar que resiste ao levantamento das selas.",
      "Se a questão incluir moldagem, descreva o registro anatômico dos preparos e a indicação de um registro funcional das extremidades livres mandibulares. No modelo alterado, o registro funcional é feito depois da prova da armação.",
    ],
  },
];

function renderProvaGrade(caso) {
  var graded = caso.elements.filter(function (item) { return item.credit; });
  if (!graded.length) return "";

  var format = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2 });
  var total = graded.reduce(function (sum, item) { return sum + item.credit.earned; }, 0);
  var max = graded.reduce(function (sum, item) { return sum + item.credit.max; }, 0);
  var headingId = "prova-nota-" + caso.number;
  var rows = graded.map(function (item) {
    return '<tr><th scope="row">' + esc(item.title) + '<span>' + esc(item.credit.reason) + '</span></th>' +
      '<td>' + format.format(item.credit.earned / 100) + ' / ' + format.format(item.credit.max / 100) + '</td></tr>';
  }).join("");

  return '<section class="prova-grade prova-element" aria-labelledby="' + headingId + '">' +
    '<h3 id="' + headingId + '">Nota estimada <strong>' + format.format(total / 100) + ' / ' + format.format(max / 100) + '</strong></h3>' +
    '<p>Usei uma rubrica de estudo de 1 ponto para corrigir o rascunho com a arcada que você lembrou. A pontuação oficial depende dos critérios da professora.</p>' +
    '<table class="prova-grade-table"><thead><tr><th scope="col">Critério e justificativa</th><th scope="col">Pontos</th></tr></thead><tbody>' +
    rows + '</tbody></table></section>';
}

function renderProvaSketch(sketch) {
  var arch = renderPlanningArch(sketch, {
    compact: true,
    overlay: function (positions, prefix) {
      var mesialSupports = sketch.terminal.map(function (id) {
        var point = positions.find(function (tooth) { return tooth.id === id; });
        return { x: point.x - 3 * point.side, y: point.y - 8 };
      });
      var [first, second] = mesialSupports;
      return '<g aria-hidden="true">' + planningMetalSurface(PLANNING_CONNECTOR_SHAPES.barra_lingual, prefix, "arch-connector") +
        '<line class="prova-fulcrum" x1="' + first.x + '" y1="' + first.y + '" x2="' + second.x + '" y2="' + second.y + '"/>' +
        mesialSupports.map(function (point) {
          return '<path class="prova-main-rest" d="M-4 -3 Q0 -4 4 -3 Q4 -1 0 3 Q-1 5 -4 -3Z" transform="translate(' +
            point.x + ' ' + point.y + ')"/>';
        }).join("") +
        sketch.auxiliary.map(function (id) {
          var point = positions.find(function (tooth) { return tooth.id === id; });
          return '<circle class="prova-auxiliary-rest" cx="' + (point.x - 5 * point.side) + '" cy="' + (point.y + 8) + '" r="4.1"/>';
        }).join("") + '</g>';
    },
  });
  return '<div class="prova-element prova-sketch">' + arch + '<dl>' +
    sketch.regions.map(function (region) {
      return '<dt>' + esc(region.label) + '</dt><dd>' + esc(region.teeth) + '</dd>';
    }).join("") +
    '<dt>Apoios mesiais e fulcro</dt><dd>' + esc(sketch.terminal.join(" e ")) + '</dd>' +
    '<dt>Possível apoio lingual auxiliar</dt><dd>' + esc(sketch.auxiliary.join(" e ")) + '</dd></dl></div>';
}

function renderProvaSketches(caso) {
  var headingId = "prova-esbocos-" + caso.number;
  return '<section class="prova-sketches" aria-labelledby="' + headingId + '"><h3 id="' + headingId + '">' + esc(caso.sketch.title) + '</h3>' +
    '<p>Até os segundos molares, os dentes presentes são 35, 36, 43 e 46. O desenho segue a sua lembrança da prova.</p>' +
    '<ul class="prova-sketch-legend"><li class="prova-key-saddle">Regiões das selas</li><li class="prova-key-bar">Barra lingual</li>' +
    '<li class="prova-key-fulcrum">Linha de fulcro</li><li class="prova-key-main">Apoio mesial</li><li class="prova-key-auxiliary">Apoio auxiliar</li></ul>' +
    renderProvaSketch(caso.sketch) +
    '<p class="prova-sketch-note">A barra pressupõe pelo menos 8 mm de espaço lingual funcional. O delineamento orienta a escolha dos grampos. ' +
    'Se o 37 ou o 47 ficar fora da reposição, é preciso reavaliar a classe pelas regras de Applegate.</p></section>';
}

function renderProvaPage() {
  return pageHead("Revisão da prova prática", "Prova", "Releia seu esboço e veja como justificar cada escolha no planejamento de PPR.") +
    PROVA_CASES.map(function (caso) {
      var headingId = "prova-caso-" + caso.number;
      var cards = caso.elements.map(function (item) {
        return '<article class="prova-element"><h3>' + esc(item.title) + '</h3>' +
          '<details class="prova-draft"><summary>No seu esboço</summary><p>' + esc(item.draft) + '</p></details>' +
          '<p>' + esc(item.feedback) + '</p><div class="prova-answer"><h4>Como escrever na prova</h4><p>' +
          esc(item.answer) + '</p></div></article>';
      }).join("");
      return '<section class="prova-case" aria-labelledby="' + headingId + '"><h2 id="' + headingId + '">Caso ' + esc(caso.number) +
        ' · ' + esc(caso.title) + '</h2><p class="prova-context">' + esc(caso.context) + '</p>' +
        renderProvaGrade(caso) + (caso.sketch ? renderProvaSketches(caso) : "") + '<div class="prova-elements">' + cards +
        '</div><div class="prova-element prova-checklist"><h3>O que completar no desenho</h3><ul>' +
        caso.checklist.map(function (point) { return '<li>' + esc(point) + '</li>'; }).join("") +
        '</ul></div></section>';
    }).join("") +
    '<p class="prova-source">Referência para a correção. <a class="text-link" href="https://studylib.net/doc/28126877/vdoc.pub-mccrackens-removable-partial-prosthodontics-12e" target="_blank" rel="noopener">McCracken, 12ª ed., caps. 3, 5–9, 15 e 16</a>.</p>';
}
