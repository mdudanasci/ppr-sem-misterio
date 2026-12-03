/* Módulos 01–05 — foco PPR */
window.PPR_MODULES = (window.PPR_MODULES || []).concat([
  {
    id: "fundamentos",
    number: "01",
    title: "Fundamentos da PPR",
    subtitle: "O que é, por que existe e como pensar antes de desenhar",
    minutes: 12,
    tags: ["base", "cai muito"],
    source: "McCracken, caps. 1–2",
    overview:
      "A prótese parcial removível (PPR) substitui dentes e tecidos contíguos numa arcada parcialmente desdentada. O fio condutor do tratamento é o suporte: parte da carga vai para os dentes, parte para a mucosa. Entender essa divisão explica praticamente todo o desenho da prótese.",
    objectives: [
      "Diferenciar PPR dentossuportada de dentomucosossuportada.",
      "Reconhecer os objetivos e as limitações do tratamento.",
      "Nomear os componentes e as fases do tratamento.",
    ],
    sections: [
      {
        id: "definicao",
        title: "O que é uma PPR",
        blocks: [
          { type: "diagram", name: "ppr-vs-pt", caption: "A base se adapta ao rebordo. Na parcial, a armação também usa os dentes remanescentes." },
          {
            type: "p",
            text: "É uma prótese removível que repõe dentes e tecidos orais contíguos em uma arcada parcialmente desdentada. Ela é instalada e removida pelo paciente e se apoia em dentes pilares e/ou no rebordo residual.",
          },
          {
            type: "p",
            text: "Diferente da prótese fixa, a PPR não é cimentada: por isso precisa de retenção mecânica (grampos ou encaixes), de estabilidade contra forças horizontais e de um caminho de inserção e remoção bem definido.",
          },
          {
            type: "callout",
            kind: "key",
            title: "A pergunta que organiza tudo",
            text: "De onde vem o suporte desta prótese? Se a resposta é só dos dentes, o desenho é dentossuportado. Se parte vem da mucosa, o desenho é dentomucosossuportado e precisa controlar rotação.",
          },
        ],
      },
      {
        id: "suporte",
        title: "Os dois tipos de suporte",
        blocks: [
          { type: "diagram", name: "support", caption: "Observe onde a carga chega em cada desenho." },
          {
            type: "compare",
            left: {
              title: "Dentossuportada",
              items: [
                "Suporte exclusivo dos dentes pilares, via apoios.",
                "Exemplo clássico: Classe III de Kennedy.",
                "Movimento vertical mínimo; não roda em torno de fulcro.",
                "Pode usar base metálica e retentores mais rígidos.",
              ],
            },
            right: {
              title: "Dentomucosossuportada",
              items: [
                "Suporte misto: dentes + mucosa do rebordo.",
                "Exemplo clássico: Classe I e Classe II (extremidade livre).",
                "A base distal se move sob carga; há rotação.",
                "Exige retenção indireta, moldagem funcional e grampos que acomodem movimento.",
              ],
            },
          },
          {
            type: "p",
            text: "A Classe IV é um caso à parte: há suporte dentário em ambas as extremidades do espaço, mas o espaço único, amplo e anterior costuma exigir atenção estética e controle de forças. Ela não é, por definição, uma extremidade livre.",
          },
          {
            type: "table",
            head: ["Estrutura", "Rigidez", "Deslocamento sob carga", "Consequência"],
            rows: [
              ["Dente + ligamento periodontal", "Alta", "Pequeno, cerca de 0,25 mm", "Suporte previsível e cargas axiais"],
              ["Mucosa + rebordo residual", "Baixa", "Maior, variável", "Necessita área ampla e moldagem funcional"],
            ],
            note: "A diferença de resiliência é a origem biomecânica da rotação da extremidade livre.",
          },
        ],
      },
      {
        id: "objetivos",
        title: "Objetivos do tratamento",
        blocks: [
          {
            type: "ul",
            items: [
              "Restaurar função: mastigação, fala e deglutição dentro do possível.",
              "Restaurar estética e suporte facial, sem prometer o que a prótese não entrega.",
              "Preservar dentes, periodonto e rebordo residual.",
              "Distribuir as forças entre dentes e tecidos, respeitando a tolerância fisiológica.",
              "Ser confortável, higiênica, estável e fácil de remover.",
              "Permitir manutenção, ajustes e futuras modificações.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Na prova",
            text: "Uma PPR não é apenas uma peça que substitui dentes. O objetivo central é reabilitar sem ultrapassar a capacidade de suporte dos dentes e da mucosa. Se a alternativa viola essa capacidade, o desenho precisa mudar.",
          },
        ],
      },
      {
        id: "indicacoes",
        title: "Indicações, limites e contraindicações",
        blocks: [
          {
            type: "p",
            text: "A PPR é indicada quando há espaços protéticos que precisam ser repostos e a prótese fixa ou o implante não são viáveis, suficientes ou desejados. Também serve como transição, condicionamento tecidual, manutenção de espaço e reabilitação de pacientes com limitações econômicas ou anatômicas.",
          },
          {
            type: "table",
            head: ["Situação", "O que pesa na decisão"],
            rows: [
              ["Espaço posterior extenso", "Suporte da mucosa, retenção indireta, moldagem funcional"],
              ["Poucos dentes remanescentes", "Valor estratégico de cada pilar; higiene; prognóstico"],
              ["Paciente jovem", "Preservação máxima; evitar desgastes desnecessários"],
              ["Periodonto comprometido", "Contenção, distribuição de cargas, controle de higiene"],
              ["Estética anterior", "Localização de grampos, planos-guia, eixo de inserção"],
              ["Paciente com higiene deficiente", "Risco de cárie e doença periodontal; não é contraindicação absoluta, mas exige plano"],
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Cuidado",
            text: "Contraindicação absoluta raramente existe. O que existe é indicação mal avaliada. Doença periodontal não controlada, cárie ativa, mucosa doente e falta de cooperação precisam ser tratadas ou estabilizadas antes da PPR definitiva.",
          },
        ],
      },
      {
        id: "perda",
        title: "O que a perda dentária provoca",
        blocks: [
          {
            type: "ul",
            items: [
              "Migração e inclinação dos dentes adjacentes para o espaço.",
              "Extrusão do antagonista.",
              "Alteração dos contatos oclusais e possível perda de dimensão vertical.",
              "Reabsorção do rebordo residual, progressiva e variável.",
              "Redução da eficiência mastigatória e mudança de hábitos.",
              "Impacto estético, fonético e psicossocial.",
            ],
          },
          {
            type: "p",
            text: "A PPR chega depois que essas alterações já começaram. Parte do planejamento é decidir o que será recuperado com a prótese e o que precisa ser corrigido antes: ortodontia, restaurações, periodontia, cirurgia ou até extrações estratégicas.",
          },
        ],
      },
      {
        id: "fases",
        title: "As seis fases do tratamento",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Diagnóstico", text: "Anamnese, exame clínico, modelos de estudo, radiografias e montagem em articulador quando indicada." },
              { title: "2. Plano de tratamento", text: "Definir pilares, espaços, desenho preliminar, necessidades de preparo e alternativas." },
              { title: "3. Preparo da boca", text: "Cirurgia, periodontia, restaurações, planos-guia, nichos e recontornos." },
              { title: "4. Moldagens e registros", text: "Moldagem final, modelo de trabalho, relações intermaxilares e transferência para o articulador." },
              { title: "5. Confecção", text: "Enceramento, fundição, prova da armação, montagem dos dentes, processamento e acabamento." },
              { title: "6. Instalação e manutenção", text: "Ajuste da base, oclusão, instruções, controles periódicos e reparos/reembasamentos." },
            ],
          },
        ],
      },
      {
        id: "termos",
        title: "Terminologia que a prova cobra",
        blocks: [
          {
            type: "table",
            head: ["Termo", "Definição curta"],
            rows: [
              ["Apoio", "Componente que transmite carga vertical ao dente pilar."],
              ["Nicho", "Preparo no dente para receber o apoio."],
              ["Retentor direto", "Resiste ao deslocamento vertical da prótese; geralmente um grampo ou encaixe."],
              ["Retentor indireto", "Apoio/conector que resiste à rotação da base de extremidade livre."],
              ["Conector maior", "Une as partes da prótese e distribui forças pela arcada."],
              ["Conector menor", "Liga um componente ao conector maior."],
              ["Base", "Suporta os dentes artificiais e contata o rebordo."],
              ["Linha de fulcro", "Eixo em torno do qual a prótese tende a rodar."],
              ["Plano-guia", "Superfície paralela ao eixo de inserção que guia a prótese."],
              ["Equador protético", "Maior convexidade do dente em relação ao eixo de inserção."],
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Pegadinha de nomenclatura",
            text: "Apoio não é sinônimo de grampo. O apoio dá suporte vertical; o grampo dá retenção e estabilidade. Um grampo pode ter apoio, mas os conceitos são diferentes.",
          },
        ],
      },
      {
        id: "erros",
        title: "Erros que derrubam na prova",
        blocks: [
          {
            type: "ul",
            items: [
              "Dizer que toda PPR é dentomucosossuportada. A Classe III é dentossuportada.",
              "Confundir retenção com suporte. Retenção resiste à remoção; suporte resiste à intrusão.",
              "Achar que a base de extremidade livre é suportada pelos dentes. Ela é predominantemente mucossuportada.",
              "Ignorar que a PPR se move e que o desenho precisa controlar esse movimento.",
              "Tratar a classificação como enfeite: ela orienta o desenho e o prognóstico.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "PPR = prótese removível, parcial, que se apoia em dentes e/ou mucosa.",
      "Classe III: dentossuportada. Classes I e II: dentomucosossuportadas.",
      "Suporte, retenção, estabilidade e reciprocidade são funções diferentes.",
      "A diferença de resiliência entre dente e mucosa explica a rotação.",
      "Classificar é o primeiro passo para desenhar.",
    ],
    pitfalls: [
      "Não confunda a classificação da arcada com a classificação da prótese: falamos de PPR Classe II, mas a classificação é da arcada.",
      "A presença de um dente não significa que ele possa ser pilar.",
    ],
    mnemonics: [
      "SER: Suporte, Estabilidade, Retenção — as três perguntas de qualquer PPR.",
      "Dente é rígido; mucosa é resiliente. Onde há mucosa no suporte, há movimento.",
    ],
  },
  {
    id: "kennedy",
    number: "02",
    title: "Kennedy & Applegate",
    subtitle: "Classificar sem errar — e usar a classificação a favor do desenho",
    minutes: 14,
    tags: ["cai muito", "decoreba com lógica"],
    source: "McCracken, cap. 3",
    overview:
      "Kennedy divide as arcadas parcialmente desdentadas em quatro classes, de acordo com a posição da área desdentada mais posterior. As oito regras de Applegate resolvem os casos duvidosos. A classificação não é decoreba: ela antecipa o tipo de suporte e o desenho.",
    objectives: [
      "Classificar qualquer arcada em Kennedy com modificações.",
      "Aplicar as oito regras de Applegate.",
      "Relacionar classe, suporte e estratégia de desenho.",
    ],
    sections: [
      {
        id: "porque",
        title: "Por que classificar",
        blocks: [
          {
            type: "p",
            text: "A classificação permite visualizar rapidamente a arcada, comunicar o caso e prever o tipo de suporte. Kennedy é o método mais aceito porque separa, de forma imediata, as próteses dentossuportadas das dentomucosossuportadas.",
          },
          {
            type: "ul",
            items: [
              "Classe I e Classe II têm extremidade livre: suporte mucoso e rotação.",
              "Classe III é intercalar e dentossuportada.",
              "Classe IV é anterior, única e cruza a linha média.",
            ],
          },
        ],
      },
      {
        id: "classes",
        title: "As quatro classes",
        blocks: [
          { type: "diagram", name: "kennedy", caption: "Vista oclusal da maxila. As falhas aparecem em terracota e o tracejado marca a linha média." },
          {
            type: "table",
            head: ["Classe", "Área desdentada", "Suporte principal", "Marca clínica"],
            rows: [
              ["I", "Bilateral, posterior aos dentes naturais", "Dentes + mucosa", "Duas extremidades livres"],
              ["II", "Unilateral, posterior aos dentes naturais", "Dentes + mucosa", "Uma extremidade livre"],
              ["III", "Unilateral, com dentes posteriores e anteriores à falha", "Dentes", "Espaço intercalar"],
              ["IV", "Única, anterior, cruzando a linha média", "Dentes", "Espaço anterior amplo"],
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "A regra de ouro",
            text: "A área desdentada mais posterior determina a classe. As demais áreas desdentadas são modificações.",
          },
        ],
      },
      {
        id: "modificacoes",
        title: "Modificações",
        blocks: [
          { type: "diagram", name: "modifications", caption: "Conte áreas desdentadas separadas, mesmo quando a quantidade de dentes ausentes é igual." },
          {
            type: "p",
            text: "Modificação é toda área desdentada adicional que não determina a classe. Ela é contada pelo número de áreas, não pela extensão. Um espaço pequeno e um espaço enorme contam igual: uma modificação.",
          },
          {
            type: "ul",
            items: [
              "Classe I, modificação 1: duas extremidades livres + uma área intercalar adicional.",
              "Classe II, modificação 2: uma extremidade livre + duas áreas adicionais.",
              "Classe III, modificação 1: espaço intercalar principal + uma área adicional.",
              "Classe IV não tem modificações: qualquer área posterior adicional passa a determinar a classificação (Regra 5).",
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Pegadinha clássica",
            text: "Classe IV com um molar perdido depois: a área posterior passa a determinar a classe. Se a área mais posterior é unilateral, deixa de ser Classe IV.",
          },
        ],
      },
      {
        id: "applegate",
        title: "As oito regras de Applegate",
        blocks: [
          {
            type: "table",
            head: ["Regra", "Conteúdo", "Exemplo rápido"],
            rows: [
              ["1", "Classifique após extrações que possam mudar a classificação.", "Se o dente será extraído, classifique a boca depois."],
              ["2", "Terceiro molar ausente e não substituído não entra na classificação.", "Ausência de 38 sem plano de repor: ignore."],
              ["3", "Terceiro molar presente e usado como pilar entra na classificação.", "Se 38 será pilar, ele conta."],
              ["4", "Segundo molar ausente e não substituído não entra.", "Se não será reposto nem usado, ignore."],
              ["5", "A área desdentada mais posterior determina a classe.", "Sempre olhe para trás primeiro."],
              ["6", "As demais áreas são modificações, designadas pelo número.", "Duas áreas adicionais = modificação 2."],
              ["7", "A extensão da modificação não importa; só o número de áreas.", "Um dente ou cinco dentes: mesma contagem."],
              ["8", "Classe IV não admite modificações.", "Área posterior adicional muda a classe."],
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Como a prova cobra",
            text: "Geralmente aparece uma arcada descrita em texto ou figura, com dentes ausentes, e pede a classificação correta. Marque primeiro a área mais posterior, depois conte as demais áreas.",
          },
        ],
      },
      {
        id: "passos",
        title: "Como classificar em 5 passos",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Desenhe a arcada", text: "Anote os dentes presentes e ausentes, incluindo os terceiros molares e os que serão extraídos." },
              { title: "2. Elimine o que não conta", text: "Aplique as regras 2, 3 e 4: terceiro molar e segundo molar não substituídos podem sair da conta." },
              { title: "3. Olhe a área mais posterior", text: "Ela define a classe: bilateral (I), unilateral posterior (II), intercalar (III) ou anterior cruzando a linha média (IV)." },
              { title: "4. Conte as áreas restantes", text: "Cada área desdentada adicional é uma modificação. Conte áreas, não dentes." },
              { title: "5. Confira a Regra 8", text: "Se a classe seria IV e existe área posterior, reclassifique pela área posterior." },
            ],
          },
        ],
      },
      {
        id: "treino",
        title: "Treino rápido de classificação",
        blocks: [
          {
            type: "table",
            head: ["Arcada", "Classificação", "Por quê"],
            rows: [
              ["Ausência de 36, 37, 46 e 47", "Classe I", "Duas extremidades livres posteriores."],
              ["Ausência de 46 e 47, dentes anteriores presentes", "Classe II", "Uma extremidade livre unilateral."],
              ["Ausência de 36, com 37 presente", "Classe III", "Espaço intercalar unilateral."],
              ["Ausência de 11, 21, 12 e 22", "Classe IV", "Espaço anterior único cruzando a linha média."],
              ["Classe II + ausência de 36", "Classe II, modificação 1", "A área posterior (46-47) manda; 36 é modificação."],
              ["Classe I + ausência de 35", "Classe I, modificação 1", "Extremidades livres + uma área adicional."],
            ],
          },
        ],
      },
      {
        id: "outras",
        title: "Outras classificações (para reconhecer)",
        blocks: [
          {
            type: "p",
            text: "Cummer, Bailyn, Beckett, Godfrey, Swenson, Friedman, Wilson, Skinner, Applegate e Avant já propuseram classificações. McCracken adota Kennedy por sua comunicação simples e relação direta com o desenho. Também existe a classificação de McGarry, baseada em complexidade diagnóstica, mas ela não substitui Kennedy na prova clássica.",
          },
          {
            type: "callout",
            kind: "trap",
            title: "Não invente modificação em Classe IV",
            text: "Esse é um dos erros mais comuns. A Classe IV é a única que não recebe modificações.",
          },
        ],
      },
    ],
    keyPoints: [
      "Classe I: bilateral posterior sem dentes atrás. Classe II: unilateral posterior sem dentes atrás.",
      "Classe III: intercalar unilateral, com dentes dos dois lados. Classe IV: anterior, única, cruzando a linha média.",
      "A área mais posterior manda; as outras são modificações.",
      "Modificação conta áreas, não dentes.",
      "Classe IV não tem modificação.",
      "Terceiro molar e segundo molar não substituídos geralmente não contam.",
    ],
    pitfalls: [
      "Classificar pela área maior em vez da mais posterior.",
      "Contar dentes ausentes em vez de áreas desdentadas.",
      "Esquecer que uma extração planejada pode mudar a classe.",
      "Dizer Classe IV modificação 1.",
    ],
    mnemonics: [
      "I = duas pontas livres; II = uma ponta livre; III = ilha entre dentes; IV = frente inteira.",
      "Olhe para trás: a área mais posterior decide.",
    ],
  },
  {
    id: "biomecanica",
    number: "03",
    title: "Biomecânica da PPR",
    subtitle: "Por que a prótese roda, alavanca e machuca — e como o desenho controla isso",
    minutes: 18,
    tags: ["foco", "cai muito", "raciocínio"],
    source: "McCracken, cap. 4",
    overview:
      "A PPR não é rígida aos dentes. Sob carga, ela pode girar em três eixos, e a extensão livre é o cenário mais crítico. O desenho existe para manter o movimento dentro da tolerância fisiológica dos dentes e da mucosa.",
    objectives: [
      "Explicar a diferença de suporte entre dente e mucosa.",
      "Descrever os três movimentos da extremidade livre e a linha de fulcro.",
      "Justificar apoio mesial, RPI/RPA, retentor indireto e estabilidade cruzada.",
    ],
    sections: [
      {
        id: "tensao",
        title: "Tensão, carga e tolerância",
        blocks: [
          { type: "diagram", name: "pressure", caption: "Mesma carga, duas áreas de contato. O trecho em rosa escuro destaca onde a pressão se concentra." },
          {
            type: "p",
            text: "Toda carga oclusal gera tensão nos dentes e nos tecidos. Se a tensão ultrapassa a tolerância fisiológica, aparecem reabsorção, inflamação, mobilidade e desconforto. O objetivo biomecânico é distribuir e direcionar as forças para que isso não aconteça.",
          },
          {
            type: "ul",
            items: [
              "Dentes toleram melhor forças axiais do que forças horizontais ou de torque.",
              "A mucosa tolera melhor pressão distribuída em área ampla do que pressão concentrada.",
              "Quanto maior o braço de alavanca, maior o efeito da força.",
              "A duração, a frequência e a magnitude da carga importam.",
            ],
          },
        ],
      },
      {
        id: "suporte",
        title: "Dente x mucosa: a origem do problema",
        blocks: [
          { type: "diagram", name: "support", caption: "O desenho exagera o deslocamento da mucosa para tornar a diferença de suporte visível." },
          {
            type: "table",
            head: ["Característica", "Dente pilar", "Mucosa/rebordo"],
            rows: [
              ["Suporte", "Osso alveolar via ligamento periodontal", "Tecido fibroso e osso residual"],
              ["Resiliência", "Baixa", "Alta e variável"],
              ["Deslocamento", "Pequeno e previsível", "Maior e dependente da área, espessura e carga"],
              ["Recuperação", "Elástica e rápida", "Pode ser incompleta e progressiva"],
              ["Efeito da carga concentrada", "Reabsorção óssea e mobilidade", "Inflamação, reabsorção e desconforto"],
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Conceito-chave",
            text: "A prótese de extremidade livre tem dois suportes com comportamentos diferentes. A base afunda na mucosa enquanto o dente quase não cede. Isso cria rotação em torno do apoio mais posterior.",
          },
          {
            type: "p",
            text: "A literatura clássica compara cerca de 0,25 mm de deslocamento do ligamento periodontal com valores maiores da mucosa sob carga. Mais importante do que decorar o número é entender a assimetria: a mucosa cede muito mais.",
          },
        ],
      },
      {
        id: "movimentos",
        title: "Os três movimentos da extremidade livre",
        blocks: [
          { type: "diagram", name: "movements", caption: "Cada quadro isola um movimento. O traço branco indica a posição de referência e o ponto verde marca o eixo visto em corte ou de cima." },
          {
            type: "table",
            head: ["Movimento", "Eixo", "O que causa", "Como controlar"],
            rows: [
              ["Rotação vertical", "Linha de fulcro pelos apoios mais posteriores", "Base afunda ou sobe", "Apoios, retentores, retenção indireta, moldagem funcional"],
              ["Rotação longitudinal", "Eixo ao longo da crista do rebordo", "Base gira para o lado", "Rigidez do conector maior e menor; base bem adaptada"],
              ["Rotação horizontal", "Eixo vertical próximo ao centro do arco", "Prótese desliza no plano horizontal", "Braços de reciprocidade, planos-guia, conectores rígidos"],
            ],
          },
          {
            type: "p",
            text: "Os movimentos não acontecem isoladamente. A prótese pode rodar nos três planos ao mesmo tempo. Por isso, um único componente não resolve tudo: o desenho é um sistema.",
          },
        ],
      },
      {
        id: "fulcro",
        title: "Linha de fulcro e alavancas",
        blocks: [
          { type: "diagram", name: "fulcrum", caption: "A linha tracejada une os apoios que definem o eixo nos exemplos." },
          {
            type: "ul",
            items: [
              "Linha de fulcro: eixo que passa pelos apoios mais posteriores; é em torno dele que a base roda quando se afasta do rebordo.",
              "Classe I: linha de fulcro bilateral, ligando os dois pilares terminais.",
              "Classe II: linha de fulcro diagonal, ligando o pilar da extremidade livre ao pilar mais posterior do lado dentossuportado.",
              "Classe IV: linha de fulcro pelos pilares adjacentes ao espaço anterior.",
            ],
          },
          {
            type: "p",
            text: "A alavanca é uma barra rígida que gira em torno de um fulcro. O braço de potência vai do fulcro à força; o braço de resistência vai do fulcro à resistência. Quando o braço de potência é maior, a força aplicada ao dente aumenta. O cantiléver é uma viga apoiada em apenas uma extremidade e deve ser evitado.",
          },
          { type: "diagram", name: "lever", caption: "A seta mostra a carga na base posterior. O círculo verde indica a posição do apoio." },
          {
            type: "callout",
            kind: "trap",
            title: "Cantiléver",
            text: "Uma base de extremidade livre ligada rigidamente a um único pilar pode funcionar como alavanca de primeira classe. O movimento da base para baixo tende a levantar o grampo e a inclinar o dente. O apoio mesial e o grampo flexível ajudam a mudar o fulcro e dissipar essa força.",
          },
        ],
      },
      {
        id: "controle",
        title: "Como o desenho controla o movimento",
        blocks: [
          { type: "diagram", name: "indirect", caption: "O apoio anterior fica do lado oposto à base em relação ao fulcro." },
          {
            type: "table",
            head: ["Problema", "Componente/estratégia", "Raciocínio"],
            rows: [
              ["Base afunda na mucosa", "Apoios, base ampla, moldagem funcional", "Distribuir carga e registrar o tecido sob função"],
              ["Base sobe quando o paciente abre", "Retentor indireto", "Resistir à rotação em torno do fulcro"],
              ["Dente inclina com o grampo", "Apoio mesial, RPI/RPA, grampo de fio", "Mudar o fulcro e permitir flexão"],
              ["Prótese desliza lateralmente", "Braços de reciprocidade, planos-guia, conector rígido", "Estabilidade cruzada"],
              ["Conector flexiona", "Conector maior rígido", "Distribuir forças sem torção"],
              ["Força concentrada em um dente", "Mais pilares, contenção, distribuição", "Reduzir carga por unidade de área"],
            ],
          },
        ],
      },
      {
        id: "rpi",
        title: "RPI, RPA e apoio mesial",
        blocks: [
          {
            type: "p",
            text: "O conceito RPI (Rest, Proximal plate, I-bar) é um desenho de grampo para extremidade livre. Ele usa apoio mesial, placa proximal e braço em I. O apoio mesial desloca o fulcro para frente e o braço em I, no terço cervical, permite que a prótese se mova sem transmitir tanta força de torção ao pilar.",
          },
          { type: "diagram", name: "rpi", caption: "RPI: apoio mesial, placa proximal e braço em I." },
          {
            type: "ul",
            items: [
              "Apoio mesial: recebe carga vertical e muda a posição do fulcro.",
              "Placa proximal: contata o plano-guia e ajuda na reciprocidade e estabilidade.",
              "Braço em I: retenção de 0,25 mm no terço cervical; a ponta deve ficar a cerca de 4 mm da gengiva.",
              "RPA é uma variação com grampo de Akers em vez do braço em I.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Na prova",
            text: "Se a questão fala em extremidade livre, apoio distal e grampo rígido, provavelmente quer que você reconheça o risco de alavanca. A alternativa correta costuma envolver apoio mesial, grampo mais flexível, retentor indireto e moldagem funcional.",
          },
        ],
      },
      {
        id: "im-plantes",
        title: "Implantes como apoio",
        blocks: [
          { type: "diagram", name: "implant", caption: "Corte lateral da extremidade livre com um ponto de suporte adicional." },
          {
            type: "p",
            text: "Um implante pode transformar parte de uma prótese dentomucosossuportada em dentossuportada. Ele reduz ou elimina a rotação da extremidade livre, diminui o braço de alavanca e melhora a estabilidade. É uma ferramenta de desenho, não apenas um substituto de dente.",
          },
          {
            type: "ul",
            items: [
              "Indicado quando o rebordo tem pouco suporte ou a extensão livre é longa.",
              "Pode servir como apoio, retenção ou ambos.",
              "Precisa ser planejado em conjunto com a prótese, não depois.",
            ],
          },
        ],
      },
      {
        id: "resumo",
        title: "Resumo de bolso",
        blocks: [
          {
            type: "ul",
            items: [
              "Dente = suporte estável; mucosa = suporte resiliente.",
              "Extremidade livre = rotação em três eixos.",
              "Fulcro = apoios mais posteriores.",
              "Apoio mesial muda o fulcro e reduz alavanca.",
              "Retentor indireto resiste à rotação que levanta a base.",
              "Conector rígido = estabilidade cruzada.",
              "Moldagem funcional = suporte da mucosa sob carga.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "A diferença de resiliência dente/mucosa é a base da biomecânica da PPR.",
      "A extremidade livre roda em três eixos; a dentossuportada praticamente não roda.",
      "Linha de fulcro passa pelos apoios mais posteriores.",
      "Cantiléver e alavanca de primeira classe devem ser evitados.",
      "Apoio mesial, RPI/RPA, grampo flexível e retentor indireto controlam forças.",
      "Implantes podem melhorar o suporte e reduzir a rotação.",
    ],
    pitfalls: [
      "Achar que o apoio distal é sempre o melhor: em extremidade livre, ele pode aumentar a alavanca.",
      "Confundir retenção indireta com retenção direta.",
      "Esquecer que a base mucossuportada precisa de área ampla e moldagem funcional.",
    ],
    mnemonics: [
      "3 movimentos: sobe/desce, gira para o lado, desliza no plano.",
      "RPI = Rest (mesial), Proximal plate, I-bar.",
    ],
  },
  {
    id: "elementos",
    number: "04",
    title: "Elementos da PPR",
    subtitle: "O mapa completo: quem faz o quê e onde",
    minutes: 12,
    tags: ["foco", "visual", "cai muito"],
    source: "McCracken, 12ª ed., caps. 5–9",
    overview:
      "Toda PPR é um sistema de componentes com funções específicas. Saber nomear, localizar e justificar cada elemento é metade da prova de planejamento.",
    objectives: [
      "Listar os componentes de uma PPR.",
      "Associar cada componente à sua função principal.",
      "Explicar por que retenção, suporte e estabilidade não são a mesma coisa.",
    ],
    sections: [
      {
        id: "mapa",
        title: "O mapa dos componentes",
        blocks: [
          { type: "diagram", name: "components", caption: "Vista oclusal de uma PPR inferior de extremidade livre bilateral." },
          {
            type: "ul",
            items: [
              "Conector maior.",
              "Conectores menores.",
              "Apoios e nichos.",
              "Retentores diretos (grampos ou encaixes).",
              "Componentes de reciprocidade e estabilização.",
              "Retentores indiretos, quando há extremidade livre.",
              "Uma ou mais bases com dentes artificiais.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Não confunda",
            text: "Um grampo é um tipo de retentor direto. No conjunto, a ponta flexível retém, o apoio sustenta e o braço rígido de oposição ajuda a estabilizar a PPR e a neutralizar a força lateral no pilar.",
          },
        ],
      },
      {
        id: "funcoes",
        title: "Retenção, suporte e estabilidade",
        blocks: [
          { type: "diagram", name: "component-functions", caption: "As setas indicam as direções de carga ou movimento que a prótese precisa controlar." },
          {
            type: "table",
            head: ["Princípio", "Movimento que controla", "Onde atua"],
            rows: [
              ["Retenção", "A PPR se desprende ou a base se levanta do rebordo.", "Braço retentivo ou encaixe contra a remoção. Retentor indireto contra o levantamento da base de extremidade livre por rotação."],
              ["Suporte", "A PPR afunda em direção aos tecidos sob a carga mastigatória.", "Apoios nos dentes pilares. Na extremidade livre, a base também transmite parte da carga à mucosa do rebordo."],
              ["Estabilidade", "A PPR desliza de lado ou bascula durante a função.", "Braços rígidos de oposição, placas proximais em contato com planos-guia, conector maior rígido e adaptação da base."],
            ],
          },
          {
            type: "p",
            text: "A reciprocidade neutraliza a força lateral que a ponta retentiva exerce sobre o pilar ao passar pelo equador protético. A conexão rígida mantém os componentes unidos para que trabalhem em conjunto.",
          },
        ],
      },
      {
        id: "tabela",
        title: "Componente por componente",
        blocks: [
          {
            type: "table",
            head: ["Componente", "Princípio em que mais atua", "Como atua"],
            rows: [
              ["Braço retentivo do grampo ou encaixe", "Retenção direta", "A ponta flexível do grampo ocupa uma área retentiva do pilar e resiste à saída da PPR pela via de remoção. O encaixe oferece retenção pelo acoplamento de suas partes."],
              ["Retentor indireto", "Retenção indireta", "Um apoio auxiliar ligado rigidamente à armação, posicionado à frente da linha de fulcro, limita a rotação que levanta a base de extremidade livre. A eficácia aumenta com a distância perpendicular à linha de fulcro."],
              ["Apoio no nicho", "Suporte dentário", "O apoio se assenta no nicho e transmite a carga ao pilar, de preferência ao longo do eixo do dente. No nicho oclusal convencional, a base do triângulo tem pelo menos 2,5 mm e a redução da crista é de cerca de 1,5 mm."],
              ["Base da prótese", "Suporte mucoso e estabilidade", "Sustenta os dentes artificiais. Na extremidade livre, a base bem adaptada e estendida dentro dos limites fisiológicos distribui a carga sobre o rebordo. A adaptação também ajuda a limitar deslocamentos laterais."],
              ["Braço de oposição (recíproco)", "Estabilidade e reciprocidade", "O braço rígido ajuda a conter deslocamentos laterais da PPR e neutraliza a força que a ponta retentiva exerce sobre o pilar durante a inserção e a remoção."],
              ["Placa proximal em contato com o plano-guia", "Estabilidade e guia de inserção", "O contato orienta a trajetória de inserção e remoção e limita deslocamentos laterais."],
              ["Conector maior", "Estabilidade entre os lados da arcada", "Sua rigidez une os lados da PPR e distribui forças. Na maxila, os desenhos que recobrem áreas adequadas do palato também podem contribuir para o suporte."],
              ["Conector menor", "Transmissão de forças", "Liga apoios, retentores e bases ao conector maior. Sua rigidez permite que o suporte, a retenção e a estabilidade obtidos nesses componentes atuem sobre o conjunto."],
              ["Dentes artificiais", "Função mastigatória", "Recebem a carga da mastigação e a transmitem à base. A disposição dos contatos oclusais influencia a estabilidade da PPR."],
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Exemplo em uma Classe I de Kennedy",
            text: "Ao mastigar, os apoios nos pilares e as bases sobre os rebordos limitam o afundamento. Se um alimento pegajoso tentar levantar uma base, os retentores diretos resistem à saída da PPR e o retentor indireto limita a rotação da base. Durante os movimentos laterais, os braços rígidos, as placas proximais e o conector maior ajudam a manter o conjunto estável.",
          },
        ],
      },
      {
        id: "essencial",
        title: "O que é essencial em cada tipo",
        blocks: [
          {
            type: "compare",
            left: {
              title: "Dentossuportada (Classe III)",
              items: [
                "Apoios em cada extremidade do espaço.",
                "Retentores diretos nos pilares.",
                "Conector rígido.",
                "Base metálica ou resina.",
                "Retenção indireta não é obrigatória.",
              ],
            },
            right: {
              title: "Extremidade livre (Classe I/II)",
              items: [
                "Apoios, retenção direta e retenção indireta.",
                "Base ampla e moldagem funcional.",
                "Grampo que acomode movimento (RPI/RPA/combinado).",
                "Conector rígido para estabilidade cruzada.",
                "Controle rigoroso da oclusão.",
              ],
            },
          },
        ],
      },
      {
        id: "nomenclatura",
        title: "Erros de nomenclatura",
        blocks: [
          {
            type: "ul",
            items: [
              "O apoio do grampo dá suporte. Um apoio auxiliar, em posição adequada em relação ao fulcro, atua como retentor indireto da base.",
              "Conector maior não é base. O conector une; a base contata o rebordo.",
              "Na retenção indireta, o apoio auxiliar trabalha com o conector rígido para limitar a rotação que levanta a base.",
              "Plano-guia não é nicho. O plano-guia é uma superfície paralela ao eixo; o nicho recebe o apoio.",
              "Reciprocidade não é retenção. É a força oposta que impede o dente de se mover.",
            ],
          },
        ],
      },
      {
        id: "descrever",
        title: "Como descrever uma PPR na prova",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Classe", text: "Classifique a arcada e diga se é dentossuportada ou dentomucosossuportada." },
              { title: "2. Suporte", text: "Onde estão os apoios? Quais dentes pilares?" },
              { title: "3. Conexão", text: "Qual conector maior e por quê? Onde ficam os conectores menores?" },
              { title: "4. Retenção", text: "Que grampos/encaixes? Onde está a retenção? Como é a reciprocidade?" },
              { title: "5. Retenção indireta", text: "Se extremidade livre, qual apoio ou componente resiste à rotação?" },
              { title: "6. Base", text: "Resina ou metal? Extensão? Moldagem?" },
              { title: "7. Oclusão e higiene", text: "Como as forças serão harmonizadas e como o paciente vai limpar?" },
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Sete grupos de componentes: conector maior, menores, apoios, retentores diretos, estabilizadores, retentores indiretos e bases.",
      "Suporte ≠ retenção ≠ estabilidade.",
      "O grampo é um conjunto, não uma peça única.",
      "Extremidade livre exige retenção indireta e desenho que acomode movimento.",
      "Classe III é dentossuportada e dispensa retenção indireta.",
    ],
    pitfalls: [
      "Chamar o braço de oposição de braço retentivo.",
      "Dizer que a base é o conector maior.",
      "Esquecer a reciprocidade ao descrever o grampo.",
    ],
    mnemonics: [
      "S R E C C: Suporte, Retenção, Estabilidade, Reciprocidade, Conexão.",
      "Apoio = AXIAL. Grampo = GRUDAR. Base = BAIXO (rebordo).",
    ],
  },
  {
    id: "conectores",
    number: "05",
    title: "Conectores maiores e menores",
    subtitle: "A escolha que muda a estabilidade, a língua e a higiene",
    minutes: 20,
    tags: ["foco", "muitas opções", "cai muito"],
    source: "McCracken, cap. 5",
    overview:
      "O conector maior é o chassi da prótese: une as partes, distribui forças e fornece estabilidade cruzada. A escolha entre barra lingual, placa lingual, cinta palatina, placa palatina e outras formas depende de anatomia, suporte, conforto e higiene.",
    objectives: [
      "Indicar os principais conectores mandibulares e maxilares.",
      "Aplicar as distâncias de segurança (4 mm e 6 mm).",
      "Diferenciar conector maior de conector menor.",
    ],
    sections: [
      {
        id: "funcoes",
        title: "Funções do conector maior",
        blocks: [
          {
            type: "ul",
            items: [
              "Unir as partes da prótese localizadas nos dois lados da arcada.",
              "Distribuir as forças funcionais para os dentes e tecidos de suporte.",
              "Fornecer estabilidade cruzada no arco.",
              "Minimizar o torque sobre os dentes pilares.",
              "Contribuir para o suporte e a retenção quando em contato íntimo com o palato.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Rigidez é obrigatória",
            text: "Um conector flexível transfere forças de torção aos pilares e ao rebordo. Se precisar de mais rigidez, aumente a secção ou mude o desenho; não desgaste o conector depois de fundido.",
          },
        ],
      },
      {
        id: "regras",
        title: "Regras de localização",
        blocks: [
          { type: "diagram", name: "lingual-spacing", caption: "Corte esquemático da região lingual. As proporções ajudam a localizar as estruturas." },
          {
            type: "table",
            head: ["Regra", "Mandíbula", "Maxila"],
            rows: [
              ["Distância mínima da gengiva", "Borda superior da barra lingual ≥ 4 mm", "Borda do conector palatino ≥ 6 mm"],
              ["Espaço para barra lingual", "≥ 8 mm entre margem gengival e assoalho bucal", "Não se aplica"],
              ["Forma da barra lingual", "Meia pera; borda inferior arredondada", "—"],
              ["Alívio", "Prever alívio sobre tecidos moles e onde o metal cruza a gengiva", "Adaptar ao palato duro e aliviar tórus ou rafe proeminente quando necessário"],
              ["Cruzamento da linha média", "—", "Em ângulo reto, nunca diagonal"],
              ["Tecidos móveis", "Evitar assoalho bucal e freio lingual", "Evitar palato mole"],
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Números que caem",
            text: "Na mandíbula, a barra lingual convencional pede pelo menos 8 mm de espaço funcional. São 4 mm de afastamento da gengiva e 4 mm de altura para a barra. Na maxila, lembre dos 6 mm de afastamento da margem gengival e dos 8 mm de largura da cinta posterior no desenho anteroposterior.",
          },
        ],
      },
      {
        id: "mandibulares",
        title: "Conectores maiores mandibulares",
        blocks: [
          {
            type: "callout",
            kind: "key",
            title: "Comece pelo espaço do lado da língua",
            text: "Com 8 mm ou mais de espaço funcional, pense primeiro na barra lingual. Com menos espaço, avalie a placa lingual. A barra sublingual depende de haver espaço mais abaixo e de os movimentos do freio e do assoalho permitirem.",
          },
          {
            type: "diagram",
            name: "connectors-lower",
            rules: {
              barra_lingual: {
                when: "Há pelo menos 8 mm entre a margem da gengiva e o assoalho bucal em função.",
                caution: "Reserve 4 mm de afastamento da gengiva e cerca de 4 mm de altura para a barra em meia pera.",
              },
              placa_lingual: {
                when: "Falta espaço para a barra lingual ou é útil estabilizar os dentes anteriores.",
                caution: "Planeje apoios e higiene. A retenção indireta vem dos apoios posicionados para resistir à rotação.",
              },
              barra_sublingual: {
                when: "Falta espaço para a barra convencional, mas o assoalho permite acomodar uma barra mais baixa e posterior.",
                caution: "Freio lingual alto, tórus que ocupa esse espaço ou interferência do assoalho em movimento contraindicam o desenho.",
              },
              barra_vestibular: {
                when: "Um tórus lingual volumoso ou dentes muito inclinados para a língua inviabilizam o conector pelo lado interno.",
                caution: "É uma opção excepcional. Confira espaço no vestíbulo e o efeito na estética.",
              },
              barra_dupla: {
                when: "Há espaço para a barra lingual e também se deseja contato estabilizador nos dentes anteriores.",
                caution: "O grampo contínuo superior precisa de apoios nas extremidades. Avalie a limpeza entre as duas barras.",
              },
              grampo_continuo: {
                when: "Uma placa lingual exigiria preencher retenções demais entre dentes anteriores muito desalinhados.",
                caution: "Planeje os apoios nas pontas e avalie se o metal ficará visível em espaços entre os dentes.",
              },
              swing_lock: {
                when: "Faltam pilares importantes ou o contorno dos dentes dificulta o uso de grampos convencionais.",
                caution: "Confira espaço do lado do lábio, higiene e capacidade de abrir e fechar a trava.",
              },
            },
          },
        ],
      },
      {
        id: "maxilares",
        title: "Conectores maiores maxilares",
        blocks: [
          {
            type: "callout",
            kind: "key",
            title: "Comece pelo suporte e pela anatomia do palato",
            text: "Em vãos curtos entre dentes, pense na cinta simples. Para unir os lados com rigidez e manter o centro aberto, compare os desenhos anteroposteriores. Se precisar de mais apoio no palato, pense na placa palatina.",
          },
          {
            type: "diagram",
            name: "connectors-upper",
            rules: {
              barra_palatina_simples: {
                when: "Em casos selecionados, com vãos intercalares curtos e suporte vindo dos dentes.",
                caution: "A barra estreita precisa de espessura para ficar rígida. Cobre pouco palato e pode incomodar a língua.",
              },
              cinta_simples: {
                when: "Há espaços posteriores curtos entre dentes, especialmente em uma Classe III bilateral.",
                caution: "A faixa larga e fina distribui a carga. Extremidades livres longas costumam pedir outro desenho.",
              },
              barra_palatina_ap: {
                when: "É preciso unir os lados com rigidez e limitar a área de palato coberta.",
                caution: "As barras são mais estreitas que as cintas e oferecem menos área de contato com o palato.",
              },
              cinta_ap: {
                when: "Busca-se rigidez e estabilidade cruzada com uma abertura central. Pode servir em Classes II e IV, conforme o caso.",
                caution: "Mantenha as cintas largas e planas. A cinta posterior tem pelo menos 8 mm de largura no desenho ensinado aqui.",
              },
              placa_palatina: {
                when: "É útil ampliar o apoio no palato, por exemplo em uma Classe I superior com rebordo reabsorvido ou poucos dentes remanescentes.",
                caution: "Planeje cobertura ampla no palato duro e avalie alívio onde houver tórus ou rafe proeminente.",
              },
              conector_u: {
                when: "Um tórus palatino extenso e inoperável impede a passagem da faixa posterior de um desenho mais rígido.",
                caution: "A abertura posterior facilita contornar o tórus, mas reduz a rigidez. Reserve para anatomia que limita as outras opções.",
              },
            },
          },
        ],
      },
      {
        id: "escolha",
        title: "Como escolher o conector maior",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Veja o suporte", text: "Extremidade livre pede conector que ajude a estabilidade e, muitas vezes, cobertura palatina ampla." },
              { title: "2. Meça o espaço", text: "Na mandíbula, menos de 8 mm de espaço funcional favorece a placa lingual. A sublingual é uma opção se a forma e os movimentos do assoalho permitirem." },
              { title: "3. Avalie a gengiva", text: "O conector não pode invadir tecido móvel nem irritar a margem gengival." },
              { title: "4. Procure tórus e rafe", text: "Alivie ou mude o desenho. Não force contato." },
              { title: "5. Pense na língua", text: "Volume, bordas e localização influenciam fala e conforto." },
              { title: "6. Pense na higiene", text: "Coberturas amplas exigem limpeza eficiente; o paciente precisa colaborar." },
              { title: "7. Confirme a rigidez", text: "Se o desenho é longo ou fino, aumente a secção ou mude para uma forma mais rígida." },
            ],
          },
        ],
      },
      {
        id: "menores",
        title: "Conectores menores",
        blocks: [
          {
            type: "p",
            text: "Conectores menores ligam componentes ao conector maior. Eles podem unir apoios, grampos, bases de resina e retentores indiretos. Devem ser rígidos, bem adaptados e livres de retenções desnecessárias.",
          },
          {
            type: "diagram",
            name: "minor-connectors",
            caption: "Compare o contato do metal com o dente no plano-guia e a folga sob o metal na passagem sobre a gengiva.",
          },
          {
            type: "callout",
            kind: "exam",
            title: "Linha de término",
            text: "A linha de término é a interface entre a armação metálica e a base de resina. Deve ser nítida, bem adaptada e posicionada de modo a facilitar o acabamento e a higiene.",
          },
        ],
      },
      {
        id: "erros",
        title: "Erros comuns",
        blocks: [
          {
            type: "ul",
            items: [
              "Usar barra lingual sem 4 mm de distância da gengiva.",
              "Indicar placa lingual sem avaliar higiene e suporte periodontal.",
              "Usar cinta palatina simples em extremidade livre.",
              "Comprimir tórus ou rafe palatina proeminente.",
              "Fazer conector muito fino e perder rigidez.",
              "Esquecer que a placa lingual não é retentor indireto por si só.",
            ],
          },
        ],
      },
      {
        id: "flashcards-conectores",
        title: "Flashcards · quando usar cada conector maior",
        blocks: [
          { type: "p", text: "Leia a situação, diga qual conector você escolheria e por quê. Abra o cartão para ver a resposta e o desenho." },
          { type: "connector-flashcards" },
        ],
      },
    ],
    keyPoints: [
      "Conector maior: une, distribui e estabiliza; precisa ser rígido.",
      "Barra lingual: 4 mm da gengiva; placa lingual quando espaço < 8 mm.",
      "Conector palatino: 6 mm da gengiva; avaliar alívio em regiões proeminentes.",
      "A cinta e a barra A-P são desenhos rígidos. A placa palatina amplia o apoio no palato.",
      "U é exceção para tórus inoperável.",
      "Conectores menores ligam componentes e devem ser rígidos e aliviados.",
    ],
    pitfalls: [
      "Achar que toda cobertura palatina é igual: placa, cinta, barra e U têm indicações diferentes.",
      "Não considerar a altura do assoalho bucal.",
      "Confundir conector menor com base de resina.",
    ],
    mnemonics: [
      "Lingual: 4 mm; palatino: 6 mm; cinta posterior: 8 mm.",
      "Barra = espaço; placa = aperto (quando falta espaço).",
    ],
  },
]);
