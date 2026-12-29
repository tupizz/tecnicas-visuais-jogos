// Base completa de "Interactive Storytelling: Techniques for 21st Century Fiction"
// (Andrew Glassner, A K Peters / CRC Press, © 2004, 529 páginas · Todas as 5 partes e 14 capítulos).

export const LIVRO_STORYTELLING = {
  id: 'storytelling',
  rota: 'livros/storytelling',
  sigla: 'IST',
  categoria: 'narrativa',
  titulo: 'Interactive Storytelling',
  subtitulo: 'Técnicas de ficção do século XXI: psicologia de personagens, trama, estruturas ramificadas e hipertexto, armadilhas da interatividade e Story Environments',
  autor: 'Andrew Glassner',
  edicao: '1ª Edição (A K Peters / CRC Press, © 2004 · 5 partes · 14 capítulos · 529 páginas)',
  url: 'https://www.routledge.com/Interactive-Storytelling-Techniques-for-21st-Century-Fiction/Glassner/p/book/9781568812212',
};

export const PARTES_STORYTELLING = {
  narrativa: 'I–II · Pessoas, Personagens, Trama e Técnicas de História (Caps. 1–4)',
  jogo: 'III · Experiência de Jogo, Regras e Gameplay (Caps. 5–7)',
  fusao: 'IV–V · Fusão, Ramificação, Armadilhas e Story Environments (Caps. 8–14)',
};

export const CAPS_STORYTELLING = [
  {
    id: 'pessoas-historias-personagem',
    num: 1,
    parte: 'narrativa',
    paginas: 'Caps. 1–2 · pp. 3–52',
    pt: 'Pessoas, Histórias, Jogos e Arquitetura Psicológica de Personagem',
    en: 'People, Stories, Games & Character Psychology (Glassner Ch. 1–2)',
    foco: 'Psicologia de Personagem',
    resumo: 'Analisa por que humanos amam tanto histórias quanto jogos e constrói o modelo de **Personagem em 3 Camadas** de Glassner (máscara social, valores/falhas internas e objetivo ativo sob pressão).',
    secoes: [
      ['Cap. 1', 'Pessoas, Histórias e Jogos', 'Histórias exploram **transformação emocional** controlada pelo autor; jogos exploram **agência e domínio** controlados pelo jogador. Fundir os dois exige projetar personagens e mundos que respondam dramaticamente às escolhas humanas!'],
      ['Cap. 2', 'Arquitetura de Personagem (Máscara, Falha e Arco)', 'Personagens críveis vivem tensão entre sua **Máscara Pública** (como querem ser vistos), sua **Verdade/Falha Interna** (medo, orgulho, carência) e um **Objetivo Concreto** que os empurra à ação. Uma criatura ou alienígena só assusta de verdade quando aciona a falha específica do herói!'],
    ],
    arquitetura: `Modelo de Personagem (Glassner Cap. 2):
  [ Máscara Externa ]  <── tensão ──>  [ Falha / Medo Interno ]
            │                                     │
            └──────────▶ [ Escolhas sob Pressão ] ◀┘  (revelam caráter real!)`,
    decisoes: [
      ['Como criar um antagonista ou obstáculo que importa?', 'Desenhe o obstáculo para testar exatamente a **fraqueza psicológica ou física** do protagonista — o confronto deixa de ser genérico e passa a contar história.'],
    ],
    armadilhas: 'Descrever personagens apenas por aparência visual ou ficha de atributos numéricos sem definir o que temem perder ou que contradição carregam.',
    busca: 'glassner interactive storytelling pessoas historias personagem psicologia mascara falha arco objetivo',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['type-object'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'trama-tecnicas-narrativas',
    num: 2,
    parte: 'narrativa',
    paginas: 'Caps. 3–4 · pp. 53–124',
    pt: 'Trama, Curva de Tensão e Técnicas de Narrativa',
    en: 'Plot Structure, Pacing & Story Technique (Glassner Ch. 3–4)',
    foco: 'Trama e Ritmo',
    resumo: 'Cobre a mecânica interna de **Plot** (curva de tensão, pontos de virada, subtramas, promessa e pagamento) e ferramentas clássicas de **Story Technique** (ponto de vista, *foreshadowing*, ironia dramática e suspense).',
    secoes: [
      ['Cap. 3', 'Trama, Curva de Tensão e Causalidade', 'Uma trama não é "A e depois B e depois C", mas **"A, POR ISSO B, MAS C"** (causalidade + conflito!). Alterna picos de tensão e vales de respiro para evitar fadiga emocional — tensão constante a 100% anestesia o jogador!'],
      ['Cap. 4', 'Técnicas de História: Foreshadowing, Ironia e Suspense', '**Foreshadowing** planta pistas visuais/verbais cedo para que a reviravolta pareça inevitável (e nunca trapaça!); **Suspense** nasce quando o jogador vê a bomba sob a mesa antes de ela explodir, não de um susto aleatório; **Ponto de Vista** define o que o jogador sabe vs. o que o mundo esconde.'],
    ],
    arquitetura: `Curva Saudável de Ritmo (Tensão × Respiro):
  Tensão ▲              /\         /\
         │      /\     /  \   /\  /  \  (clímax)
         │  ___/  \___/    \_/  \/    \___ (resolução)
         └────────────────────────────────▶ Tempo (vales dão contraste aos picos!)`,
    decisoes: [
      ['Como aplicar foreshadowing em um jogo interativo?', 'Mostre o recurso, inimigo ou ameaça em contexto seguro 20 minutos antes do clímax — quando a reviravolta chegar, o jogador sente inteligência ("eu vi os sinais!"), nunca arbitrariedade.'],
    ],
    armadilhas: 'Manter ação frenética sem nenhum vale de descanso (causa exaustão) ou tirar reviravoltas da cartola sem pistas prévias (*deus ex machina*).',
    busca: 'glassner trama plot curva tensao ritmo pacing causalidade foreshadowing suspense ironia dramatica ponto de vista',
    fichas: ['foco', 'neblina'],
    termos: ['cadencia'],
    padroes: ['state'],
    engine: ['alem-do-motor'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'estrutura-jogo-regras-gameplay',
    num: 3,
    parte: 'jogo',
    paginas: 'Caps. 5–7 · pp. 125–196',
    pt: 'Experiência de Jogo, Regras, Pontuação e Gameplay',
    en: 'Game Experience, Rules, Scoring & Gameplay (Glassner Ch. 5–7)',
    foco: 'Sistemas de Jogo',
    resumo: 'Examina a outra metade da equação — o que torna um jogo envolvente — cobrindo estado de fluxo (*Flow*), incentivos criados por regras e pontuação, e como alinhar as recompensas mecânicas ao tema da história.',
    secoes: [
      ['Cap. 5', 'Experiência de Jogo e Fluxo (Flow)', 'Jogadores entram em *Flow* quando o desafio acompanha sua habilidade crescente e o feedback é claro; qualquer quebra abrupta de interface, regra injusta ou interrupção narrativa expulsa o jogador desse estado.'],
      ['Caps. 6–7', 'Regras, Pontuação e Gameplay Alinhado ao Tema', '**As regras e o placar são o verdadeiro argumento moral do jogo:** se o roteiro diz "seja um diplomata pacífico" mas o sistema só dá XP e loot por eliminar inimigos, o jogador seguirá a pontuação! Alinhe incentivos mecânicos diretamente ao arco dramático.'],
    ],
    arquitetura: `Alinhamento Mecânica ↔ Narrativa (Glassner Caps. 6–7):
  O que o placar / XP / loot recompensa?  ===  O que o tema da história celebra!
  Se divergirem ──▶ Dissonância Ludonarrativa (o jogador sempre obedece às regras!)`,
    decisoes: [
      ['Como evitar dissonância entre história e pontuação?', 'Audite cada fonte de XP, moedas e conquistas: se uma escolha narrativa "nobre" ou furtiva rende menos recompensa que o combate brutal, equilibre as recompensas sistêmicas!'],
    ],
    armadilhas: 'Escrever um tema sobre compaixão ou investigação num jogo cujas regras e recompensas incentivam apenas destruição e coleta rápida.',
    busca: 'glassner experiencia jogo flow regras pontuacao scoring gameplay dissonancia incentivos tema',
    fichas: ['foco'],
    termos: ['loop', 'checkpoint'],
    padroes: ['command', 'state'],
    engine: ['gameplay-chunks'],
    prompt: 'elegancia-regras',
  },
  {
    id: 'estruturas-fusao-ramificacao-hipertexto',
    num: 4,
    parte: 'fusao',
    paginas: 'Caps. 8–9 · pp. 197–258',
    pt: 'Estruturas de Fusão, Narrativas Ramificadas e Hipertexto',
    en: 'Merging Structures, Branching Narratives & Hypertext (Glassner Ch. 8–9)',
    foco: 'Arquitetura Interativa',
    resumo: 'Disseca todas as topologias que tentam unir história e interatividade — **Linear, Árvore Ramificada, Colar de Pérolas (String of Pearls), Convergência (Foldback), Estrutura Aberta e Hipertexto** — mostrando exatamente onde cada uma brilha ou explode.',
    secoes: [
      ['Cap. 8', 'Estruturas para Fundir História e Jogo', 'Compara o espectro completo (de livros/filmes a jogos sociais e RPGs): **String of Pearls** (arenas livres conectadas por pérolas narrativas), **Foldback / Braided** (ramos divergem e se reencontram transformados) e **Estruturas Abertas** baseadas em estado do mundo.'],
      ['Cap. 9', 'Ramificação Pura (Explosão Combinatória) e Hipertexto', 'Prova a matemática implacável das árvores puras: apenas 10 escolhas binárias geram `2¹⁰ = 1.024` finais distintos — 99,9% do conteúdo produzido jamais será visto por um único jogador! Mostra como **hipertexto / nós recombináveis** e **variáveis de estado** entregam percepção real de escolha sem custo exponencial.'],
    ],
    arquitetura: `Topologias de História Interativa (Glassner Caps. 8–9):
  Árvore Pura:      ● ─▶ ●● ─▶ ●●●● ─▶ 2^N folhas (insustentável!)
  Colar de Pérolas: [Arena livre] ─▶ (Pérola) ─▶ [Arena livre] ─▶ (Pérola)
  Foldback / Braids: ● ─▶ [Ramo A / Ramo B] ─▶ (Nó comum + flags mudam diálogo!)`,
    decisoes: [
      ['Quando escolher Hipertexto/Storylets vs. Foldback?', 'Use **Foldback** quando precisa de atos dramáticos crescentes e clímax controlado; use **Storylets/Hipertexto** (nós desbloqueados por pré-condições de estado) para mundos exploráveis e ficção emergente (*80 Days*, *Fallen London*).'],
    ],
    tabela: {
      titulo: 'Topologias de Fusão História × Jogo (Glassner Caps. 8–9)',
      colunas: ['Topologia', 'Crescimento de Conteúdo', 'Sensação de Agência', 'Risco principal'],
      linhas: [
        ['Árvore Ramificada Pura', 'Exponencial (2^N)', 'Altíssima', 'Inviável para jogos longos; 95%+ fica invisível'],
        ['Colar de Pérolas', 'Linear O(N)', 'Tática (local)', 'Escolhas locais raramente mudam o arco macro'],
        ['Foldback / Trançada', 'Linear + flags', 'Alta (se reconhecida)', 'Parece falsa se os ramos convergirem sem memória'],
        ['Storylets / Hipertexto', 'Modular O(N)', 'Muito alta', 'Exige curadoria cuidadosa para manter ritmo/clímax'],
      ],
    },
    armadilhas: 'Desenhar uma árvore ramificada sem nós de convergência nem controle de escopo, ou convergir ramos sem que nenhum personagem se lembre do que o jogador escolheu.',
    busca: 'glassner estruturas fusao branching ramificacao explosao combinatoria hipertexto string of pearls colar perolas foldback storylets',
    fichas: ['foco'],
    termos: ['fsm', 'checkpoint'],
    padroes: ['state', 'type-object'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'armadilhas-comuns-ficcao-interativa',
    num: 5,
    parte: 'fusao',
    paginas: 'Cap. 10 · pp. 259–290',
    pt: 'As Armadilhas Clássicas da Narrativa Interativa',
    en: 'Common Pitfalls: Agency Theft, Moon Logic, Painful Repeats & Deception',
    foco: 'Armadilhas',
    resumo: 'Um dos capítulos mais práticos de toda a literatura de jogos: lista as falhas que quebram a imersão interativa — **Mito da Interatividade, Exigências Inúteis, Lógica Lunar, Repetição Dolorosa, Ações Ocultas e Cutscenes Climáticas que Roubam o Controle**.',
    secoes: [
      ['10.1', 'O Mito da Interatividade, Decepção e Ações Ocultas', 'Falsa interatividade dá cliques vazios sem efeito; **Decepção** viola regras implícitas do mundo; **Ações Ocultas** e **Complexidade Arbitrária ("Moon Logic")** obrigam o jogador a testar combinações absurdas de itens para avançar na trama!'],
      ['10.2', 'Repetição Dolorosa e Dificuldade Mal Calibrada', '**Repita sem Dor (*Repeat Painlessly*):** nunca obrigue o jogador a reassistir uma cena de 2 minutos ou refazer 5 minutos de caminhada toda vez que morre no chefe! Se o jogador precisa testar hipóteses, checkpoints devem ficar no exato segundo antes do desafio.'],
      ['10.3', 'Cutscenes Climáticas (Roubo de Agência) e Perfilamento', '**O maior pecado da narrativa em jogos:** você joga 10 horas para derrotar o vilão — e no momento decisivo o jogo tira o controle e o personagem age sozinho numa **cutscene climática** ("Ei, aquele personagem era EU!"). O clímax deve ser **jogado** pelo jogador!'],
    ],
    arquitetura: `Lista Negra de Armadilhas Interativas (Glassner Cap. 10):
  ✗ Cutscene climática tomando o controle no golpe final
  ✗ Repetição dolorosa (morrer -> reassistir diálogo antes do chefe)
  ✗ Moon Logic / ações ocultas sem pista lógica no mundo
  ✗ Decepção / quebrar promessas do contrato com o jogador`,
    decisoes: [
      ['Como projetar um clímax inesquecível sem roubar o controle?', 'Deixe o jogador executar a ação ou decisão final diretamente nos controles (com encenação épica in-engine ao redor), reservando a cutscene apenas para o epílogo consequente.'],
    ],
    armadilhas: 'Colocar checkpoint antes de diálogos longos, usar soluções de puzzle ilógicas que só o autor entende ou tirar o controle do jogador no momento emocional mais alto do jogo.',
    busca: 'glassner armadilhas common pitfalls mito interatividade moon logic repeat painlessly repeticao cutscene climatica roubo agencia deception',
    fichas: ['foco'],
    termos: ['checkpoint', 'cadencia'],
    padroes: ['state', 'command'],
    engine: ['alem-do-motor', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'story-environments-intensidade-participacao',
    num: 6,
    parte: 'fusao',
    paginas: 'Caps. 11–12 · pp. 291–396',
    pt: 'Story Environments, Intensidade de Participação e Investimento',
    en: 'Story Environments, Participation Intensity & World as Character (Ch. 11–12)',
    foco: 'Mundos Reativos',
    resumo: 'A grande contribuição visionária de Glassner: **Story Environments** — mundos adaptativos com personagens autônomos, a lei da **Intensidade de Participação** (oscilações bruscas destroem o *Flow*!) e a diferença entre **Participação e Investimento**.',
    secoes: [
      ['12.1', 'Arquitetura de Story Environments (Adaptação, Estrutura e Apresentação)', 'Em vez de roteiros rígidos, um *Story Environment* separa: (1) **Mundo/Personagens com objetivos próprios** que vivem mesmo fora da câmera, (2) **Diretor/Adaptador de Estrutura** que molda eventos às ações do jogador e (3) **Apresentação** dramática coerente.'],
      ['12.2', 'Intensidade de Participação (A Lei do Flow Narrativo)', 'Glassner cunha um conceito crucial: **uma mudança brusca na Intensidade de Participação destrói o *Flow***! Alternar violentamente entre 100% de controle frenético e 0% de controle (5 minutos de filme passivo) causa choque — faça transições graduais ou mantenha micro-participação ativa!'],
      ['12.3', 'Participação vs. Investimento e o Ambiente como Personagem', 'Distingue o **investimento do jogador** do **investimento do personagem** (você pode se importar muito com uma fase enquanto Mario só corre) e mostra como o **Ambiente como Personagem** (clima, cidade viva, arquitetura que reage e muda de humor) eleva o drama sistêmico.'],
    ],
    arquitetura: `Story Environment Adaptativo (Glassner Cap. 12):
  [ Personagens c/ Metas Próprias ] + [ Ambiente como Personagem ]
                 │                                │
                 ▼                                ▼
  [ Diretor Adaptativo ] ◀── Ações do Jogador (Intensidade de Participação suave!)`,
    decisoes: [
      ['Como suavizar mudanças de Intensidade de Participação?', 'Durante sequências narrativas, mantenha o jogador caminhando, olhando ao redor, escolhendo respostas ou interagindo com objetos (30–60% de participação) em vez de cair de 100% para 0% bruscamente!'],
    ],
    tabela: {
      titulo: 'História Roteirizada vs. Story Environment Adaptativo (Cap. 12)',
      colunas: ['Dimensão', 'Roteiro Tradicional', 'Story Environment (Glassner)'],
      linhas: [
        ['NPCs fora da câmera', 'Congelados esperando gatilho', 'Perseguem metas próprias e reagem ao mundo'],
        ['Participação do jogador', 'Alterna 100% jogo ↔ 0% cutscene', 'Intensidade contínua e suave (preserva Flow)'],
        ['Papel do ambiente', 'Cenário estático de fundo', 'Ambiente atua como personagem vivo e reativo'],
        ['Rejogabilidade', 'Baixa (mesma sequência)', 'Alta (eventos emergem da relação jogador × mundo)'],
      ],
    },
    armadilhas: 'Alternar bruscamente entre ação intensa e longas cenas passivas sem transição, ou construir NPCs puramente reativos sem objetivos próprios que lhes deem vida.',
    busca: 'glassner story environments intensidade participacao participation intensity flow investimento ambiente como personagem adaptativo drama manager',
    fichas: ['foco', 'vento', 'bruma'],
    termos: ['fsm', 'navmesh'],
    padroes: ['state', 'observer', 'event-queue'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'design-para-participacao-experimentos',
    num: 7,
    parte: 'fusao',
    paginas: 'Caps. 13–14 · pp. 397–470',
    pt: 'Projetando para Participação, Reputação e Experimentos Práticos',
    en: 'Designing for Participation, Reputation & Practical Experiments (Ch. 13–14)',
    foco: 'Participação',
    resumo: 'Fecha o livro transformando teoria em prática: como equilibrar personagens-tipo (*stock*) e profundos, construir sistemas de reputação legíveis e calibrar o nível de protagonismo para jogadores casuais ou entusiastas.',
    secoes: [
      ['Cap. 13', 'Projetando para Participação (Personagens, Reputação e Papéis)', 'Ensina a dosar **personagens de apoio (stock)** instantaneamente legíveis ao lado de protagonistas complexos, modelar **reputação visível** (ações constroem a fama do jogador ou do vilão no mundo) e oferecer degraus confortáveis de participação para novatos e veteranos.'],
      ['Cap. 14', 'Experimentos de Ficção Participativa', 'Aplica o método em estudos concretos mostrando como combinar regras simples, metas de NPCs, restrições espaciais e sinais de humor/estado para que histórias memoráveis nasçam da interação — base direta para agentes narrativos modernos e mundos com IA!'],
    ],
    arquitetura: `Loop de Reputação & Participação Legível:
  Ação Pública do Jogador ─▶ Atualiza Reputação / Humor dos NPCs
       ─▶ NPCs comentam, mudam postura ou abrem/fecham rotas ─▶ Jogador sente impacto real!`,
    decisoes: [
      ['Como aplicar Story Environments na era de LLMs?', 'Não entregue texto livre sem regras a um LLM: dê a cada NPC metas claras, memória de reputação, limites de personalidade e primitivas de ação (Sandbox + Story Environment) para gerar drama coerente e verificável!'],
    ],
    armadilhas: 'Criar sistemas de reputação invisíveis que nunca mudam como o mundo trata o jogador, ou forçar improvisação pesada sem dar contexto e sinais claros.',
    busca: 'glassner design participacao reputacao stock characters experimentos agentes narrativos ia historia emergente',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['subclass-sandbox', 'type-object'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
];

export const MAP_STORYTELLING = Object.fromEntries(CAPS_STORYTELLING.map(c => [c.id, c]));
