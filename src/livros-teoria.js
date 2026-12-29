// Base completa de "Game Design Theory: A New Philosophy for Understanding Games"
// (Keith Burgun, Prefácio de Reiner Knizia, CRC Press, © 2013, 187 páginas).

export const LIVRO_TEORIA = {
  id: 'teoria',
  rota: 'livros/teoria',
  sigla: 'GDT',
  categoria: 'design',
  titulo: 'Game Design Theory',
  subtitulo: 'Taxonomia de sistemas interativos, elegância (profundidade ÷ complexidade), decisões ambíguas, aleatoriedade, simetria e críticas de gênero',
  autor: 'Keith Burgun (Prefácio de Reiner Knizia)',
  edicao: '1ª Edição (CRC Press, © 2013 · ISBN 978-1-4665-5421-4 · Introdução + 5 capítulos · 187 páginas)',
  url: 'https://www.routledge.com/Game-Design-Theory-A-New-Philosophy-for-Understanding-Games/Burgun/p/book/9781466554207',
};

export const PARTES_TEORIA = {
  definicao: 'I · Definição e Taxonomia de Sistemas Interativos',
  principios: 'II · Princípios de Design, Elegância e Aleatoriedade',
  generos: 'III · História e Crítica de Gêneros (Digitais e Tabuleiro)',
};

export const CAPS_TEORIA = [
  {
    id: 'morte-do-tetris-taxonomia',
    num: 1,
    parte: 'definicao',
    paginas: 'Intro & Cap. 1 · pp. xi–39',
    pt: 'A Morte do Tetris e a Taxonomia de Sistemas Interativos',
    en: 'The Death of Tetris & Taxonomy of Interactive Systems',
    foco: 'Taxonomia',
    resumo: 'Usa o caso clássico de como o Tetris moderno destruiu sua própria tensão (6 peças futuras + Hold Box + Easy Spin) para apresentar a taxonomia concêntrica de Burgun: Sistemas Interativos (Brinquedos) ⊃ Quebra-Cabeças ⊃ Competições ⊃ Jogos de Decisão Ambígua.',
    secoes: [
      ['Intro', 'A Morte do Tetris (como "melhorias" matam o dilema)', 'O Tetris de 1989 brilhava pela **gestão de risco sob incerteza** (arriscar esperar a barra para um Tetris ou fechar um triplo seguro?). Adicionar 6 caixas de próxima peça, *Hold Box* e *Easy Spin* removeu a ambiguidade decisória e transformou um jogo profundo numa corrida puramente mecânica de velocidade.'],
      ['1.1–1.2', 'As 4 Camadas dos Sistemas Interativos', 'Burgun organiza toda mídia interativa em 4 círculos concêntricos: (1) **Sistema Interativo / Brinquedo / Sandbox** (exploração livre sem meta fixa, ex.: *SimCity*, *Garry’s Mod*), (2) **Quebra-Cabeça (Puzzle)** (problema com solução ótima fixa — depois de resolvido, perde o mistério), (3) **Competição (Contest)** (mede execução/força/reflexo sem dilema estratégico, ex.: levantamento de peso) e (4) **Jogo (Game)** (*"um sistema de regras no qual agentes competem tomando decisões ambíguas"*).'],
      ['1.3', 'Por que jogos degradam em Puzzles ou Contests', 'Se um único elemento desbalanceado ou solução ótima for descoberto (como no Jogo da Velha para adultos), o jogo colapsa silenciosamente em um quebra-cabeça resolvido; se a execução pura domina a escolha, vira uma competição de reflexo.'],
    ],
    arquitetura: `Mapa Concêntrico de Sistemas Interativos (Burgun Cap. 1):
  ┌───────────────────────────────────────────────────────────┐
  │ 1. Sistemas Interativos (Brinquedos, Sandboxes, Sims)     │
  │  ┌─────────────────────────────────────────────────────┐  │
  │  │ 2. Puzzles (problema com solução ótima fixa)        │  │
  │  │  ┌───────────────────────────────────────────────┐  │  │
  │  │  │ 3. Contests (competição de execução medida)   │  │  │
  │  │  │  ┌─────────────────────────────────────────┐  │  │  │
  │  │  │  │ 4. GAMES (decisões ambíguas + arte!)    │  │  │  │
  │  │  │  └─────────────────────────────────────────┘  │  │  │
  │  │  └───────────────────────────────────────────────┘  │  │
  │  └─────────────────────────────────────────────────────┘  │
  └───────────────────────────────────────────────────────────┘`,
    decisoes: [
      ['Brinquedo/Puzzle é "pior" que Jogo?', 'Não — parques temáticos, sandboxes e quebra-cabeças são mídias legítimas e valiosas; o erro fatal é julgá-los com a mesma régua ou empilhar regras de jogo competitivo sobre um brinquedo sem propósito claro.'],
      ['Como evitar "matar seu Tetris" com features de conveniência?', 'Antes de adicionar um recurso de "qualidade de vida" (desfazer livre, prévia de 6 turnos, inventário infinito), pergunte: *isso remove fricção chata ou remove o próprio dilema de risco do jogo?*'],
    ],
    tabela: {
      titulo: 'Taxonomia dos 4 Sistemas Interativos (Burgun Cap. 1)',
      colunas: ['Categoria', 'Tem meta?', 'O que testa?', 'Exemplos típicos'],
      linhas: [
        ['Brinquedo / Sandbox', 'Não (livre)', 'Expressão e exploração', 'SimCity, Garry’s Mod, Minecraft Criativo'],
        ['Quebra-Cabeça (Puzzle)', 'Sim (solução)', 'Achar a resposta correta', 'Portal, palavras cruzadas, Jogo da Velha'],
        ['Competição (Contest)', 'Sim (vencer)', 'Execução física/motora', '100 m rasos, tiro ao alvo, ritmo puro'],
        ['Jogo (Strategy Game)', 'Sim (vencer)', 'Decisões ambíguas sob incerteza', 'Go, Poker, Tetris (1989), Xadrez, StarCraft'],
      ],
    },
    armadilhas: 'Chamar tudo de "jogo" e misturar objetivos incompatíveis (ex.: enfiar punições aleatórias num puzzle ou dar informação perfeita num jogo de empurrar a sorte).',
    busca: 'taxonomia sistemas interativos brinquedo toy sandbox puzzle contest jogo game morte do tetris hold box ambiguidade decisao',
    fichas: ['wfc'],
    termos: ['semente'],
    padroes: ['arquitetura-performance'],
    engine: ['arquitetura-runtime'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'mecanismo-central-elegancia',
    num: 2,
    parte: 'principios',
    paginas: 'Cap. 2 · pp. 40–55',
    pt: 'Mecanismo Central, Minimalismo, Elegância e Espaço/Tempo',
    en: 'Core Mechanism, Minimalism, Elegance & Discrete vs. Continuous',
    foco: 'Elegância',
    resumo: 'Define o coração do design de jogos: construir tudo ao redor de um único **Mecanismo Central**, maximizar **Elegância** (profundidade emergente dividida pela complexidade inerente) e escolher conscientemente entre espaço/tempo discreto ou contínuo.',
    secoes: [
      ['2.1–2.2', 'Minimalismo e Mecanismo Central (Core Mechanism)', 'Grandes poetas dizem o máximo no menor número de palavras. Todo jogo sólido nasce de **um único mecanismo central** (o pulo em *Mario*, encaixar tetraminós em *Tetris*, cercar pedras em *Go*) — qualquer subsistema que não sirva ou amplifique esse mecanismo deve ser cortado!'],
      ['2.3', 'Complexidade Inerente vs. Profundidade Emergente (Elegância)', '**Complexidade Inerente** é o custo mental de aprender as regras; **Profundidade Emergente** é o espaço de situações táticas interessantes que nasce delas (*Go* tem poucas regras e profundidade quase infinita). *"Esconder-se atrás da complexidade"* é empilhar 40 sistemas medianos para disfarçar um núcleo raso.'],
      ['2.4', 'Espaço e Tempo Discretos vs. Contínuos · Execução vs. Decisão', 'Em **espaço/tempo discretos** (grades e turnos), o estado é exato (`X=5, Y=4`) e a atenção fica 100% na decisão; em **espaço/tempo contínuos** (`X=0.4164`), entra a habilidade motora/execução e o tempo real — cuidado com o excesso do meio digital de tornar tudo contínuo por padrão quando uma grade traria mais clareza tática.'],
    ],
    arquitetura: `Fórmula da Elegância (Burgun Cap. 2):
                 Profundidade Emergente (decisões ricas por turno)
  Elegância  =  ───────────────────────────────────────────────────
                 Complexidade Inerente (regras para memorizar)

  Regra de corte: se uma mecânica dobra as regras mas soma +5% de profundidade -> CORTE!`,
    decisoes: [
      ['Quando adicionar uma nova regra ou sistema?', 'Apenas quando ela multiplica interações interessantes com o mecanismo central existente — jamais para "aumentar o volume de conteúdo" na caixa.'],
      ['Discreto (grade/turnos) ou Contínuo (tempo real)?', 'Escolha discreto quando o prazer central for leitura clara e cálculo tático; escolha contínuo quando *game feel*, física e timing motor forem o núcleo.'],
    ],
    armadilhas: 'Achar que "mais mecânicas = jogo melhor" (inchaço digital), adicionar sistemas desconectados (ex.: minigame de hacking num shooter tático) ou confundir complexidade burocrática com profundidade estratégica.',
    busca: 'mecanismo central core mechanism minimalismo elegancia complexidade inerente profundidade emergente discreto continuo execucao decisao',
    fichas: ['wfc', 'gramatica'],
    termos: ['loop', 'passo'],
    padroes: ['arquitetura-performance', 'type-object'],
    engine: ['anatomia-mundo'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'aleatoriedade-simetria-balanco',
    num: 3,
    parte: 'principios',
    paginas: 'Cap. 2 · pp. 56–70',
    pt: 'Aleatoriedade (Input vs. Output), Simetria e Explosão de Balanço',
    en: 'Randomness, Solvability, Symmetry & Matchup Complexity',
    foco: 'Balanço',
    resumo: 'Desmonta o papel real da aleatoriedade (essencial em single-player como **Input Randomness**, tóxica como **Output Randomness** extrema), explica solvabilidade e demonstra a matemática explosiva de balancear facções/personagens assimétricos.',
    secoes: [
      ['2.5', 'Aleatoriedade: Input vs. Output e Single-Player', 'Em jogos single-player sem oponente humano imprevisível, alguma **aleatoriedade de entrada (Input Randomness)** (ex.: qual peça cai no *Tetris*, qual sala surge num roguelike) é vital para impedir que o jogo vire um puzzle decorável! Já **aleatoriedade de saída (Output Randomness)** (ex.: errar um tiro com 95% de chance depois de jogar perfeitamente) pune boas decisões e gera frustração.'],
      ['2.6', 'Informação, Solvabilidade e Dificuldade Saudável', 'Jogos de informação perfeita simples podem ser "resolvidos" em tabela; informação oculta ou aleatoriedade de entrada preserva a ambiguidade. Distingue dificuldade saudável (exige melhores decisões) de **dificuldade ruim** (esponjas de HP, memorização cega, punições aleatórias).'],
      ['2.7', 'Simetria vs. Assimetria e a Matemática do Balanço', 'Em jogos simétricos (*Go*, *Tetris*), o balanço é natural. Em jogos **assimétricos** com `N` personagens/facções, o número de confrontos distintos cresce quadraticamente (`N × (N + 1) / 2`): passar de 10 para 30 lutadores salta de **55 para 465 matchups** para balancear!'],
    ],
    arquitetura: `Aleatoriedade Saudável vs. Tóxica:
  Input Randomness  (ANTES da decisão): [Gera situação nova] ─▶ [Jogador decide] ─▶ [Resultado fiel]  (BOM!)
  Output Randomness (DEPOIS da decisão): [Jogador planeja]   ─▶ [Rola dado]      ─▶ [Falha aleatória] (CUIDADO!)

Explosão Assimétrica: 10 classes = 55 matchups · 30 classes = 465 matchups!`,
    decisoes: [
      ['Como manter variedade sem quebrar o balanço assimétrico?', 'Construa variações paramétricas leves sobre regras compartilhadas (simetria modular) em vez de criar 30 exceções que quebram as leis básicas do jogo.'],
      ['Como calibrar aleatoriedade em jogos táticos?', 'Coloque o sorteio **na geração do desafio** (mapa, mão de cartas, próximo inimigo) e faça a **resolução da ação do jogador** determinística ou com variância estreita.'],
    ],
    tabela: {
      titulo: 'Input Randomness vs. Output Randomness (Burgun Cap. 2)',
      colunas: ['Tipo', 'Quando ocorre?', 'Efeito no jogador', 'Exemplos'],
      linhas: [
        ['Input Randomness', 'Antes da decisão', 'Cria problemas inéditos para adaptar tática', 'Próxima peça no Tetris, compra de carta, mapa roguelike'],
        ['Output Randomness', 'Depois da decisão', 'Pode invalidar jogada ótima; arrisca frustração', 'Acerto crítico de 5%, esquiva aleatória, dado pós-plano'],
      ],
    },
    armadilhas: 'Usar aleatoriedade pesada na saída para "mascarar" um design raso, multiplicar classes assimétricas sem orçamento de testes ou confundir dificuldade justa com esponjas de HP.',
    busca: 'aleatoriedade input randomness output randomness sorte solvabilidade simetria assimetria balanco matchups dificuldade',
    fichas: ['ruido', 'wfc'],
    termos: ['semente'],
    padroes: ['type-object'],
    engine: ['matematica-3d'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'falsas-escolhas-ensino-teoria-jogos',
    num: 4,
    parte: 'principios',
    paginas: 'Cap. 2 · pp. 71–94',
    pt: 'Falsas Escolhas, Pecados de Design, Ensino Invisível e Teoria dos Jogos',
    en: 'False Choices, Design Sins, Teaching Your Game & Game Theory',
    foco: 'Decisões Significativas',
    resumo: 'Cataloga os pecados clássicos que corroem jogos (Save-Scumming, Grinding, Escolhas Falsas e Excesso de Opções), ensina a questionar vacas sagradas ("Take Nothing for Granted"), ensinar regras sem tutoriais chatos e aplicar Teoria dos Jogos.',
    secoes: [
      ['2.8', 'Falsas Escolhas e Outros Pecados de Design', 'Lista os grandes inimigos da escolha real: **Save/Load livre** (destrói consequências e estimula *save-scumming*), **Grinding** (recompensar repetição tediosa sem decisão no lugar de habilidade), **Escolhas Dominantes/Falsas** (uma opção é matematicamente superior em todo caso) e **Excesso de Escolhas** (40 armas quase idênticas paralisam o jogador sem criar decisões distintas).'],
      ['2.9', 'Não Tome Nada como Garantido (Take Nothing for Granted)', 'Questiona convenções herdadas por inércia (ex.: por que todo RPG/roguelike precisa de 8 slots de equipamento numérico só para dar `+3%` de dano?). Se um legado não gera escolhas interessantes, remova-o!'],
      ['2.10–2.11', 'Ensinar Seu Jogo & Disciplinas Irmãs (Teoria dos Jogos)', 'Tutoriais longos cheios de caixas de texto entediam: ensine regras por **espaços seguros, feedback imediato e progressão gradual** (estilo fase 1-1 de *Mario*). Conecta design à **Teoria dos Jogos** (Dilema do Prisioneiro, equilíbrio de Nash, incentivos cooperar vs. trair) e psicologia.'],
    ],
    arquitetura: `Detector de Escolha Real (audite cada mecânica):
  1. Existe uma opção estritamente melhor sempre? ──▶ Escolha Falsa (corte ou reequilibre!)
  2. O jogador consegue vencer só repetindo tarefa fácil? ──▶ Grinding (elimine!)
  3. O jogador entende o efeito na 1ª tentativa sem ler 5 telas? ──▶ Ensino Invisível!`,
    decisoes: [
      ['Save Anywhere vs. Consequência Real?', 'Em jogos táticos/roguelikes baseados em gestão de risco, *save-on-exit* (ou checkpoints honestos) preserva a tensão das escolhas — *save-scumming* transforma risco em tedioso recarregamento.'],
      ['Como substituir tutoriais de texto?', 'Coloque um obstáculo isolado que só pode ser vencido com a nova mecânica em segurança (sem punição fatal) e mostre o resultado claro na tela.'],
    ],
    armadilhas: 'Encher o jogo de itens com `+1%` de status (falsas escolhas), premiar horas de grinding em vez de domínio ou abrir o jogo com 10 minutos de caixas de texto explicando botões.',
    busca: 'falsas escolhas false choices save scumming grinding escolha dominante excesso opcoes ensinar jogo tutorial invisivel teoria dos jogos dilema prisioneiro',
    fichas: ['foco'],
    termos: ['checkpoint', 'fsm'],
    padroes: ['state', 'command'],
    engine: ['gameplay-chunks'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'critica-generos-digitais',
    num: 5,
    parte: 'generos',
    paginas: 'Caps. 3–4 · pp. 63–132',
    pt: 'Evolução Histórica e Crítica Estrutural dos Gêneros Digitais',
    en: 'Historical Lineage & Structural Critiques of Video Game Genres',
    foco: 'Análise de Gêneros',
    resumo: 'Revisa a evolução de jogos de tabuleiro antigos, cartas e gerações digitais para auditar falhas estruturais recorrentes em cada gênero moderno: Brawlers, Ação 3D, RTS, TBS, RPGs, Corrida, Luta, FPS e Plataformas.',
    secoes: [
      ['3.1–3.4', 'Raízes em tabuleiros, esportes, cartas e gerações digitais', 'Mostra como jogos antigos (*Go*, xadrez, cartas) evoluíram por séculos de refino de elegância, enquanto videogames explodiram em gráficos e hardware muito mais rápido do que em teoria formal de regras.'],
      ['4.1–4.5', 'Ação, Estratégia e RPGs sob a lente da decisão', '**Problemas comuns:** excesso de conteúdo descartável, curvas de poder quebradas e dificuldade inconsistente. **RTS:** execução/APM frequentemente esmaga estratégia pura; **TBS:** mais espaço para decisão limpa; **RPGs:** números inflados e grinding muitas vezes substituem escolhas táticas genuínas.'],
      ['4.6–4.11', 'Corrida, Luta, FPS, Plataformas e o dilema do 3D', '**Luta:** excelente equilíbrio entre leitura mental (*yomi*), espaço e risco-recompensa; **FPS:** tensão de posicionamento e informação parcial; **Plataformas:** ciclo puro de tensão-e-liberação no pulo — e a crítica provocadora de Burgun aos **plataformas 3D** (perda de precisão espacial de profundidade comparada ao 2D, exigindo sombras de contato diretas sob os pés!).'],
    ],
    arquitetura: `Auditoria por Gênero (Burgun Cap. 4):
  RTS / Ação  ─▶ O jogador perde por má decisão ou por brigar com a interface/APM?
  RPG         ─▶ O combate exige tática ou apenas nível maior por grinding?
  Plataforma  ─▶ A posição de pouso é 100% legível (sombra de contato em 3D!)?`,
    decisoes: [
      ['Como mitigar o problema de profundidade em plataformas 3D?', 'Adicione **sombra de contato vertical fixa** diretamente sob o personagem em todos os saltos, câmera bem enquadrada e generosidade de pouso (*coyote time*).'],
      ['Como evitar que RPGs virem pura aritmética de grinding?', 'Limite a escala de níveis/HP e torne cada habilidade uma ferramenta situacional (posicionamento, interrupção, sinergia) em vez de números maiores.'],
    ],
    armadilhas: 'Herdar todos os vícios de um gênero (grinding em RPG, câmera confusa em ação 3D, execução punitiva em RTS) sem perguntar o que realmente gera decisões divertidas.',
    busca: 'critica generos video games historia rts tbs rpg fps luta plataforma 3d profundidade brawler corrida',
    fichas: ['sombra', 'foco'],
    termos: ['colisao', 'loop'],
    padroes: ['game-loop', 'state'],
    engine: ['alem-do-motor', 'colisao-fisica'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'critica-jogos-tabuleiro-coop',
    num: 6,
    parte: 'generos',
    paginas: 'Cap. 5 · pp. 133–175',
    pt: 'Lições dos Jogos de Tabuleiro: Área, Leilão, Cooperativos e Cartas',
    en: 'Board Game Lessons: Area Control, Bidding, Co-op Quarterbacking & Cards',
    foco: 'Sistemas de Mesa',
    resumo: 'Extrai lições valiosíssimas do design de Eurogames e jogos de mesa para criadores digitais: controle de área, leilões, o problema do "Jogador Alfa" em jogos cooperativos, alocação de trabalhadores e deck-building.',
    secoes: [
      ['5.1–5.3', 'Controle de Área, Leilões (Bidding) e Wargames', '**Controle de área:** interações ricas entre jogadores em mapa compartilhado (cuidado com efeito "kingmaker" em 3+ jogadores). **Leilões:** precificação dinâmica emergente (limite rodadas de lance para evitar arrasto).'],
      ['5.4–5.6', 'Cooperativos (o problema do Jogador Alfa) e Worker-Placement', 'Em jogos **cooperativos** com informação aberta, o jogador mais experiente acaba ditando todas as jogadas do grupo (*Alpha Player / Quarterbacking*). Soluções clássicas: **informação oculta**, **limites de comunicação**, **tempo real** ou um **traidor secreto**! **Worker-Placement:** bloqueio indireto elegante sem combate destrutivo.'],
      ['5.7', 'Jogos de Cartas, CCGs vs. Deck-Builders', 'Mostra por que o baralho padrão é um laboratório perfeito de elegância, critica o *pay-to-win* e sorte extrema em CCGs e elogia **Deck-Builders** (*Dominion*, *Puzzle Strike*) por transformar a construção do baralho na própria partida!'],
    ],
    arquitetura: `Resolvendo o "Jogador Alfa" em Cooperativos:
  Informação 100% aberta + sem pressão ──▶ 1 jogador manda em todos (Quarterbacking)
  Soluções: [Mão oculta] · [Papel assimétrico sob tempo real] · [Traidor secreto]`,
    decisoes: [
      ['Por que designers digitais devem estudar Eurogames?', 'Sem gráficos 3D para distrair, jogos de tabuleiro são obrigados a manter **alta elegância** — cada regra extra precisa caber na cabeça humana e valer o espaço na mesa.'],
    ],
    tabela: {
      titulo: 'Mecânicas de Tabuleiro e Lições para Jogos Digitais (Cap. 5)',
      colunas: ['Família', 'Força central', 'Armadilha clássica', 'Contramedida'],
      linhas: [
        ['Controle de Área', 'Tensão espacial multi-jogador', 'Kingmaker (perdedor escolhe vencedor)', 'Pontuação oculta ou objetivos secretos'],
        ['Leilão (Bidding)', 'Economia auto-balanceada pelos jogadores', 'Rodadas intermináveis de +1 moeda', 'Lance selado único ou 3–4 degraus fixos'],
        ['Cooperativo', 'Camaradagem contra o sistema', 'Jogador Alfa (quarterbacking)', 'Info oculta, tempo real ou traidor oculto'],
        ['Deck-Building', 'Construção do motor durante a partida', 'Efeito bola de neve / baralho entupido', 'Cartas de descarte/trashing e limites claros'],
      ],
    },
    armadilhas: 'Criar jogos cooperativos de turno onde 1 jogador resolve tudo pelos outros, ou importar sistemas de cartas puramente baseados em sorte sem mitigação tática.',
    busca: 'jogos tabuleiro board games eurogames area control leilao bidding cooperativo jogador alfa quarterbacking traidor worker placement deck building ccg',
    fichas: ['wfc'],
    termos: ['semente'],
    padroes: ['type-object', 'command'],
    engine: ['anatomia-mundo'],
    prompt: 'elegancia-regras',
  },
];

export const MAP_TEORIA = Object.fromEntries(CAPS_TEORIA.map(c => [c.id, c]));
