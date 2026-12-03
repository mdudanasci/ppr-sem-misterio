# PPR, sem mistério — caderno de reabilitação oral

Site de estudos feito para a prova de **Reabilitação Oral**, com foco em **Prótese Parcial Removível (PPR)** e uma revisão de apoio de **Prótese Total (PT)**.

## Como abrir

### Opção 1 — direto pelo arquivo
Dê **duplo clique em `index.html`**. O site funciona offline, sem instalar nada.
O progresso é salvo no próprio navegador (localStorage).

### Opção 2 — com servidor local (recomendado)
Clique com o botão direito em **`servir.ps1`** → **Executar com PowerShell**.
O navegador abre em `http://localhost:4598` e os PDFs da biblioteca abrem no próprio site.
Para parar o servidor, feche a janela do PowerShell.

Também existe o **`abrir-site.bat`**: duplo clique nele para iniciar o servidor e abrir o navegador.

> Se o Node.js não estiver instalado, use a opção 1. O site inteiro funciona como arquivo estático.

> **Versão pública no GitHub Pages:** os PDFs completos não são publicados no repositório por tamanho e direitos autorais. Na versão local, a pasta `livros/` continua funcionando normalmente. Na versão online, a Biblioteca avisa que os arquivos estão apenas na cópia local.

**Site publicado:** https://mdudanasci.github.io/ppr-sem-misterio/
Para atualizar depois de editar, use o **`publicar.ps1`**.

## O que tem

| Área | Conteúdo |
|---|---|
| **Planejamento** | 6 arcadas interativas para montar a PPR e receber correção item por item, com mapa de dentes, nota e gabarito comentado |
| **Resumos** | 15 módulos de PPR + 10 capítulos de PT, com pontos-chave, tabelas, diagramas e pegadinhas de prova |
| **Flashcards** | 209 cartões (117 de PPR + 92 de PT), com repetição espaçada e filtros por módulo |
| **Questões** | 158 questões comentadas (97 de PPR + 61 de PT), em treino ou simulado cronometrado |
| **Casos clínicos** | 12 casos no estilo PPR Challenge, com raciocínio esperado para cada pergunta |
| **Prótese Total** | Hub de revisão com resumão do Telles, 92 flashcards, 61 questões e 4 casos discursivos |
| **Glossário** | 45 termos essenciais |
| **Plano de 7 dias** | Trilha com 28 tarefas, data da prova e progresso salvo |
| **Biblioteca** | Links para os PDFs usados como fonte |

### Foco da prova de PPR
1. Fundamentos e terminologia
2. Classificação de Kennedy e regras de Applegate
3. Biomecânica: suporte, movimentos, fulcro e alavancas
4. Elementos da PPR
5. Conectores maiores e menores
6. Apoios e nichos
7. Retentores diretos e grampos (RPI/RPA)
8. Retentores indiretos
9. Bases, dentes e oclusão
10. Planejamento passo a passo
11. Delineamento e preparo de boca
12. Moldagem e modelos
13. Confecção laboratorial
14. Instalação e manutenção
15. Cola de véspera

### Área de planejamento
A professora dá a arcada; aqui você escolhe:
- classificação de Kennedy e modificação;
- tipo de suporte;
- pilares e apoios clicando nos dentes;
- conector maior;
- retenção direta e indireta;
- base e tipo de moldagem.

O site corrige decisão por decisão, mostra a nota, o que ficou parcial, o planejamento esperado e um gabarito comentado. As tentativas ficam salvas por caso.

### Área de Prótese Total
O hub **Prótese total** reúne:
- **resumão** baseado no Telles, do exame à manutenção;
- **92 flashcards** de PT;
- **61 questões** comentadas de PT;
- **4 casos discursivos**;
- os **10 capítulos completos** de PT.

## Atalhos

- **Ctrl + K**: buscar em resumos, planejamento, glossário e casos.
- **Espaço**: virar o flashcard.
- **1 / 2 / 3 / 4**: avaliar o flashcard (errei / difícil / bom / fácil).
- **1–4**: escolher alternativa na questão.
- **Enter**: confirmar resposta ou avançar.
- **B**: salvar questão para revisar.
- **Clique ou Enter nos dentes**: selecionar pilares e apoios no planejamento.

## Como o progresso funciona

- Resumos lidos, cartões, questões, casos, plano e data da prova ficam no **localStorage** do navegador.
- Nada é enviado para servidor ou nuvem.
- Para zerar o progresso, abra o console do navegador (**F12**) e execute:

```js
localStorage.removeItem("ppr-caderno-v1");
location.reload();
```

## Fontes

- **McCracken — Prótese Parcial Removível**, Carr & Brown, 12ª edição (Elsevier). Base principal de PPR.
- **Prótese Parcial Removível** — livro digitalizado usado na disciplina (PDF em imagens).
- **Prótese Total Convencional — Livro do Estudante**, Daniel Telles et al. Revisão de apoio de PT.
- **PPR Challenge** — atividade de planejamento e biomecânica da disciplina.
- Questões, flashcards, resumos e casos deste site são **autorais**, com referência ao capítulo/fonte correspondente.

> Material de estudo. Não substitui a leitura das fontes, as aulas, as orientações da professora ou o julgamento clínico.

## Estrutura

```
estudo-protese/
├─ index.html
├─ assets/
│  ├─ css/styles.css
│  ├─ img/                  (esquemas das questões de PT)
│  └─ js/
│     ├─ data-modules-1.js  (módulos PPR 01–05)
│     ├─ data-modules-2.js  (módulos PPR 06–10)
│     ├─ data-modules-3.js  (módulos PPR 11–15)
│     ├─ data-flashcards-ppr.js
│     ├─ data-questions-ppr.js
│     ├─ data-cases.js      (casos, glossário e plano)
│     ├─ data-pt.js         (conteúdo de Prótese Total)
│     ├─ data-planning.js   (arcadas e gabaritos de planejamento)
│     ├─ data-pt-summary.js (resumão de PT)
│     ├─ app-core.js
│     ├─ app-views.js
│     ├─ app-sessions.js
│     ├─ app-planning.js
│     └─ app-events.js
├─ livros/                  (PDFs de referência)
├─ servir.mjs
├─ servir.ps1
└─ abrir-site.bat
```
