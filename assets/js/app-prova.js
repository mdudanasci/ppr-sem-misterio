/* Revisão dos esboços da prova. Inclua novos casos conforme forem enviados. */
var PROVA_CASES = [
  {
    number: "01",
    title: "Planejamento de PPR mandibular",
    context: "O esboço indica Classe I de Kennedy, modificação 2. Para confirmar a classificação e os dentes de cada componente, é necessária a arcada original ou a lista de dentes ausentes.",
    sketches: [
      {
        title: "A · Dois espaços anteriores separados",
        arch: "lower",
        omitTeeth: ["38", "48"],
        missing: ["32", "36", "37", "42", "46", "47"],
        terminal: ["35", "45"],
        auxiliary: ["33", "43"],
        modifications: "32 e 42, cada um em um espaço separado",
      },
      {
        title: "B · Um espaço anterior e um posterior",
        arch: "lower",
        omitTeeth: ["38", "48"],
        missing: ["31", "35", "36", "37", "41", "44", "46", "47"],
        terminal: ["34", "45"],
        auxiliary: ["33", "43"],
        modifications: "31 e 41 no mesmo espaço, mais o vão isolado no 44",
      },
    ],
    elements: [
      {
        title: "Classificação e suporte",
        draft: "Classe I com duas modificações. O esboço cita espaços anteriores e posteriores.",
        feedback: "A regra está bem encaminhada se havia duas extremidades livres posteriores e dois espaços desdentados adicionais separados. Conte os espaços, mesmo que tenham números diferentes de dentes. As extremidades livres têm suporte dentomucoso. Os vãos intercalados podem ter suporte dentário entre seus pilares.",
        answer: "Classifico como Classe I, modificação 2, se os dois vãos posteriores forem de extremidade livre e houver outros dois vãos separados. As selas distais apoiam-se nos dentes pilares e no rebordo.",
      },
      {
        title: "Apoios e nichos",
        draft: "O apoio oferece suporte vertical, resiste à intrusão e distribui cargas. Você propôs um apoio oclusal estendido na mesial do pilar, com forma triangular arredondada.",
        feedback: "Você acertou a função de suporte. O triângulo arredondado, com base na crista marginal e ápice em direção ao centro da oclusal, descreve o nicho convencional. Um apoio estendido exige uma razão específica, como um molar inclinado que precisa de suporte sobre uma área maior. Nos pilares posteriores vizinhos às selas livres, o ponto de partida é avaliar um apoio oclusal mesial.",
        answer: "Uso apoios em nichos preparados para resistir ao deslocamento da prótese em direção à mucosa e transmitir carga aos pilares. Indico o dente e a face de cada apoio. Se o caso realmente exigir um apoio estendido, justifico qual molar precisa dele e por quê.",
      },
      {
        title: "Retentores diretos e reciprocidade",
        draft: "Você distinguiu retentores intracoronários e extracoronários. Escolheu um grampo circunferencial com braço de retenção vestibular e braço de oposição lingual. Descreveu que a retenção segura a prótese e a oposição protege o pilar.",
        feedback: "As funções dos braços estão corretas. A ponta flexível resiste à desinserção, enquanto a parte rígida neutraliza a força lateral no pilar quando a ponta flexiona. O circunferencial é uma boa opção em pilares de vãos intercalados, se a retenção estiver acessível pela oclusal. Nos pilares terminais das selas livres, justifique como o grampo permite a rotação funcional sem transmitir torque excessivo ao dente.",
        answer: "Nos pilares dos vãos intercalados, considero um circunferencial conforme o delineamento. Junto a cada extremidade livre, avalio um grampo em I com apoio mesial e placa proximal se houver trajeto vestibular favorável, ou um braço combinado de fio quando a abordagem pela gengiva for inviável.",
      },
      {
        title: "Retenção indireta e linha de fulcro",
        draft: "Você vinculou o retentor indireto à prevenção da rotação. Como exemplos, propôs um grampo em I na região anterior e um apoio oclusal no segundo molar.",
        feedback: "Você acertou a finalidade. O grampo em I exerce retenção direta. Em geral, quem faz retenção indireta é um apoio auxiliar em nicho, ligado por um conector menor rígido. Na Classe I mandibular, procure um apoio anterior à linha de fulcro, em primeiro pré-molar ou canino apto a receber carga. É a distância do apoio até a linha que se mede perpendicularmente. Se o segundo molar estiver sobre o eixo, seu apoio pode dar suporte, mas não oferece alavanca contra o levantamento da sela.",
        answer: "Traço a linha de fulcro pelos apoios principais dos pilares terminais. Planejo um apoio auxiliar anterior, com boa distância perpendicular ao eixo e suporte dentário adequado, para resistir ao levantamento das selas.",
      },
      {
        title: "Conector maior",
        draft: "Você escolheu barra lingual, supondo espaço de pelo menos 8 mm, e mencionou a placa lingual quando faltasse espaço. Em outro trecho, escreveu «até 8 mm» e citou uma área palatina.",
        feedback: "Sua justificativa final usa o limite correto. Na mandíbula, a barra lingual convencional precisa de pelo menos 8 mm de espaço funcional entre a margem gengival e o assoalho. São cerca de 4 mm para a altura da barra e 4 mm de afastamento da gengiva. Em uma PPR inferior, descreva a região lingual. O conector deve ser rígido para unir os dois lados e distribuir cargas.",
        answer: "Indico barra lingual se a medição em função confirmar pelo menos 8 mm. Sem esse espaço, avalio a placa lingual. Mantenho o afastamento gengival e o alívio sobre os tecidos de acordo com o desenho.",
      },
      {
        title: "Conectores menores",
        draft: "Você explicou que unem os componentes ao conector maior, transmitem forças e precisam ser resistentes.",
        feedback: "A ideia está correta. O termo mais preciso é rigidez. Eles interligam apoios, retentores e bases ao conector maior. Quando contatam planos-guia, também ajudam a estabilizar a PPR. A grade ou malha é a parte que prende mecanicamente a resina da sela à armação.",
        answer: "Uso conectores menores rígidos para unir os apoios, os retentores e as selas ao conector maior e transmitir forças entre eles. Planejo contato com planos-guia e retenção da resina por grade sobre as áreas desdentadas que receberão base acrílica.",
      },
      {
        title: "Selas",
        draft: "A sela sustenta os dentes artificiais. Você escolheu resina acrílica pela estética na região anterior e pela possibilidade de reembasamento na posterior.",
        feedback: "A justificativa é adequada. Nas extremidades livres, a resina acrílica presa à grade metálica permite reembasar caso o rebordo mude. Na região anterior, a resina ajuda quando houver necessidade de repor volume gengival e recuperar o suporte do lábio. Nos vãos intercalados, o material também depende do rebordo e da necessidade de adaptação futura.",
        answer: "Planejo selas de resina sobre grade metálica nas extremidades livres para distribuir carga sobre o rebordo e facilitar o reembasamento. No segmento anterior, indico resina se precisar recuperar o contorno gengival e o suporte labial.",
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
  return '<article class="prova-element prova-sketch"><h4>' + esc(sketch.title) + '</h4>' + arch +
    '<dl><dt>Modificações</dt><dd>' + esc(sketch.modifications) + '</dd>' +
    '<dt>Apoios mesiais e fulcro</dt><dd>' + esc(sketch.terminal.join(" e ")) + '</dd>' +
    '<dt>Apoios linguais auxiliares possíveis</dt><dd>' + esc(sketch.auxiliary.join(" e ")) + '</dd></dl></article>';
}

function renderProvaSketches(caso) {
  var headingId = "prova-esbocos-" + caso.number;
  return '<section class="prova-sketches" aria-labelledby="' + headingId + '"><h3 id="' + headingId + '">Esboços possíveis da arcada</h3>' +
    '<p>Em rosa, as regiões das selas propostas. Em ambos os desenhos, as duas extremidades livres posteriores dão a Classe I. Cada vão adicional conta como uma modificação.</p>' +
    '<p>Os números dos dentes são hipóteses a partir da sua resposta escrita.</p>' +
    '<ul class="prova-sketch-legend"><li class="prova-key-saddle">Regiões das selas</li><li class="prova-key-bar">Barra lingual</li>' +
    '<li class="prova-key-fulcrum">Linha de fulcro</li><li class="prova-key-main">Apoio mesial</li><li class="prova-key-auxiliary">Apoio auxiliar</li></ul>' +
    '<div class="prova-elements">' + caso.sketches.map(renderProvaSketch).join("") + '</div>' +
    '<p class="prova-sketch-note">A barra pressupõe pelo menos 8 mm de espaço lingual funcional. Os círculos nos caninos indicam possíveis apoios para retenção indireta. ' +
    'A posição do segundo molar que você citou precisa ser conferida na arcada da prova. O delineamento orientaria a escolha dos grampos e a posição de suas pontas retentivas.</p></section>';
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
        (caso.sketches ? renderProvaSketches(caso) : "") + '<div class="prova-elements">' + cards +
        '</div><div class="prova-element prova-checklist"><h3>O que completar no desenho</h3><ul>' +
        caso.checklist.map(function (point) { return '<li>' + esc(point) + '</li>'; }).join("") +
        '</ul></div></section>';
    }).join("") +
    '<p class="prova-source">Referência para a correção. <a class="text-link" href="https://studylib.net/doc/28126877/vdoc.pub-mccrackens-removable-partial-prosthodontics-12e" target="_blank" rel="noopener">McCracken, 12ª ed., caps. 3, 5–9, 15 e 16</a>.</p>';
}
