/* Resumão de Prótese Total — baseado em Telles et al. */
window.PT_SUMMARY = {
  intro:
    "Prótese total é a reabilitação de uma arcada edêntula com uma prótese removível que se apoia na mucosa e no osso residual. O resultado depende de diagnóstico, suporte, retenção, estabilidade, oclusão, estética e manutenção. Este resumão reúne o que mais aparece na prova e nos casos clínicos.",
  sections: [
    {
      id: "pt-diagnostico",
      title: "Diagnóstico e exame do paciente edentado",
      blocks: [
        {
          "type": "summary-image",
          "src": "assets/img/reabsorcao.svg",
          "alt": "Arcos maxilar e mandibular com setas que indicam a direção predominante da reabsorção.",
          "caption": "Compare a redução do rebordo superior com o padrão de reabsorção da mandíbula."
        },
        {
          type: "p",
          text: "O exame começa pela queixa, história médica e expectativas. Depois vêm o exame extraoral, o intraoral, os modelos de estudo e, quando indicado, radiografias. O objetivo é saber se o paciente tolera a prótese, qual suporte existe e quais condições precisam ser tratadas antes.",
        },
        {
          type: "table",
          head: ["O que avaliar", "Por que importa"],
          rows: [
            ["Queixa e expectativa", "Orientam o plano e evitam promessas irreais"],
            ["Saúde geral e medicações", "Xerostomia, diabetes, anticoagulantes e cicatrização"],
            ["DVO, suporte labial e linha do sorriso", "Estética, fala e dimensão vertical"],
            ["Mucosa, rebordo e freios", "Suporte, retenção, áreas de alívio e risco de trauma"],
            ["Saliva", "Influi na retenção e na susceptibilidade a candidíase"],
            ["ATM, musculatura e hábitos", "Podem alterar registros e oclusão"],
            ["Prótese antiga", "Higiene, desgaste, adaptação e referências do paciente"],
          ],
        },
        {
          type: "callout",
          kind: "key",
          title: "Reabsorção do rebordo",
          text: "A maxila reabsorve de fora para dentro e a mandíbula de cima para baixo. A perda é mais rápida no primeiro ano e continua ao longo da vida. Como referência didática, fala-se em 2–4 mm na maxila e 4–6 mm na mandíbula no primeiro ano; depois, cerca de 0,1 mm/ano na maxila e 0,4 mm/ano na mandíbula. São médias, não previsões individuais.",
        },
        {
          type: "callout",
          kind: "trap",
          title: "Pegadinha",
          text: "Prótese total não é só 'fazer a moldagem'. Doença periodontal, cárie, mucosa inflamada, xerostomia e expectativas precisam ser manejadas antes ou junto do tratamento.",
        },
      ],
    },
    {
      id: "pt-anatomia",
      title: "Anatomia protética: onde a prótese se apoia",
      blocks: [
        {
          "type": "diagram",
          "name": "pt-maxilla",
          "caption": "Referências anatômicas em vista oclusal da maxila."
        },
        {
          "type": "diagram",
          "name": "pt-mandible",
          "caption": "Referências anatômicas em vista oclusal da mandíbula."
        },
        {
          type: "table",
          head: ["Arcada", "Estruturas-chave", "Cuidado"],
          rows: [
            ["Maxila", "Rebordo residual, tuberosidades, papila incisiva, rafe palatina, tórus, palato duro e mole", "Aliviar rafe e tórus; selamento posterior sem invadir o palato mole"],
            ["Mandíbula", "Rebordo, linha oblíqua externa, linha milo-hióidea, trígono retromolar, papila piriforme, freio lingual, assoalho bucal", "Bordas funcionais; não invadir tecidos móveis; registrar assoalho e freio"],
          ],
        },
        {
          type: "p",
          text: "A área chapeável deve ser ampla, mas dentro dos limites funcionais. A borda da prótese precisa selar sem ficar sobre músculos em movimento. Em maxila, o selamento posterior fica na transição palato duro/palato mole; em mandíbula, a extensão retromolar e a região lingual exigem moldagem funcional.",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Na prova",
          text: "Suporte, retenção e estabilidade não são sinônimos. Suporte resiste à intrusão; retenção resiste ao deslocamento; estabilidade resiste a forças horizontais e rotacionais.",
        },
      ],
    },
    {
      id: "pt-moldagem",
      title: "Moldagem: anatômica, funcional e bordas",
      blocks: [
        {
          "type": "diagram",
          "name": "trays",
          "caption": "Compare como as duas moldeiras se relacionam com o rebordo."
        },
        {
          type: "p",
          text: "A moldagem inicial com moldeira de estoque serve para o modelo de estudo e para confeccionar a moldeira individual. A moldagem final busca registrar a forma de suporte e os limites funcionais. Em prótese total, a borda é parte da retenção e da estabilidade.",
        },
        {
          type: "table",
          head: ["Material", "Uso típico", "Observação"],
          rows: [
            ["Alginato", "Moldagem inicial e modelo de estudo", "Hidrofílico, baixo custo; vazar logo"],
            ["Silicone de adição", "Moldagem final e bordas", "Preciso e estável; alguns são hidrofóbicos"],
            ["Poliéter", "Moldagem final", "Hidrofílico, rígido; incompatível com silicone"],
            ["Godiva", "Correção de borda", "Plastificar na temperatura correta"],
            ["Pasta ZOE", "Moldagem funcional", "Rígida; aliviar e ventilar para o material escoar"],
            ["Cera de boca", "Moldagem funcional/ Reembasamento", "Flui sob carga; permite recuperação dos tecidos"],
          ],
        },
        {
          type: "steps",
          items: [
            { title: "1. Modelo de estudo", text: "Moldagem inicial, vazamento e análise das áreas de suporte e retenção." },
            { title: "2. Moldeira individual", text: "Confeccionada sobre modelo duplicado, com espaçador e bordas ajustadas." },
            { title: "3. Moldagem de borda", text: "Godiva ou material de borda registra a ação funcional de freios, vestíbulo e assoalho." },
            { title: "4. Moldagem final", text: "Material de precisão registra a superfície de suporte sem compressão excessiva." },
            { title: "5. Modelo de trabalho", text: "Vazar em gesso adequado, recortar e preservar bordas e detalhes." },
          ],
        },
        {
          type: "callout",
          kind: "trap",
          title: "Erros que aparecem",
          text: "Mover a moldeira durante a presa, vazar o molde tarde, sobreextender bordas, deixar bolhas na região de selamento e não aliviar rafe/tórus comprometem a adaptação.",
        },
      ],
    },
    {
      id: "pt-planos",
      title: "Bases de prova, planos de orientação e DVO",
      blocks: [
        {
          "type": "diagram",
          "name": "wax-rims",
          "caption": "O plano de orientação é formado pelo rolete de cera sobre a base de prova."
        },
        {
          "type": "summary-image",
          "src": "assets/img/dvo.svg",
          "alt": "Comparação entre a posição mandibular de repouso e a de oclusão, com o espaço funcional livre.",
          "caption": "O espaço funcional livre corresponde à diferença entre a dimensão vertical de repouso e a de oclusão."
        },
        {
          type: "p",
          text: "As bases de prova precisam ser estáveis, adaptadas e retentivas. Os planos de orientação permitem transferir referências de estética, suporte labial e dimensão vertical para a montagem dos dentes.",
        },
        {
          type: "table",
          head: ["Referência", "Uso clínico"],
          rows: [
            ["Linha média", "Posição dos incisivos centrais"],
            ["Linha do sorriso", "Altura e exposição dos dentes anteriores"],
            ["Suporte labial", "Contorno do lábio e estética"],
            ["Plano de Camper", "Referência aproximada para o plano oclusal"],
            ["DVO", "Relação vertical em oclusão"],
            ["Espaço funcional livre", "Folga entre repouso e oclusão; ajuda a checar DVO"],
            ["Fonética", "Testes com sons e leitura para ajustar posição e volume"],
          ],
        },
        {
          type: "callout",
          kind: "key",
          title: "DVO não é só número",
          text: "A dimensão vertical precisa ser compatível com estética, fala, conforto e saúde dos tecidos. Aumentar ou diminuir demais sobrecarrega ATM, músculos, rebordo e dentes antagonistas.",
        },
      ],
    },
    {
      id: "pt-oclusao",
      title: "Montagem, dentes artificiais e oclusão",
      blocks: [
        {
          "type": "summary-image",
          "src": "assets/img/oclusao.svg",
          "alt": "Três arcadas mostram contatos em um lado, nos dois lados e na região anterior.",
          "caption": "A concentra contatos em um lado. B apresenta contatos bilaterais. C concentra contatos na região anterior."
        },
        {
          type: "p",
          text: "A montagem depende de registros intermaxilares, articulador e seleção dos dentes. A oclusão em prótese total busca contatos bilaterais e equilíbrio nos movimentos, respeitando o esquema oclusal e as condições do paciente.",
        },
        {
          type: "ul",
          items: [
            "Selecionar dentes compatíveis com o tamanho, formato e cor do paciente.",
            "Montar com contatos bilaterais em oclusão e sem interferências excêntricas.",
            "Verificar guias, fala e estética na prova dos dentes.",
            "Ajustar a oclusão após o processamento, com remontagem quando necessário.",
            "Em PT antagonista a dentes naturais, harmonia e distribuição importam mais do que um esquema rígido.",
          ],
        },
        {
          type: "table",
          head: ["PT", "PPR"],
          rows: [
            ["Suporte na mucosa e osso residual", "Suporte em dentes e/ou mucosa"],
            ["Retenção por vedação, adesão, coesão e pressão atmosférica", "Retenção por grampos, encaixes e contatos"],
            ["Oclusão balanceada conforme o caso", "Harmonizada com dentição natural"],
            ["Controle de reabsorção e reembasamento", "Controle de pilares, cáries e periodonto"],
          ],
        },
      ],
    },
    {
      id: "pt-confeccao",
      title: "Confecção e processamento",
      blocks: [
        {
          "type": "summary-image",
          "src": "assets/img/fluxo.svg",
          "alt": "Linha do tempo em seis etapas para a confecção de prótese total com moldeira individual.",
          "caption": "O fluxo passa por moldagem anatômica, moldagem funcional, base de prova, ajuste dos planos, prova dos dentes e prótese final."
        },
        {
          type: "steps",
          items: [
            { title: "1. Prova dos planos", text: "Estabilidade, DVO, estética e referências." },
            { title: "2. Montagem dos dentes", text: "Seleção, posicionamento e oclusão." },
            { title: "3. Prova estética/funcional", text: "Aprovação do paciente e ajustes antes de processar." },
            { title: "4. Inclusão e acrilização", text: "Processamento da resina conforme o material." },
            { title: "5. Remontagem", text: "Correção das alterações oclusais do processamento." },
            { title: "6. Acabamento e polimento", text: "Bordas, contornos e superfície tecidual." },
          ],
        },
        {
          type: "p",
          text: "Prótese imediata é aquela instalada logo após extrações. Exige planejamento cirúrgico, montagem prévia, reembasamento e acompanhamento, pois o rebordo vai mudar.",
        },
      ],
    },
    {
      id: "pt-instalacao",
      title: "Instalação, ajustes e problemas comuns",
      blocks: [
        {
          "type": "diagram",
          "name": "pressure-indicator",
          "caption": "A pasta indicadora ajuda a localizar áreas de pressão sob a base antes de ajustar."
        },
        {
          type: "p",
          text: "Na instalação, ajuste primeiro a base com pasta indicadora de pressão e depois a oclusão. Oriente higiene, uso, remoção e retorno. A prótese não deve ser entregue sem ajuste e sem instruções.",
        },
        {
          type: "table",
          head: ["Problema", "Causa provável", "Conduta"],
          rows: [
            ["Dor/úlcera", "Pressão, borda sobreextendida, resíduo", "Aliviar, ajustar borda e orientar higiene"],
            ["Prótese solta", "Adaptação, vedação, DVO ou retenção", "Reavaliar base, bordas e oclusão"],
            ["Dificuldade de falar", "Volume, posição dos dentes, DVO", "Ajustar contornos e reavaliar"],
            ["Estomatite protética", "Candida, higiene, uso noturno", "Higiene, repouso, tratamento e reavaliação"],
            ["Hiperplasia fibrosa", "Trauma crônico por borda", "Remover causa; avaliar cirurgia"],
            ["Síndrome da combinação", "PT superior contra anteriores naturais/PPR", "Prevenir sobrecarga e acompanhar"],
          ],
        },
      ],
    },
    {
      id: "pt-manutencao",
      title: "Manutenção, higiene e revisão",
      blocks: [
        {
          "type": "summary-image",
          "src": "assets/img/higiene.svg",
          "alt": "Quatro quadros mostram limpeza com escova macia, limpeza interna, uso de produtos compatíveis e abrasão por pasta.",
          "caption": "A limpeza inclui a face interna da prótese e o cuidado com a escolha do produto."
        },
        {
          type: "ul",
          items: [
            "Limpeza mecânica com escova e produto adequado; limpeza química compatível como adjuvante.",
            "Evitar água sanitária e abrasivos, especialmente em partes metálicas.",
            "Remover a prótese à noite quando indicado, para repouso dos tecidos.",
            "Não usar adesivo para compensar prótese quebrada ou mal adaptada.",
            "Reembasar quando houver perda de adaptação; reavaliar a oclusão depois.",
            "Controlar mucosa, rebordo, DVO, desgaste dos dentes e higiene em consultas periódicas.",
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "Síndrome da combinação",
          text: "Clássica em pacientes com PT superior antagonizando dentes naturais anteriores inferiores ou PPR. Pode haver reabsorção posterior, hiperplasia papilar, extrusão dos anteriores e perda de suporte posterior. O tratamento começa pela reabilitação do suporte posterior e pela orientação.",
        },
      ],
    },
    {
      id: "pt-bolso",
      title: "Resumo de bolso",
      blocks: [
        {
          type: "kv",
          items: [
            { k: "Suporte", v: "Mucosa e osso residual" },
            { k: "Retenção", v: "Vedação periférica, adesão, coesão, pressão atmosférica" },
            { k: "Estabilidade", v: "Bordas, base ampla e oclusão" },
            { k: "DVO", v: "Estética + fala + conforto + saúde" },
            { k: "Moldagem final", v: "Bordas funcionais + suporte" },
            { k: "Reabsorção", v: "Maxila de fora para dentro; mandíbula de cima para baixo" },
            { k: "Manutenção", v: "Higiene, repouso, reembasamento e controle" },
            { k: "Erro clássico", v: "Entregar sem ajustar base e oclusão" },
          ],
        },
        {
          type: "callout",
          kind: "key",
          title: "Frase que resume",
          text: "Prótese total é um tratamento de suporte e adaptação: a moldagem registra, a oclusão distribui e a manutenção preserva.",
        },
      ],
    },
  ],
};
