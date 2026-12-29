// Base completa dos 9 capítulos de "The Game Narrative Toolbox"
// (Tobias Heussner, Toiya Kristen Finley, Jennifer Brandes Hepler, Ann Lemay — Focal Press, © 2015, 263 páginas).

export const LIVRO_NARRATIVA = {
  id: 'narrativa',
  rota: 'livros/narrativa',
  sigla: 'GNT',
  categoria: 'narrativa',
  titulo: 'The Game Narrative Toolbox',
  subtitulo: 'Do conceito ao polimento: narrativa interativa, iceberg de worldbuilding, personagens, árvores de diálogo, produção, cutscenes e troubleshooting',
  autor: 'Tobias Heussner, Toiya Kristen Finley, Jennifer Brandes Hepler & Ann Lemay',
  edicao: '1ª Edição (Focal Press, © 2015 · ISBN 978-1-138-78708-7 · 9 capítulos · 263 páginas)',
  url: 'https://www.routledge.com/The-Game-Narrative-Toolbox/Heussner-Finley-Hepler-Lemay/p/book/9781138787087',
};

export const PARTES_NARRATIVA = {
  fundamentos: 'I · Fundamentos, Conceito e Mundo',
  elementos: 'II · Personagens e Estrutura de História',
  producao: 'III · Implementação, Diálogo, Cutscenes e Revisão',
};

export const CAPS_NARRATIVA = [
  {
    id: 'o-que-e-narrative-design',
    num: 1,
    parte: 'fundamentos',
    paginas: 'Cap. 1 · pp. 1–22',
    pt: 'O que é Narrative Design? (Papel e Integração na Equipe)',
    en: 'What Is Narrative Design? Role & Team Nexus',
    foco: 'Papel e Colaboração',
    resumo: 'Define a fronteira entre **Game Writer** (escreve falas, textos, cenas) e **Narrative Designer** (arquiteta *como* a história se funde às mecânicas, UI, áudio e level design) — atuando como o nexo de informação de toda a equipe.',
    secoes: [
      ['1.1', 'Campeão da história interativa', 'O Narrative Designer combina visão de escritor com visão de game designer: protege a coerência entre mecânicas e tema (evitando *dissonância ludonarrativa*) e traduz a narrativa em tarefas concretas para arte, programação e level design.'],
      ['1.2', 'O nexo de informação do time', 'Mantém a bíblia viva, curta e fácil de consultar: artistas, level designers e engenheiros raramente têm tempo para ler 200 páginas de prosa — entregue documentos concisos, tabelas e referências visuais claras!'],
      ['1.3', 'Escala em AAA, Indie, Mobile e Social', 'Em AAA a equipe divide Lead Writer, Narrative Designer e Editor; em indie/mobile a mesma pessoa equilibra sessões curtas de 2 minutos, ganchos rápidos e restrições severas de texto na tela.'],
    ],
    arquitetura: `Fronteira Clara:
  Game Writer        ──▶ Cria voz, diálogos, descrições, lore e roteiros
  Narrative Designer ──▶ Define COMO o jogador descobre a história via mecânicas,
                         níveis, UI, áudio, ritmo e sistemas de escolha`,
    decisoes: [
      ['Quando incluir o Narrative Designer no projeto?', 'No primeiro dia da pré-produção: encaixar narrativa depois que os níveis e mecânicas já estão prontos transforma a história em remendo ignorado pelos jogadores.'],
      ['Regra de concisão para documentação', 'Escreva documentos de 1–2 páginas escaneáveis com tópicos claros; se o level designer precisa procurar em 80 parágrafos o clima de uma sala, o documento falhou.'],
    ],
    armadilhas: 'Escrever romances gigantes que ninguém no time lê, separar a história das mecânicas centrais ou confundir "mais texto" com "melhor narrativa".',
    busca: 'narrative design game writer papel equipe nexo informacao dissonancia ludonarrativa indie mobile aaa',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['component'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'conceito-pitch-jogue-nao-conte',
    num: 2,
    parte: 'fundamentos',
    paginas: 'Cap. 2 · pp. 23–48',
    pt: 'O Conceito: "Jogue, Não Conte" e o High Concept',
    en: 'The Concept: "Play, Don’t Tell" & The High-Concept Pitch',
    foco: 'Conceito',
    resumo: 'Adapta a máxima clássica "Mostre, não Conte" para jogos — **"Jogue, não Conte"** — e ensina a destilar a proposta inteira num *High Concept* de uma frase e em um Pitch irresistível.',
    secoes: [
      ['2.1', 'Jogue, Não Conte (Play, Don’t Tell)', 'Em livros conta-se; em cinema mostra-se; em jogos o jogador **age e sente a consequência**. Transforme exposição passiva em uma ação jogável que comunique o conflito nos primeiros minutos.'],
      ['2.2–2.3', 'O High Concept (One-Liner) e o Pitch', 'Uma frase clara unindo **protagonista/fantasia + verbo central + mundo/conflito + diferencial** ("Você é X fazendo Y em Z antes que W aconteça"). O documento de pitch apresenta gancho, público, pilares de gameplay e arco em poucas páginas visuais.'],
    ],
    arquitetura: `Fórmula do High Concept (One-Liner):
  [Protagonista / Fantasia] + [Verbo central de gameplay] + [Mundo / Conflito] + [Aposta / Diferencial]
  Teste: se não cita o que o jogador FAZ a cada minuto, ainda é um filme — não um jogo!`,
    decisoes: [
      ['Como testar se o conceito funciona como jogo?', 'Tire todas as cutscenes e textos do pitch: se o verbo interativo sozinho já gera tensão dramática e curiosidade, o conceito é sólido.'],
    ],
    armadilhas: 'Escrever um pitch focado só em 500 anos de mitologia de fundo sem explicar o que o jogador realmente faz com o controle nas mãos.',
    busca: 'conceito concept play dont tell jogue nao conte high concept one liner pitch documento',
    fichas: ['foco'],
    termos: ['loop'],
    padroes: ['arquitetura-performance'],
    engine: ['arquitetura-runtime'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'worldbuilding-iceberg',
    num: 3,
    parte: 'fundamentos',
    paginas: 'Cap. 3 · pp. 49–76',
    pt: 'Worldbuilding, Macro vs. Micro e o Iceberg de Mundo',
    en: 'Worldbuilding: Macro vs. Micro & The Worldbuilding Iceberg',
    foco: 'Construção de Mundo',
    resumo: 'Ensina a construir mundos críveis equilibrando **Macro** (história, regras, ecologia) e **Micro** (a rua, a porta, o objeto cotidiano) através do famoso **Iceberg de Worldbuilding** e aprendizados de Chris Avellone.',
    secoes: [
      ['3.1–3.2', 'Macro vs. Micro Worldbuilding e Pesquisa', 'Começar do **Macro** (cosmologia, geopolítica, regras da magia/tecnologia) dá coerência global; começar do **Micro** (uma taverna, uma rua, um objeto gasto) dá textura imediata onde o jogador realmente pisa. Pesquise história real e vivência cotidiana em vez de reciclar clichês de outros jogos.'],
      ['3.3', 'O Iceberg de Worldbuilding', 'O time precisa conhecer 100% da lógica interna do mundo (os 90% submersos: economia, leis, clima, arquitetura, tabus), mas o jogador só deve ver os **10% da ponta do iceberg** — o excesso de exposição quebra a mágica e vira aula de história!'],
      ['3.4–3.5', 'Como jogadores sentem o mundo & IPs Licenciadas', 'O mundo se revela por **arquitetura, roupas, economia, gírias, objetos descartados e level design**, não só por entradas de códex. Em IPs licenciadas, respeite cânone, tom e aprovações sem perder a agência do jogador.'],
    ],
    arquitetura: `O Iceberg de Worldbuilding (Cap. 3):
           ╱╲          10% VISÍVEL AO JOGADOR (ruas, gírias, arquitetura, diálogos breves)
      ────╱──╲────     ← linha d'água (NUNCA despeje os 90% em uma tela de texto!)
         ╱    ╲
        ╱ 90%  ╲       SUBMERSO NA STORY BIBLE (economia, história, leis, clima, regras)
       ╱________╲      Garante coerência invisível entre arte, som, níveis e escrita`,
    decisoes: [
      ['Quanto lore colocar no diálogo inicial?', 'O mínimo para a ação imediata fazer sentido; esconda detalhes profundos em itens opcionais, cenários e conversas secundárias para quem quiser investigar.'],
      ['Consistência de regras do mundo', 'Defina custos e limites claros para tecnologia ou magia na Bíblia do Mundo — limites criam conflito e puzzles interessantes; poderes infinitos matam tensão.'],
    ],
    armadilhas: 'Despejar páginas de enciclopédia no primeiro minuto ("infodump"), criar um cenário lindo sem perguntar "como as pessoas comem e trabalham aqui?" ou contradizer regras estabelecidas.',
    busca: 'worldbuilding construcao mundo macro micro iceberg story bible lore pesquisa avellone ip licenciada',
    fichas: ['gramatica', 'variacao', 'decal'],
    termos: ['semente'],
    padroes: ['type-object', 'prototype'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'personagens-ego-jogador',
    num: 4,
    parte: 'elementos',
    paginas: 'Cap. 4 · pp. 77–104',
    pt: 'Personagens Jogáveis, NPCs e Apoio ao Ego do Jogador',
    en: 'Player-Characters, NPCs, Diversity & Supporting Player Ego',
    foco: 'Personagens',
    resumo: 'Aborda os tipos de protagonistas (folha em branco, definido, híbrido), como criar NPCs memoráveis que apoiam — sem roubar — o protagonismo do jogador, voz distinta e como usar tropos evitando estereótipos vazios (com Rhianna Pratchett).',
    secoes: [
      ['4.1', 'Tipos de Protagonistas (Player-Characters)', 'Compara **Folha em Branco** (máxima projeção, ex.: *Skyrim*), **Personagem Definido** (arco emocional profundo, ex.: *The Last of Us*) e **Híbrido** (identidade base com escolhas de personalidade, ex.: *Mass Effect* Shepard).'],
      ['4.2–4.3', 'NPCs Memoráveis e Apoio ao Ego do Jogador', 'NPCs existem para amplificar a jornada do jogador: aliados úteis mas que **nunca resolvem o clímax no lugar do jogador** ("síndrome do NPC herói"), vilões com motivação compreensível e vozes instantaneamente reconhecíveis mesmo sem o nome no balão.'],
      ['4.4', 'Diversidade, Tropos vs. Estereótipos', '**Tropos** são atalhos culturais reconhecíveis que podem ser aprofundados ou subvertidos com camadas reais; **estereótipos** reduzem pessoas a caricaturas rasas. Personagens diversos nascem de objetivos, falhas e contextos autênticos.'],
    ],
    arquitetura: `Ficha Mínima de Personagem para Jogos:
  Desejo (meta visível) · Necessidade (falha oculta) · Papel no Gameplay (aliado/mercador/rival)
  Teste de Voz: cubra os nomes no script — dá para saber quem está falando só pelo ritmo?`,
    decisoes: [
      ['Protagonista mudo ou falante?', 'Mudo facilita projeção em jogos sistêmicos/FPS e economiza VO; falante permite laços dramáticos e reações imediatas ao mundo, mas exige alinhar o tom às ações do jogador.'],
      ['Como evitar que companheiros irritem o jogador?', 'Dê utilidade clara no gameplay, evite bloqueio de portas, varie falas (barks) com cooldown e nunca deixe um NPC dar a solução do puzzle antes de o jogador pensar!'],
    ],
    armadilhas: 'Criar um NPC "preferido do escritor" que humilha ou salva o jogador em toda cutscene, escrever todos os personagens com a mesma voz ou usar estereótipos preguiçosos.',
    busca: 'personagens player character npc ego jogador voz tropos estereotipos diversidade rhianna pratchett',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['type-object', 'state'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'estrutura-historia-agencia',
    num: 5,
    parte: 'elementos',
    paginas: 'Cap. 5 · pp. 105–134',
    pt: 'Estrutura de História, Agência e Documentação Narrativa',
    en: 'Story Structure, Player Agency & Narrative Documentation',
    foco: 'Estrutura',
    resumo: 'Examina **Agência do Jogador**, compara narrativas **Lineares**, **Ramificadas** e **Abertas**, equilibra conflitos épicos vs. íntimos e ensina a organizar a documentação viva da história (com Tom Jubert).',
    secoes: [
      ['5.1–5.2', 'Agência do Jogador e o que é uma História de Jogo', '**Agência** é a sensação real de que suas escolhas alteram o mundo ou o significado da experiência — não apenas escolher o final A/B/C! Jogos combinam história **embutida** (escrita pelo estúdio) com história **emergente** (vivida pelo jogador nas mecânicas).'],
      ['5.3', 'Estruturas: Linear, Ramificada (Branching) e Aberta (Open)', '**Linear / String of Pearls:** ritmo cinematográfico impecável com liberdade tática nas arenas. **Ramificada / Foldback:** escolhas moldam relações e caminhos que convergem em nós-chave (controla custo de produção!). **Aberta / Modular:** nós de história descobertos em qualquer ordem em mundos abertos.'],
      ['5.4–5.5', 'Épico vs. Relacionável e Documentação da História', 'Salvar o universo só importa se o jogador se importar com uma relação humana concreta. Documente em camadas: **Story Overview (1 pág.) → Beat Sheet / Arco → Quest Docs → Planilha de Diálogos**.'],
    ],
    arquitetura: `Hierarquia de Documentos Narrativos:
  1. High Concept (1 frase) ─▶ 2. Story Overview (1–2 págs.)
  ─▶ 3. Story Bible (mundo + personagens) ─▶ 4. Beat Sheet / Quest Flow ─▶ 5. Script/Planilha`,
    decisoes: [
      ['Como oferecer agência sem explodir o orçamento?', 'Use **Foldback (Convergência)** e **Variáveis de Estado/Reputação**: mude reações de NPCs, aliados disponíveis e diálogos baseados em flags salvas, sem duplicar 8 níveis inteiros que só 10% dos jogadores verão.'],
    ],
    tabela: {
      titulo: 'Estruturas Narrativas em Jogos (Cap. 5)',
      colunas: ['Estrutura', 'Controle de Ritmo', 'Custo de Produção', 'Melhor uso'],
      linhas: [
        ['Linear / String of Pearls', 'Máximo', 'Baixo–Médio', 'Ação cinematográfica, terror, plataformas narrativos'],
        ['Ramificada c/ Convergência (Foldback)', 'Alto', 'Médio–Alto', 'RPGs de escolha (Mass Effect, The Witcher, Telltale)'],
        ['Árvore Ramificada Pura', 'Médio', 'Exponencial!', 'Visual novels enxutas, ficção interativa curta'],
        ['Aberta / Modular (Hub & World)', 'Baixo (guiado pelo jogador)', 'Alto', 'Mundos abertos (Skyrim, Breath of the Wild)'],
      ],
    },
    armadilhas: 'Prometer ramificação infinita sem orçamento (explosão combinatória `2^N`), esconder a motivação emocional atrás de clichês de "salvar o mundo" ou deixar escolhas sem reconhecimento posterior.',
    busca: 'estrutura historia agencia linear branching ramificada foldback aberta open narrative beat sheet documentacao tom jubert',
    fichas: ['foco'],
    termos: ['checkpoint', 'fsm'],
    padroes: ['state', 'event-queue'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'implementacao-producao-espaco-narrativo',
    num: 6,
    parte: 'producao',
    paginas: 'Cap. 6 · pp. 135–158',
    pt: 'Implementação, Produção, Perspectiva e Narrativa Ambiental',
    en: 'Implementation, Production, Perspective & Environmental Narrative',
    foco: 'Produção',
    resumo: 'Mostra como a história realmente entra no motor do jogo: atenção do jogador, perspectiva gráfica (1ª pessoa vs. 3ª vs. isométrica) como ferramenta narrativa, **Narrativa Ambiental** e dependências reais de produção.',
    secoes: [
      ['6.1–6.2', 'Espaço Narrativo, Atenção e Perspectiva Gráfica', 'A atenção do jogador é fragmentada por combate, navegação e interface — entregue beats curtos nos momentos de respiro! **Perspectiva molda empatia:** 1ª pessoa gera imersão direta e susto; 3ª pessoa destaca linguagem corporal; isométrica favorece visão tática de grupo e dioramas vivos.'],
      ['6.3', 'Narrativa Ambiental (Environmental Storytelling)', 'Transforma o cenário em narrador silencioso: uma mesa posta abandonada, marcas de arranhão na porta, cartazes rasgados e iluminação contam o que aconteceu ali sem uma única linha de diálogo!'],
      ['6.4', 'Execução, Dependências de Equipe e Planilhas de Ativos', 'Integra narrativa ao cronograma: trava de texto (*string lock*) antes da gravação de VO e localização, controle de IDs únicos de falas, tags de áudio/animação e alinhamento semanal com arte, áudio e engenharia.'],
    ],
    arquitetura: `Pipeline Real de Produção Narrativa:
  Design da Quest ─▶ Bloqueio no Nível (Greybox) ─▶ Texto Rascunho + Playtest
  ─▶ Trava de Texto (String Lock) ─▶ Gravação VO + Localização (+40% espaço) ─▶ QA in-game`,
    decisoes: [
      ['Quando gravar dublagem (VO)?', 'Só depois que o nível em greybox e o ritmo de diálogo forem testados com texto/TTS temporário — regravar atores após cortes de design é caríssimo!'],
      ['Onde entregar exposição sem parar o jogo?', 'Combine narrativa ambiental (objetos/arquitetura) + conversas curtas durante travessias calmas (*walk-and-talk*), jamais no meio de um tiroteio intenso!'],
    ],
    armadilhas: 'Gravar VO antes de validar o ritmo no jogo, despejar diálogo crítico durante combate pesado (ninguém ouve!) ou esquecer dependências de animação/localização no cronograma.',
    busca: 'implementacao producao narrativa ambiental environmental storytelling perspectiva 1 pessoa 3 pessoa string lock vo dependencia',
    fichas: ['decal', 'foco', 'sombra'],
    termos: ['streaming'],
    padroes: ['event-queue', 'dirty-flag'],
    engine: ['anatomia-mundo', 'sistema-audio'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'dialogo-ambiente-interativo',
    num: 7,
    parte: 'producao',
    paginas: 'Cap. 7 · pp. 159–184',
    pt: 'Escrita de Diálogos: Ambiente (Barks) vs. Árvores Interativas',
    en: 'Dialogue Craft: Ambient Barks, Interactive Trees & Genre Rules',
    foco: 'Diálogo',
    resumo: 'Guia prático dos dois grandes formatos de diálogo — **Ambiente (*Barks*)** e **Interativo (Árvores/Hubs)** — com regras de ouro para ação, RPGs, MMOs e mobile/social.',
    secoes: [
      ['7.1–7.2', 'Diálogo Ambiente (Barks) e Jogos de Ação', '*Barks* são falas curtíssimas (3–10 palavras) disparadas por eventos (combate, clima, ociosidade, busca de cobertura). Em jogos de ação, cada linha precisa comunicar estado tático + personalidade num piscar de olhos, com 3–5 variantes e cooldown para evitar repetição robótica.'],
      ['7.3', 'Diálogo Interativo: Árvores, Hub-and-Spoke e Clareza de Escolha', 'Estruture conversas em **Hub-and-Spoke** (perguntas opcionais retornam ao hub central sem travar o progresso) + escolhas de avanço. O resumo no botão de resposta DEVE refletir honestamente o tom e a intenção do que o personagem realmente vai dizer!'],
      ['7.4–7.5', 'Diálogo em MMOs, Mobile/Social e Regras de Qualidade', 'Em mobile/social, balões curtos (≤ 1–2 frases por toque) mantêm ritmo veloz. Regras universais: **corte saudações vazias**, comece a cena tarde e saia cedo, leia cada fala **em voz alta** e limite falas faladas a ~15–25 palavras por turno!'],
    ],
    arquitetura: `Diálogo Interativo Hub-and-Spoke (limpo e sem becos sem saída):
                 ┌──▶ [Investigar pista A] ──┐
  [Abertura] ──▶ [HUB CENTRAL] ◀─────────────┘
                 ├──▶ [Perguntar sobre B]  ──┘
                 └──▶ [Decisão / Avançar cena] ──▶ (Salva flag + Próxima cena)`,
    decisoes: [
      ['Paráfrase no botão vs. Fala exata?', 'Paráfrases curtas funcionam bem em jogos dublados (evita o jogador ler a frase inteira antes de ouvi-la!), desde que nunca enganem o jogador sobre o tom (ex.: escolher "Não concordo" e o herói xingar o NPC!).'],
      ['Tamanho máximo por fala em jogos?', 'Regra prática de ouro: ~15–25 palavras por turno (1–2 frases) em ação/RPG, e 3–8 palavras em barks de combate.'],
    ],
    tabela: {
      titulo: 'Diálogo Ambiente (Barks) vs. Interativo (Cap. 7)',
      colunas: ['Dimensão', 'Ambiente / Barks', 'Interativo (Árvores / Hubs)'],
      linhas: [
        ['Tamanho típico', '3–10 palavras', '10–25 palavras por turno'],
        ['Gatilho', 'Evento do motor (dano, alerta, área)', 'Iniciativa do jogador / gatilho de cena'],
        ['Risco principal', 'Repetição irritante ("metralhadora")', 'Paredes de texto / opção enganosa'],
        ['Regra de ouro', '3–5 variantes + cooldown + prioridade', 'Hub-and-Spoke + rótulo fiel ao tom'],
      ],
    },
    armadilhas: 'Escrever monólogos de 8 linhas em uma caixa minúscula, trair a expectativa da opção escolhida pelo jogador, repetir a mesma frase de combate 20 vezes ou nunca ler o roteiro em voz alta.',
    busca: 'dialogo ambiente barks interativo arvore hub and spoke escolhas vo falas curtas acao rpg mmo mobile',
    fichas: ['foco'],
    termos: ['fsm', 'pool'],
    padroes: ['state', 'event-queue'],
    engine: ['sistema-audio', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'cutscenes-cinematicas',
    num: 8,
    parte: 'producao',
    paginas: 'Cap. 8 · pp. 185–204',
    pt: 'Cutscenes, Cinemáticas e Controle de Agência',
    en: 'Cutscenes vs. Cinematics, Budget & Preserving Agency',
    foco: 'Cinemáticas',
    resumo: 'Diferencia **Cutscenes** (no motor em tempo real) de **Cinemáticas** (pré-renderizadas/alto custo), ensina quando realmente justificam tirar o controle do jogador e adapta o formato a RPGs, MMOs e jogos mobile/indie.',
    secoes: [
      ['8.1', 'Cutscenes vs. Cinemáticas e o Custo da Interrupção', 'Tirar o controle do jogador é a moeda mais cara da narrativa: só corte para cutscene quando precisar de atuação facial precisa, revelação dramática ou salto de tempo impossível durante o gameplay — e **sempre torne pulável**!'],
      ['8.2–8.3', 'Escala por Orçamento e Gênero', 'AAA/RPG: cutscenes in-engine interativas preservam roupas/armas do jogador; Indie/Mobile: painéis ilustrados (*motion comics*), retratos expressivos e câmeras leves no início/fim de capítulos entregam impacto emocional por 1/20 do custo; MMOs: evite prender jogadores em cutscenes longas enquanto o grupo já avançou!'],
      ['8.4', 'Formatação de Roteiro para Cutscenes', 'Padronize cabeçalhos de cena, descrições visuais objetivas (só o que a câmera vê!), nomes de personagem e falas centralizadas + notas curtas de emoção/direção para animadores e atores.'],
    ],
    arquitetura: `Filtro Antes de Criar uma Cutscene:
  1. Dá para contar isso JOGANDO (evento roteirizado / walk-and-talk)? -> PREFIRA JOGAR!
  2. Se exige cutscene: curta (< 90 s), visualmente ativa, com botão de Pular e legendas!
  3. Regra sagrada: JAMAIS faça uma cutscene roubar a vitória/clímax que o jogador conquistou!`,
    decisoes: [
      ['Cutscene em tempo real vs. vídeo pré-renderizado?', 'Tempo real reflete equipamento/customização do jogador, pesa menos no download e transita sem cortes; pré-renderizado só faz sentido em aberturas/finais estilizados ou trailers.'],
    ],
    armadilhas: 'Colocar uma cutscene longa logo antes de um chefe difícil sem checkpoint depois dela (obrigando a rever/pular toda vez), ou fazer o personagem perder numa cutscene após vencer a luta jogando!',
    busca: 'cutscenes cinematicas pre renderizado tempo real agencia pular roteiro formatacao rpg mobile mmo',
    fichas: ['foco', 'aces'],
    termos: ['cadencia'],
    padroes: ['state', 'command'],
    engine: ['alem-do-motor', 'sistema-animacao'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'troubleshooting-revisao-narrativa',
    num: 9,
    parte: 'producao',
    paginas: 'Cap. 9 · pp. 205–230',
    pt: 'Troubleshooting: Revisão, Cortes de Produção e Ritmo',
    en: 'Narrative Troubleshooting, Production Cuts & Pacing Fixes',
    foco: 'Revisão e QA',
    resumo: 'Mostra a realidade da reta final de produção: como diagnosticar buracos de enredo, consertar ritmo lento, sobreviver a cortes de níveis/personagens sem perder coerência e conduzir QA narrativo.',
    secoes: [
      ['9.1', 'Sobrevivendo a cortes de escopo na produção', 'Níveis, chefes e personagens SÃO cortados no meio do desenvolvimento: mantenha pontos de trama essenciais móveis (não amarrados a uma única sala cortável) e saiba fundir dois NPCs secundários em um único mais forte!'],
      ['9.2', 'Diagnóstico de ritmo, motivação e dissonância', 'Perguntas cirúrgicas de playtest: *O jogador sabe qual é o próximo objetivo e POR QUE ele importa? Existe algum trecho longo sem surpresa ou respiro? As falas contradizem o que o jogador acabou de fazer?*'],
      ['9.3', 'Revisão cirúrgica e QA Narrativo', 'Corte 20–30% de texto excedente na revisão final, valide todas as variações condicionais de flags/diálogos (nenhuma referência a um NPC que morreu!) e audite erros de continuidade após os últimos ajustes de level design.'],
    ],
    arquitetura: `Checklist de Troubleshooting Narrativo (antes do String Lock):
  [ ] Todo beat essencial sobrevive se 1 área opcional for pulada?
  [ ] 20–30% da gordura textual foi cortada lendo em voz alta?
  [ ] Todas as flags condicionais (NPC vivo/morto, ordem de quests) foram testadas?
  [ ] Jogadores no playtest conseguem resumir a motivação atual em 1 frase?`,
    decisoes: [
      ['Como reagir quando uma fase inteira com revelação de trama é cortada?', 'Realoque a revelação para uma conversa de acampamento, um rádio/diário encontrado na fase seguinte ou funda o papel do NPC cortado com um aliado já existente — nunca deixe um buraco silencioso!'],
    ],
    armadilhas: 'Apegar-se emocionalmente a cenas que travam o ritmo, deixar referências quebradas a conteúdos cortados ou pular o teste de todas as combinações de flags de diálogo.',
    busca: 'troubleshooting revisao narrativa cortes producao ritmo pacing continuidade flags qa narrativo',
    fichas: ['foco'],
    termos: ['checkpoint', 'perfil'],
    padroes: ['state'],
    engine: ['gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
];

export const MAP_NARRATIVA = Object.fromEntries(CAPS_NARRATIVA.map(c => [c.id, c]));
