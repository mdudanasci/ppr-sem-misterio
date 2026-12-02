/* Módulos 06–10 — foco PPR */
window.PPR_MODULES = (window.PPR_MODULES || []).concat([
  {
    id: "apoios",
    number: "06",
    title: "Apoios e nichos",
    subtitle: "Onde a carga vira axial — e o dente deixa de sofrer",
    minutes: 16,
    tags: ["foco", "detalhes", "cai muito"],
    source: "McCracken, cap. 6",
    overview:
      "O apoio é o componente que transmite suporte vertical ao dente pilar. O nicho é o preparo que o recebe. Um apoio bem desenhado transforma carga oclusal em força axial; um apoio mal desenhado cria torque, deslizamento e movimento ortodôntico.",
    objectives: [
      "Explicar as funções do apoio.",
      "Desenhar um nicho oclusal com dimensões corretas.",
      "Indicar apoio oclusal, lingual, incisal, interno e estendido.",
    ],
    sections: [
      {
        id: "funcao",
        title: "Para que serve o apoio",
        blocks: [
          {
            type: "ul",
            items: [
              "Transmitir forças verticais ao dente pilar pelo longo eixo.",
              "Impedir que a prótese afunde nos tecidos.",
              "Manter componentes na posição planejada.",
              "Preservar as relações oclusais.",
              "Evitar compressão da mucosa.",
              "Direcionar e distribuir cargas oclusais.",
            ],
          },
          {
            type: "callout",
            kind: "key",
            title: "Regra biomecânica",
            text: "Dentes toleram melhor carga axial do que carga horizontal. O apoio existe para que a força entre no dente no sentido do seu longo eixo, não para travá-lo.",
          },
        ],
      },
      {
        id: "nicho",
        title: "Desenho do nicho oclusal",
        blocks: [
          {
            type: "table",
            head: ["Característica", "Padrão"],
            rows: [
              ["Forma", "Triângulo arredondado, ápice para o centro da face oclusal"],
              ["Base na crista marginal", "Pelo menos 2,5 mm (molares e pré-molares)"],
              ["Relação", "Mais longo que largo"],
              ["Redução da crista marginal", "Cerca de 1,5 mm"],
              ["Assoalho", "Côncavo, em colher, apical à crista marginal"],
              ["Ângulo apoio/conector menor", "Menor que 90°"],
              ["Acabamento", "Sem arestas vivas; superfície polida"],
            ],
          },
          {
            type: "p",
            text: "O apoio deve restaurar a forma do dente que existia antes do preparo. Ele não deve ser uma peça alta que interfere na oclusão nem uma lâmina fina que deforma sob carga.",
          },
          {
            type: "callout",
            kind: "trap",
            title: "Ângulo maior que 90°",
            text: "Se o assoalho do nicho é inclinado no sentido errado, o apoio desliza e aplica uma força semelhante a um plano inclinado. Isso pode mover o dente ortodonticamente. A correção é refazer o nicho ou usar um apoio secundário.",
          },
        ],
      },
      {
        id: "tipos",
        title: "Tipos de apoio",
        blocks: [
          {
            type: "table",
            head: ["Tipo", "Indicação", "Ponto de atenção"],
            rows: [
              ["Oclusal", "Padrão em molares e pré-molares", "Nicho em triângulo arredondado; carga axial"],
              ["Estendido", "Molar inclinado para mesial, Classe II mod. 1 ou Classe III", "Mais de metade da largura; ~1/3 vestibulolingual; mínimo 1,0 mm de metal"],
              ["Interproximal", "Quando o grampo exige apoio em dois dentes adjacentes", "Evitar cunha; preservar contatos; extensão lingual"],
              ["Interno (intracoronário)", "Prótese totalmente dentossuportada", "Não é encaixe; contraindicado em extremidade livre"],
              ["Lingual", "Canino superior com cíngulo; apoio auxiliar", "Mais próximo do eixo de rotação; estética melhor"],
              ["Incisal", "Canino inferior; casos selecionados", "Maior alavanca; menos desejável que lingual"],
              ["Implante", "Quando se quer suporte adicional", "Planejar junto com a prótese"],
            ],
          },
        ],
      },
      {
        id: "lingual",
        title: "Apoio lingual em caninos",
        blocks: [
          {
            type: "p",
            text: "O apoio lingual é preferível ao incisal porque fica mais perto do eixo horizontal de rotação do dente e é mais estético. Em caninos superiores, o cíngulo pode receber um nicho em V invertido ou em colher.",
          },
          {
            type: "ul",
            items: [
              "Dimensões típicas: 2,5 a 3 mm no sentido mesiodistal, cerca de 2 mm vestibulolingual e 1,5 mm de profundidade.",
              "Preparar só em esmalte sadio; polir bem.",
              "O assoalho deve apontar para o cíngulo, não para a parede axial.",
              "Em dentes inferiores, a inclinação lingual muitas vezes impede um nicho adequado.",
            ],
          },
          {
            type: "callout",
            kind: "exam",
            title: "Por que não incisal?",
            text: "O apoio incisal fica longe do eixo de rotação e aumenta o braço de alavanca. Ele é usado quando não há outra opção, geralmente em caninos inferiores e como apoio auxiliar ou retentor indireto.",
          },
        ],
      },
      {
        id: "preparo",
        title: "Sequência de preparo",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "1. Planeje no modelo", text: "Use o delineador para definir o eixo, a altura do contorno e a localização do nicho." },
              { title: "2. Prepare as superfícies proximais", text: "Planos-guia e remoção de interferências vêm antes do nicho oclusal." },
              { title: "3. Reduza a crista marginal", text: "Cerca de 1,5 mm para dar volume ao apoio." },
              { title: "4. Escave o assoalho", text: "Forma de colher, apical à crista, sem ângulos vivos." },
              { title: "5. Confirme o espaço oclusal", text: "O apoio precisa caber sem interferir no antagonista." },
              { title: "6. Polir e fluoretar", text: "Superfície lisa; aplicar flúor após o preparo, respeitando a compatibilidade com o material de moldagem." },
            ],
          },
        ],
      },
      {
        id: "internos",
        title: "Apoios internos: quando usar",
        blocks: [
          {
            type: "p",
            text: "O apoio interno é uma caixa preparada dentro da coroa, com paredes paralelas ao eixo de inserção. Ele fornece suporte vertical e estabilidade horizontal, mas não é um encaixe retentivo. É indicado em próteses totalmente dentossuportadas.",
          },
          {
            type: "callout",
            kind: "trap",
            title: "Extremidade livre",
            text: "Apoio interno em extremidade livre pode aumentar o torque no pilar. Prefira apoio oclusal em colher ou encaixe não travante quando há movimento funcional.",
          },
        ],
      },
      {
        id: "erros",
        title: "Erros que a prova explora",
        blocks: [
          {
            type: "ul",
            items: [
              "Nicho raso: pouco volume de metal, apoio deforma.",
              "Nicho com ângulo vivo: concentra tensão e fratura.",
              "Crista marginal não reduzida: apoio fica alto e interfere na oclusão.",
              "Assoalho inclinado para a crista: força horizontal e deslizamento.",
              "Preparar nicho antes do plano-guia: perde referência e pode expor dentina.",
              "Usar apoio incisal em dente com suporte periodontal duvidoso.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Apoio = suporte vertical; nicho = preparo que o recebe.",
      "Nicho oclusal: triângulo arredondado, base ≥ 2,5 mm, profundidade ~1,5 mm, assoalho em colher.",
      "Ângulo apoio/conector menor < 90° para carga axial.",
      "Apoio estendido é útil em molar inclinado.",
      "Apoio interno só em dentossuportada.",
      "Apoio lingual é preferível ao incisal quando possível.",
    ],
    pitfalls: [
      "Achar que qualquer depressão serve como nicho.",
      "Esquecer a redução da crista marginal.",
      "Indicar apoio interno em extremidade livre.",
      "Confundir apoio interno com encaixe de retenção.",
    ],
    mnemonics: [
      "Nicho: 2,5 de base, 1,5 de profundidade, 90° ou menos.",
      "Lingual > incisal quando o cíngulo permite.",
    ],
  },
  {
    id: "retentores",
    number: "07",
    title: "Retentores diretos e grampos",
    subtitle: "Escolher o grampo certo é escolher onde a prótese segura sem machucar",
    minutes: 22,
    tags: ["foco", "cai muito", "visual"],
    source: "McCracken, cap. 7",
    overview:
      "Retentores diretos resistem ao deslocamento vertical da prótese. O grampo é o tipo mais comum. Ele precisa abraçar mais de 180° do dente, ter reciprocidade, ser passivo em posição e usar a retenção mínima necessária.",
    objectives: [
      "Explicar os princípios do desenho de grampos.",
      "Comparar grampo circunferencial, barra, anel, combinado e RPI.",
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
        title: "Tipos de grampo",
        blocks: [
          {
            type: "table",
            head: ["Tipo", "Como funciona", "Melhor indicação", "Limitações"],
            rows: [
              ["Circunferencial", "Abraça o dente vindo da oclusal", "Dentossuportada; padrão em Classe III", "Cobre mais metal; pouco ajuste; estética inferior"],
              ["Barra (I, T, Y)", "Aproxima da retenção vindo da cervical", "Extremidade livre, áreas de modificação, estética", "Contraindicado com retenção tecidual, vestíbulo raso ou inclinação severa"],
              ["Anel", "Contorna quase todo o dente", "Retenção difícil de alcançar", "Cobre muito; precisa de suporte; estética ruim"],
              ["Ação reversa", "Curva em anzol para alcançar retenção abaixo da origem", "Casos limitados em posteriores", "Muito metal; retém alimento; pouca vantagem"],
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
      "Circunferencial é padrão em dentossuportada; barra/RPI em extremidade livre.",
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
