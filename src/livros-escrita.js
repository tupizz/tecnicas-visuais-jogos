// Base completa de "Game Writing: Narrative Skills for Videogames, 2nd Edition"
// (Org. Chris Bateman + 12 autores veteranos, Bloomsbury Academic, © 2021, 457 páginas · Todos os 18 capítulos).

export const LIVRO_ESCRITA = {
  id: 'escrita',
  rota: 'livros/escrita',
  sigla: 'GW2',
  categoria: 'narrativa',
  titulo: 'Game Writing: Narrative Skills for Videogames',
  subtitulo: 'Todos os 18 capítulos: narrativa não linear, golden path, localização sem concatenação, VO, motores de diálogo, cidades que contam histórias e a máscara do jogador',
  autor: 'Chris Bateman (org.) · Dansky, DeMarle, Pratchett, Adams, Bartle, Dimopoulos, Despain & outros',
  edicao: '2ª Edição (Bloomsbury Academic, © 2021 · ISBN 978-1-5013-4895-2 · 18 capítulos · 457 páginas)',
  url: 'https://www.bloomsbury.com/uk/game-writing-9781501348969/',
};

export const PARTES_ESCRITA = {
  oficio: 'I · Fundamentos, Não-Linearidade e Direção do Jogador (Caps. 1–10)',
  sistemas: 'II · Localização, Voz, Diálogo Intercambiável e Motores (Caps. 11–14)',
  mundos: 'III · MMOs, Cidades Narrativas, Formatos e A Máscara do Avatar (Caps. 15–18)',
};

export const CAPS_ESCRITA = [
  {
    id: 'narrativa-basico-escrita',
    num: 1,
    parte: 'oficio',
    paginas: 'Caps. 1–3 · pp. 1–72',
    pt: 'Fundamentos da Narrativa em Jogos e Escrita para Interatividade',
    en: 'Intro to Game Narrative, Basics & Writing for Games (Dansky, Jacobs, Boon)',
    foco: 'Fundamentos',
    resumo: 'Reúne os 3 capítulos de abertura (Richard Dansky, Stephen Jacobs, Richard Boon): os 3 propósitos da narrativa em jogos (**Imersão, Recompensa e Identificação**), vocabulário essencial e como manter o gameplay sempre dentro da escrita.',
    secoes: [
      ['Cap. 1', 'Propósitos da Narrativa em Jogos (Richard Dansky)', 'A narrativa em jogos cumpre três funções vitais: **Imersão** (dá sentido emocional ao espaço e às ações), **Recompensa** (revelações e desfechos que premiam esforço do jogador) e **Identificação** (explica quem você é e por que se importa). Separa história, personagem, cenário, backstory, cutscenes, eventos roteirizados e artefatos in-game.'],
      ['Cap. 2', 'Bases da Narrativa (Stephen Jacobs)', 'Adapta estrutura dramática clássica (exposição, conflito crescente, crise, clímax e resolução), tema, arcos e ritmo ao espaço interativo onde o jogador controla a cadência.'],
      ['Cap. 3', 'Escrevendo para Jogos (Richard Boon)', 'Ensina a manter o **gameplay dentro da escrita**: usar as ferramentas reais do motor (diálogos, textos de apoio/itens, eventos roteirizados, UI) escrevendo de forma enxuta e colaborativa.'],
    ],
    arquitetura: `Tríade da Narrativa em Jogos (Dansky Cap. 1):
  [ Imersão ]       ──▶ Dá peso e verossimilhança ao mundo 3D
  [ Recompensa ]    ──▶ Premia domínio e exploração com revelações
  [ Identificação ] ──▶ Ancora o papel e o desejo do jogador no mundo`,
    decisoes: [
      ['Story vs. Backstory', 'Backstory é o que aconteceu ANTES de o jogador segurar o controle; Story é o que acontece AGORA através das ações do jogador — nunca deixe a backstory ofuscar o presente jogável!'],
    ],
    armadilhas: 'Tratar a história do jogo como um roteiro de cinema passivo onde o jogador apenas aperta "próximo" entre combates desconectados.',
    busca: 'game writing dansky jacobs boon imersao recompensa identificacao backstory escrita interativa artefatos',
    fichas: ['foco'],
    termos: ['loop'],
    padroes: ['arquitetura-performance'],
    engine: ['anatomia-mundo'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'narrativa-nao-linear-golden-path',
    num: 2,
    parte: 'oficio',
    paginas: 'Caps. 4–5 · pp. 73–114',
    pt: 'Narrativa Não Linear e Manter o Jogador no Caminho (Golden Path)',
    en: 'Nonlinear Narrative & Keeping the Player on Track (DeMarle, Bateman)',
    foco: 'Fluxo e Orientação',
    resumo: 'Combina **Mary DeMarle** (*Deus Ex*, *Guardians of the Galaxy*) sobre narrativa modular não linear e **Chris Bateman** sobre o equilíbrio entre liberdade e clareza via **Spine, Golden Path e Breadcrumbing**.',
    secoes: [
      ['Cap. 4', 'Narrativa Não Linear Modular (Mary DeMarle)', 'Para fundir história e liberdade sem quebrar continuidade: (1) elimine inconsistências internas, (2) identifique **veículos narrativos múltiplos** (cenário, rádio, objetos, diálogos), (3) **camadas de detalhe** (camada obrigatória curta + camadas opcionais ricas) e (4) **pense modular** (blocos que funcionam em várias ordens).'],
      ['Cap. 5', 'O Golden Path e Breadcrumbing (Chris Bateman)', 'Resolve a tensão **Liberdade vs. Clareza**: defina a **Espinha (Spine)** e o **Caminho Dourado (Golden Path)** — o trajeto mínimo que fecha a história — e guie jogadores perdidos com **Breadcrumbing** (migalhas físicas: luz, marcas, arquitetura, som + migalhas sutis em diálogo e diário) sem setas invasivas!'],
    ],
    arquitetura: `Arquitetura de Liberdade sem Perder o Jogador:
  [ Golden Path / Spine ] ──▶ Caminho principal claro (iluminação, marcos, diálogo sutil)
         ├──▶ [ Ramos Modulares / Side Stories ] (camadas opcionais de detalhe)
         └──▶ [ Breadcrumbing Físico & Verbal ]  (traz de volta sem forçar muro invisível)`,
    decisoes: [
      ['Quanto sinalizar (*signposting*)?', 'Sinalize forte no Golden Path (visibilidade de marcos, luz, linhas guia) e deixe rotas secundárias premiarem curiosidade — perder-se sem querer frustra; desviar por vontade própria encanta!'],
    ],
    armadilhas: 'Criar um mundo aberto onde o jogador não sabe o que fazer em seguida, ou construir blocos não lineares que assumem que uma cena opcional já aconteceu.',
    busca: 'narrativa nao linear mary demarle modular camadas golden path spine breadcrumbing chris bateman liberdade clareza signposting',
    fichas: ['foco', 'sombra', 'neblina'],
    termos: ['navmesh', 'checkpoint'],
    padroes: ['state'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'personagens-comedia-licencas-publico',
    num: 3,
    parte: 'oficio',
    paginas: 'Caps. 6–10 · pp. 115–216',
    pt: 'Personagens, Cutscenes, Comédia, Licenças e Acessibilidade do Público',
    en: 'Characters, Scripted Events, Comedy, Licenses & Audience Needs',
    foco: 'Voz e Público',
    resumo: 'Reúne 5 capítulos de ofício prático: personagens (Andrew S. Walsh), cutscenes/eventos roteirizados (Dansky), escrita de comédia interativa (Kuehnel & Entin), trabalho sob licenças (James Swallow) e necessidades/acessibilidade do público (Rhianna Pratchett).',
    secoes: [
      ['Caps. 6–7', 'Personagens em Ação e Eventos Roteirizados (Walsh & Dansky)', 'Personagens de jogos revelam caráter pelo que **fazem sob pressão** junto ao jogador; eventos roteirizados (*scripted events* em tempo real sem cortar a câmera, estilo *Half-Life*) entregam espetáculo preservando controle!'],
      ['Caps. 8–9', 'Comédia em Jogos e Escrita para Licenças (Kuehnel/Entin & Swallow)', '**Comédia em jogos** luta contra o timing imprevisível do jogador (use humor situacional, visual e *barks* variados — jamais repita a mesma piada duas vezes!). Em **licenças**, respeite o DNA da franquia enquanto cria espaço fresco para interatividade.'],
      ['Cap. 10', 'Necessidades do Público e Inclusão (Rhianna Pratchett)', 'Conhecer o público inclui jogadores com deficiências sensoriais, motoras ou cognitivas: texto claro, ritmo respirável, legendas bem projetadas e respeito emocional ampliam quem consegue viver sua história.'],
    ],
    arquitetura: `Hierarquia de Entrega Dramática:
  1. Evento Roteirizado In-World (jogador mantém câmera e controle!)
  2. Diálogo Curto / Humor Situacional (zero repetição de piadas!)
  3. Cutscene Curta (só quando direção de câmera/atuação for insubstituível)`,
    decisoes: [
      ['Por que piadas repetidas quebram comédia em jogos?', 'Humor depende de surpresa; um NPC que conta a mesma piada 12 vezes ao passar perto vira irritação imediata — marque falas cômicas como *play-once* (tocar uma única vez)!'],
    ],
    armadilhas: 'Repetir linhas cômicas em loop infinito, ignorar acessibilidade narrativa (legendas mal cronometradas) ou tirar o controle do jogador para qualquer evento pequeno.',
    busca: 'personagens scripted events comedia humor timing licencas audience publico acessibilidade rhianna pratchett walsh dansky',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['state', 'observer'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'localizacao-armadilhas',
    num: 4,
    parte: 'sistemas',
    paginas: 'Cap. 11 · pp. 217–226',
    pt: 'Cuidado com a Localização (Regras de Ouro de Tim Langdell)',
    en: 'Beware of Localization: Concatenation, Context, Lip-Sync & Culture',
    foco: 'Localização',
    resumo: 'O guia indispensável de **Tim Langdell** contra os erros mais caros de localização em jogos: **jamais concatenar strings**, notas de contexto obrigatórias, lip-sync, gênero/pluralização, cor local e QA linguístico.',
    secoes: [
      ['11.1', 'A Regra de Ouro: NUNCA Concatene Strings!', 'Montar `"Você achou " + num + " " + adjetivo + " " + item` em código **quebra em quase todo idioma fora do inglês** por ordem de palavras, gênero gramatical (o/a), declinações e regras de plural (russo/polonês têm 3+ formas plurais!). Escreva frases completas parametrizadas com suporte ICU/pluralização!'],
      ['11.2', 'Notas de Tradução, Cor Local e Diferenças Culturais', 'Sem nota de contexto, `"Fire!"` pode ser traduzido como "Fogo!" (incêndio) em vez de "Atire!". Anote **quem fala, para quem, tom, limite de caracteres e contexto visual**; trocadilhos e referências regionais precisam de *transcriação*, não tradução literal.'],
      ['11.3', 'Lip-Sync, Tradutores que Jogam e QA Linguístico (LQA)', 'Falas dubladas em outros idiomas podem ficar 20–40% mais longas (estourando lip-sync e temporizadores de cutscene!). Contrate tradutores familiarizados com jogos e rode **LQA dentro do jogo compilado** (não só em planilhas) para capturar cortes de tela e sentido invertido.'],
    ],
    arquitetura: `Errado (quebra localização):
  msg = "You found " + adj + " " + noun;   // ordem, gênero e plural quebram em PT/DE/RU!

Certo (localização segura):
  { id: "UI_FOUND_ITEM", text: "You found {item_acc}.",
    context: "HUD toast when picking up loot; max 36 chars; speaker: system" }`,
    decisoes: [
      ['Quanto espaço extra deixar na UI e nos tempos de áudio?', 'Reserve **+35–40%** de largura na UI e permita que o motor estenda a duração do evento de diálogo ao comprimento real do clipe de áudio localizado (nunca fixe `sleep(2.4s)` no código!).'],
    ],
    armadilhas: 'Concatenar pedaços de frase no código, enviar planilhas sem coluna de contexto/quem fala, fixar tempos de legenda/cutscene pelo áudio em inglês ou esquecer LQA no jogo rodando.',
    busca: 'localizacao tim langdell concatenacao strings contexto plural genero lip sync lqa traducao cultura',
    fichas: ['foco'],
    termos: ['perfil'],
    padroes: ['type-object'],
    engine: ['sistemas-memoria', 'sistema-audio'],
    prompt: 'acessibilidade',
  },
  {
    id: 'atores-de-voz-vo',
    num: 5,
    parte: 'sistemas',
    paginas: 'Cap. 12 · pp. 227–254',
    pt: 'Escrevendo para Atores de Voz (VO) e Direção de Gravação',
    en: 'Adding Magic: Writing for the Spoken Human Voice (Coray Seifert)',
    foco: 'Voz e Dublagem',
    resumo: 'Ensina como escrever para a **voz humana falada** (não para leitura silenciosa), proteger a garganta dos atores em sessões de combate, fornecer direção clara de contexto e extrair atuações naturais.',
    secoes: [
      ['12.1', 'Palavra Falada vs. Palavra Escrita', 'O olho lê orações longas cheias de vírgulas; o ouvido tropeça! Escreva com ritmo respirável, contrações naturais, frases curtas e evite trava-línguas e sequências repetidas de sibilantes (`s`/`ch`) perto do microfone.'],
      ['12.2', 'Acomodando a Voz Humana e Consistência de Sessão', 'Agrupe gritos de esforço/morte/combate **no fim da sessão** (nunca no início — poupa as cordas vocais do ator!), inclua guia de pronúncia fonética para nomes fictícios e dê ao ator a **ação anterior e a distância física** (sussurrando perto vs. gritando a 20 m).'],
    ],
    arquitetura: `Anatomia de uma Linha de Script de VO Profissional:
  ID: CH02_ALLY_044 | Falante: MARA | Ouvinte: JOGADOR (15m, chuva forte)
  Direção: [ofegante, urgência contida — NÃO gritar, inimigo perto]
  Pronúncia: "Kaelen" = KAY-len
  Fala: "Por aqui — o gerador de Kaelen não aguenta mais um minuto."`,
    decisoes: [
      ['Quantas tomadas gravar por linha?', 'Normalmente **3 tomadas em sequência (ABC)** para linhas importantes e variantes de barks — dá opções de ritmo e entonação na mixagem sem precisar chamar o ator de volta.'],
    ],
    armadilhas: 'Gravar gritos na primeira hora da sessão, omitir distância/emoção no roteiro (o ator lê neutro como locutor de rádio) ou esquecer guia fonético de nomes inventados.',
    busca: 'voz dublagem voice acting vo coray seifert palavra falada pronuncia direcao sessao tomadas',
    fichas: ['foco'],
    termos: ['pool'],
    padroes: ['event-queue'],
    engine: ['sistema-audio'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'dialogo-intercambiavel-motores',
    num: 6,
    parte: 'sistemas',
    paginas: 'Caps. 13–14 · pp. 255–314',
    pt: 'Conteúdo Intercambiável e Motores de Diálogo (Adams & Bateman)',
    en: 'Interchangeable Dialogue Content & Dialogue Engines',
    foco: 'Sistemas de Diálogo',
    resumo: 'Dois capítulos técnicos lendários: **Dr. Ernest Adams** sobre espaços de fala, eventos simultâneos e inflecções vocais gravadas; e **Chris Bateman** sobre a engenharia de **Motores de Diálogo** orientados a eventos e estado.',
    secoes: [
      ['Cap. 13.1', 'Espaço de Fala, Eventos Simultâneos e Interrupções (Ernest Adams)', 'Mapeia todos os eventos de jogo que podem falar (linha única, múltiplas opcionais, linhas longas). Define regras estritas para **eventos simultâneos e interrupções** (prioridade, fila curta ou cancelamento limpo — nunca duas vozes falando juntas nem comentários atrasados de 10 segundos atrás!).'],
      ['Cap. 13.2', 'Inflecções Vocais e Regras de Gravação Modular', 'Ao montar frases dinâmicas (ex.: narração esportiva), a entonação muda se uma palavra está no início, meio ou fim da frase (**declarativa, imperativa, interrogativa**)! Para unir clipes sem "efeito Frankenstein", grave **no mesmo horário, mesmo microfone, mesma distância** e jamais misture sessões de anos diferentes!'],
      ['Cap. 14', 'Arquitetura de Motores de Diálogo (Chris Bateman)', 'Classifica motores de diálogo: **Event-Driven** (gatilhos de ação direta, zonas e mudanças de estado do mundo, ex.: *comer pílula -> comer fantasma*), **Árvores/Hubs de Escolha** e **Sistemas Baseados em Regras/Critérios** (pontuam o estado atual para escolher o bark mais específico e nunca repetir!).'],
    ],
    arquitetura: `Motor de Diálogo Orientado a Eventos & Critérios (Adams + Bateman):
  Evento do Jogo (ex.: HP < 20% + Chuva + Inimigo = Chefe)
    ─▶ Avalia Regras & Especificidade (mais critérios batendo = maior prioridade!)
    ─▶ Checa Exclusividade do Falante + Cooldown + Fila de Interrupção
    ─▶ Toca clipe mais específico (e marca como usado para variar na próxima!)`,
    decisoes: [
      ['Quando vale montar falas concatenando áudio (sports commentary)?', 'Quase só em jogos de esporte/corrida com centenas de nomes de jogadores — e mesmo lá exige gravar múltiplas inflecções (subindo/descendo/final) na mesma sessão! Em jogos narrativos, grave falas inteiras e use um motor orientado a critérios/barks.'],
    ],
    tabela: {
      titulo: 'Tipos de Motores de Diálogo em Jogos (Bateman Cap. 14)',
      colunas: ['Tipo de Motor', 'Como decide a fala', 'Melhor uso', 'Cuidado crítico'],
      linhas: [
        ['Linear / Sequencial', 'Lista fixa acionada por gatilhos', 'Walk-and-talk, tutoriais curtos', 'Lidar com interrupção se combate começar no meio'],
        ['Árvore / Hub-and-Spoke', 'Escolha explícita do jogador + flags', 'RPGs, investigações, visual novels', 'Testar combinações de flags e rótulos honestos'],
        ['Event-Driven / Critérios', 'Consulta estado do mundo e escolhe mais específico', 'Barks dinâmicos (Left 4 Dead, Hades, Uncharted)', 'Cooldown, exclusividade por ator e prioridades'],
      ],
    },
    armadilhas: 'Deixar comentários de eventos antigos tocarem 8 segundos depois que o perigo já passou, misturar áudios com entonações/microfones diferentes ou não implementar prioridade de interrupção.',
    busca: 'dialogo intercambiavel ernest adams motores de dialogo dialogue engines chris bateman event driven triggers criterios infleccao interrupcao barks',
    fichas: ['foco'],
    termos: ['fsm', 'pool'],
    padroes: ['event-queue', 'state', 'type-object'],
    engine: ['sistema-audio', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'mmo-storytelling-cidades',
    num: 7,
    parte: 'mundos',
    paginas: 'Caps. 15–16 · pp. 315–364',
    pt: 'Narrativa em MMOs e "As Histórias que as Cidades Contam"',
    en: 'MMO Storytelling (Bartle) & The Tales Cities Tell (Dimopoulos)',
    foco: 'Mundos e Cidades',
    resumo: 'Une **Dr. Richard Bartle** (co-criador dos MUDs) sobre narrativa em mundos persistentes/MMOs (**Phasing vs. Instancing**, Theme Park vs. Sandbox) e **Dr. Konstantinos Dimopoulos** (*Virtual Cities*) sobre **urbanismo e narrativa ambiental em cidades de jogos**!',
    secoes: [
      ['Cap. 15', 'Narrativa em MMOs (Dr. Richard A. Bartle)', 'Analisa a matriz **Theme Park vs. Sandbox** nos níveis estratégico e tático, o desafio da **infinidade (endlessness)** e das *daily quests*, e os dois mecanismos de mudança de mundo para milhares de jogadores simultâneos: **Instancing** (cópia privada para o grupo) vs. **Phasing** (o mesmo espaço aberto muda visualmente conforme o progresso individual do jogador!).'],
      ['Cap. 16.1', 'As Histórias que as Cidades Contam (Dr. Konstantinos Dimopoulos)', 'Três abordagens de design urbano em jogos: **Recriação** (fidelidade a uma cidade real), **Inspiração** (combinar elementos reais em nova geografia) e **Invenção** (urbanismo fantástico coerente). Responda sempre às 3 perguntas de abertura: *Onde fica? Quando ocorre? Qual o tamanho?*'],
      ['Cap. 16.2', 'Regras Práticas para Grandes Cidades em Jogos', 'Uma cidade narrativa precisa de **visão guia clara**, **estrutura urbana legível** (marcos verticais/landmarks, bairros distintos com identidade visual/arquitetônica própria, eixos de circulação, zonas de transição) para que a própria arquitetura conte a história econômica e social do lugar — sem uma única linha de texto!'],
    ],
    arquitetura: `Arquitetura Narrativa de uma Cidade em Jogos (Dimopoulos Cap. 16):
  1. 3 Perguntas: Onde? · Quando? · Qual escala?
  2. Abordagem:   Recriação  |  Inspiração  |  Invenção
  3. Legibilidade Urbana: Marcos (Landmarks) + Bairros Distintos + Eixos + História nas Fachadas`,
    decisoes: [
      ['Instancing vs. Phasing em mundos compartilhados?', 'Use **Instancing** para clímax dramáticos privados sem estranhos pulando na tela; use **Phasing** para fazer uma cidade parecer reagir permanentemente às escolhas do jogador (cuidado para não separar amigos em fases diferentes!).'],
      ['Como fazer uma cidade contar história só pela arquitetura?', 'Contraste bairros por altura, densidade, materiais, desgaste, vegetação e iluminação — cada quarteirão deve revelar quem mora ali, qual época o construiu e o que aconteceu recentemente.'],
    ],
    tabela: {
      titulo: 'Três Abordagens para Cidades em Jogos (Dimopoulos Cap. 16)',
      colunas: ['Abordagem', 'Fidelidade', 'Força narrativa', 'Cuidado principal'],
      linhas: [
        ['Recriação', 'Mapa/fachadas reais', 'Autenticidade histórica e pertencimento', 'Escala real pode gerar deslocamentos vazios'],
        ['Inspiração', 'Essência + síntese espacial', 'Condensa marcos icônicos sem tédio', 'Manter coerência de materiais e clima'],
        ['Invenção', 'Original / fantástica', 'Expressão máxima do tema/mecânica', 'Sem lógica urbana (água, comida, vias) parece cenário falso'],
      ],
    },
    armadilhas: 'Construir cidades onde todos os quarteirões parecem cópias sem identidade ou marcos de orientação, ou quebrar a imersão de um MMO colocando 40 jogadores na fila esperando o mesmo "chefe único" renascer.',
    busca: 'mmo storytelling richard bartle phasing instancing theme park sandbox cidades narrativas dimopoulos tales cities tell urbanismo landmarks recreacao inspiracao invencao',
    fichas: ['gramatica', 'variacao', 'lod', 'decal'],
    termos: ['streaming', 'navmesh'],
    padroes: ['type-object', 'flyweight'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'narrativa-ambiente',
  },
  {
    id: 'formatos-roteiro-interativo',
    num: 8,
    parte: 'mundos',
    paginas: 'Cap. 17 · pp. 365–378',
    pt: 'Formatos de Roteiro Interativo (Roteiro, Fluxograma, Planilha e Pseudo-Código)',
    en: 'Interactive Script Formats (Wendy Despain)',
    foco: 'Ferramentas e Formatos',
    resumo: 'O guia definitivo de **Wendy Despain** sobre os 4 formatos usados na indústria para escrever e importar texto no motor do jogo — com prós, contras e tokens condicionais seguros.',
    secoes: [
      ['17.1', 'Formato Roteiro (Screenplay) e Fluxogramas (Flowcharts)', '**Screenplay** (Final Draft, FadeIn, Celtx) é ótimo para humanos lerem cutscenes lineares, mas péssimo para importar em motores. **Fluxogramas/Grafos** (Twine, Articy, Yarn) dão mapa visual imediato de ramificações e gargalos!'],
      ['17.2', 'Planilhas (Spreadsheets) e Scripts Pseudo-Codificados', '**Planilhas** (CSV/JSON com `StringID`, `Speaker`, `Line`, `Context`, `Condition`, `MaxChars`, `AudioFile`) são o padrão real de produção para localizar, gravar VO e importar direto no motor! **Pseudo-código / tokens** (`{LoveInterest:Princesa|Príncipe}`) exigem cuidado extremo com gênero e concordância na localização!'],
    ],
    arquitetura: `Esquema de Planilha / JSON Pronto para Engine & LLM:
  | StringID      | Speaker | Condition       | MaxCh | Context / VO Dir      | Text (EN) |
  | Q04_GUARD_01  | GUARD   | rep_city >= 2   | 64    | Gate, friendly nod    | Go ahead. |`,
    decisoes: [
      ['Qual formato escolher para um projeto indie/AI?', 'Use **Yarn Spinner / Ink** (ou JSON/CSV estruturado com `StringID` + `Condition` + `Context`) em vez de documentos Word: valida links quebrados no build, exporta fácil para localização e é 100% legível por engenheiros e LLMs!'],
    ],
    tabela: {
      titulo: 'Os 4 Formatos de Roteiro Interativo (Despain Cap. 17)',
      colunas: ['Formato', 'Leitura humana', 'Importação no motor', 'Melhor aplicação'],
      linhas: [
        ['Screenplay', 'Excelente', 'Difícil (manual)', 'Cutscenes lineares e leituras dramáticas'],
        ['Fluxograma / Grafo', 'Ótima para estrutura', 'Boa (Ink, Yarn, Articy)', 'Diálogos ramificados, hubs e quests'],
        ['Planilha / CSV', 'Funcional (tabular)', 'Excelente (automática)', 'Barks, localização, VO e bases grandes'],
        ['Pseudo-Código / Tokens', 'Técnica', 'Direta no motor', 'Variações dinâmicas (cuidado c/ localização!)'],
      ],
    },
    armadilhas: 'Escrever milhares de falas em arquivos `.docx` sem IDs estáveis (causando retrabalho manual na engine e na localização) ou abusar de substituição de pronomes `{he/she}` que quebra em idiomas flexionados.',
    busca: 'formatos roteiro interativo wendy despain screenplay flowchart spreadsheet planilha csv pseudo codigo ink yarn string id',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['bytecode', 'type-object'],
    engine: ['sistemas-memoria', 'gameplay-chunks'],
    prompt: 'dialogo-arvore',
  },
  {
    id: 'avatar-mascara-contratos-jogo',
    num: 9,
    parte: 'mundos',
    paginas: 'Cap. 18 · pp. 379–400',
    pt: 'O Avatar, a Máscara do Jogador e os Contratos de Jogo',
    en: 'The Avatar, the Player’s Mask & Play Contracts (Chris Bateman)',
    foco: 'Identidade e Contrato',
    resumo: 'Fecha a 2ª edição com a teoria de **Chris Bateman** sobre o **Contrato de Jogo (Play Contract)** entre criador e jogador — explicando as 8 formas distintas pelas quais o avatar funciona como "máscara" interativa.',
    secoes: [
      ['18.1', 'Brincando de Bonecas: o Avatar como Máscara', 'Diferente do cinema (onde assistimos de fora), em jogos vestimos uma **máscara** (o avatar): somos ao mesmo tempo nós mesmos e o personagem. Quebrar o contrato implícito sobre quem está no comando causa alienação imediata!'],
      ['18.2', 'Os Contratos de Jogo (Play Contracts)', 'Cataloga os contratos reais: (1) **Apenas uma Máscara** (avatar silencioso, projeção pura), (2) **Alternância de Turnos** (*Player and Developer Take Turns* — gameplay + cutscene), (3) **Você Escolhe das Nossas Opções** (RPG ramificado), (4) **Nosso Mundo, Sua História** (sandbox sistêmico), (5) **Seu Mundo, Nossas Regras** (criação/construtor), (6) **Avatar como Travesso** (*Mischief Maker* — *Untitled Goose Game*), (7) **Avatar como Testemunha** e (8) **Avatar como Convite**.'],
    ],
    arquitetura: `Espectro do Contrato de Jogo (Bateman Cap. 18):
  [ Controle do Autor ] ◀────────────────────────────────────▶ [ Controle do Jogador ]
  Alternância (Cutscene) · Escolhas Curadas · Máscara Pura · Nosso Mundo, Sua História`,
    decisoes: [
      ['Por que definir o Play Contract cedo evita frustração?', 'Jogadores aceitam qualquer contrato — desde que seja **honesto e consistente**! Prometer "Nosso Mundo, Sua História" e depois forçar o herói a cometer uma traição numa cutscene viola o contrato e quebra confiança.'],
    ],
    armadilhas: 'Misturar contratos contraditórios sem avisar (dar total liberdade de personalidade durante 10 horas e depois forçar uma atitude contrária ao jogador numa cutscene obrigatória).',
    busca: 'avatar mascara jogador play contract contrato de jogo chris bateman witness mischief maker temas identidade',
    fichas: ['foco'],
    termos: ['fsm'],
    padroes: ['state'],
    engine: ['alem-do-motor'],
    prompt: 'narrativa-ambiente',
  },
];

export const MAP_ESCRITA = Object.fromEntries(CAPS_ESCRITA.map(c => [c.id, c]));
