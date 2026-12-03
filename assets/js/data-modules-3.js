/* Módulos 11–15 — foco PPR */
window.PPR_MODULES = (window.PPR_MODULES || []).concat([
  {
    id: "delineamento",
    number: "11",
    title: "Delineamento e preparo de boca",
    subtitle: "O eixo de inserção decide o que o dente precisa virar",
    minutes: 18,
    tags: ["foco", "confunde", "laboratório"],
    source: "McCracken, caps. 11, 13 e 14",
    overview:
      "O delineador não serve só para desenhar. Ele define o eixo de inserção, mostra onde há retenção, revela interferências e orienta o preparo dos dentes. Delinear é planejar em três dimensões.",
    objectives: [
      "Explicar as finalidades do delineador.",
      "Determinar o eixo de inserção considerando quatro fatores.",
      "Sequenciar o preparo de boca.",
    ],
    sections: [
      {
        id: "delineador",
        title: "Delineador: o que é e para que serve",
        blocks: [
          { type: "diagram", name: "survey", caption: "O delineador ajuda a relacionar o contorno da coroa à direção de inserção." },
          {
            type: "p",
            text: "O delineador é um instrumento que mantém uma ponta ou lâmina vertical em relação fixa com o modelo. Ele identifica paralelismo, equador protético, áreas retentivas e interferências. Também pode receber peça de mão para fresar planos-guia, nichos internos e padrões de cera.",
          },
          {
            type: "ul",
            items: [
              "Determinar o eixo de inserção e remoção.",
              "Identificar planos-guia e áreas que precisam ser paralelas.",
              "Localizar e medir retenção.",
              "Detectar interferências dentárias e ósseas.",
              "Planejar estética e posição dos grampos.",
              "Planejar preparos e bloqueios.",
              "Registrar a posição do modelo para o laboratório.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Conceito de equador protético",
            text: "É a maior convexidade do dente em relação ao eixo de inserção. Acima dele fica a área expulsiva (não retentiva); abaixo, a área retentiva. Mudar a inclinação do modelo muda o equador e, portanto, onde o grampo retém.",
          },
        ],
      },
      {
        id: "eixo",
        title: "Fatores que determinam o eixo",
        blocks: [
          { type: "diagram", name: "guide-plane", caption: "Planos-guia compatíveis orientam o deslocamento da armação." },
          {
            type: "table",
            head: ["Fator", "Pergunta", "Efeito"],
            rows: [
              ["Planos-guia", "As superfícies proximais podem ficar paralelas?", "Guiam a inserção e dão reciprocidade"],
              ["Áreas retentivas", "Onde há retenção suficiente e estética?", "Definem a posição das pontas dos grampos"],
              ["Interferências", "O que impede a entrada da prótese?", "Precisam ser eliminadas, bloqueadas ou contornadas"],
              ["Estética", "O metal ficará visível?", "Pode priorizar um eixo mais vertical ou uma retenção mais distal"],
            ],
          },
          {
            type: "p",
            text: "O eixo ideal é um compromisso. Não existe eixo perfeito para todos os fatores; existe o eixo que melhor satisfaz o caso e que pode ser viabilizado com preparos.",
          },
        ],
      },
      {
        id: "passos",
        title: "Delineamento passo a passo",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Posicione o modelo", text: "Superfícies oclusais aproximadamente paralelas à base do delineador, como ponto de partida." },
              { title: "2. Avalie os planos-guia", text: "Incline o modelo no sentido anteroposterior até que as superfícies proximais dos pilares fiquem o mais paralelas possível." },
              { title: "3. Avalie a retenção", text: "Incline lateralmente até que as áreas retentivas dos pilares principais fiquem equilibradas." },
              { title: "4. Verifique interferências", text: "Observe dentes, rebordo, tórus, freios e tecidos móveis no trajeto de inserção." },
              { title: "5. Considere a estética", text: "Ajuste o eixo para esconder metal e melhorar a posição dos dentes artificiais." },
              { title: "6. Fixe o eixo final", text: "Registre três pontos ou marcas no modelo para reproduzir a posição no modelo de trabalho." },
              { title: "7. Marque o equador", text: "Com ponta de carbono, desenhe a linha equatorial e as áreas de retenção." },
            ],
          },
        ],
      },
      {
        id: "bloqueio",
        title: "Bloqueio e alívio",
        blocks: [
          { type: "diagram", name: "blockout", caption: "A área em verde representa o material de bloqueio ou de alívio." },
          {
            type: "table",
            head: ["Procedimento", "O que faz", "Onde usar"],
            rows: [
              ["Bloqueio paralelo", "Preenche reentrâncias com cera paralela ao eixo", "Áreas que não devem retomar contato com a armação"],
              ["Bloqueio modelado", "Dá forma ao bloqueio para guiar o metal", "Transição entre dente e base, planos-guia"],
              ["Bloqueio arbitrário", "Preenche áreas sem preocupação com paralelismo", "Regiões sem contato crítico"],
              ["Alívio", "Cria espaço para tecido ou resina", "Sob conectores, gengiva, rafe, tórus, malha da base"],
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Alívio demais também erra",
            text: "Alívio excessivo cria espaço onde o tecido pode proliferar e onde restos alimentares se acumulam. O alívio deve ser o mínimo necessário para evitar trauma.",
          },
        ],
      },
      {
        id: "preparo",
        title: "Preparo de boca: a sequência",
        blocks: [
          {
            type: "ol",
            items: [
              "Controle de doença: cárie, periodontal, mucosa.",
              "Cirurgia e extrações estratégicas.",
              "Avaliação oclusal e ajustes necessários.",
              "Recontorno de dentes para planos-guia e retenção.",
              "Preparo de nichos e apoios.",
              "Restaurações definitivas ou provisórias compatíveis.",
              "Moldagem final e confirmação do eixo.",
            ],
          },
          {
            type: "p",
            text: "O preparo das superfícies proximais deve preceder o nicho oclusal. Se o nicho vier antes, a crista marginal pode ficar alta e o assoalho raso, sem correção possível sem aprofundar demais.",
          },
        ],
      },
      {
        id: "recontorno",
        title: "Recontorno e retenção",
        blocks: [
          {
            type: "ul",
            items: [
              "Pequenos desgastes de 0,25 a 0,50 mm podem criar uma área retentiva mais favorável.",
              "A altura do contorno pode ser ajustada sem expor dentina.",
              "Em dentes com restaurações ou coroas, o contorno pode ser planejado no enceramento.",
              "Coroas metalocerâmicas podem ser fresadas no delineador antes do glaze.",
              "Toda modificação precisa respeitar o esmalte e a estética.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Por que recontornar?",
            text: "Porque o grampo precisa de uma área retentiva acessível e de um plano-guia. Se o dente não oferece isso, o desenho fica ruim ou impossível. Recontornar é melhor do que forçar um grampo inadequado.",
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
              "Delinear só o modelo de diagnóstico e não o de trabalho.",
              "Escolher o eixo sem considerar estética.",
              "Não registrar a posição do modelo.",
              "Preparar nicho antes do plano-guia.",
              "Bloquear retenção que deveria ser usada.",
              "Aliviar excessivamente tecidos que deveriam ter contato.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Delineador define eixo, retenção, planos-guia e interferências.",
      "Quatro fatores: planos-guia, retenção, interferência e estética.",
      "Equador protético muda com o eixo.",
      "Bloqueio e alívio têm funções diferentes.",
      "Preparo proximal antes do nicho oclusal.",
      "Recontorno pode criar retenção e planos-guia.",
    ],
    pitfalls: [
      "Achar que o delineador serve só para desenhar a linha.",
      "Ignorar a estética na escolha do eixo.",
      "Não reproduzir o eixo no modelo de trabalho.",
    ],
    mnemonics: [
      "P R I E: Planos-guia, Retenção, Interferência, Estética.",
      "Primeiro o plano, depois o nicho.",
    ],
  },
  {
    id: "moldagem",
    number: "12",
    title: "Moldagem e modelos",
    subtitle: "Registrar o dente rígido e a mucosa resiliente no mesmo molde",
    minutes: 18,
    tags: ["foco", "confecção", "técnica"],
    source: "McCracken, caps. 15 e 16",
    overview:
      "A moldagem de PPR precisa registrar com precisão dentes, tecidos e limites. Em extremidade livre, a mucosa deve ser registrada em forma funcional, porque ela muda sob carga. Nenhum material isolado resolve os dois problemas.",
    objectives: [
      "Escolher moldeira e material de moldagem.",
      "Diferenciar moldagem anatômica e funcional.",
      "Explicar a técnica do modelo alterado.",
    ],
    sections: [
      {
        id: "objetivos",
        title: "O que a moldagem precisa entregar",
        blocks: [
          {
            type: "ul",
            items: [
              "Forma anatômica precisa dos dentes e tecidos.",
              "Limites vestibulares, linguais e posteriores corretos.",
              "Ausência de distorção ao remover retenções.",
              "Em extremidade livre, registro do tecido sob carga.",
              "Relação fiel entre dentes e rebordo.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Dois requisitos, dois materiais",
            text: "A forma anatômica pede material elástico e preciso. A forma funcional do rebordo pede material que desloque o tecido de forma controlada. Por isso, muitas vezes se usa uma moldagem primária e outra secundária.",
          },
        ],
      },
      {
        id: "materiais",
        title: "Materiais de moldagem",
        blocks: [
          {
            type: "table",
            head: ["Material", "Vantagens", "Limitações", "Uso típico"],
            rows: [
              ["Alginato", "Barato, hidrofílico, fácil", "Baixa estabilidade dimensional; vazar logo", "Modelo de estudo e moldagem preliminar"],
              ["Silicone de adição", "Preciso, estável, boa recuperação", "Hidrofóbico (alguns); custo", "Moldagem final"],
              ["Silicone de condensação", "Bom detalhe, custo intermediário", "Contração; vazar em 1 h", "Moldagem final"],
              ["Poliéter", "Preciso, hidrofílico, bom para rebordo", "Rígido; desconforto; incompatível com silicone", "Moldagem funcional"],
              ["Mercaptana", "Boa resistência ao rasgo", "Odor; instabilidade; tempo longo", "Moldagem secundária"],
              ["Godiva", "Termoplástica, corrige borda", "Distorce se mal manuseada", "Borda de moldeira individual"],
              ["Pasta ZOE", "Rígida, bom registro", "Não moldar borda; distorce", "Moldagem secundária de área edêntula"],
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Alginato",
            text: "Serve para modelo de estudo e moldagem preliminar. Não é o material de escolha para a moldagem final de uma PPR complexa, especialmente com retenções e extremidade livre.",
          },
        ],
      },
      {
        id: "moldeira",
        title: "Moldeira de estoque x individual",
        blocks: [
          { type: "diagram", name: "trays", caption: "Vista oclusal esquemática. As setas comparam o contorno da moldeira e o rebordo." },
          {
            type: "compare",
            left: {
              title: "Estoque",
              items: [
                "Rápida e prática.",
                "Pode servir em dentossuportada simples.",
                "Risco de má adaptação e bordas mal registradas.",
                "Pouco controle da espessura do material.",
              ],
            },
            right: {
              title: "Individual",
              items: [
                "Feita sobre modelo duplicado.",
                "Espaço uniforme de 4 a 5 mm para o material.",
                "Bordas ajustadas aos tecidos.",
                "Melhor para moldagem final e extremidade livre.",
              ],
            },
          },
          {
            type: "p",
            text: "A moldeira individual deve ser rígida, estável e com alívio controlado. Perfurações ajudam a reter o material e a aliviar pressão em áreas críticas.",
          },
        ],
      },
      {
        id: "funcional",
        title: "Moldagem anatômica x funcional",
        blocks: [
          { type: "diagram", name: "functional-impression", caption: "A faixa verde é o material de moldagem. O tracejado indica a referência anatômica." },
          {
            type: "table",
            head: ["Tipo", "O que registra", "Quando usar"],
            rows: [
              ["Anatômica", "Rebordo em repouso", "Dentossuportada; base de modificação"],
              ["Funcional", "Rebordo sob carga", "Extremidade livre; necessidade de suporte mucoso"],
            ],
          },
          {
            type: "p",
            text: "Na extremidade livre, a mucosa cede sob carga. Se o modelo for feito em repouso, a base afunda e perde contato oclusal. A moldagem funcional busca registrar o tecido na posição em que ele realmente suporta a prótese.",
          },
        ],
      },
      {
        id: "alterado",
        title: "Técnica do modelo alterado",
        blocks: [
          { type: "diagram", name: "altered-cast", caption: "O novo registro posterior mantém sua relação com a região dentada preservada." },
          {
            type: "steps",
            items: [
              { title: "1. Moldagem primária", text: "Registra a forma anatômica e permite confeccionar a moldeira individual." },
              { title: "2. Armação e base de registro", text: "A armação é provada; uma base de resina é feita para a área edêntula." },
              { title: "3. Moldagem funcional", text: "Material fluido registra o rebordo sob carga; a base é assentada e o paciente oclui." },
              { title: "4. Modelo alterado", text: "A área edêntula é recortada e preenchida com o novo registro; o restante do modelo é preservado." },
              { title: "5. Nova base", text: "A base definitiva é processada sobre o modelo alterado, mantendo a relação com os dentes." },
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Não confunda",
            text: "Modelo alterado não é apenas reembasar a base. É registrar a relação do rebordo funcional com os dentes e transferir essa relação para o modelo de trabalho.",
          },
        ],
      },
      {
        id: "erros",
        title: "Erros de moldagem",
        blocks: [
          {
            type: "ul",
            items: [
              "Moldar com moldeira mal adaptada.",
              "Mover a moldeira durante a geleificação do alginato.",
              "Vazar o modelo tarde demais.",
              "Não aliviar rafe, tórus ou freios.",
              "Usar material rígido em retenções múltiplas.",
              "Não registrar a borda funcional.",
              "Misturar materiais incompatíveis (poliéter + silicone).",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Moldagem final precisa de precisão e estabilidade.",
      "Alginato é para estudo/preliminar; elastômeros para final.",
      "Moldeira individual controla espessura e bordas.",
      "Extremidade livre pede moldagem funcional.",
      "Modelo alterado registra o rebordo sob carga e preserva a relação com os dentes.",
    ],
    pitfalls: [
      "Achar que a moldagem anatômica basta em Classe I.",
      "Usar moldeira de estoque em qualquer caso.",
      "Não vazar o molde no tempo correto.",
    ],
    mnemonics: [
      "Dente = anatômico. Extremidade livre = funcional.",
      "Modelo alterado: recorta, registra, reembasa a relação.",
    ],
  },
  {
    id: "confecao",
    number: "13",
    title: "Confecção laboratorial",
    subtitle: "Da duplicação à fundição, da montagem dos dentes ao polimento",
    minutes: 16,
    tags: ["confecção", "sequência", "prova"],
    source: "McCracken, cap. 18",
    overview:
      "A confecção de uma PPR combina clínica e laboratório. O dentista precisa conhecer a sequência para desenhar bem, conferir a armação e não aceitar uma peça que não corresponde ao plano.",
    objectives: [
      "Descrever o fluxo laboratorial da PPR.",
      "Avaliar uma armação metálica.",
      "Explicar a importância da remontagem e do ajuste oclusal.",
    ],
    sections: [
      {
        id: "fluxo",
        title: "Visão geral do fluxo",
        blocks: [
          { type: "diagram", name: "fabrication", caption: "Acompanhe a mesma estrutura do padrão em cera à prótese final." },
          {
            type: "steps",
            items: [
              { title: "1. Modelo de trabalho", text: "Vazado da moldagem final; bloqueado e aliviado conforme o eixo." },
              { title: "2. Duplicação", text: "Produz modelo refratário para enceramento e fundição." },
              { title: "3. Enceramento", text: "Conectores, apoios, grampos, malhas e bases são esculpidos ou adaptados." },
              { title: "4. Inclusão e fundição", text: "Condutos, revestimento, eliminação da cera, fundição e acabamento." },
              { title: "5. Prova da armação", text: "Adaptação, assentamento, retenção, estabilidade e oclusão." },
              { title: "6. Registros e montagem", text: "Bases de registro, planos de orientação, articulador e dentes." },
              { title: "7. Processamento", text: "Enceramento final, inclusão, resina, remontagem e polimento." },
            ],
          },
        ],
      },
      {
        id: "duplicacao",
        title: "Duplicação e modelo refratário",
        blocks: [
          {
            type: "p",
            text: "O modelo de trabalho é duplicado para preservar o original e para criar o modelo refratário, que suporta as altas temperaturas da fundição. O bloqueio e o alívio feitos no modelo de trabalho precisam ser reproduzidos na duplicata.",
          },
          {
            type: "ul",
            items: [
              "Materiais de duplicação: coloides e silicones.",
              "O modelo refratário deve reproduzir nichos, planos-guia e alívios.",
              "Ceras de bloqueio não podem amolecer durante a duplicação.",
              "O padrão de cera é construído sobre o refratário, não sobre o modelo de trabalho.",
            ],
          },
        ],
      },
      {
        id: "enceramento",
        title: "Enceramento e fundição",
        blocks: [
          {
            type: "ul",
            items: [
              "Padrões pré-fabricados de plástico ajudam, mas precisam ser adaptados.",
              "O enceramento deve respeitar espessura, contorno e alívio.",
              "Condutos de alimentação são posicionados para evitar porosidade.",
              "Inclusão em revestimento, eliminação da cera e fundição seguem o material escolhido.",
              "Após a fundição, a peça é removida do revestimento, limpa e ajustada ao modelo.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Por que o dentista precisa saber isso?",
            text: "Porque o desenho é uma prescrição. Se a armação volta diferente do planejado, o dentista precisa identificar e recusar. Não é só 'colocar na boca'.",
          },
        ],
      },
      {
        id: "prova",
        title: "Prova da armação: critérios",
        blocks: [
          { type: "diagram", name: "framework", caption: "A armação é avaliada antes do acréscimo da resina e dos dentes artificiais." },
          {
            type: "table",
            head: ["Critério", "O que verificar"],
            rows: [
              ["Assentamento", "Apoios nos nichos, sem interferência"],
              ["Adaptação", "Conectores e malhas sem folga ou pressão"],
              ["Retenção", "Grampos com contato e retenção planejados"],
              ["Estabilidade", "Sem balanço ou rotação indevida"],
              ["Oclusão", "Sem interferência dos componentes metálicos"],
              ["Estética", "Metal na posição planejada"],
              ["Higiene", "Sem áreas de aprisionamento desnecessário"],
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Ajuste excessivo",
            text: "Se a armação exige muito ajuste para assentar, algo está errado. Ajustar demais pode perder contato crítico, reduzir retenção e deixar a prótese instável. Melhor refazer do que mutilar.",
          },
        ],
      },
      {
        id: "montagem",
        title: "Bases de registro, planos e montagem",
        blocks: [
          {
            type: "p",
            text: "Depois da armação, são feitas bases de registro e planos de orientação para estabelecer a dimensão vertical, a relação maxilomandibular e a montagem dos dentes. Em PPR, a oclusão deve harmonizar com os dentes naturais remanescentes.",
          },
          {
            type: "ul",
            items: [
              "Prova dos planos: estabilidade, suporte labial, linha média, exposição incisal.",
              "Montagem dos dentes: estética, fala, oclusão e espaço.",
              "Prova dos dentes: contatos, guias, conforto e aparência.",
              "Processamento: inclusão da base de resina e polimerização.",
              "Remontagem: correção da oclusão após a contração de processamento.",
            ],
          },
        ],
      },
      {
        id: "processamento",
        title: "Processamento e acabamento",
        blocks: [
          {
            type: "ul",
            items: [
              "A base de resina é processada sob pressão e temperatura conforme o material.",
              "A remontagem no articulador corrige discrepâncias oclusais.",
              "O polimento deve preservar contornos e bordas.",
              "A superfície tecidual não deve ser polida com excesso de calor.",
              "A peça final é conferida no modelo e na boca.",
            ],
          },
        ],
      },
      {
        id: "erros",
        title: "Erros de laboratório que aparecem na prova",
        blocks: [
          {
            type: "ul",
            items: [
              "Fundir sem bloquear corretamente o modelo.",
              "Deixar o apoio curto ou fino.",
              "Distorcer o conector maior no acabamento.",
              "Não remontar após o processamento.",
              "Polir a base e perder adaptação.",
              "Não comunicar o desenho na autorização de trabalho.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Fluxo: modelo → duplicação → enceramento → fundição → prova → registros → montagem → processamento → remontagem → polimento.",
      "Modelo refratário recebe o padrão de cera.",
      "A prova da armação avalia assentamento, retenção, estabilidade e oclusão.",
      "Ajuste excessivo é sinal de erro.",
      "Remontagem controla a oclusão após processamento.",
    ],
    pitfalls: [
      "Achar que a armação é só metal e não precisa de prova.",
      "Ignorar a remontagem.",
      "Aceitar peça com contato ou retenção diferentes do planejado.",
    ],
    mnemonics: [
      "D E F P R M P: Duplicar, Encerar, Fundir, Provar, Registrar, Montar, Processar.",
    ],
  },
  {
    id: "instalacao",
    number: "14",
    title: "Instalação, ajuste e manutenção",
    subtitle: "A prótese só começa a funcionar depois que o paciente sai da cadeira",
    minutes: 14,
    tags: ["clínica", "cai", "manutenção"],
    source: "McCracken, caps. 20–22",
    overview:
      "Instalar não é entregar. É ajustar a base, a oclusão e as instruções, e programar o acompanhamento. A maioria dos problemas de PPR aparece nos primeiros dias e pode ser prevenida com ajuste e orientação.",
    objectives: [
      "Conduzir a consulta de instalação.",
      "Ajustar base e oclusão com segurança.",
      "Orientar o paciente e reconhecer complicações comuns.",
    ],
    sections: [
      {
        id: "consulta",
        title: "Sequência da instalação",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Inspeção", text: "Verifique a peça, bordas, superfície tecidual e possíveis irregularidades." },
              { title: "2. Assentamento", text: "Confira apoios, grampos, conectores e adaptação." },
              { title: "3. Ajuste da base", text: "Use pasta indicadora de pressão para aliviar áreas de compressão." },
              { title: "4. Ajuste oclusal", text: "Elimine contatos prematuros e interferências; harmonize com a dentição natural." },
              { title: "5. Instruções", text: "Colocação, remoção, higiene, uso noturno e retorno." },
              { title: "6. Retorno", text: "Reavalie tecidos, oclusão, retenção e adaptação." },
            ],
          },
        ],
      },
      {
        id: "pip",
        title: "Ajuste da base com pasta indicadora",
        blocks: [
          { type: "diagram", name: "pressure-indicator", caption: "Vista da superfície interna que entra em contato com a mucosa." },
          {
            type: "p",
            text: "A pasta indicadora mostra onde a base está comprimindo o tecido. Aplique uma camada fina, assente a prótese com pressão digital e inspecione. As áreas que aparecem através da pasta são as que precisam de alívio.",
          },
          {
            type: "ul",
            items: [
              "Não use pasta espessa: esconde pontos de pressão.",
              "Umedeça a prótese ou use isolante para não grudar.",
              "Alivie pouco e repita; não desgaste demais.",
              "Áreas de suporte primário devem ter contato, não alívio excessivo.",
              "Na mandíbula, atenção à linha milo-hióidea, vertente lingual e trígono retromolar.",
              "Na maxila, atenção às tuberosidades, proeminência do molar e fosseta pterigomaxilar.",
            ],
          },
        ],
      },
      {
        id: "oclusao",
        title: "Ajuste oclusal",
        blocks: [
          { type: "diagram", name: "occlusal-check", caption: "Os pontos azuis representam marcas do papel articular." },
          {
            type: "ul",
            items: [
              "Verifique contatos em máxima intercuspidação.",
              "Elimine interferências nos movimentos excêntricos.",
              "Em extremidade livre, a base se move: interpretar papel de articulação pode ser difícil.",
              "Se necessário, remonte no articulador com registros novos.",
              "Após ajustar, restaure a anatomia oclusal funcional.",
              "Reavalie após o período de adaptação.",
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Ajuste só com papel",
            text: "Contatos fortes podem perfurar o papel e parecer leves; contatos deslizantes podem marcar forte. Use cera indicadora e observe a harmonia dos movimentos, não só as marcas.",
          },
        ],
      },
      {
        id: "instrucoes",
        title: "Instruções ao paciente",
        blocks: [
          {
            type: "ul",
            items: [
              "Colocar e remover com técnica, sem alavancar grampos.",
              "Não ajustar a prótese em casa.",
              "Limpar após as refeições, com escova e produto adequado.",
              "Não usar abrasivos ou água sanitária.",
              "Remover à noite, se indicado, e guardar em recipiente com água ou solução própria.",
              "Retornar para controles mesmo sem sintomas.",
              "Relatar dor, ferida, mobilidade ou dificuldade de mastigar.",
            ],
          },
        ],
      },
      {
        id: "complicacoes",
        title: "Complicações comuns",
        blocks: [
          {
            type: "table",
            head: ["Problema", "Causas prováveis", "Conduta"],
            rows: [
              ["Dor/úlcera", "Pressão excessiva, borda sobreextendida, resíduo", "Ajustar base, aliviar borda, orientar higiene"],
              ["Prótese solta", "Retenção insuficiente, grampo deformado, base desadaptada", "Reavaliar grampo, reembasar, refazer se necessário"],
              ["Dificuldade de remover", "Retenção excessiva, grampo apertado", "Ajustar retenção; não forçar"],
              ["Instabilidade", "Conector flexível, oclusão desequilibrada, base mal adaptada", "Avaliar armação, oclusão e base"],
              ["Acúmulo de alimento", "Espaço sob conector, base subestendida, higiene", "Ajustar desenho, reembasar, orientar"],
              ["Fratura de grampo", "Fadiga, ajuste incorreto, trauma", "Reparo ou substituição do componente"],
              ["Cárie/doença periodontal", "Higiene, cobertura, retenção de placa", "Controle, orientação e tratamento"],
            ],
          },
        ],
      },
      {
        id: "manutencao",
        title: "Manutenção e reparos",
        blocks: [
          {
            type: "ul",
            items: [
              "Consultas periódicas para avaliar tecidos, oclusão, retenção e adaptação.",
              "Reembasamento quando há perda de suporte.",
              "Ajuste oclusal após reembasamento.",
              "Reparo de grampo, apoio ou base quando possível.",
              "Avaliar substituição quando há perda óssea, fraturas repetidas ou desadaptação crônica.",
            ],
          },
        ],
      },
      {
        id: "erros",
        title: "Erros na instalação",
        blocks: [
          {
            type: "ul",
            items: [
              "Entregar sem ajustar a base.",
              "Não conferir a oclusão em movimentos.",
              "Não ensinar a remover a prótese.",
              "Não agendar retorno.",
              "Aliviar demais uma área dolorida sem diagnosticar a causa.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Instalação = assentamento + ajuste da base + ajuste oclusal + instruções + retorno.",
      "Pasta indicadora mostra pressão; alivie pouco e repita.",
      "Em extremidade livre, oclusão pode exigir remontagem.",
      "Oriente higiene, uso e remoção.",
      "Controle periódico evita complicações.",
    ],
    pitfalls: [
      "Achar que dor é sempre 'falta de costume'.",
      "Aliviar bordas sem verificar adaptação.",
      "Não reavaliar a oclusão depois do reembasamento.",
    ],
    mnemonics: [
      "Instalar: Assentar, Aliviar, Ajustar oclusão, Avisar, Acompanhar.",
    ],
  },
  {
    id: "cola",
    number: "15",
    title: "Cola de véspera",
    subtitle: "Números, comparações e frases que salvam a prova",
    minutes: 8,
    tags: ["revisão final", "decoreba", "rápido"],
    source: "Síntese dos caps. 3–18 do McCracken",
    overview:
      "Um resumo de alta densidade para a última revisão. Se você só tem 20 minutos antes da prova, leia esta página, os pontos-chave de cada módulo e faça o simulado.",
    objectives: [
      "Revisar números e indicações rapidamente.",
      "Evitar trocas clássicas de conceito.",
      "Chegar na prova com o mapa mental inteiro.",
    ],
    sections: [
      {
        id: "numeros",
        title: "Números que caem",
        blocks: [
          {
            type: "table",
            head: ["Item", "Número/regra"],
            rows: [
              ["Barra lingual — distância da gengiva", "≥ 4 mm"],
              ["Barra lingual — altura", "≥ 4 mm"],
              ["Espaço para barra lingual", "≥ 8 mm; se menos, placa lingual"],
              ["Conector palatino — distância da gengiva", "≥ 6 mm"],
              ["Cinta palatina posterior — largura", "≥ 8 mm"],
              ["Nicho oclusal — base na crista", "≥ 2,5 mm"],
              ["Nicho oclusal — redução da crista", "~1,5 mm"],
              ["Ângulo apoio/conector menor", "< 90°"],
              ["Retenção do RPI", "0,25 mm"],
              ["I-bar — distância da gengiva", "≥ 4 mm"],
              ["Apoio estendido — largura", "> metade do dente; ~1/3 vestibulolingual"],
              ["Apoio estendido — espessura mínima", "1,0 mm"],
              ["Classe I", "Duas extremidades livres"],
              ["Classe II", "Uma extremidade livre"],
              ["Classe III", "Intercalar unilateral"],
              ["Classe IV", "Anterior, única, cruza a linha média"],
            ],
          },
        ],
      },
      {
        id: "frases",
        title: "Frases que valem pontos",
        blocks: [
          {
            type: "ul",
            items: [
              "Classe III é dentossuportada; Classe I e II são dentomucosossuportadas.",
              "A área desdentada mais posterior determina a classe; as outras são modificações.",
              "Classe IV não tem modificações.",
              "A linha de fulcro passa pelos apoios mais posteriores.",
              "Retentor indireto fica longe e perpendicular à linha de fulcro.",
              "Apoio mesial muda o fulcro e reduz alavanca.",
              "RPI = apoio mesial + placa proximal + I-bar.",
              "Retenção não é atrito; é resistência à deformação.",
              "O grampo precisa abraçar mais de 180°.",
              "Conector maior precisa ser rígido.",
              "Extremidade livre pede moldagem funcional.",
              "Placa lingual não é retentor indireto por si só.",
              "Ajuste excessivo da armação é sinal de erro.",
              "Instalar é ajustar base, oclusão e instruções — não é só entregar.",
            ],
          },
        ],
      },
      {
        id: "comparacoes",
        title: "Comparações rápidas",
        blocks: [
          {
            type: "table",
            head: ["Tema", "Um lado", "Outro lado"],
            rows: [
              ["Suporte", "Dente: rígido", "Mucosa: resiliente"],
              ["Classe III", "Dentossuportada", "Sem rotação de extremidade livre"],
              ["Classe I/II", "Dentomucosossuportada", "Rotação e retenção indireta"],
              ["Base", "Resina: reembasa", "Metal: precisa e estável"],
              ["Grampo", "Circunferencial: dentossuportada", "Barra/RPI: extremidade livre"],
              ["Retenção", "Direta: resiste à remoção", "Indireta: resiste à rotação"],
              ["Moldagem", "Anatômica: repouso", "Funcional: sob carga"],
              ["Apoio", "Oclusal: carga axial", "Incisal: maior alavanca"],
            ],
          },
        ],
      },
      {
        id: "ptppr",
        title: "PPR x Prótese Total",
        blocks: [
          { type: "diagram", name: "ppr-vs-pt", caption: "Compare as regiões da arcada que sustentam cada prótese." },
          {
            type: "table",
            head: ["Critério", "PPR", "PT"],
            rows: [
              ["Suporte", "Dentes + mucosa (ou só dentes)", "Mucosa e osso residual"],
              ["Retenção", "Grampos, encaixes, contatos", "Vedação periférica, adesão, coesão, pressão atmosférica"],
              ["Estabilidade", "Conectores, planos-guia, oclusão", "Oclusão balanceada, base ampla, bordas"],
              ["Moldagem", "Anatomia + funcional em extremidade livre", "Funcional e bordas"],
              ["Oclusão", "Harmonizar com dentes naturais", "Balanceada, conforme o caso"],
              ["Manutenção", "Reembasamento, ajustes, reparos", "Reembasamento, troca de base, controle de reabsorção"],
            ],
          },
        ],
      },
      {
        id: "roteiro",
        title: "Roteiro de última hora",
        blocks: [
          {
            type: "ol",
            items: [
              "Leia a cola e os pontos-chave dos módulos 2, 3, 4, 7, 8 e 10.",
              "Faça 20 flashcards de PPR.",
              "Faça 10 questões de planejamento e 10 de biomecânica.",
              "Leia os casos clínicos e treine justificar em voz alta.",
              "Durma. A prova de amanhã agradece.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Números: 4 mm, 6 mm, 8 mm, 2,5 mm, 1,5 mm, 0,25 mm.",
      "Classes I/II = extremidade livre; III = intercalar; IV = anterior.",
      "RPI, apoio mesial e retenção indireta são o trio da extremidade livre.",
      "Conector rígido, base ampla e oclusão harmônica são sempre a resposta.",
    ],
    pitfalls: [
      "Trocar 4 mm (lingual) por 6 mm (palatino).",
      "Achar que Classe IV pode ter modificação.",
      "Dizer que placa lingual é retentor indireto sem apoio.",
    ],
    mnemonics: [
      "4 lingual, 6 palatino, 8 cinta.",
      "2,5 de base, 1,5 de nicho, 0,25 de retenção.",
    ],
  },
]);
