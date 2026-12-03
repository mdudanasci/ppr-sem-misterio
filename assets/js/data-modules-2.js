/* Módulos 06–10 — foco PPR */
window.PPR_MODULES = (window.PPR_MODULES || []).concat([
  {
    id: "apoios",
    number: "06",
    title: "Nichos e apoios",
    subtitle: "Do preparo no dente ao suporte vertical da PPR",
    minutes: 16,
    tags: ["foco", "detalhes", "cai muito"],
    source: "McCracken, 12ª ed., cap. 6 (p. 56–66)",
    sourceUrl: "livros/mccracken.pdf#page=71",
    overview:
      "O nicho é a superfície preparada no dente pilar para receber o apoio. O apoio é a parte rígida da PPR que se assenta nesse preparo e transmite carga ao pilar. O desenho dos dois controla como a força da mastigação chega ao dente.",
    objectives: [
      "Reconhecer os tipos de nicho e saber quando cada preparo é indicado.",
      "Explicar como o apoio sustenta a prótese e direciona a carga.",
      "Relacionar erros de preparo, desenho e indicação às suas consequências.",
    ],
    sections: [
      {
        id: "nicho",
        title: "Nicho · função",
        blocks: [
          { type: "p", text: "O nicho dá ao apoio um assento firme e espaço para o metal ficar rígido e acompanhar o contorno do dente. Pode ser preparado em esmalte hígido ou em uma restauração que resista à carga sem fraturar ou deformar." },
          { type: "diagram", name: "rest-seat", caption: "À esquerda, o preparo visto de cima. À direita, o corte do dente com o apoio assentado e a direção desejada da carga." },
        ],
      },
      {
        id: "oclusal",
        title: "Nicho oclusal · forma e variações",
        blocks: [
          {
            type: "table",
            head: ["Regra do nicho oclusal convencional", "Como aplicar e por quê"],
            rows: [
              ["1. Contorno triangular arredondado", "A base fica na crista marginal e o ápice aponta para o centro da face oclusal."],
              ["2. Proporção e largura da base", "O nicho é mais longo que largo, com base de pelo menos 2,5 mm em molares e pré-molares. Uma base estreita deixa pouco espaço para metal quando o apoio recompõe o contorno do dente."],
              ["3. Redução da crista marginal", "Desgaste de cerca de 1,5 mm na crista marginal para acomodar metal suficiente e dar resistência e rigidez ao apoio e ao conector menor."],
              ["4. Assoalho em colher", "O assoalho é côncavo e fica apical à crista marginal e à superfície oclusal. A parte mais profunda fica para dentro da crista, com margens arredondadas e sem arestas vivas."],
              ["5. Ângulo com o conector menor", "O ângulo entre o apoio oclusal e o segmento vertical do conector menor deve ser menor que 90°, favorecendo carga no longo eixo do pilar. Acima de 90°, o apoio pode deslizar e aplicar força lateral ao dente."],
            ],
            note: "McCracken, 12ª ed., cap. 6, p. 58. As figuras 6-2 a 6-5 mostram o contorno, o assoalho e o ângulo.",
          },
          { type: "h3", text: "Oclusal convencional, estendido e interproximais" },
          { type: "diagram", name: "occlusal-rest-seat-comparison", caption: "Vista de cima. O verde marca os nichos. O tracejado marca a união metálica e o ponto escuro marca o contato entre os dentes. Baseado no McCracken, cap. 6, p. 58–60." },
        ],
      },
      {
        id: "lingual",
        title: "Nicho · tipos e indicações",
        blocks: [
          { type: "diagram", name: "rest-seat-types", caption: "A área em verde marca o preparo no dente." },
          {
            type: "table",
            head: ["Tipo de nicho", "Quando preparar e o que observar"],
            rows: [
              ["Oclusal", "Em molares e pré-molares, quando a anatomia e o espaço com o antagonista permitem um assento firme."],
              ["Oclusal estendido", "No molar posterior inclinado para mesial em uma Classe II modificação 1 ou Classe III. O preparo avança sobre um único molar por mais da metade da dimensão mesiodistal e cerca de um terço da vestibulolingual. Acomoda pelo menos 1,0 mm de metal."],
              ["Oclusais interproximais", "Quando o retentor pede dois apoios unidos, cada dente vizinho recebe o seu próprio nicho. O preparo se estende para lingual e preserva o ponto de contato entre os dentes."],
              ["Lingual (cíngulo)", "Principalmente em canino superior com cíngulo proeminente e inclinação lingual gradual. Pode ter forma de V arredondado, com ápice incisal e assoalho voltado para o cíngulo. Se o esmalte ou o contorno forem insuficientes, pode ser planejado em uma restauração."],
              ["Incisal", "Quando o lingual é inviável e o pilar está saudável, sobretudo no canino inferior. É um chanfro arredondado, com a parte mais profunda abaixo da borda incisal. Mede cerca de 2,5 mm de largura por 1,5 mm de profundidade."],
              ["Intracoronário", "Planejado na restauração do pilar de uma PPR totalmente dentossuportada. O assoalho dá suporte vertical e as paredes quase verticais oferecem estabilidade horizontal."],
            ],
            note: "Na figura 6-16, o nicho lingual em V do canino superior tem extensão mesiodistal mínima de 2,5 a 3 mm, largura vestibulolingual de cerca de 2 mm e profundidade incisoapical mínima de 1,5 mm.",
          },
        ],
      },
      {
        id: "preparo",
        title: "Nicho · preparo e consequências dos erros",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Planeje no modelo", text: "Defina a via de inserção, o local do nicho e o espaço em relação ao dente antagonista." },
              { title: "Prepare as superfícies proximais", text: "Conclua o plano-guia e o recontorno proximal antes do nicho oclusal." },
              { title: "Dê forma ao nicho", text: "Reduza e arredonde a crista marginal. Termine com um assoalho em colher e transições suaves." },
              { title: "Confira o espaço e faça o acabamento", text: "Confira o espaço para metal rígido e faça o polimento. Aplique o gel fluoretado após a moldagem quando houver incompatibilidade com o alginato." },
            ],
          },
          { type: "diagram", name: "rest-seat-angle", caption: "Esquema baseado nas figuras 6-4 a 6-6. O ângulo é medido entre o apoio oclusal e a parte vertical do conector menor." },
          {
            type: "table",
            head: ["Erro no preparo", "Consequência"],
            rows: [
              ["Base estreita ou crista pouco reduzida", "Falta volume para um apoio rígido. O metal pode ficar fino e deformar ou, se mantiver a espessura, ficar alto e interferir na mordida."],
              ["Assoalho inclinado para a crista", "Se o ângulo ultrapassa 90°, o apoio pode deslizar. A carga ganha um componente horizontal e pode induzir movimento do pilar."],
              ["Preparar o nicho antes do plano-guia", "O recontorno proximal pode deixar a crista alta e aguda e deslocar o centro do preparo para perto da borda. A correção pode exigir desgaste excessivo."],
              ["Eliminar o contato no preparo interproximal", "O espaço aberto favorece a impactação de alimentos entre os dentes."],
              ["Forçar um nicho lingual em esmalte insuficiente", "O desgaste pode expor dentina ou produzir um assento sem suporte adequado."],
            ],
          },
        ],
      },
      {
        id: "funcao",
        title: "Apoio · função e transmissão de carga",
        blocks: [
          {
            type: "ul",
            items: [
              "Dá suporte vertical e limita o afundamento da PPR em direção aos tecidos.",
              "Direciona e distribui forças mastigatórias pelos pilares, favorecendo a carga no longo eixo do dente.",
              "Mantém os componentes e os contatos oclusais na posição planejada e limita a compressão da mucosa.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Quem recebe a carga na extremidade livre?",
            text: "O apoio transmite mais carga ao dente na região próxima ao pilar. À medida que a base se estende para distal, aumenta a participação da mucosa do rebordo.",
          },
        ],
      },
      {
        id: "tipos",
        title: "Apoio · tipos e indicações",
        blocks: [
          { type: "diagram", name: "rest-types", caption: "O metal ocupa o nicho na face que dá nome ao apoio." },
          {
            type: "table",
            head: ["Tipo de apoio", "Quando indicar", "O que resolve"],
            rows: [
              ["Oclusal", "Molares e pré-molares. É a primeira escolha quando há um pilar posterior adequado.", "Dá suporte vertical. Em extremidade livre, o assentamento raso e arredondado permite movimento funcional com menor torque."],
              ["Oclusal estendido", "Molar posterior inclinado para mesial em Classe II modificação 1 ou Classe III. Em inclinação acentuada, pode tomar a forma de onlay.", "Favorece a carga axial, limita a tendência de inclinação do pilar e, com onlay, pode restaurar o plano oclusal."],
              ["Oclusais interproximais", "Quando o retentor direto pede um apoio em cada dente vizinho. As duas peças se unem pelo lado lingual.", "Distribuem a carga entre os dois dentes e reduzem o efeito de cunha da armação."],
              ["Lingual", "Quando o suporte vem de um dente anterior com contorno favorável. Pode servir como apoio auxiliar ou parte do retentor indireto, preferencialmente em canino.", "Fica mais próximo do eixo de inclinação do dente e é menos visível que o incisal."],
              ["Incisal", "Quando o lingual é inviável, sobretudo em caninos inferiores hígidos. Usado principalmente como auxiliar ou parte do retentor indireto.", "Oferece suporte definido, com maior braço de alavanca sobre o pilar."],
              ["Interno (intracoronário)", "PPR totalmente dentossuportada com retentores fundidos nos pilares.", "O assoalho sustenta e as paredes estabilizam. A retenção depende do braço retentivo."],
            ],
            note: "O capítulo também descreve o implante como fonte de suporte vertical adicional. Em uma extremidade livre, sua posição pode reduzir a rotação da base.",
          },
        ],
      },
      {
        id: "erros",
        title: "Apoio · erros e consequências",
        blocks: [
          {
            type: "table",
            head: ["Erro no desenho ou na indicação", "Consequência"],
            rows: [
              ["Apoio fino ou sem assentamento firme", "O metal pode ceder ou deslizar sob a carga. Isso reduz o suporte vertical e permite maior compressão da mucosa."],
              ["Sobrecontorno do metal ou falta de espaço com o antagonista", "Interferência na mordida e alteração dos contatos planejados."],
              ["Apoio único ocupando o espaço interproximal", "Pode agir como cunha entre os dentes. O par de apoios, um em cada nicho, distribui a carga."],
              ["Apoio interno em extremidade livre", "A rotação da base pode fazer o apoio travar e transferir torque ao dente pilar."],
              ["Escolher o incisal quando há um lingual viável", "Aumenta o braço de alavanca e a tendência de inclinação do pilar. O metal também fica mais visível."],
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Nicho é o assento preparado no dente. Apoio é a parte rígida da PPR que ocupa esse assento.",
      "No nicho oclusal, a base tem pelo menos 2,5 mm e a redução da crista marginal é de cerca de 1,5 mm.",
      "Assoalho em colher e ângulo menor que 90° favorecem a carga axial.",
      "Oclusal em posteriores, lingual em anteriores com contorno favorável e incisal quando o lingual é inviável.",
      "O apoio oclusal estendido pode ajudar no molar inclinado. O interno é reservado à PPR totalmente dentossuportada.",
    ],
    pitfalls: [
      "Aplicar os 1,5 mm da redução da crista como profundidade de todo nicho oclusal.",
      "Preparar o nicho oclusal antes do plano-guia.",
      "Escolher um apoio que trave o pilar durante a rotação da base de extremidade livre.",
    ],
    mnemonics: [
      "Para o oclusal, base ≥ 2,5 mm, redução da crista ≈ 1,5 mm e ângulo < 90°.",
      "Nicho recebe. Apoio sustenta.",
    ],
  },
  {
    id: "retentores",
    number: "07",
    title: "Retentores diretos e grampos",
    subtitle: "Escolher o grampo certo é escolher onde a prótese segura sem machucar",
    minutes: 22,
    tags: ["foco", "cai muito", "visual"],
    source: "McCracken, 12ª ed., cap. 7 (p. 71–85)",
    sourceUrl: "livros/mccracken.pdf#page=86",
    overview:
      "Retentores diretos resistem ao deslocamento vertical da prótese. O grampo é o tipo mais comum. Ele precisa abraçar mais de 180° do dente, ter reciprocidade, ser passivo em posição e usar a retenção mínima necessária.",
    objectives: [
      "Explicar os princípios do desenho de grampos.",
      "Classificar os grampos em circunferenciais ou de ação de ponta pela direção do braço retentivo.",
      "Selecionar o grampo conforme o pilar e o tipo de suporte.",
    ],
    sections: [
      {
        id: "retencao",
        title: "Retenção direta e secundária",
        blocks: [
          {
            type: "p",
            text: "Retenção direta é a resistência mecânica ao deslocamento vertical, feita por grampos ou encaixes. Retenção secundária vem do contato íntimo da base, do conector maior com o palato e dos conectores menores com os planos-guia.",
          },
          {
            type: "ul",
            items: [
              "A retenção não deve ser maior do que o necessário.",
              "Retenção excessiva dificulta a remoção e sobrecarrega o pilar.",
              "A retenção precisa ser compatível com o eixo de inserção.",
              "Em extremidade livre, o grampo também deve acomodar movimento.",
            ],
          },
        ],
      },
      {
        id: "principios",
        title: "Sete princípios do grampo",
        blocks: [
          {
            type: "ol",
            items: [
              "Abraçamento: envolver mais de 180° da maior circunferência do dente.",
              "Apoio oclusal: impedir que o grampo escorregue para cervical.",
              "Reciprocidade: cada braço retentivo deve ter um braço de oposição rígido.",
              "Grampos em extremidade livre devem dissipar forças de torção.",
              "Retenção bilateral ou diagonalmente oposta, salvo quando os planos-guia controlam.",
              "A via de escape da ponta retentiva deve ser diferente da via de remoção.",
              "Usar a menor retenção suficiente; ponta no terço cervical, oposição no terço médio/gengival.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Abraçamento",
            text: "Mais de 180° da circunferência precisa ser envolvida. Isso pode ser contínuo (circunferencial) ou descontínuo (barra + placa proximal + apoio). Sem abraçamento, o dente pode ser empurrado para fora do grampo.",
          },
        ],
      },
      {
        id: "partes",
        title: "As quatro partes do conjunto",
        blocks: [
          { type: "diagram", name: "clasp-parts", caption: "Vista oclusal de um conjunto circunferencial sobre um pré-molar." },
          {
            type: "table",
            head: ["Parte", "Função", "Localização"],
            rows: [
              ["Conector menor", "Unir o grampo ao restante da prótese", "Superfície proximal, do rebordo marginal ao terço médio"],
              ["Apoio", "Suporte vertical", "Oclusal, lingual ou incisal"],
              ["Braço retentivo", "Retenção", "Terço cervical, ponta na área retentiva"],
              ["Braço de oposição", "Reciprocidade e estabilidade", "Terço médio, superfície oposta"],
            ],
          },
          {
            type: "p",
            text: "O braço retentivo é flexível apenas na ponta. O braço de oposição é rígido. Se os dois forem retentivos, o dente sofre torque e a prótese perde reciprocidade.",
          },
        ],
      },
      {
        id: "tipos",
        title: "Classificação dos grampos",
        blocks: [
          {
            type: "p",
            text: "No McCracken, a família do grampo é definida pela direção em que o braço retentivo chega à área de retenção do dente. O circunferencial vem da oclusal, pelo lado da mastigação. O grampo a barra, também chamado de ação de ponta, vem da cervical, pelo lado da gengiva.",
          },
          {
            type: "compare",
            left: {
              title: "Circunferenciais",
              items: [
                "Akers (circunferencial convencional)",
                "Gêmeo",
                "Em anel e anel invertido",
                "Múltiplo",
                "Meio a meio",
                "Ação reversa, variante do anel (back-action, fig. 7-32)",
                "Ação reversa em anzol (hairpin, fig. 7-35)",
              ],
            },
            right: {
              title: "Ação de ponta (a barra)",
              items: ["Em I", "Em T", "Em T modificado", "Em Y"],
            },
          },
          {
            type: "table",
            head: ["Conjunto", "Em qual família entra"],
            rows: [
              ["RPI", "Ação de ponta. O braço retentivo em I vem da cervical. O conjunto também tem apoio mesial e placa proximal."],
              ["RPA", "Circunferencial. O braço retentivo Akers vem da oclusal. O conjunto também tem apoio mesial e placa proximal."],
              ["Combinado", "Em geral, circunferencial. O braço retentivo é de fio trefilado e o de oposição é fundido. Se o braço retentivo vier da cervical, a abordagem é a barra."],
            ],
            note: "O RPI e o RPA pertencem a famílias diferentes pelo braço retentivo. Ambos são desenhados para acomodar o movimento da base de extremidade livre. McCracken, cap. 7, p. 71–85.",
          },
          { type: "diagram", name: "clasp-types", caption: "Compare de onde os braços retentivos partem e onde tocam a coroa." },
          { type: "h3", text: "Indicações e limitações" },
          {
            type: "table",
            head: ["Tipo", "Como funciona", "Melhor indicação", "Limitações"],
            rows: [
              ["Akers convencional", "Abraça o dente vindo da oclusal", "Prótese dentossuportada, como na Classe III", "Recobre mais superfície dentária e tem ajuste limitado"],
              ["Barra (I, T, T modificado e Y)", "Aproxima-se da retenção pela cervical", "Pode ser usado em próteses dentossuportadas ou de extremidade livre, conforme o desenho", "Retenção tecidual, vestíbulo raso ou inclinação acentuada podem impedir a abordagem"],
              ["Anel", "Contorna quase todo o dente", "Retenção difícil de alcançar", "Cobre muito; precisa de suporte; estética ruim"],
              ["Ação reversa em anzol", "Faz uma curva para alcançar a retenção abaixo da origem do braço", "Casos selecionados em dentes posteriores", "Pode recobrir muito do dente e reter alimento"],
              ["Gêmeo", "Dois grampos unidos na ameia", "Classe II/III sem espaço de modificação", "Exige preparo interproximal; fratura se mal preparado"],
              ["Múltiplo", "Dois circunferenciais unidos", "Retenção adicional em dentossuportada", "Duas abordagens de ameia"],
              ["Meio a meio", "Braços de origens diferentes", "Retenção dual em unilateral", "Pouca justificativa em extremidade livre"],
              ["Combinado", "Braço retentivo de fio + oposição fundida", "Pilar terminal de extremidade livre; pilar fraco", "Etapas extras; fio pode deformar"],
              ["RPI", "Apoio mesial + placa proximal + I-bar", "Extremidade livre", "Técnica sensível; contato da placa proximal"],
              ["RPA", "Apoio mesial + placa proximal + Akers", "Extremidade livre quando I-bar é contraindicado", "Akers é menos flexível que o fio"],
            ],
          },
        ],
      },
      {
        id: "rpi",
        title: "RPI em detalhe",
        blocks: [
          { type: "diagram", name: "rpi", caption: "Componentes do RPI e localização da retenção." },
          {
            type: "ul",
            items: [
              "Apoio mésio-oclusal: muda o fulcro para anterior.",
              "Placa proximal: contata o plano-guia distal; ajuda na reciprocidade e estabilidade.",
              "Braço em I: retenção de 0,25 mm no terço cervical, na maior proeminência ou próximo à área edêntula.",
              "A porção horizontal do braço em I deve ficar a pelo menos 4 mm da margem gengival.",
              "Apenas a ponta do braço em I deve ser retentiva.",
              "A placa proximal pode ter contato total, parcial ou mínimo com o plano-guia, dependendo da distribuição de carga desejada.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "RPI x RPA",
            text: "O RPI usa I-bar; o RPA usa grampo de Akers. Ambos usam apoio mesial e placa proximal. A escolha depende do contorno do dente, da retenção disponível e da estética.",
          },
        ],
      },
      {
        id: "fatores",
        title: "O que aumenta ou diminui a retenção",
        blocks: [
          { type: "diagram", name: "survey", caption: "A região retentiva depende da via de inserção escolhida." },
          {
            type: "table",
            head: ["Fator", "Efeito"],
            rows: [
              ["Ângulo de convergência cervical", "Quanto maior, mais retenção disponível"],
              ["Profundidade da ponta na área retentiva", "Mais profundo, mais retenção"],
              ["Comprimento do braço", "Mais longo, mais flexível, menos retenção por deflexão"],
              ["Diâmetro do braço", "Mais fino, mais flexível"],
              ["Secção transversal", "Semicírculo é mais rígido que fio redondo"],
              ["Material", "Liga, fundido ou forjado alteram a flexibilidade"],
              ["Número de braços retentivos", "Mais braços, mais retenção e mais risco de torque"],
            ],
          },
          {
            type: "p",
            text: "A retenção é a resistência do metal à deformação quando a ponta passa pelo equador protético. Não é atrito. Apertar o grampo contra o dente aumenta o atrito, mas não necessariamente a retenção verdadeira.",
          },
        ],
      },
      {
        id: "escolha",
        title: "Escolha clínica por situação",
        blocks: [
          {
            type: "table",
            head: ["Situação", "Escolha inicial", "Por quê"],
            rows: [
              ["Classe III com pilar sadio", "Circunferencial", "Retenção e estabilidade previsíveis"],
              ["Pilar terminal de extremidade livre", "RPI, RPA ou combinado", "Acomoda movimento e reduz alavanca"],
              ["Pilar com retenção só mesial", "Combinado com fio", "Flexibilidade e estética"],
              ["Vestíbulo raso/retensão tecidual", "Circunferencial ou recontorno", "Barra ficaria desconfortável"],
              ["Dente inclinado", "Recontorno, coroa ou grampo em anel", "Dificulta abordagem da retenção"],
              ["Estética anterior", "Barra, fio ou encaixe", "Menos metal visível"],
              ["Dente periodontalmente fraco", "Combinado/contenção", "Dissipar forças"],
            ],
          },
        ],
      },
      {
        id: "erros",
        title: "Erros que custam pontos",
        blocks: [
          {
            type: "ul",
            items: [
              "Fazer dois braços retentivos no mesmo grampo circunferencial.",
              "Colocar a ponta retentiva muito perto da gengiva.",
              "Usar grampo de barra com retenção tecidual ou vestíbulo raso.",
              "Exagerar na retenção para 'segurar melhor'.",
              "Esquecer a reciprocidade.",
              "Não considerar a estética e a localização da retenção.",
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Retenção não é força",
            text: "Se o paciente precisa puxar com força para remover a prótese, a retenção está excessiva. A prótese deve resistir a forças razoáveis, não ficar travada.",
          },
        ],
      },
    ],
    keyPoints: [
      "Retenção direta resiste à remoção; a secundária vem de contatos íntimos.",
      "Grampo: abraçamento > 180°, apoio, reciprocidade, passividade e retenção mínima.",
      "Circunferencial chega pela oclusal. Ação de ponta chega pela cervical.",
      "RPI usa braço em I e RPA usa Akers. Os dois conjuntos acomodam o movimento da base.",
      "RPI = apoio mesial + placa proximal + I-bar 0,25 mm.",
      "Retenção depende de ângulo, profundidade, comprimento, diâmetro, secção e material.",
      "Pontas retentivas no terço cervical; oposição no terço médio.",
    ],
    pitfalls: [
      "Confundir retenção com atrito.",
      "Achar que RPI é sempre melhor: depende do caso.",
      "Usar barra em dente com muita retenção tecidual.",
      "Esquecer que o braço de oposição precisa ser rígido.",
    ],
    mnemonics: [
      "RPI: Rest mesial, Proximal plate, I-bar.",
      "180° para abraçar; 0,25 mm para reter; 4 mm da gengiva para o I-bar.",
    ],
  },
  {
    id: "indiretos",
    number: "08",
    title: "Retentores indiretos",
    subtitle: "O freio da rotação quando a base quer levantar",
    minutes: 12,
    tags: ["foco", "cai muito", "confunde"],
    source: "McCracken, cap. 8",
    overview:
      "Retentor indireto é o componente que resiste à rotação da base de extremidade livre em torno da linha de fulcro. Ele fica longe da extremidade livre e, de preferência, perpendicular à linha de fulcro.",
    objectives: [
      "Identificar a linha de fulcro em cada classe.",
      "Escolher a localização do retentor indireto.",
      "Diferenciar retenção indireta de apoio auxiliar.",
    ],
    sections: [
      {
        id: "porque",
        title: "Por que ele existe",
        blocks: [
          { type: "diagram", name: "indirect", caption: "O apoio anterior se opõe ao levantamento da base posterior." },
          {
            type: "p",
            text: "Quando a base de extremidade livre se afasta do rebordo, a prótese roda em torno da linha de fulcro. Sem um componente do outro lado, a base sobe e a prótese se desloca. O retentor indireto impede essa rotação.",
          },
          {
            type: "ul",
            items: [
              "A base distal tende a levantar com alimentos pegajosos, gravidade e ação dos tecidos.",
              "A rotação é maior quanto mais longa a base e mais distante o fulcro.",
              "O retentor indireto deve estar em um dente com suporte e em um nicho preciso.",
            ],
          },
        ],
      },
      {
        id: "fulcro",
        title: "Linha de fulcro por classe",
        blocks: [
          { type: "diagram", name: "fulcrum", caption: "O desenho dos apoios muda a posição do eixo de rotação." },
          {
            type: "table",
            head: ["Classe", "Linha de fulcro", "Onde colocar o retentor indireto"],
            rows: [
              ["I", "Passa pelos dois pilares mais posteriores", "Crista marginal mesial dos primeiros pré-molares; caninos se necessário"],
              ["II", "Diagonal: do pilar da extremidade livre ao pilar mais posterior do lado oposto", "Crista marginal mesial do primeiro pré-molar do lado oposto"],
              ["III", "Não há extremidade livre", "Retenção indireta não é necessária"],
              ["IV", "Passa pelos pilares adjacentes ao espaço anterior", "Pode haver necessidade de estabilização, mas não é o mesmo cenário da extremidade livre"],
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Distância é poder",
            text: "Quanto mais longe da linha de fulcro e mais perpendicular a ela, mais efetivo é o retentor indireto. Por isso os primeiros pré-molares são tão usados em Classe I.",
          },
        ],
      },
      {
        id: "fatores",
        title: "Fatores de efetividade",
        blocks: [
          {
            type: "ol",
            items: [
              "Apoios principais bem assentados e retentores diretos funcionais.",
              "Distância da linha de fulcro: comprimento da base, posição do fulcro e distância do retentor.",
              "Rigidez dos conectores que suportam o retentor indireto.",
              "Superfície dentária de suporte precisa, sem deslizamento.",
              "Dente com bom prognóstico e inclinação favorável.",
            ],
          },
          {
            type: "p",
            text: "Se o apoio principal desloca totalmente em vez de rodar, o retentor indireto não é ativado. A biomecânica depende de o fulcro funcionar como fulcro.",
          },
        ],
      },
      {
        id: "funcoes",
        title: "Funções auxiliares",
        blocks: [
          {
            type: "ul",
            items: [
              "Reduzir forças de alavanca anteroposteriores sobre os pilares.",
              "Ajudar na estabilização horizontal.",
              "Estabilizar dentes anteriores contra movimento lingual.",
              "Servir de apoio auxiliar para o conector maior.",
              "Dar o primeiro sinal de que a base perdeu suporte: o retentor indireto sai do nicho.",
            ],
          },
        ],
      },
      {
        id: "formas",
        title: "Formas de retentor indireto",
        blocks: [
          {
            type: "table",
            head: ["Forma", "Como é feito", "Observação"],
            rows: [
              ["Apoio oclusal auxiliar", "Apoio na crista marginal mesial de pré-molar", "Mais comum; eficaz e simples"],
              ["Apoio em canino", "Apoio lingual ou incisal no canino", "Quando o pré-molar está muito perto do fulcro"],
              ["Extensão canina", "Extensão delgada do apoio do pré-molar ao cíngulo do canino", "Aumenta a distância do fulcro"],
              ["Barra de cíngulo/placa lingual", "Contato com dentes anteriores", "Só é retenção indireta se houver apoios terminais"],
              ["Área de modificação", "Apoio em pilar secundário distante do fulcro", "Pode ter dupla função"],
              ["Rugosidades palatinas", "Suporte tecidual", "Menos efetivo que suporte dentário; não é a primeira escolha"],
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Placa lingual não é retentor indireto por si só",
            text: "Ela pode ajudar na estabilidade, mas a retenção indireta verdadeira vem dos apoios terminais. Sem apoio, não há retenção indireta confiável.",
          },
        ],
      },
      {
        id: "exemplos",
        title: "Exemplos clínicos",
        blocks: [
          {
            type: "compare",
            left: {
              title: "Classe I inferior",
              items: [
                "Apoios principais nos últimos pré-molares ou molares.",
                "Retentores indiretos nos primeiros pré-molares.",
                "Barra lingual ou placa lingual.",
                "Base ampla e moldagem funcional.",
              ],
            },
            right: {
              title: "Classe II inferior",
              items: [
                "Fulcro diagonal.",
                "Retentor indireto no primeiro pré-molar do lado oposto.",
                "Apoio no pré-molar anterior à modificação pode ter dupla função.",
                "Atenção à rotação assimétrica.",
              ],
            },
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
              "Colocar o retentor indireto perto do fulcro.",
              "Usar dente inclinado ou fraco como suporte.",
              "Achar que qualquer contato com o dente é retenção indireta.",
              "Esquecer que a placa lingual precisa de apoios terminais.",
              "Não conferir se o retentor indireto assenta no nicho após a moldagem funcional.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Retentor indireto resiste à rotação da base de extremidade livre.",
      "Fica longe e perpendicular à linha de fulcro.",
      "Classe I: primeiros pré-molares; Classe II: lado oposto.",
      "Precisa de apoio em nicho preciso e conector rígido.",
      "Placa lingual/barra contínua só ajudam se tiverem apoios terminais.",
      "Classe III não precisa de retenção indireta.",
    ],
    pitfalls: [
      "Confundir retenção indireta com estabilidade horizontal.",
      "Achar que a placa lingual substitui o apoio.",
      "Colocar o retentor indireto no dente mais próximo.",
    ],
    mnemonics: [
      "Longe do fulcro, perpendicular a ele.",
      "Classe I: 1º pré-molar de cada lado. Classe II: 1º pré-molar do lado oposto.",
    ],
  },
  {
    id: "bases",
    number: "09",
    title: "Bases, dentes e oclusão",
    subtitle: "Onde a prótese encontra o rebordo e a força encontra o alimento",
    minutes: 14,
    tags: ["foco", "confecção", "oclusão"],
    source: "McCracken, caps. 9 e 17",
    overview:
      "A base suporta os dentes artificiais e contata o rebordo. Em extremidade livre, é a principal responsável pelo suporte mucoso. A oclusão da PPR precisa harmonizar com a dentição natural e distribuir cargas sem interferências.",
    objectives: [
      "Comparar base de resina e base metálica.",
      "Explicar extensão e adaptação da base.",
      "Ajustar a oclusão de uma PPR sem criar sobrecarga.",
    ],
    sections: [
      {
        id: "funcoes",
        title: "Funções da base",
        blocks: [
          {
            type: "ul",
            items: [
              "Suportar os dentes artificiais.",
              "Contatar o rebordo e distribuir a carga.",
              "Contribuir para a retenção por contato íntimo.",
              "Restaurar contorno e suporte facial.",
              "Fechar o espaço protético e proteger o rebordo.",
            ],
          },
          {
            type: "p",
            text: "Em próteses dentossuportadas, a base é essencialmente um leito para os dentes. Em extremidade livre, ela é parte do sistema de suporte e precisa de extensão e adaptação rigorosas.",
          },
        ],
      },
      {
        id: "materiais",
        title: "Resina x metal",
        blocks: [
          { type: "diagram", name: "bases", caption: "A sela corresponde à parte da prótese que repousa sobre o rebordo." },
          {
            type: "table",
            head: ["Critério", "Base de resina", "Base metálica"],
            rows: [
              ["Reembasamento", "Fácil", "Difícil ou impossível"],
              ["Precisão e estabilidade", "Boa, mas pode deformar", "Excelente"],
              ["Higiene", "Mais porosa; exige cuidado", "Superfície mais lisa"],
              ["Estética", "Boa", "Metal pode aparecer"],
              ["Indicação", "Extremidade livre, previsão de reembasamento", "Dentossuportada, quando não se prevê reembasamento"],
              ["Conforto", "Bom", "Bom, se bem adaptada"],
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Regra prática",
            text: "Classe III estável e sem previsão de reembasamento: base metálica pode ser excelente. Classe I/II com mucosa que muda: resina facilita reembasamento.",
          },
        ],
      },
      {
        id: "extensao",
        title: "Extensão e adaptação",
        blocks: [
          { type: "diagram", name: "pressure", caption: "Uma base bem adaptada distribui a carga por uma área de suporte maior." },
          {
            type: "ul",
            items: [
              "Cobrir o máximo do rebordo dentro dos limites fisiológicos.",
              "Não invadir tecidos móveis nem comprimir freios.",
              "Borda arredondada e polida.",
              "A base deve ser um negativo fiel do modelo de trabalho.",
              "Em extremidade livre, a moldagem funcional registra o tecido sob carga.",
            ],
          },
          {
            type: "p",
            text: "Uma base subestendida concentra carga e acumula alimento. Uma base sobreextendida trauma tecidos e dificulta a adaptação. O equilíbrio é clínico, não apenas técnico.",
          },
        ],
      },
      {
        id: "dentes",
        title: "Dentes artificiais",
        blocks: [
          {
            type: "table",
            head: ["Escolha", "Quando favorecer"],
            rows: [
              ["Dentes de resina", "Melhor absorção de impacto, fácil ajuste, menor desgaste do antagonista"],
              ["Dentes de porcelana", "Maior resistência ao desgaste, mas podem desgastar o antagonista"],
              ["Mesa oclusal reduzida", "Menor carga por área, útil em extremidade livre e rebordo frágil"],
              ["Dentes mais estreitos", "Reduzir forças e melhorar adaptação ao espaço"],
            ],
          },
          {
            type: "p",
            text: "Em PPR, os dentes artificiais devem ocluir em harmonia com os dentes naturais. Não se busca uma oclusão 'ideal' isolada; busca-se contato bilateral, estabilidade e ausência de interferências nos movimentos.",
          },
        ],
      },
      {
        id: "oclusao",
        title: "Oclusão em PPR",
        blocks: [
          { type: "diagram", name: "occlusal-check", caption: "Base estável e contatos oclusais precisam ser avaliados em conjunto." },
          {
            type: "ol",
            items: [
              "Relação cêntrica/máxima intercuspidação conforme o caso.",
              "Contatos bilaterais e simultâneos.",
              "Sem interferências nos movimentos excêntricos.",
              "Guia anterior preservada quando possível.",
              "Ajuste final com o paciente e, se necessário, remontagem no articulador.",
              "Reavaliar após o período de acomodação.",
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Extremidade livre",
            text: "A base se move sob carga. Ajustar a oclusão só com papel de articulação na boca pode ser impreciso. Em casos complexos, use remontagem no articulador e registros sem pressão.",
          },
        ],
      },
      {
        id: "reembasamento",
        title: "Reembasamento e troca de base",
        blocks: [
          { type: "diagram", name: "reline", caption: "A camada acrescentada fica na superfície interna da base." },
          {
            type: "ul",
            items: [
              "Indicado quando há perda de adaptação e suporte.",
              "Em dentossuportada, o reembasamento é mais simples.",
              "Em extremidade livre, pode ser necessário reembasar sob carga funcional.",
              "A oclusão precisa ser reajustada após o reembasamento.",
              "Reembasamentos repetidos podem indicar necessidade de nova prótese.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Base suporta dentes, distribui carga e contata o rebordo.",
      "Resina facilita reembasamento; metal é mais estável e preciso.",
      "Extensão máxima dentro dos limites fisiológicos.",
      "Dentes artificiais devem harmonizar com a oclusão natural.",
      "Em extremidade livre, a base se move e a oclusão precisa ser ajustada com cuidado.",
    ],
    pitfalls: [
      "Achar que base metálica é sempre melhor.",
      "Subestender a base para 'não incomodar'.",
      "Ajustar oclusão só na boca em caso de extremidade livre.",
      "Ignorar o desgaste do antagonista.",
    ],
    mnemonics: [
      "Resina = reembasar. Metal = precisão.",
      "Base boa: cobre, adapta, não invade.",
    ],
  },
  {
    id: "planejamento",
    number: "10",
    title: "Planejamento passo a passo",
    subtitle: "Do diagnóstico ao desenho: como não se perder no caso clínico",
    minutes: 24,
    tags: ["foco máximo", "caso clínico", "cai muito"],
    source: "McCracken, caps. 2, 10 e 12",
    overview:
      "Planejar uma PPR é responder, em ordem, cinco perguntas: onde há suporte, como conectar, como reter, como unir retenção e suporte e como cobrir a área edêntula. A classe de Kennedy orienta, mas não substitui a análise do caso.",
    objectives: [
      "Aplicar uma sequência de planejamento em qualquer caso.",
      "Escolher pilares e desenho conforme a classe.",
      "Justificar cada componente e antecipar complicações.",
    ],
    sections: [
      {
        id: "sequencia",
        title: "A sequência que a prova espera",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Diagnóstico", text: "Queixa, saúde geral, exame extra e intraoral, modelos, radiografias, oclusão." },
              { title: "2. Classificação", text: "Kennedy e modificações; identificar extremidades livres." },
              { title: "3. Suporte", text: "Avaliar dentes e rebordo; definir se sarà dento ou dentomucosossuportada." },
              { title: "4. Pilares", text: "Escolher dentes estratégicos; avaliar periodonto, coroa/raiz, inclinação e antagonista." },
              { title: "5. Conectores", text: "Escolher conector maior; planejar menores e planos-guia." },
              { title: "6. Retenção", text: "Selecionar grampos/encaixes e localizar retenção." },
              { title: "7. Retenção indireta", text: "Se extremidade livre, definir apoio e localização." },
              { title: "8. Bases", text: "Resina ou metal; extensão; moldagem." },
              { title: "9. Oclusão e estética", text: "Harmonizar contatos, guias e aparência." },
              { title: "10. Manutenção", text: "Higiene, controles, reembasamento e possíveis reparos." },
            ],
          },
        ],
      },
      {
        id: "cinco",
        title: "As cinco perguntas do desenho",
        blocks: [
          {
            type: "ol",
            items: [
              "Onde a prótese é suportada? Dentes, mucosa ou ambos.",
              "Como esse suporte é conectado? Conector maior e menores.",
              "Como a prótese é retida? Grampos, encaixes e retenção secundária.",
              "Como retenção e suporte são unidos? Armação rígida.",
              "Como a área edêntula é coberta? Base e dentes artificiais.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Regra do desenho",
            text: "A escolha de um componente nunca é isolada. Um grampo muda a carga no dente; um conector muda a distribuição; uma base muda o suporte. O caso é um sistema.",
          },
        ],
      },
      {
        id: "pilares",
        title: "Avaliação dos pilares",
        blocks: [
          { type: "diagram", name: "guide-plane", caption: "Dois dentes limitam o espaço intercalar. As faces proximais ajudam a orientar a inserção." },
          {
            type: "table",
            head: ["Fator", "O que observar"],
            rows: [
              ["Periodonto", "Profundidade de sondagem, mobilidade, gengiva, sangramento"],
              ["Morfologia coroa/raiz", "Volume, altura, proporção, retenção disponível"],
              ["Relação coroa-raiz", "Suporte ósseo e risco de sobrecarga"],
              ["Histórico de resposta ao estresse", "Reabsorção, migração, fratura"],
              ["Posição no arco", "Inclinação, rotação, contato com antagonista"],
              ["Distância do espaço", "Comprimento da alavanca e distribuição"],
              ["Antagonista", "Dentes naturais, PPR ou PT; carga esperada"],
            ],
          },
          {
            type: "callout",
            kind: "trap",
            title: "Dente presente não é dente pilar",
            text: "Um dente com periodonto comprometido, cárie extensa, inclinação severa ou prognóstico duvidoso pode não suportar a PPR. Às vezes, extrair um dente estratégico e usar outro é melhor do que insistir.",
          },
        ],
      },
      {
        id: "porclasse",
        title: "Desenho por classe de Kennedy",
        blocks: [
          { type: "diagram", name: "fulcrum", caption: "Localize primeiro os limites da falha e os apoios do caso." },
          {
            type: "table",
            head: ["Classe", "Suporte", "Desenho típico", "Cuidados"],
            rows: [
              ["I", "Dentes + mucosa", "Base ampla, RPI/RPA/combinado, retentor indireto, conector rígido", "Rotação bilateral; moldagem funcional; higiene"],
              ["II", "Dentes + mucosa", "Semelhante à Classe I no lado livre; lado dentossuportado com grampo mais estável", "Fulcro diagonal; retenção indireta no lado oposto"],
              ["III", "Dentes", "Apoios nas extremidades, grampos circunferenciais, base metálica ou resina", "Espaço intercalar; estética; preparos paralelos"],
              ["IV", "Dentes", "Apoios, retenção, estética anterior; evitar cobertura desnecessária", "Espaço amplo; forças; fala; aparência"],
            ],
          },
          {
            type: "p",
            text: "As Classes I e II são as que mais exigem biomecânica. A Classe III é mais simples mecanicamente, mas pode ser desafiadora esteticamente e em espaços longos. A Classe IV exige planejamento anterior cuidadoso.",
          },
        ],
      },
      {
        id: "checklist",
        title: "Checklist estilo PPR Challenge",
        blocks: [
          {
            type: "ol",
            items: [
              "Classifique a arcada e conte modificações.",
              "Identifique o tipo de suporte.",
              "Liste pilares primários e secundários.",
              "Marque a linha de fulcro.",
              "Defina apoios e nichos.",
              "Escolha o conector maior e justifique.",
              "Escolha os retentores diretos e a localização da retenção.",
              "Defina retenção indireta, se houver extremidade livre.",
              "Decida base e tipo de moldagem.",
              "Verifique estética, fala e higiene.",
              "Antecipe manutenção e possíveis falhas.",
              "Explique o porquê de cada decisão — não só o nome do componente.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "O que o professor quer ouvir",
            text: "Não basta dizer 'grampo circunferencial'. Explique por que ele é adequado: tipo de suporte, retenção disponível, estética, higiene e controle de forças.",
          },
        ],
      },
      {
        id: "especiais",
        title: "Situações especiais",
        blocks: [
          { type: "diagram", name: "torus", caption: "A forma e a extensão do tórus influenciam a escolha do conector." },
          {
            type: "table",
            head: ["Situação", "Estratégia"],
            rows: [
              ["Molar inclinado para mesial", "Apoio estendido, onlay, recontorno ou ortodontia; avaliar eixo"],
              ["Tórus palatino", "Aliviar ou usar conector em U; cirurgia se necessário"],
              ["Canino periodontalmente comprometido", "Contenção, placa lingual, distribuição de carga; prognóstico"],
              ["Espaço anterior amplo", "Estética, eixo de inserção, apoio e fala"],
              ["Rebordo muito reabsorvido", "Base ampla, moldagem funcional, implantes se possível"],
              ["Paciente com higiene ruim", "Simplificar desenho, educar, controlar cárie antes"],
              ["Dente pilar com coroa existente", "Avaliar contorno, plano-guia, retenção e possível troca"],
            ],
          },
        ],
      },
      {
        id: "documentacao",
        title: "Documentação e comunicação",
        blocks: [
          {
            type: "ul",
            items: [
              "Desenhe o planejamento no modelo de estudo.",
              "Registre a classificação, os pilares e os componentes.",
              "Preencha a autorização de trabalho com o desenho e os materiais.",
              "Fotografe e arquive modelos e registros.",
              "Explique ao paciente o que é previsível e o que depende da manutenção.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Planeje na ordem: diagnóstico → classificação → suporte → pilares → conectores → retenção → retenção indireta → base → oclusão → manutenção.",
      "Classe I/II: extremidade livre, rotação, moldagem funcional e retenção indireta.",
      "Classe III: dentossuportada, desenho mais simples mecanicamente.",
      "Classe IV: estética e espaço anterior mandam.",
      "Dente presente não é automaticamente pilar.",
      "Toda decisão precisa de justificativa clínica.",
    ],
    pitfalls: [
      "Começar escolhendo o grampo antes de definir o suporte.",
      "Ignorar a linha de fulcro.",
      "Não avaliar o antagonista.",
      "Esquecer a higiene e a manutenção.",
    ],
    mnemonics: [
      "5 perguntas: Onde apoia? Como conecta? Como retém? Como une? Como cobre?",
      "Classe I/II = mucosa + rotação. Classe III = dente + estabilidade. Classe IV = frente + estética.",
    ],
  },
]);
