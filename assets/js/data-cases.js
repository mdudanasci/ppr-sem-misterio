/* Casos clínicos, glossário e plano de estudo */
window.PPR_CASES = [
  {
    id: "caso-classe-i",
    title: "Classe I bilateral: duas extremidades livres",
    level: "Essencial",
    summary: "Planejar uma PPR inferior em paciente com perda bilateral posterior, caninos e pré-molares presentes.",
    scenario:
      "Paciente de 58 anos, edentado posterior bilateral inferior (36, 37, 46 e 47 ausentes). Caninos e pré-molares hígidos, com bom periodonto. Rebordo posterior com reabsorção moderada. Paciente quer mastigar melhor e não quer implantes.",
    archIllustration: {
      arch: "lower",
      missing: ["36", "37", "46", "47"],
      caption: "As duas áreas posteriores em terracota correspondem aos dentes 36, 37, 46 e 47 ausentes.",
    },
    findings: ["Classe I de Kennedy", "Extremidades livres bilaterais", "Suporte dentomucosossuportado", "Caninos e pré-molares como pilares"],
    questions: [
      {
        q: "Qual é a classificação e o tipo de suporte?",
        answer: [
          "Classe I de Kennedy, sem modificações.",
          "Suporte dentomucosossuportado: dentes na região anterior e mucosa nas extremidades livres.",
          "A base posterior vai se mover sob carga; o desenho precisa controlar rotação.",
        ],
      },
      {
        q: "Onde está a linha de fulcro e por que ela importa?",
        answer: [
          "Passa pelos apoios dos pilares mais posteriores (pré-molares).",
          "A base distal roda em torno dela quando se afasta do rebordo.",
          "Quanto mais longa a base, maior o braço de alavanca e o movimento.",
        ],
      },
      {
        q: "Que tipo de grampo e apoio você escolheria para os pilares terminais?",
        answer: [
          "Apoio mesial nos pré-molares, para mudar o fulcro e reduzir alavanca.",
          "RPI, RPA ou grampo combinado, que acomodam movimento.",
          "Evitar grampo circunferencial fundido rígido com apoio distal como única solução.",
          "Se a retenção for apenas mesial ou houver muita retenção tecidual, considerar fio trefilado.",
        ],
      },
      {
        q: "Como controlar a rotação e o suporte da mucosa?",
        answer: [
          "Retentores indiretos nos primeiros pré-molares ou caninos, longe do fulcro.",
          "Conector maior rígido (barra ou placa lingual) para estabilidade cruzada.",
          "Base ampla e moldagem funcional, com modelo alterado se necessário.",
          "Oclusão harmonizada e, se preciso, remontagem.",
        ],
      },
      {
        q: "Que conector maior escolher e por quê?",
        answer: [
          "Barra lingual se houver pelo menos 8 mm entre gengiva e assoalho bucal.",
          "Placa lingual se o espaço for menor, se houver rebordo reabsorvido ou dentes anteriores fragilizados.",
          "Evitar barra vestibular; não é a primeira escolha.",
          "Garantir rigidez e alívio adequado.",
        ],
      },
    ],
    keyLearning:
      "Classe I não é 'só colocar uma base'. É controlar rotação com apoio mesial, retenção indireta, conector rígido e moldagem funcional.",
    source: "McCracken, caps. 4, 7, 8 e 16",
  },
  {
    id: "caso-classe-ii-molar",
    title: "Classe II com pré-molar inclinado",
    level: "Avançado",
    summary: "Extremidade livre unilateral e um pré-molar terminal inclinado para mesial complicam o eixo e o apoio.",
    scenario:
      "Paciente com ausência de 46 e 47. O segundo pré-molar inferior direito (45) está inclinado para mesial e tem coroa clínica curta e restauração extensa. Os dentes 36 e 37 estão presentes. A paciente quer evitar implantes.",
    archIllustration: {
      arch: "lower",
      missing: ["46", "47"],
      inclinedTooth: "45",
      highlight: ["45"],
      caption: "Os dentes 46 e 47 estão ausentes. O pré-molar 45, destacado em verde, está inclinado em direção à frente da arcada.",
    },
    findings: ["Classe II", "Pré-molar inclinado", "Coroa curta", "Extremidade livre unilateral"],
    questions: [
      {
        q: "Qual é a classificação e a linha de fulcro?",
        answer: [
          "Classe II de Kennedy, sem modificações.",
          "Linha de fulcro diagonal: do pilar da extremidade livre ao pilar mais posterior do lado oposto.",
          "A rotação é assimétrica; o retentor indireto deve ficar no lado oposto.",
        ],
      },
      {
        q: "Como lidar com o pré-molar inclinado?",
        answer: [
          "Avaliar o eixo no delineador; a inclinação pode impedir um apoio adequado.",
          "Avaliar recontorno, coroa ou correção ortodôntica conforme a inclinação e o remanescente dentário.",
          "Se a coroa for curta e a restauração extensa, pode ser necessário restaurar antes.",
          "Não forçar um nicho raso ou um grampo com retenção excessiva.",
        ],
      },
      {
        q: "Que retenção usar no pilar terminal?",
        answer: [
          "Se houver retenção distal acessível, um RPI/RPA pode funcionar.",
          "Se a retenção for mesial e a retenção tecidual for grande, grampo combinado com fio.",
          "Apoio mesial para reduzir alavanca.",
          "Verificar reciprocidade e estabilidade.",
        ],
      },
      {
        q: "Onde colocar o retentor indireto?",
        answer: [
          "No primeiro pré-molar do lado oposto, na crista marginal mesial.",
          "Se estiver muito perto do fulcro, considerar canino ou extensão canina.",
          "Precisa de nicho preciso e conector rígido.",
        ],
      },
    ],
    keyLearning:
      "Em um pilar inclinado, planeje juntos o eixo de inserção, o apoio e a restauração.",
    source: "McCracken, caps. 6, 7, 8 e 11",
  },
  {
    id: "caso-classe-iii",
    title: "Classe III intercalar: prótese dentossuportada",
    level: "Intermediário",
    summary: "Espaço intercalar unilateral com dentes hígidos e antagonista natural.",
    scenario:
      "Paciente com ausência de 36 e 37; 35 e 38 presentes e hígidos. Classe III de Kennedy, sem modificações. Boa higiene, sem histórico de periodontite. Antagonistas naturais.",
    archIllustration: {
      arch: "lower",
      missing: ["36", "37"],
      thirdMolar: "38",
      highlight: ["35", "38"],
      caption: "Os dentes 35 e 38, destacados em verde, delimitam o espaço dos dentes 36 e 37.",
    },
    findings: ["Classe III", "Dentossuportada", "Espaço intercalar", "Pilares hígidos"],
    questions: [
      {
        q: "Qual é o tipo de suporte e o que isso muda?",
        answer: [
          "Totalmente dentossuportada.",
          "Não há extremidade livre; a prótese não roda como na Classe I/II.",
          "Retenção indireta não é obrigatória.",
          "A base pode ser metálica, pois não se prevê reembasamento.",
        ],
      },
      {
        q: "Que retentores escolher?",
        answer: [
          "Grampos circunferenciais são uma boa escolha em dentossuportada.",
          "Grampo de barra pode ser usado se a retenção estiver acessível e a estética favorecer.",
          "Apoios nas extremidades do espaço, com nichos bem preparados.",
        ],
      },
      {
        q: "Que conector maior e base usar?",
        answer: [
          "Conector rígido; barra lingual se houver espaço, ou cinta/placa conforme o arco.",
          "Base metálica é possível e vantajosa em precisão.",
          "Se houver risco de cárie ou necessidade futura de reembasamento, resina pode ser considerada.",
        ],
      },
      {
        q: "Quais cuidados estéticos e oclusais?",
        answer: [
          "Localizar grampos de forma discreta, respeitando retenção.",
          "Contatos bilaterais e sem interferências.",
          "Avaliar a altura do contorno e possíveis recontornos.",
        ],
      },
    ],
    keyLearning:
      "Classe III é mecanicamente mais simples, mas ainda exige preparo, retenção e oclusão bem feitos. Não é 'caso fácil' por definição.",
    source: "McCracken, caps. 3 e 10",
  },
  {
    id: "caso-classe-iv",
    title: "Classe IV anterior: estética manda",
    level: "Avançado",
    summary: "Espaço anterior amplo, paciente exigente com aparência e fala.",
    scenario:
      "Paciente de 42 anos, ausência de 11, 21, 12 e 22. Dentes posteriores presentes. Sorriso amplo, linha do lábio alta, muita preocupação estética. Não quer implantes no momento.",
    archIllustration: {
      arch: "upper",
      missing: ["11", "12", "21", "22"],
      caption: "A faixa anterior corresponde aos quatro incisivos ausentes e atravessa a linha média.",
    },
    findings: ["Classe IV", "Espaço anterior", "Alta exigência estética", "Dentes posteriores presentes"],
    questions: [
      {
        q: "Quais são os desafios principais?",
        answer: [
          "Estética, fala e suporte labial.",
          "Eixo de inserção que permita dentes artificiais bem posicionados.",
          "Retenção sem exibir metal.",
          "Controle de forças em espaço amplo.",
        ],
      },
      {
        q: "Como escolher o eixo de inserção?",
        answer: [
          "Considerar a junção dente natural/dente artificial e a posição dos incisivos.",
          "Um eixo muito inclinado pode exigir contornos artificiais e comprometer a estética.",
          "Avaliar planos-guia, retenção e interferências.",
          "Se necessário, planejar coroas ou recontornos.",
        ],
      },
      {
        q: "Que retentores podem ser usados?",
        answer: [
          "Grampos de barra ou fio para menor exibição de metal.",
          "Encaixes podem ser opção, mas exigem preparo e custo.",
          "Grampo circunferencial em dentes anteriores pode ser esteticamente ruim.",
          "A retenção deve ser suficiente, não máxima.",
        ],
      },
      {
        q: "Que alternativas devem ser discutidas?",
        answer: [
          "Implantes ou prótese fixa podem ser melhores para estética e preservação.",
          "A PPR é uma opção, mas o paciente precisa conhecer limites.",
          "Planejar fala, prova estética e ajustes.",
        ],
      },
    ],
    keyLearning:
      "Em Classe IV, a estética pode determinar o eixo, mas não pode sacrificar suporte, retenção e saúde. Discuta alternativas com o paciente.",
    source: "McCracken, caps. 10 e 11",
  },
  {
    id: "caso-torus",
    title: "Classe I superior com tórus palatino",
    level: "Intermediário",
    summary: "Necessidade de cobertura palatina, mas tórus inoperável limita o desenho.",
    scenario:
      "Paciente com ausência bilateral de molares superiores, caninos e pré-molares presentes. Tórus palatino amplo, que se estende posteriormente e é assintomático. A paciente não quer cirurgia.",
    archIllustration: {
      arch: "upper",
      missing: ["16", "17", "26", "27"],
      torus: true,
      schematic: true,
      caption: "A elevação central representa o tórus palatino. As duas áreas posteriores mostram a perda bilateral de molares.",
    },
    findings: ["Classe I superior", "Tórus palatino", "Sem cirurgia", "Necessidade de suporte"],
    questions: [
      {
        q: "Por que a cobertura palatina seria útil?",
        answer: [
          "Aumenta área de suporte e retenção secundária.",
          "Ajuda na estabilidade e distribuição de forças.",
          "Em Classe I, pode reduzir a necessidade de retenção indireta, mas não a elimina automaticamente.",
        ],
      },
      {
        q: "Como lidar com o tórus?",
        answer: [
          "Aliviar a área do tórus; não colocar metal sob pressão.",
          "Se o tórus for muito extenso e inoperável, considerar conector em U.",
          "Avaliar a extensão e a localização exata no modelo.",
          "Se a cirurgia for possível, reavaliar o desenho.",
        ],
      },
      {
        q: "Que conector escolher?",
        answer: [
          "Placa palatina com alívio no tórus, se ainda for possível.",
          "Cinta anteroposterior, se o tórus permitir.",
          "Conector em U como alternativa para contornar.",
          "Evitar barra palatina simples; pouca rigidez e cobertura.",
        ],
      },
    ],
    keyLearning:
      "Tórus não é detalhe: muda o conector, o alívio e o conforto. A decisão depende da extensão e da possibilidade de cirurgia.",
    source: "McCracken, cap. 5",
  },
  {
    id: "caso-periodontal",
    title: "Classe I com caninos comprometidos",
    level: "Avançado",
    summary: "Dentes anteriores com perda óssea e mobilidade; a PPR precisa estabilizar sem sobrecarregar.",
    scenario:
      "Paciente de 63 anos, Classe I inferior, caninos com mobilidade leve e perda óssea horizontal. Gengiva inflamada e higiene irregular. A paciente quer uma prótese que 'não balance'.",
    archIllustration: {
      arch: "lower",
      missing: ["36", "37", "46", "47"],
      highlight: ["33", "43"],
      schematic: true,
      caption: "Os caninos verdes são os dentes com mobilidade leve descritos no caso.",
    },
    findings: ["Classe I", "Periodonto comprometido", "Mobilidade leve", "Higiene irregular"],
    questions: [
      {
        q: "Qual é a prioridade antes da prótese?",
        answer: [
          "Controle periodontal e instrução de higiene.",
          "Avaliar prognóstico dos caninos e a necessidade de contenção.",
          "Não iniciar a definitiva com doença ativa.",
        ],
      },
      {
        q: "Que conector pode ajudar?",
        answer: [
          "Placa lingual, que pode conter e estabilizar dentes anteriores.",
          "Precisa de apoios bem definidos; não é retentor indireto sozinha.",
          "A higiene deve ser rigorosa; a cobertura pode aumentar retenção de placa.",
        ],
      },
      {
        q: "Como controlar forças nos pilares?",
        answer: [
          "Distribuir carga, usar base ampla e oclusão harmonizada.",
          "Evitar retenção excessiva e grampos rígidos que gerem torque.",
          "Considerar grampo combinado/fio em pilares frágeis.",
          "Reavaliar periodicamente a mobilidade.",
        ],
      },
      {
        q: "Quando a extração pode ser considerada?",
        answer: [
          "Se o dente tem prognóstico muito ruim e compromete o desenho.",
          "A extração estratégica pode melhorar o suporte e simplificar a prótese.",
          "Decisão deve ser compartilhada e baseada em risco/benefício.",
        ],
      },
    ],
    keyLearning:
      "PPR não trata periodontite. Primeiro controle da doença; depois, desenho que distribua forças e permita higiene.",
    source: "McCracken, caps. 5, 10 e 13",
  },
  {
    id: "caso-assoalho",
    title: "Assoalho bucal alto: barra ou placa?",
    level: "Intermediário",
    summary: "Espaço limitado entre gengiva e assoalho bucal muda a escolha do conector.",
    scenario:
      "Paciente Classe I inferior, com apenas 6 mm entre a margem gengival lingual e o assoalho bucal. Freio lingual alto. Dentes anteriores com gengiva fina.",
    archIllustration: {
      arch: "lower",
      missing: ["36", "37", "46", "47"],
      schematic: true,
      caption: "A arcada inferior tem duas extremidades livres. Os 6 mm são medidos na boca entre a margem gengival lingual e o assoalho.",
    },
    findings: ["Classe I inferior", "Assoalho alto", "Freio lingual alto", "Espaço < 8 mm"],
    questions: [
      {
        q: "Por que a barra lingual é problemática aqui?",
        answer: [
          "Ela precisa de 4 mm de distância da gengiva e 4 mm de altura.",
          "Com 6 mm de espaço, ficaria muito próxima da gengiva ou do assoalho.",
          "O alívio excessivo pode ser desconfortável e reter alimentos.",
        ],
      },
      {
        q: "Qual conector é mais indicado?",
        answer: [
          "Placa lingual, que permite borda mais superior sem irritar.",
          "Barra sublingual pode ser considerada se o freio permitir.",
          "Avaliar higiene e tolerância da língua.",
        ],
      },
      {
        q: "Que cuidados adicionais?",
        answer: [
          "Borda polida e alívio adequado.",
          "Controle de placa na região da placa lingual.",
          "Verificar fala e conforto.",
        ],
      },
    ],
    keyLearning:
      "O assoalho bucal é um limitador anatômico real. Medir e escolher o conector antes de desenhar evita retrabalho.",
    source: "McCracken, cap. 5",
  },
  {
    id: "caso-implante",
    title: "Extremidade livre longa e implante estratégico",
    level: "Avançado",
    summary: "Paciente com rebordo muito reabsorvido e extensão longa; implante pode mudar o desenho.",
    scenario:
      "Paciente Classe I inferior com extensão livre longa, rebordo muito reabsorvido e histórico de prótese instável. Há osso suficiente para um implante em região de molar.",
    archIllustration: {
      arch: "lower",
      missing: ["35", "36", "37", "45", "46", "47"],
      schematic: true,
      caption: "As áreas posteriores alongadas representam o rebordo de extremidade livre antes do planejamento do implante.",
    },
    findings: ["Classe I", "Rebordo reabsorvido", "Extensão longa", "Possibilidade de implante"],
    questions: [
      {
        q: "Como o implante pode ajudar?",
        answer: [
          "Pode servir como apoio, retenção ou ambos.",
          "Reduz a rotação da base e o braço de alavanca.",
          "Transforma parte do suporte mucoso em suporte mais rígido.",
        ],
      },
      {
        q: "O que muda no desenho?",
        answer: [
          "Pode permitir um grampo mais simples ou um encaixe.",
          "Pode reduzir a necessidade de retenção indireta, mas não automaticamente.",
          "A base ainda precisa de extensão e adaptação adequadas.",
          "Planejar a prótese em conjunto com a posição do implante.",
        ],
      },
      {
        q: "Quais cuidados cirúrgicos e protéticos?",
        answer: [
          "Avaliar osso, posição, emergência e higiene.",
          "Evitar sobrecarga e torção no implante.",
          "Definir o tipo de retenção e a manutenção.",
        ],
      },
    ],
    keyLearning:
      "Implante não é só 'fixar a prótese'. É uma ferramenta de desenho que pode reduzir rotação e melhorar suporte quando indicado.",
    source: "McCracken, caps. 4 e 25",
  },
];

window.GLOSSARY = [
  { term: "Apoio", def: "Componente que transmite carga vertical ao dente pilar, direcionando-a pelo longo eixo.", moduleId: "apoios" },
  { term: "Base", def: "Parte da prótese que suporta dentes artificiais e contata o rebordo residual.", moduleId: "bases" },
  { term: "Cantiléver", def: "Viga apoiada em apenas uma extremidade; pode atuar como alavanca e deve ser evitado.", moduleId: "biomecanica" },
  { term: "Classe I de Kennedy", def: "Área desdentada bilateral posterior aos dentes naturais; duas extremidades livres.", moduleId: "kennedy" },
  { term: "Classe II de Kennedy", def: "Área desdentada unilateral posterior aos dentes naturais; uma extremidade livre.", moduleId: "kennedy" },
  { term: "Classe III de Kennedy", def: "Área desdentada unilateral com dentes naturais anterior e posterior; intercalar.", moduleId: "kennedy" },
  { term: "Classe IV de Kennedy", def: "Área desdentada única, anterior, cruzando a linha média.", moduleId: "kennedy" },
  { term: "Conector maior", def: "Componente que une as partes da prótese nos dois lados do arco e distribui forças.", moduleId: "conectores" },
  { term: "Conector menor", def: "Componente que liga apoios, grampos, bases ou retentores indiretos ao conector maior.", moduleId: "conectores" },
  { term: "Dentomucosossuportada", def: "Prótese com suporte misto de dentes e mucosa; típica de extremidade livre.", moduleId: "fundamentos" },
  { term: "Dentossuportada", def: "Prótese com suporte exclusivo dos dentes pilares; típica de Classe III.", moduleId: "fundamentos" },
  { term: "Equador protético", def: "Maior convexidade do dente em relação ao eixo de inserção; separa área retentiva e expulsiva.", moduleId: "delineamento" },
  { term: "Extremidade livre", def: "Área desdentada posterior sem dente natural atrás; base suportada por mucosa.", moduleId: "biomecanica" },
  { term: "Fulcro", def: "Ponto ou eixo em torno do qual a prótese tende a rodar.", moduleId: "biomecanica" },
  { term: "Guia anterior", def: "Contato dos dentes anteriores que orienta os movimentos mandibulares.", moduleId: "bases" },
  { term: "Linha de fulcro", def: "Eixo que passa pelos apoios mais posteriores e orienta a rotação da base.", moduleId: "biomecanica" },
  { term: "Modificação", def: "Área desdentada adicional que não determina a classe; contada pelo número de áreas.", moduleId: "kennedy" },
  { term: "Nicho", def: "Preparo no dente para receber o apoio.", moduleId: "apoios" },
  { term: "Plano-guia", def: "Superfície paralela ao eixo de inserção que guia a prótese e dá reciprocidade.", moduleId: "delineamento" },
  { term: "Reciprocidade", def: "Força oposta rígida que neutraliza a pressão do braço retentivo.", moduleId: "retentores" },
  { term: "Retenção direta", def: "Resistência ao deslocamento vertical da prótese, feita por grampos ou encaixes.", moduleId: "retentores" },
  { term: "Retenção indireta", def: "Resistência à rotação da base de extremidade livre em torno da linha de fulcro.", moduleId: "indiretos" },
  { term: "Retentor indireto", def: "Apoio/conector que resiste à rotação da base, colocado longe da extremidade livre.", moduleId: "indiretos" },
  { term: "RPI", def: "Rest (apoio mesial), Proximal plate (placa proximal) e I-bar (braço em I).", moduleId: "retentores" },
  { term: "RPA", def: "Rest, Proximal plate e Akers; variação do RPI.", moduleId: "retentores" },
  { term: "Suporte", def: "Resistência ao movimento da prótese em direção aos tecidos.", moduleId: "fundamentos" },
  { term: "Estabilidade", def: "Resistência ao deslocamento horizontal da prótese.", moduleId: "fundamentos" },
  { term: "Tórus", def: "Proeminência óssea que pode exigir alívio ou mudança do conector.", moduleId: "conectores" },
  { term: "Modelo alterado", def: "Modelo com a área edêntula recortada e preenchida pelo registro funcional.", moduleId: "moldagem" },
  { term: "Moldagem funcional", def: "Registro do rebordo sob carga, usado em extremidade livre.", moduleId: "moldagem" },
  { term: "Remontagem", def: "Correção da oclusão após processamento, com a prótese no articulador.", moduleId: "confecao" },
  { term: "Pasta indicadora", def: "Material que mostra áreas de pressão da base nos tecidos.", moduleId: "instalacao" },
  { term: "Delineador", def: "Instrumento que mantém uma referência vertical para definir eixo, retenção e paralelismo.", moduleId: "delineamento" },
  { term: "Bloqueio", def: "Preenchimento de reentrâncias para evitar contato indesejado da armação.", moduleId: "delineamento" },
  { term: "Alívio", def: "Espaço criado para proteger tecidos ou permitir resina.", moduleId: "delineamento" },
  { term: "Grampo circunferencial", def: "Grampo que aborda a retenção vindo da oclusal e abraça o dente.", moduleId: "retentores" },
  { term: "Grampo de barra", def: "Grampo que aborda a retenção vindo da cervical; útil em extremidade livre.", moduleId: "retentores" },
  { term: "Grampo combinado", def: "Braço retentivo de fio trefilado com oposição fundida.", moduleId: "retentores" },
  { term: "Apoio estendido", def: "Apoio amplo usado em molar inclinado para direcionar forças.", moduleId: "apoios" },
  { term: "Apoio interno", def: "Apoio em caixa intracoronária; indicado em dentossuportada.", moduleId: "apoios" },
  { term: "Prótese total", def: "Prótese removível que substitui todos os dentes e tecidos de uma arcada edêntula.", moduleId: "pt" },
  { term: "DVO", def: "Dimensão vertical de oclusão; distância entre maxila e mandíbula em oclusão.", moduleId: "pt" },
  { term: "Selamento periférico", def: "Contato da borda da prótese com tecidos que contribui para retenção e estabilidade.", moduleId: "pt" },
  { term: "Oclusão balanceada", def: "Contatos bilaterais e equilibrados nos movimentos, buscada conforme o caso em PT.", moduleId: "pt" },
  { term: "Reabsorção do rebordo", def: "Perda progressiva de osso alveolar após extração, variável entre maxila e mandíbula.", moduleId: "pt" },
];

window.STUDY_PLAN = [
  {
    day: 1,
    title: "Mapa da prova",
    focus: "Fundamentos + classificação",
    tasks: [
      { label: "Ler módulo 01 — Fundamentos", type: "module", id: "fundamentos" },
      { label: "Ler módulo 02 — Kennedy e Applegate", type: "module", id: "kennedy" },
      { label: "Fazer 10 flashcards de classificação", type: "flashcards", id: "kennedy" },
      { label: "Responder 8 questões de fundamentos/classificação", type: "questions", id: "fundamentos" },
    ],
  },
  {
    day: 2,
    title: "Biomecânica",
    focus: "Movimentos, fulcro e alavancas",
    tasks: [
      { label: "Ler módulo 03 — Biomecânica", type: "module", id: "biomecanica" },
      { label: "Desenhar os três movimentos da extremidade livre", type: "manual" },
      { label: "Fazer flashcards de biomecânica", type: "flashcards", id: "biomecanica" },
      { label: "Responder 8 questões de biomecânica", type: "questions", id: "biomecanica" },
    ],
  },
  {
    day: 3,
    title: "Elementos e conectores",
    focus: "Quem faz o quê",
    tasks: [
      { label: "Ler módulo 04 — Elementos", type: "module", id: "elementos" },
      { label: "Ler módulo 05 — Conectores", type: "module", id: "conectores" },
      { label: "Fazer flashcards de conectores", type: "flashcards", id: "conectores" },
      { label: "Responder 10 questões de elementos/conectores", type: "questions", id: "conectores" },
    ],
  },
  {
    day: 4,
    title: "Apoios e grampos",
    focus: "A parte que a prova adora detalhar",
    tasks: [
      { label: "Ler módulo 06 — Nichos e apoios", type: "module", id: "apoios" },
      { label: "Ler módulo 07 — Retentores diretos", type: "module", id: "retentores" },
      { label: "Fazer flashcards de RPI e tipos de grampo", type: "flashcards", id: "retentores" },
      { label: "Responder 10 questões de apoios/grampos", type: "questions", id: "retentores" },
    ],
  },
  {
    day: 5,
    title: "Retenção indireta e planejamento",
    focus: "O coração do caso clínico",
    tasks: [
      { label: "Ler módulo 08 — Retentores indiretos", type: "module", id: "indiretos" },
      { label: "Ler módulo 10 — Planejamento", type: "module", id: "planejamento" },
      { label: "Fazer 2 casos de planejamento (Classe I e III)", type: "planning" },
      { label: "Responder 10 questões de planejamento", type: "questions", id: "planejamento" },
    ],
  },
  {
    day: 6,
    title: "Delineamento, moldagem e confecção",
    focus: "A parte técnica que cai em detalhes",
    tasks: [
      { label: "Ler módulo 11 — Delineamento", type: "module", id: "delineamento" },
      { label: "Ler módulo 12 — Moldagem", type: "module", id: "moldagem" },
      { label: "Ler módulo 13 — Confecção", type: "module", id: "confecao" },
      { label: "Fazer flashcards de números", type: "flashcards", id: "cola" },
    ],
  },
  {
    day: 7,
    title: "Simulado e revisão final",
    focus: "Velocidade e segurança",
    tasks: [
      { label: "Ler módulo 14 — Instalação", type: "module", id: "instalacao" },
      { label: "Ler a Cola de véspera", type: "module", id: "cola" },
      { label: "Fazer o simulado de 20 questões", type: "exam" },
      { label: "Revisar todos os erros do simulado", type: "review" },
    ],
  },
];
