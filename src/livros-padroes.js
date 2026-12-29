// Base completa dos 20 capítulos de "Game Programming Patterns" (Robert Nystrom, © 2009–2015).
// Cada capítulo traz intenção, mecanismo detalhado, todas as decisões de design do livro,
// tabelas comparativas nos padrões-chave, armadilhas, custos e conexões cruzadas.

export const LIVRO_PADROES = {
  id: 'padroes',
  titulo: 'Game Programming Patterns',
  subtitulo: 'Padrões de arquitetura, sequência, comportamento, desacoplamento e otimização para jogos',
  autor: 'Robert Nystrom',
  edicao: 'Edição completa (© 2009–2015 · 6 partes · 20 capítulos · 19 padrões)',
  url: 'https://gameprogrammingpatterns.com/',
};

export const PARTES_PADROES = {
  intro: 'I · Introdução',
  revisitados: 'II · Padrões de projeto revisitados',
  sequencia: 'III · Padrões de sequência',
  comportamento: 'IV · Padrões de comportamento',
  desacoplamento: 'V · Padrões de desacoplamento',
  otimizacao: 'VI · Padrões de otimização',
};

export const PADROES = [
  {
    id: 'arquitetura-performance',
    num: 1,
    parte: 'intro',
    paginas: 'pp. 17–27',
    pt: 'Arquitetura, desempenho e jogos',
    en: 'Architecture, Performance, and Games',
    foco: 'Fundação',
    intencao: 'Equilibrar clareza para mudar rápido com desempenho real em tempo de execução — sem abstrações especulativas nem otimização cega antes de medir.',
    comoFunciona: [
      'A definição prática de acoplamento de Nystrom é direta: se você precisa entender o arquivo B para fazer uma mudança segura no arquivo A, então A está acoplado a B. Boa arquitetura serve para minimizar quanto código precisa caber na sua cabeça antes de editar.',
      'Desempenho e desacoplamento vivem em tensão: cada camada de abstração acrescenta indireção (ponteiros, despacho virtual, cópias) que prejudica o cache da CPU. Otimizar cedo demais congela a iteração; abstrair demais deixa o jogo lento.',
      'Prototipagem rápida exige disciplina de descarte: código de protótipo existe para provar se a mecânica é divertida, não para virar fundação do motor. Se você não tiver coragem de jogar fora o protótipo (ou reescrevê-lo limpo), o espaguete domina o projeto.',
      'A regra de produção é manter fronteiras simples e limpas nos 90% frios do código e concentrar otimizações orientadas a dados nos 10% quentes onde o profiler comprova que o tempo de quadro realmente vai embora.'
    ],
    mecanismo: `Regra de equilíbrio no ciclo de produção:
  1. Separe dados puros e regras (lógica) de renderização e I/O
  2. Prototipe para validar a ideia — descarte ou limpe antes de escalar
  3. Meça no hardware alvo (mediana, p95, picos de memória e GC)
  4. Otimize o gargalo comprovado mantendo a fronteira externa limpa`,
    quandoUsar: 'Em toda decisão estrutural: antes de criar uma hierarquia genérica, manter código de protótipo em produção ou reescrever um módulo por palpite de desempenho.',
    evitar: 'Criar arquiteturas "à prova de futuro" para requisitos imaginários, ou espalhar micro-otimizações crípticas por código frio que roda uma vez na abertura.',
    decisoes: [
      ['Quando vale introduzir uma abstração?', 'Só quando a duplicação real ou a frequência de mudança justificar a indireção. Toda camada extra cobra custo cognitivo, de memória e de depuração.'],
      ['Quando quebrar o encapsulamento por velocidade?', 'Somente após o profiler apontar gargalo em caminho quente (loop de quadro, culling, física, streaming), confinando a otimização atrás de uma interface simples.'],
      ['Código descartável de protótipo vs. código de produção?', 'Deixe explícito quando um experimento é descartável; assim que a mecânica se provar, reconstrua a fronteira limpa antes de empilhar mais cinco sistemas em cima.'],
    ],
    custo: 'Zero custo extra por si só; define o orçamento de complexidade e a velocidade de iteração do projeto inteiro.',
    verNoJogo: 'Meça quanto tempo leva adicionar uma variação simples de fase ou material e compare com os tempos de CPU/GPU do seu loop principal.',
    busca: 'arquitetura acoplamento desacoplamento otimizacao prematura abstracao prototipo descarte trade-off performance codigo limpo',
    fichas: ['instancia', 'lod', 'culling'],
    termos: ['perfil', 'orcamento', 'cpu', 'gpu'],
    engine: ['arquitetura-runtime', 'engenharia-cache', 'depuracao-profiling'],
    prompt: 'floresta',
  },
  {
    id: 'command',
    num: 2,
    parte: 'revisitados',
    paginas: 'pp. 28–39',
    pt: 'Comando',
    en: 'Command',
    foco: 'Desacoplamento',
    intencao: 'Transformar uma chamada de método ou pedido de ação em um objeto/registro de dados de primeira classe, permitindo remapear controles, enfileirar, gravar replays e desfazer/refazer ações.',
    comoFunciona: [
      'Em vez de amarrar diretamente uma tecla ou botão a `pular()`, o manipulador de entrada produz ou devolve um comando parametrizado (`executar(ator)`). Remapear botões vira trocar uma referência na tabela de entrada.',
      'Como o comando é um valor de dados desacoplado de quem o emitiu, exatamente o mesmo fluxo serve para controle do jogador, IA, replays determinísticos, rede (lockstep/input stream) e fila de comandos de GPU/streaming.',
      'Para desfazer e refazer (`undo`/`redo`), mantenha uma lista de comandos já executados com um ponteiro `atual`: desfazer executa `comando.desfazer()` e recua o ponteiro; refazer avança e reexecuta; um novo comando executado no meio do histórico descarta o ramo futuro.',
      'Em linguagens com funções de primeira classe e closures (JS/TS, C++11 lambdas), Nystrom observa que um comando simples pode ser apenas uma função ou um registro plano `{ tipo, ator, dados }` — sem precisar criar uma classe separada para cada verbo.'
    ],
    mecanismo: `Entrada / IA ──▶ Comando { tipo, alvo, dados, estadoAnterior }
                       │
                       ├──▶ executar(ator)  (aplica ação no ator/cena)
                       ├──▶ desfazer()      (restaura estadoAnterior)
                       └──▶ serializar()    (replay, rede ou fila de frame)

Pilha Undo/Redo: [ cmd0 | cmd1 | cmd2 | cmd3 ]   (novo comando trunca após atual)
                                  ▲ atual`,
    quandoUsar: 'Controles remapeáveis, fila de ordens de IA/RTS, editores com desfazer/refazer, gravação de rotas de benchmark e filas de comandos de GPU/streaming.',
    evitar: 'Criar uma classe pesada e alocar `new Comando()` a cada quadro sem reciclagem (gera pressão no Garbage Collector em linguagens gerenciadas).',
    decisoes: [
      ['Classe polimórfica, closure ou struct/registro de dados?', 'Registros planos em array/ring-buffer evitam alocações e cabem em cache; closures/classes ajudam principalmente em editores ou ferramentas com undo complexo.'],
      ['O comando guarda o ator ou recebe o ator ao executar?', 'Receber o ator em `executar(ator)` permite reutilizar uma única instância imutável (estilo Flyweight) para jogador e IA; comandos de undo, porém, precisam guardar qual ator e qual estado anterior alteraram.'],
      ['Como evitar lixo de memória no histórico?', 'Use um ring buffer de capacidade fixa (ex.: últimos 128 comandos) ou um Object Pool de registros reutilizáveis.'],
    ],
    custo: 'CPU muito baixa; atenção a alocações de memória se comandos forem criados por frame sem Object Pool.',
    verNoJogo: 'Grave uma sequência de comandos de caminhada/câmera e reproduza duas vezes: a trajetória e os quadros medidos devem coincidir.',
    busca: 'command entrada input remapear controles undo redo desfazer refazer closure replay ia fila de comandos',
    fichas: ['quaternion', 'aa'],
    termos: ['loop', 'cadencia', 'pool'],
    engine: ['entrada-hid', 'gameplay-chunks'],
    prompt: 'camera',
  },
  {
    id: 'flyweight',
    num: 3,
    parte: 'revisitados',
    paginas: 'pp. 40–49',
    pt: 'Peso-mosca',
    en: 'Flyweight',
    foco: 'Memória e GPU',
    intencao: 'Reduzir drasticamente memória e chamadas de desenho separando o estado intrínseco (compartilhado e imutável) do estado extrínseco (único por instância).',
    comoFunciona: [
      'Uma floresta com 10.000 árvores não guarda 10.000 cópias de malha, casca e folhas: todas apontam para um único modelo compartilhado (estado intrínseco), armazenado uma só vez na RAM e na VRAM.',
      'Cada ocorrência guarda apenas o que muda de uma árvore para outra — posição, escala, rotação, matiz e semente (estado extrínseco) — enviado em um buffer compacto de instâncias ou textura de dados para GPU instancing.',
      'No exemplo clássico do terreno em grade de Nystrom, copiar `custoMovimento`, `ehAgua` e `textura` em cada célula de um mapa 1.000×1.000 gastaria dezenas de megabytes; guardar apenas um ponteiro (ou índice `Uint8`) para 4 objetos `Terreno` imutáveis derruba a grade inteira para ~1 MB.',
      'Ao substituir `switch (tipoTerreno)` por métodos no próprio objeto Flyweight (`celula.custoMovimento()`), o código ainda fica mais limpo do que enums espalhados — com quase o mesmo tamanho de memória.'
    ],
    mecanismo: `Intrínseco (1× na memória / GPU):
  ModeloArvore { malha, texturaFolha, shader }
  TabelaTerreno[4] { custoMovimento, ehAgua, textura }

Extrínseco (N× compacto em TypedArray / InstanceBuffer):
  Grade[1000×1000] = Uint8Array (1 MB para 1 milhão de células!)
  Instancia[i]     = { x, y, z, rotacao, escala, idAcabamento }`,
    quandoUsar: 'Vegetação, multidões, tijolos, fachadas modulares, tiles de terreno, tabelas de materiais compartilhados e GPU instancing.',
    evitar: 'Quando cada objeto precisa mutar a própria geometria ou textura em tempo real, ou quando há poucas dezenas de cópias e o custo de indireção não compensa.',
    decisoes: [
      ['Criar os flyweights antecipadamente ou sob demanda?', 'Criar antes simplifica o acesso e elimina checagens em runtime quando o conjunto é finito (ex.: catálogo de materiais/terrenos); sob demanda (com cache) economiza RAM quando há milhares de combinações raras.'],
      ['Ponteiro direto ou índice inteiro pequeno?', 'Índices de 8 ou 16 bits (`Uint8Array`/`Uint16Array`) ocupam 4×–8× menos memória que ponteiros de 64 bits, evitam salto de ponteiro no cache e podem ser lidos diretamente no shader via `texelFetch`.'],
      ['E o custo de indireção no cache?', 'Um ponteiro/índice extra exige 1 salto de leitura para o objeto compartilhado; como existem pouquíssimos objetos intrínsecos (ex.: 4 terrenos), todos ficam permanentemente quentes no cache L1.'],
    ],
    custo: 'Redução massiva de RAM, VRAM e draw calls; exige disciplina estrita para nunca mutar o dado compartilhado.',
    verNoJogo: 'Conte quantas malhas, materiais e texturas únicas existem para desenhar 1.000 cópias do mesmo elemento e confira se o número de chamadas permanece constante.',
    busca: 'flyweight estado intrinseco extrinseco terreno grade compartilhar malha material tabela instancing memoria vram',
    fichas: ['instancia', 'variacao', 'gramatica', 'recorte'],
    termos: ['instancing', 'batching', 'draw-call'],
    engine: ['motor-renderizacao', 'recursos-streaming', 'sistemas-memoria'],
    prompt: 'instancia',
  },
  {
    id: 'observer',
    num: 4,
    parte: 'revisitados',
    paginas: 'pp. 50–66',
    pt: 'Observador',
    en: 'Observer',
    foco: 'Desacoplamento',
    intencao: 'Permitir que um sistema notifique outros interessados quando algo acontece sem que o emissor precise conhecer quem está escutando.',
    comoFunciona: [
      'O sujeito (ex.: física, sistema de clima ou jogador) mantém uma lista de observadores e dispara `notificar(evento)` quando muda de estado, sem importar áudio, conquistas ou HUD.',
      'Nystrom desmistifica dois mitos comuns: (1) Observer não é "lento demais" — é apenas um loop de ponteiros síncrono, sem alocação nem threads; (2) porém, justamente por ser síncrono, um ouvinte pesado trava imediatamente o emissor.',
      'Para evitar alocações dinâmicas ao inscrever/desinscrever, o capítulo apresenta duas técnicas de produção: **lista encadeada intrusiva** (ponteiro `proximo_` dentro do próprio observador — zero alocação, mas cada observador só escuta 1 sujeito por vez) e **pool fixo de nós de lista** (permite observar vários sujeitos sem alocar da heap).',
      'O capítulo traz um alerta precioso ("O que está acontecendo?"): como a conexão é dinâmica em runtime, um excesso de Observers impede rastrear o fluxo apenas lendo o código-fonte estaticamente — use só entre domínios verdadeiramente independentes.'
    ],
    mecanismo: `Sujeito (ex.: MudancaDeQualidade / Colisao)
  ├── lista intrusiva ou pool de nós ──▶ [Audio] ──▶ [HUD] ──▶ [ShadowMap]
  └── notificar(evento) chama cada ouvinte na mesma pilha (síncrono!)
  ⚠ Destrutor / dispose() DEVE cancelar assinatura (lapsed listener leak)`,
    quandoUsar: 'Comunicação entre domínios ortogonais (física → som/conquistas, mudança de cena → HUD, perda de contexto gráfico → recuperação).',
    evitar: 'Em laços quentes por quadro/partícula, dentro de um mesmo domínio coeso (onde chamada direta é mais legível), ou em cadeias profundas A → B → C impossíveis de rastrear.',
    decisoes: [
      ['O que acontece quando um observador ou sujeito é destruído?', 'O bug clássico de "lapsed listener": em JS/C#, closures registradas impedem o GC e vazam megabytes; em C++, viram ponteiro pendente. Com lista duplamente encadeada, o destrutor remove a si mesmo em `O(1)`; o sujeito também pode enviar um evento `DESTRUIDO` ao morrer.'],
      ['Array dinâmico, lista intrusiva ou pool de nós?', 'Array dinâmico aloca e realoca; lista intrusiva dá zero alocação mas limita a 1 sujeito por observador; um pool pré-alocado de nós `{ observer, next }` resolve múltiplos sujeitos sem heap churn.'],
      ['Síncrono (Observer) ou assíncrono (Event Queue)?', 'Observer roda na pilha do emissor (latência zero, mas trava se o ouvinte for caro ou reentrante); mude para Event Queue quando precisar de orçamento por quadro ou desacoplamento temporal.'],
    ],
    custo: 'Despacho rápido, mas síncrono; alto risco de vazamento de memória e dificuldade de rastreamento se abusado.',
    verNoJogo: 'Abra e feche uma cena ou nível 10 vezes seguidas e verifique no snapshot de heap se o número de listeners/closures parou de crescer.',
    busca: 'observer eventos pub sub sinais callback listener lista intrusiva pool nos lapsed listener vazamento memoria desacoplar',
    fichas: ['sombra', 'aa'],
    termos: ['loop', 'perfil'],
    engine: ['gameplay-chunks', 'sistemas-memoria'],
    prompt: 'desacoplar',
  },
  {
    id: 'prototype',
    num: 5,
    parte: 'revisitados',
    paginas: 'pp. 67–81',
    pt: 'Protótipo',
    en: 'Prototype',
    foco: 'Modelagem de dados',
    intencao: 'Especificar tipos de objetos usando uma instância modelo (ou template de dados com delegação) e criar novos objetos clonando ou herdando atributos desse protótipo.',
    comoFunciona: [
      'Em vez de criar dezenas de classes fábricas (`GeradorFantasma`, `GeradorDemonio`), um `Gerador` recebe um protótipo configurado e chama `prototipo.clonar()`.',
      'Nystrom avalia honestamente o padrão em C++: implementar `clonar()` em toda subclasse é quase tanto trabalho quanto criar fábricas — muitas vezes **funções de spawn** (`criarFantasma`) ou templates (`GeradorPara<Fantasma>`) são mais simples em código.',
      'Onde Prototype realmente brilha nos jogos modernos é na **modelagem de dados** (inspirada na cadeia de protótipos de Self/JavaScript): arquivos JSON onde `"goblin_arqueiro"` declara `"prototype": "goblin_base"` e sobrescreve só o arco e os pontos de vida.',
      'Isso elimina duplicação massiva em catálogos de inimigos, armas e famílias arquitetônicas sem engessar o motor em hierarquias profundas de classes.'
    ],
    mecanismo: `Em código (alternativas mais leves que clone()):
  SpawnCallback = () => new Fantasma(...)   ou   Gerador<Fantasma>

Em dados (delegação de protótipos):
  PrototipoBase ("residencial_padrao"): { alturaAndar: 3.0, recuo: 2.5, janela: "correr" }
          ▲ delega campos ausentes
  Variacao ("torre_anos_70"): { prototype: "residencial_padrao", andares: 12, brise: true }`,
    quandoUsar: 'Catálogos de espécies, famílias arquitetônicas, tipos de veículos, inimigos e itens definidos em arquivos de dados externos com muitas variações.',
    evitar: 'Clonagem profunda (deep copy) de geometrias, texturas ou grandes TypedArrays em runtime: clone metadados leves e compartilhe buffers imutáveis (Flyweight).',
    decisoes: [
      ['Clonagem (`clone()`) ou função de spawn / template?', 'Em código tipado, passar uma função fábrica ou template genérico evita o trabalho repetitivo e propenso a bugs de manter `clone()` atualizado em toda subclasse.'],
      ['Resolver herança de dados no build ou em runtime?', 'Resolver cadeias de protótipos no Asset Conditioning / carga entrega registros planos `O(1)` em runtime e detecta ciclos antes do jogo abrir.'],
      ['Delegação viva (estilo JS) ou cópia na carga?', 'Delegação viva economiza RAM e propaga edições em tempo real em editores; cópia plana na carga evita subir cadeias de protótipo em loops quentes.'],
    ],
    custo: 'Quase zero se resolvido na carga/build; atenção a cópias rasas que compartilham objetos aninhados mutáveis por acidente.',
    verNoJogo: 'Altere um atributo em um protótipo base de família e confirme que todas as variantes filhas herdam o ajuste sem duplicar arquivos e sem ciclos.',
    busca: 'prototype clone spawn function template javascript delegacao heranca de dados json prefab familia variacoes',
    fichas: ['gramatica', 'variacao', 'fractal'],
    termos: ['semente'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'singleton',
    num: 6,
    parte: 'revisitados',
    paginas: 'pp. 82–96',
    pt: 'Singleton (e por que evitar)',
    en: 'Singleton',
    foco: 'Antipadrão',
    intencao: 'Garantir uma única instância global de uma classe com acesso global — capítulo dedicado a mostrar por que quase sempre causa mais dano do que benefício em jogos e quais 5 alternativas usar no lugar.',
    comoFunciona: [
      'O Singleton mistura duas responsabilidades distintas: limitar o número de instâncias a 1 e expor um ponto global de acesso. Quase sempre o código só queria o segundo, mas paga o preço dos dois.',
      'Como é uma variável global disfarçada, esconde dependências, impede paralelismo seguro (Web Workers / threads), dificulta testes isolados, causa bugs de ordem de inicialização e vaza estado entre recargas ou perda de contexto WebGL.',
      'Nystrom concede uma única vantagem prática rara: **subclassear o Singleton em tempo de compilação** (ex.: `SistemaArquivos::instancia()` retornando `PS3FileSystem` ou `SwitchFileSystem` via `#if`). Mesmo assim, uma injeção de contexto resolve melhor.',
      'Em vez de Singleton, o livro oferece 5 alternativas concretas: (1) veja se a classe "Gerenciador" sequer precisa existir, (2) garanta unicidade com uma flag `static bool instanciado` via `assert` sem acesso global, (3) passe a dependência por argumento, (4) exponha a partir da classe base, ou (5) obtenha de um objeto raiz já existente (`Jogo` / `EngineContext`) ou Service Locator.'
    ],
    mecanismo: `Evite:   Renderer.instancia().desenhar()     (dependência oculta, quebra workers/testes)

5 Alternativas de Nystrom:
  1. Eliminar classes "Manager" redundantes (mover método para o próprio objeto)
  2. Garantir 1 instância com assert(instanciado == false) SEM getter global
  3. Passar dependência explicitamente por argumento: desenhar(renderer, luz)
  4. Obter pela classe base protegida ou por um EngineContext explícito
  5. Service Locator (com Null Service para testes headless)`,
    quandoUsar: 'Quase nunca. No máximo, uma guarda interna (`assert`) impedindo duas inicializações simultâneas de hardware físico único, sem expor getter global.',
    evitar: 'Em gerenciadores de cena, cache de materiais, estado de câmera, workers, áudio ou qualquer subsistema que precise ser testado, reiniciado ou rodado em paralelo.',
    decisoes: [
      ['Preciso mesmo de acesso global?', 'Na maioria das vezes, passar o contexto na criação da fábrica (`createDrawing(view)`) resolve com mais clareza, testes paralelos e zero estado residual.'],
      ['E se a classe precisar de instância única sem acesso global?', 'Use um booleano estático privado `instanciado_` checado por `assert` no construtor: garante unicidade sem criar variável global.'],
      ['E caches de módulo em ES Modules / JS?', 'Um `const cache = new Map()` no topo do arquivo é um Singleton disfarçado: ao perder o contexto WebGL ou trocar de cena, retém recursos mortos se não viver dentro de uma fábrica com `dispose()`.'],
    ],
    custo: 'Alto custo oculto de manutenção, bugs de ordem de inicialização/destruição e bloqueio de concorrência.',
    verNoJogo: 'Tente instanciar duas cenas independentes ou reiniciar o jogo após perda de contexto WebGL: qualquer estado que "vazar" de uma sessão para outra denuncia um Singleton oculto.',
    busca: 'singleton global antipadrao estado global acoplamento inicializacao context loss alternativas manager',
    fichas: ['culling'],
    termos: ['cpu'],
    engine: ['sistemas-memoria', 'arquitetura-runtime'],
    prompt: 'desacoplar',
  },
  {
    id: 'state',
    num: 7,
    parte: 'revisitados',
    paginas: 'pp. 97–116',
    pt: 'Estado e Máquinas de Estados',
    en: 'State · FSM, HFSM & Pushdown Automata',
    foco: 'Controle de fluxo',
    intencao: 'Permitir que um objeto altere seu comportamento conforme seu estado interno usando Máquinas de Estados Finitos (FSM), estados concorrentes, hierárquicos (HFSM) ou pilha (Pushdown).',
    comoFunciona: [
      'Nystrom abre com 4 caças a bugs reais: começar com booleanos (`pulando`, `agachado`) permite "pular no ar" ou "soltar agachar no meio de um golpe e virar em pé no ar". Uma FSM substitui flags conflitantes por um único estado válido por vez.',
      'Cada estado encapsula sua lógica de entrada (`entrar`), atualização (`atualizar`) e saída (`sair`), garantindo limpeza determinística (ex.: cancelar `AbortController` e liberar VRAM ao sair de `CARREGANDO`).',
      'Para domínios maiores, o capítulo resolve as limitações da FSM plana com 3 extensões: (1) **Máquinas Concorrentes** (movimento em uma FSM, arma/equipamento em outra, evitando explosão M×N), (2) **HFSM Hierárquica** (subestados `EmPe`/`Agachado` delegam transições comuns ao superestado `NoChao`) e (3) **Autômato de Pilha (Pushdown)** (empilha `Atirando` ou `Pausa` e ao desempilhar volta exatamente ao estado anterior, seja parado ou agachado).',
      'O livro também traça o limite honesto das FSMs: quando uma IA tática exige planejamento dinâmico ou dezenas de condições combinadas, migre para Árvores de Comportamento (Behavior Trees) ou planejamento (GOAP).'
    ],
    mecanismo: `Ciclo de vida de um setor com streaming (FSM):
  DESCARREGADO ─▶ NA_FILA ─▶ BAIXANDO ─▶ DECODIFICANDO ─▶ SUBINDO_GPU ─▶ VISIVEL
       ▲             │          │              │               │            │
       └─────────────┴──────────┴──────────────┴───────────────┴───(sair)───┘
                 onExit() garante cancelamento e dispose() determinístico

HFSM:  Superestado [NoChao] ──(Pular)──▶ [Pulando]
         ├── Subestado [EmPe]
         └── Subestado [Agachado]   (ambos herdam transição de NoChao)`,
    quandoUsar: 'Comportamento de personagem/IA, ciclo de vida de chunks/recursos em streaming, governador adaptativo de qualidade gráfica, modos de câmera, menus e fluxo de jogo.',
    evitar: 'Quando há comportamento contínuo puramente matemático (interpolação/física) ou IA complexa que exige Behavior Trees ou planejamento.',
    decisoes: [
      ['Enum + `switch` ou objetos de estado (State Pattern)?', 'Enum + `switch` é simples e zero-alocação para 3–6 estados sem dados próprios; objetos de estado brilham quando cada estado carrega temporizadores, sprites ou ações complexas de entrada/saída.'],
      ['Instâncias estáticas (Flyweight) ou instanciadas por transição?', 'Se o estado não guarda dados mutáveis, compartilhe uma instância estática (0 alocação). Se guarda temporizador ou alvo, aloque em pool ou armazene os campos no dono.'],
      ['Onde ficam as ações de entrada e saída?', 'Sempre em `onEnter()` / `onExit()` do próprio estado, nunca espalhadas nos pontos de transição — impede esquecer de trocar sprite, parar som ou cancelar fetch.'],
    ],
    tabela: {
      titulo: 'Comparativo das variantes de Máquina de Estados',
      colunas: ['Variante', 'Resolve qual limite?', 'Custo / Memória', 'Uso ideal'],
      linhas: [
        ['Enum + switch', 'Substitui booleanos conflitantes', 'Mínimo (1 inteiro)', '3–6 estados simples sem dados internos'],
        ['FSM (State estático)', 'Encapsula entrada/saída por estado', '0 alocação (Flyweight)', 'Estados sem temporizador próprio'],
        ['FSM Concorrente', 'Evita explosão M×N de estados', '2+ ponteiros de estado', 'Eixos ortogonais (movimento × arma)'],
        ['HFSM (Hierárquica)', 'Evita duplicar transições comuns', 'Cadeia de delegação', 'Subestados (EmPé/Agachado ∈ NoChão)'],
        ['Pushdown (Pilha)', 'Lembra o estado exato anterior', 'Pilha pequena fixa', 'Pausa, disparo temporário, menus aninhados'],
      ],
    },
    custo: 'CPU mínima (1 despacho ou switch); elimina bugs de estado inconsistente e vazamento em cancelamentos.',
    verNoJogo: 'Imprima o estado atual e o motivo de cada transição; interrompa ações no meio (ex.: virar a câmera enquanto um setor carrega) para conferir se `onExit` limpa tudo.',
    busca: 'state fsm maquina de estados hfsm hierarquica pushdown pilha concorrente transicoes ciclo de vida ia',
    fichas: ['carpas', 'quaternion', 'lod'],
    termos: ['fsm', 'transicao', 'streaming'],
    engine: ['sistema-animacao', 'gameplay-chunks'],
    prompt: 'patrulha',
  },
  {
    id: 'double-buffer',
    num: 8,
    parte: 'sequencia',
    paginas: 'pp. 117–132',
    pt: 'Buffer Duplo',
    en: 'Double Buffer',
    foco: 'Sequência e Render',
    intencao: 'Fazer com que uma sequência de operações parciais e demoradas apareça para quem lê como se tivesse acontecido de forma instantânea e atômica.',
    comoFunciona: [
      'A classe mantém dois buffers idênticos: um buffer **atual** (somente leitura pelo leitor/tela) e um **próximo** buffer (somente escrita pelo produtor).',
      'No clássico caso gráfico, enquanto a GPU ou CPU desenha pixel por pixel no backbuffer, o monitor lê o frontbuffer intacto — eliminando *tearing* (imagem rasgada ao meio). No `swap()`, apenas os ponteiros alternam em `O(1)`.',
      'No famoso exemplo de IA de Nystrom (três atores no palco dando tapas), atualizar um array de atores in-place cria **viés de ordem**: se o Ator 0 dá um tapa no Ator 1, e o loop chega ao Ator 1 no mesmo quadro, a reação propaga pela sala inteira num único frame dependendo apenas da ordem no array! Com Buffer Duplo (`foiEstapeadoAtual` / `proximo`), todos leem o estado anterior e escrevem no próximo, reagindo simultaneamente no quadro seguinte.',
      'O mesmo padrão torna invisíveis operações multi-frame: construir um mapa de sombras em 4 quadros ou compactar uma página de vértices num buffer reserva e trocar atomicamente quando terminar.'
    ],
    mecanismo: `Quadro N:   [Buffer A: exibindo/lendo]   [Buffer B: escrevendo em fatias...]
                                   │
                       swap() (troca ponteiros em O(1))
                                   ▼
Quadro N+1: [Buffer B: exibindo/lendo]   [Buffer A: pronto para próxima escrita]

IA / Autômatos sem viés de ordem:
  ler(estadoAtual[vizinho]) ──▶ escrever(proximoEstado[eu]) ──▶ swap() no fim do tick`,
    quandoUsar: 'Framebuffers (swap chain), histórico de TAA (ping-pong), mapas de sombra atualizados em vários quadros, compactação de páginas de vértices, simulação de IA/autômatos celulares e troca de dados com Workers.',
    evitar: 'Quando o buffer é gigantesco em VRAM/RAM no celular e dobrar a memória estoura o orçamento (nesse caso, troque apenas fatias menores ou use anel parcial).',
    decisoes: [
      ['Trocar ponteiros ou copiar dados do próximo para o atual?', 'Trocar ponteiros é `O(1)` e instantâneo, mas exige que o próximo buffer seja totalmente reescrito ou limpo (se precisar acumular sobre o frame anterior, copie apenas a região suja ou use ping-pong).'],
      ['Qual a granularidade do buffer?', 'Pode ser um buffer único monolítico (framebuffer inteiro, mapa de sombras) ou um par de campos em cada ator (`estadoAtual` / `proximoEstado`) trocados juntos ao fim da passagem.'],
      ['Quando a duplicação de memória dói demais?', 'Em alvos `HalfFloat` Retina no celular, dobrar o tamanho custa dezenas de MB; redimensione alvos auxiliares (ex.: meia resolução) ou atualize apenas a área modificada.'],
    ],
    custo: 'Tempo de troca `O(1)`; custo principal é **2× a memória** do recurso duplicado.',
    verNoJogo: 'Distribua a atualização de um mapa de sombras ou grade em 4 quadros e verifique se o jogador nunca vê sombras pela metade ou piscando durante a troca.',
    busca: 'double buffer ping pong swap chain tearing taa sombra atomico dois buffers vies ordem automato',
    fichas: ['aa', 'sombra', 'reflexo'],
    termos: ['framebuffer', 'taa', 'cadencia'],
    engine: ['motor-renderizacao', 'sistemas-memoria', 'loop-multiprocessamento'],
    prompt: 'double-buffer',
  },
  {
    id: 'game-loop',
    num: 9,
    parte: 'sequencia',
    paginas: 'pp. 133–147',
    pt: 'Laço de Jogo',
    en: 'Game Loop',
    foco: 'Tempo e Cadência',
    intencao: 'Desacoplar a progressão do tempo da simulação tanto da entrada do usuário quanto da velocidade real do processador e da taxa de atualização da tela.',
    comoFunciona: [
      'Nystrom percorre a evolução exata dos 4 modelos de loop para mostrar por que apenas o último sobrevive em produção: (1) loop fixo sem espera (roda 10× mais rápido em CPUs novas), (2) passo fixo + `sleep()` (quebra em máquinas lentas), (3) passo variável com `dt` (física instável, alturas de pulo diferentes por FPS, não determinístico) e (4) **passo fixo de atualização + renderização variável com interpolação**.',
      'No modelo canônico, o laço mede o tempo real decorrido (`elapsed`), aplica *clamping* (ex.: máx. 100 ms contra a "espiral da morte" ao trocar de aba), acumula em `lag`, avança a simulação em passos fixos (`MS_PER_UPDATE`, ex.: 16 ms) e renderiza interpolando a pose com `lag / MS_PER_UPDATE`.',
      'Essa interpolação elimina micro-engasgos quando a taxa de tela (ex.: 120 Hz ou 144 Hz) não é múltipla exata do passo de física (60 Hz), ao custo de no máximo 1 passo de latência visual.',
      'O capítulo também trata **consumo de energia/bateria** (ceder tempo ou reduzir taxa quando a cena está parada em mobile/notebooks) e **controle de velocidade de jogo** (pausa, câmera lenta ou aceleração multiplicando o tempo antes do acumulador).'
    ],
    mecanismo: `acumulador += min(agora - anterior, 0.1) * escalaTempo
passos = 0
enquanto (acumulador >= PASSO_FIXO && passos < 5):
  salvarEstadoAnterior()
  atualizarSimulacao(PASSO_FIXO)
  acumulador -= PASSO_FIXO; passos++
renderizar(interpolacao = acumulador / PASSO_FIXO)`,
    quandoUsar: 'Em todo jogo ou simulação interativa em tempo real; essencial para física estável, replays determinísticos e cadência suave.',
    evitar: 'Usar `dt` cru direto na integração de física (varia altura de pulo com FPS) ou rodar a 120 Hz quando a cena está totalmente parada no celular (aquece e drena bateria — adote *idle throttling*).',
    decisoes: [
      ['Você controla o loop ou a plataforma controla?', 'No navegador (`requestAnimationFrame`) e iOS (`CADisplayLink`), a plataforma dita o ritmo de desenho; seu código gerencia o acumulador de passos fixos e o orçamento auxiliar dentro de cada callback.'],
      ['Como gerenciar energia e aquecimento em dispositivos móveis?', 'Reduza a taxa de renderização quando a câmera e a cena estão em repouso (ex.: 20–30 Hz em idle) mantendo resposta imediata no primeiro toque ou tecla.'],
      ['Como controlar velocidade de jogo (câmera lenta / pausa)?', 'Multiplique `elapsed` por um `timeScale` (`0.0` pausa, `0.25` slow-mo) apenas na linha do tempo de simulação, mantendo a UI e a câmera fluindo no relógio real.'],
      ['Como evitar a espiral da morte?', 'Se `atualizar()` custar mais que `PASSO_FIXO`, o acumulador cresce para sempre; limite o número máximo de sub-passos por quadro (ex.: 4–5) e meça o custo da simulação.'],
    ],
    tabela: {
      titulo: 'Evolução dos 4 modelos de Game Loop (Nystrom)',
      colunas: ['Modelo', 'Hardware rápido', 'Hardware lento', 'Física / Determinismo'],
      linhas: [
        ['1. Passo fixo sem espera', 'Acelera demais (quebra)', 'Fica em câmera lenta', 'Determinístico, mas preso à CPU'],
        ['2. Passo fixo + sleep()', 'Correto', 'Fica em câmera lenta', 'Determinístico, sem recuperar atraso'],
        ['3. Passo variável (dt)', 'Fluido', 'Dá saltos grandes', 'Instável! Pulo varia com FPS, atravessa paredes'],
        ['4. Passo fixo + Render interpolado', 'Fluido (60/120/144 Hz)', 'Mantém velocidade real', '100% determinístico e estável (padrão ouro)'],
      ],
    },
    custo: 'Código central mais quente do jogo; define diretamente frame pacing, latência de toque e consumo térmico.',
    verNoJogo: 'Teste o mesmo percurso em 30 Hz, 60 Hz e após alternar de aba por 10 segundos: física e animações devem manter a mesma velocidade sem saltos.',
    busca: 'game loop timestep passo fixo delta time interpolacao requestanimationframe espiral da morte cadencia bateria idle',
    fichas: ['quaternion', 'vento', 'carpas'],
    termos: ['loop', 'passo', 'interpolacao', 'orcamento', 'cadencia'],
    engine: ['loop-multiprocessamento', 'colisao-fisica'],
    prompt: 'pulo',
  },
  {
    id: 'update-method',
    num: 10,
    parte: 'sequencia',
    paginas: 'pp. 148–163',
    pt: 'Método de Atualização',
    en: 'Update Method',
    foco: 'Simulação',
    intencao: 'Simular uma coleção de objetos independentes instruindo cada um a avançar exatamente um pequeno passo de comportamento por quadro.',
    comoFunciona: [
      'O mundo mantém uma coleção de entidades ativas e, a cada iteração do Game Loop, chama `atualizar(dt)` em cada uma para que avance um passo cooperativo sem bloquear as demais.',
      'Como cada entidade executa apenas uma fatia curta por quadro, comportamentos multi-quadro (patrulhar, abrir porta, gerar malha em fatias) guardam seu estado explícito entre chamadas (ou usam corrotinas/geradores cooperativos).',
      'Nystrom destaca dois bugs clássicos ao modificar a lista durante o loop: (1) **inserir uma entidade nova no fim** faz ela rodar no mesmo quadro em que nasceu (antes mesmo de aparecer na tela) — conserte iterando até `numAntesDoLoop`; (2) **remover uma entidade anterior ao índice atual** desloca o array para trás e **pula silenciosamente a próxima entidade** — adie remoções para o fim do passo.',
      'Para milhares de objetos inativos/dormentes (ex.: inimigos distantes ou blocos parados), manter uma lista separada de ativos ou compactar ativos no início do array evita gastar CPU e cache testando `if (ativo)` em vão.'
    ],
    mecanismo: `const totalInicial = mundo.ativas.length;
for (let i = 0; i < totalInicial; i++) {
  mundo.ativas[i].atualizar(dt);  // spawns novos entram após totalInicial
}
aplicarRemocoesEAdicoesPendentes();`,
    quandoUsar: 'Entidades independentes com comportamento contínuo ao longo do tempo (IA, projéteis, animações, streaming cooperativo por fatias).',
    evitar: 'Chamar `update()` polimórfico individualmente em dezenas de milhares de objetos estáticos ou dormentes (casas, árvores, pedras) — destrói o cache da CPU. Prefira atualizações em lote por subsistema.',
    decisoes: [
      ['Onde vive o `atualizar()`?', 'Na própria entidade (simples, mas força herança), em componentes especializados (melhor desacoplamento e cache quando agrupados) ou em gerenciadores de subsistema em lote (*Batched Updates*).'],
      ['Como tratar objetos dormentes/inativos?', 'Uma flag `if (!ativo) continue` polui o cache e o preditor de desvios; prefira compactar ativos no prefixo `[0..numAtivos)` ou manter uma lista só de despertos.'],
      ['Como lidar com entidades que criam ou destroem outras durante o passo?', 'Capture o tamanho inicial do array antes do loop e processe remoções numa fila adiada (ou marque como morto e limpe ao fim do tick).'],
    ],
    custo: 'Escala linearmente com objetos ativos; alto risco de cache miss se iterar objetos heterogêneos espalhados na heap.',
    verNoJogo: 'Meça quanto tempo de CPU o loop de atualização gasta quando nada se move na tela: objetos parados devem custar próximo de zero.',
    busca: 'update method atualizar entidades comportamento por quadro corrotina fatias dormentes pular lista',
    fichas: ['carpas', 'particulas'],
    termos: ['loop', 'cpu', 'passo'],
    engine: ['gameplay-chunks', 'loop-multiprocessamento'],
    prompt: 'camera',
  },
  {
    id: 'bytecode',
    num: 11,
    parte: 'comportamento',
    paginas: 'pp. 164–188',
    pt: 'Bytecode (Máquina Virtual)',
    en: 'Bytecode',
    foco: 'Dados executáveis',
    intencao: 'Dar ao comportamento a flexibilidade de dados codificando-o como instruções compactas executadas por uma máquina virtual simples, segura e isolada.',
    comoFunciona: [
      'Enquanto o padrão Interpreter (GoF) constrói árvores gigantes de objetos na heap que destroem o cache, Bytecode achata o programa em um array linear de bytes (`Uint8Array`) lido sequencialmente pela CPU.',
      'Uma VM baseada em pilha (*stack-based VM*) lê cada opcode, desempilha operandos, executa primitivas seguras do motor (`OP_SOMAR`, `OP_TOCAR_SOM`, `OP_DANO`) e empilha o resultado — rodando em sandbox isolada com limite de instruções ("gas cap") contra loops infinitos.',
      'Para valores na pilha, o livro compara três representações: (1) tipo único simples (tudo `int` ou `double` — mínimo código), (2) **união etiquetada (*tagged union*)** `{ tipo, valor }` para misturar números, strings e entidades, e (3) empacotamento NaN-boxing em engines avançadas.',
      'O conjunto mínimo de instruções costuma agrupar 4 famílias: literais/pilha, aritmética/comparação, saltos condicionais (`JMP`/`JZ`) e primitivas de domínio do jogo — sempre compilados por uma ferramenta visual ou texto, nunca escritos em bytes à mão.'
    ],
    mecanismo: `Dados: [OP_LITERAL, 10, OP_VIDA_ATUAL, OP_SOMAR, OP_DEFINIR_VIDA]
VM (pilha, cap=256 ops): push(10) ─▶ push(vida) ─▶ push(10+vida) ─▶ aplicar()

Valor tipado (Tagged Union):
  struct Valor { TipoValor tipo; union { int i; double d; const char* s; }; }`,
    quandoUsar: 'Jogos que exigem comportamento definido por designers, mods ou IA em tempo real (magias combináveis, regras de cartas, sandbox segura) quando linguagens embutidas como Lua são pesadas demais.',
    evitar: 'Na maioria dos projetos web/JS (onde o motor já tem JIT) ou quando dados declarativos simples (Type Object / JSON) já resolvem. Criar uma linguagem interna cresce rápido e exige ferramentas de depuração.',
    decisoes: [
      ['VM de pilha ou de registradores?', 'Pilha é muito mais simples de implementar e gera bytecode menor; registradores (como Lua 5+) executam menos instruções de cópia por expressão.'],
      ['Como representar valores de múltiplos tipos?', 'Se o domínio for puramente numérico, use um único tipo (`double`/`int32`); se precisar de strings ou handles, use *tagged union* (enum + union).'],
      ['Quais instruções expor?', 'Apenas primitivas de alto nível do domínio + aritmética + desvios limitados; jamais exponha ponteiros brutos ou alocação livre.'],
      ['Como gerar o bytecode?', 'Construa um pequeno editor visual de blocos/nós ou compilador textual com validação estática antes de rodar no jogo.'],
    ],
    custo: 'Execução linear em cache e totalmente isolada, mas alto custo de engenharia em compilador, depurador e ferramentas de autoria.',
    verNoJogo: 'Antes de adotar uma VM própria, confirme se uma tabela de parâmetros (Type Object) ou Lua não resolve em 1/10 do esforço; se usar VM, faça fuzz-test com 1.000 programas aleatórios.',
    busca: 'bytecode vm maquina virtual pilha registradores tagged union opcodes scripting regras sandbox dados executaveis',
    fichas: ['gramatica', 'wfc'],
    termos: ['cpu'],
    engine: ['gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'subclass-sandbox',
    num: 12,
    parte: 'comportamento',
    paginas: 'pp. 189–201',
    pt: 'Caixa de Areia de Subclasse',
    en: 'Subclass Sandbox',
    foco: 'Comportamento',
    intencao: 'Definir comportamentos variados em muitas subclasses usando apenas um conjunto restrito e protegido de operações de alto nível fornecidas pela classe base.',
    comoFunciona: [
      'A classe base (ex.: `Superpoder` ou `GeradorDeBloco`) declara um método abstrato `ativar()` e expõe operações seguras e controladas (`mover()`, `tocarSom()`, `criarParticulas()`).',
      'Dezenas de subclasses implementam `ativar()` combinando só essas primitivas, mantendo todo o resto do motor completamente isolado das subclasses.',
      'Para evitar que a classe base inche e vire um "Objeto Deus" com 80 métodos, Nystrom ensina a **extração de classes auxiliares**: em vez de colocar 10 métodos de som na base, exponha `getTocadorSom()` (ou um objeto `ctx.som`) que encapsula o domínio de áudio.',
      'Em JS/TS moderno e engines baseadas em composição, passar um objeto estreito de operações (`ativar(ctx)`) cumpre exatamente o mesmo papel de parede protetora sem exigir herança rígida.'
    ],
    mecanismo: `Classe Base (parede de proteção — só ela conhece os subsistemas):
  primitivas: mover(), emitirParticulas(), ctx.som.tocar(), consultarChao()
   ├── Subclasse A: ativar() { mover(); ctx.som.tocar(); }
   ├── Subclasse B: ativar() { emitirParticulas(); mover(); }
   └── Subclasse C: ativar() { consultarChao(); ctx.som.tocar(); }`,
    quandoUsar: 'Quando há grande variedade de poderes, habilidades ou comportamentos criados por várias pessoas (ou por IA) e você quer uma parede de proteção entre eles e o núcleo do motor.',
    evitar: 'Quando a classe base começa a acoplar todos os subsistemas do jogo e qualquer alteração força recompilar dezenas de subclasses.',
    decisoes: [
      ['Quais operações incluir diretamente na base?', 'Só as usadas por muitas subclasses. Operações de nicho (usadas por 1 ou 2 subclasses) ou grandes famílias (ex.: áudio) devem viver em helpers auxiliares retornados pela base.'],
      ['Como a base recebe o estado dos subsistemas?', 'Nystrom compara 4 caminhos: (1) passar no construtor (chato porque toda subclasse precisa repassar), (2) inicialização em 2 etapas `init()`, (3) estado estático compartilhado (se houver 1 instância do serviço) ou (4) Service Locator / injeção de `ctx` no `ativar(ctx)`.'],
    ],
    custo: 'Risco de acoplamento centralizado na classe base se não houver disciplina no tamanho da API protegida.',
    verNoJogo: 'Conte quantos subsistemas a classe base importa: se passar de 4 ou 5, extraia helpers por domínio ou troque por injeção de contexto.',
    busca: 'subclass sandbox caixa de areia heranca classe base primitivas helper poderes comportamentos',
    fichas: ['gramatica', 'particulas'],
    termos: ['fsm', 'particulas'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'desacoplar',
  },
  {
    id: 'type-object',
    num: 13,
    parte: 'comportamento',
    paginas: 'pp. 202–218',
    pt: 'Objeto de Tipo',
    en: 'Type Object',
    foco: 'Orientação a dados',
    intencao: 'Permitir a criação flexível de novos "tipos" em dados sem criar novas classes em código, usando uma classe genérica onde cada instância aponta para um objeto descritor de tipo.',
    comoFunciona: [
      'Em vez de criar classes `Carvalho`, `Palmeira`, `Ipe` ou `Troll`, `TrollArqueiro`, cria-se apenas `Raca`/`Especie` (o Type Object) e `Monstro`/`Planta` (a instância que guarda uma referência para seu descritor).',
      'Novas espécies, tipos de carros, famílias de prédios ou raças de monstros são adicionados apenas editando tabelas/JSON, sem recompilar código novo nem explodir hierarquias.',
      'O padrão suporta herança simples entre tipos (`parent`): Nystrom compara **copy-down delegation** (copia atributos herdados do pai no carregamento — rápido em runtime e sem ponteiros, mas não reflete edições ao vivo) vs. **delegação dinâmica** (sobe a cadeia de pais na consulta — ideal para editores ao vivo).',
      'Colocar o método fábrica no próprio Type Object (`raca.novoMonstro()`) ainda permite encapsular alocação em pool e garante que toda instância nasça com seu tipo válido.'
    ],
    mecanismo: `Tipo (dados compartilhados):  Especie { pai?, nome, altura, copa, paleta }
                                  ▲  (copy-down na carga OU delegação dinâmica)
Instâncias (muitas):          Planta { especie: ref(Especie), x, y, idade, semente }
Fábrica no tipo:              const p = especie.criarInstancia(x, y);`,
    quandoUsar: 'Catálogos de espécies de vegetação, tipos de veículos, famílias arquitetônicas, armas, itens, monstros e biomas orientados a dados.',
    evitar: 'Quando cada tipo exige comportamento algorítmico radicalmente diferente (nesse caso, combine com Strategy/Component ou funções registradas por chave).',
    decisoes: [
      ['O objeto de tipo fica encapsulado ou exposto?', 'Encapsular permite que a instância modifique ou sobrescreva atributos dinamicamente (ex.: uma árvore seca que muda a cor sem alterar a espécie); expor simplifica consultas de leitura e depuração.'],
      ['Como criar os objetos tipados?', 'Pelo construtor `new Monstro(raca)` (caller controla memória) ou por método fábrica no tipo `raca.novoMonstro()` (o tipo controla pooling e configuração inicial).'],
      ['O tipo pode mudar em tempo de execução?', 'Sim — transformar um inimigo em outra forma ou um prédio em reforma vira trocar um único ponteiro/índice, cuidando apenas de validar campos derivados (como vida máxima).'],
      ['Copy-down ou delegação dinâmica para herança de tipos?', 'Copy-down na carga entrega leitura `O(1)` sem saltos de ponteiro em runtime; delegação dinâmica só compensa se designers editarem tipos pais ao vivo.'],
    ],
    custo: 'Reduz complexidade de código e memória (atua como Flyweight de metadados); exige validação de esquema dos dados.',
    verNoJogo: 'Tente adicionar uma nova espécie ou família de prédio apenas incluindo uma entrada na tabela de dados: se não precisar editar nenhum `if/switch`, o padrão está bem aplicado.',
    busca: 'type object objeto de tipo especies familias copy down delegacao data driven catalogo configuracao tabela',
    fichas: ['gramatica', 'variacao', 'fractal', 'instancia'],
    termos: ['semente'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'component',
    num: 14,
    parte: 'desacoplamento',
    paginas: 'pp. 219–239',
    pt: 'Componente',
    en: 'Component',
    foco: 'Desacoplamento',
    intencao: 'Permitir que uma única entidade participe de vários domínios independentes (entrada, física, renderização, áudio) sem acoplar esses domínios entre si.',
    comoFunciona: [
      'Em vez de uma classe monolítica `Bjorn` de 3.000 linhas misturando física, shaders, som e controles, a entidade vira um contêiner enxuto ligado a componentes especializados (`Entrada`, `Fisica`, `Graficos`).',
      'Cada domínio evolui no seu próprio módulo e pode ser recombinado livremente (uma casa pode ter renderização + colisão + áudio de piso, sem IA; um fantasma pode ter entrada + gráficos sem colisão).',
      'Na seção final ("Sem Bjørn nenhum?"), Nystrom mostra o passo seguinte que origina o **ECS moderno**: se o contêiner só guarda ponteiros para componentes, a classe `GameObject` pode desaparecer por completo — a entidade vira apenas um **ID inteiro** que indexa arrays contíguos de componentes por domínio!',
      'Quando os componentes do mesmo tipo vivem juntos em arrays contíguos (juntando Component + Data Locality), o motor ganha ao mesmo tempo desacoplamento limpo e máxima velocidade de cache.'
    ],
    mecanismo: `Passo 1 — Contêiner com Componentes:
  Entidade #42 ──▶ { Transform, Mesh, Collision, Audio }

Passo 2 — "Sem contêiner" (ECS / Property-Centric):
  Entidade = inteiro 42 (apenas um ID!)
  transforms[42]  ·  meshes[42]  ·  colliders[42]  ·  audios[42]`,
    quandoUsar: 'Objetos de jogo com múltiplas facetas independentes, motores reutilizáveis e cenas onde você quer descartar um domínio (ex.: malha visual distante) mantendo outro (ex.: colisão ou metadado de toque).',
    evitar: 'Em entidades minúsculas e homogêneas de um só domínio (ex.: uma partícula ou um tijolo individual), onde a indireção de múltiplos objetos só desperdiça memória e cache.',
    decisoes: [
      ['Como a entidade recebe seus componentes?', 'Se o objeto sempre tem o mesmo conjunto fixo, o construtor cria direto (menos indireção); para composição flexível orientada a dados, uma fábrica lê a lista de componentes de um arquivo/arquétipo e injeta na criação.'],
      ['Como os componentes se comunicam entre si?', 'Três caminhos com custo crescente de desacoplamento: (1) estado compartilhado no dono (`x, y, vx, vy`), (2) referência direta quando há dependência natural (render lê física), ou (3) envio de mensagens leves (`enviar(msg)`) para independência total.'],
      ['Onde armazenar os componentes na memória?', 'Em arrays contíguos por tipo (Data Locality / Property-Centric) em vez de `new` avulso na heap para evitar cache misses ao iterar.'],
    ],
    custo: 'Mais peças para inicializar e coordenar; sem arrays contíguos, gera saltos de ponteiro na memória.',
    verNoJogo: 'Remova o componente gráfico de uma entidade em teste automatizado (headless em Node): física e regras devem continuar rodando sem importar o renderizador.',
    busca: 'component componente ecs bjorn entidade id composicao dominios fisica render audio desacoplar',
    fichas: ['instancia', 'culling'],
    termos: ['colisao', 'loop', 'cpu'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'desacoplar',
  },
  {
    id: 'event-queue',
    num: 15,
    parte: 'desacoplamento',
    paginas: 'pp. 240–258',
    pt: 'Fila de Eventos',
    en: 'Event Queue',
    foco: 'Assincronia e Orçamento',
    intencao: 'Desacoplar **quando** uma mensagem ou trabalho é enviado de **quando** ele é processado, usando um buffer FIFO (frequentemente circular / ring buffer).',
    comoFunciona: [
      'Produtores empurram mensagens curtas de dados na cauda da fila e retornam imediatamente, sem bloquear a thread nem alocar memória dinâmica quando usam um **ring buffer** de tamanho fixo (`cauda = (cauda + 1) % MAX`).',
      'O consumidor drena a fila no momento certo do quadro respeitando um orçamento estrito de tempo ou bytes (time-slicing), podendo priorizar, mesclar duplicatas (*coalescing*) ou cancelar pedidos obsoletos.',
      'No exemplo clássico de Nystrom (áudio), 5 colisões simultâneas no mesmo quadro são mescladas na fila em **1 único som** com o maior volume, evitando distorção e saturação de canais.',
      'O capítulo alerta para o risco arquitetural de filas globais: um loop de feedback onde consumir A gera B e consumir B gera A só aparece tarde e é difícil de depurar; mantenha filas estreitas e direcionadas.'
    ],
    mecanismo: `Ring Buffer fixo:  [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Produtor: enfileira(ev) em O(1) (ou mescla duplicata se já existe na fila)
Consumidor: drena N itens dentro do orçamento do frame (ex.: <= 2 ms / <= 4 MB)`,
    quandoUsar: 'Áudio, filas de upload para GPU, streaming de setores/chunks, comunicação com Web Workers, invalidação de shadow maps e eventos de entrada entre passos de física.',
    evitar: 'Como substituto universal para chamadas diretas simples: filas escondem o fluxo de controle, introduzem latência de 1+ quadros e podem criar ciclos de feedback difíceis de depurar.',
    decisoes: [
      ['O que vai na fila: eventos (passado) ou mensagens/jobs (imperativo)?', 'Eventos anunciam "algo aconteceu" para múltiplos interessados; mensagens/jobs dizem "faça isto" para um consumidor específico (ex.: fila de áudio ou upload GPU).'],
      ['Quem pode ler da fila?', 'Três topologias: **Single-cast** (1 leitor — simples e sem disputa), **Broadcast** (todos os ouvintes recebem — cuidado com cópias) ou **Work Queue** (vários workers retiram 1 job cada — exige sincronização).'],
      ['Quem pode escrever na fila?', 'Um único produtor dispensa locks; múltiplos produtores (threads/workers) exigem filas concorrentes (mutex ou ring buffer lock-free MPSC).'],
      ['Qual o ciclo de vida / posse dos objetos na fila?', 'Copie structs pequenas por valor dentro do próprio ring buffer (melhor cache, zero heap!); para payloads grandes, transfira posse explícita (`move`/`Transferable`) ou use contagem de referências.'],
    ],
    tabela: {
      titulo: 'Topologias de comunicação assíncrona vs. síncrona',
      colunas: ['Modelo', 'Leitores', 'Latência', 'Melhor aplicação'],
      linhas: [
        ['Observer (síncrono)', 'Vários', '0 quadros (pilha direta)', 'Reações leves imediatas (HUD, flags)'],
        ['Single-Cast Queue', '1 consumidor', '1+ quadros (orçamentado)', 'Mixer de áudio, fila de upload GPU'],
        ['Broadcast Queue', 'Todos os inscritos', '1+ quadros', 'Eventos globais de gameplay/conquistas'],
        ['Work Queue', 'Pool de workers', 'Assíncrono paralelo', 'Decode de chunks, pathfinding, geração'],
      ],
    },
    custo: 'Ring buffer tem `O(1)` e zero alocação; adiciona latência controlada de 1 ou mais quadros.',
    verNoJogo: 'Dispare 50 pedidos de carga ou sons no mesmo quadro: a fila deve mesclar/priorizar e manter o frame time abaixo do orçamento sem picos.',
    busca: 'event queue fila de eventos ring buffer assincrono coalescing single cast broadcast work queue posse mensagens audio upload gpu',
    fichas: ['sombra', 'lod'],
    termos: ['streaming', 'orcamento', 'cadencia'],
    engine: ['gameplay-chunks', 'recursos-streaming', 'sistema-audio', 'loop-multiprocessamento'],
    prompt: 'event-queue',
  },
  {
    id: 'service-locator',
    num: 16,
    parte: 'desacoplamento',
    paginas: 'pp. 259–273',
    pt: 'Localizador de Serviços',
    en: 'Service Locator',
    foco: 'Desacoplamento',
    intencao: 'Fornecer um ponto central de acesso a um serviço por trás de uma interface abstrata, sem acoplar os chamadores à implementação concreta.',
    comoFunciona: [
      'Um objeto `Localizador` guarda uma referência para a interface de um serviço (ex.: `Audio`, `Profiler`, `Logger`), registrada na inicialização da engine sem expor a classe concreta.',
      'O padrão brilha com duas combinações clássicas: (1) inicializar sempre com um **Null Service** silencioso (elimina `if (audio != null)` pelo código todo e permite testes headless), e (2) envolver o serviço real em um **Decorator** (ex.: `AudioComLog`) em runtime para depurar ou medir sem tocar um único chamador.',
      'Diferente do Singleton, a classe concreta não se impõe como única e pode ser trocada livremente por stubs, mocks ou implementações de outra plataforma.',
      'Nystrom lembra o custo: a ligação concreta só aparece em runtime, escondendo dependências — prefira injeção explícita por parâmetro para serviços centrais de domínio.'
    ],
    mecanismo: `Chamador ──▶ Localizador.audio() ──▶ Interface Audio
                                        ├── AudioReal (produção)
                                        ├── AudioComLog (Decorator em runtime)
                                        └── AudioNulo (padrão inicial / testes)`,
    quandoUsar: 'Serviços realmente transversais e opcionais como telemetria/profiler in-game, logging ou subsistema de áudio com fallback silencioso.',
    evitar: 'Como desculpa para esconder dependências obrigatórias de domínio; injeção explícita de dependências costuma ser mais clara e segura.',
    decisoes: [
      ['Como o serviço é localizado?', 'Três opções: (1) código registra em runtime via `provide()` (mais flexível para testes/decorators), (2) ligação em tempo de compilação via `#if` (zero custo virtual, mas menos flexível) ou (3) configurado por arquivo externo na abertura.'],
      ['O que acontece se o serviço não foi registrado?', 'Inicialize o localizador com um **Null Service** (padrão seguro sem `null`); em debug você pode opcionalmente disparar um aviso/assert para detectar esquecimento.'],
      ['Qual o escopo de visibilidade do serviço?', 'Global (acessível de qualquer lugar — cuidado com acoplamento amplo) ou restrito a uma hierarquia/módulo específico (ex.: protegido na classe base de entidades).'],
    ],
    custo: '1 indireção de chamada; oculta a ligação concreta até o tempo de execução.',
    verNoJogo: 'Troque o serviço real por um Null Service ou Decorator de medição nos testes: o restante do jogo deve rodar sem alterar uma única linha.',
    busca: 'service locator localizador servicos null service decorator audio logger profiler injecao escopo',
    fichas: ['aa'],
    termos: ['perfil'],
    engine: ['depuracao-profiling', 'sistemas-memoria'],
    prompt: 'desacoplar',
  },
  {
    id: 'data-locality',
    num: 17,
    parte: 'otimizacao',
    paginas: 'pp. 274–295',
    pt: 'Localidade de Dados',
    en: 'Data Locality · Cache, SoA & Hot/Cold Splitting',
    foco: 'Otimização crítica',
    intencao: 'Acelerar dramaticamente o acesso à memória organizando dados contiguamente para aproveitar as linhas de cache L1/L2 da CPU.',
    comoFunciona: [
      'A "muralha de memória": CPUs evoluíram centenas de vezes mais rápido que a RAM. Em cada *cache miss*, a CPU fica parada ~150–300 ciclos esperando uma linha inteira (64 bytes) viajar da RAM — mesmo quando precisa de apenas 4 bytes.',
      'Estruturas orientadas a objetos clássicas espalham instâncias pela heap e obrigam a CPU a seguir ponteiros (*pointer chasing*), derrotando o pré-buscador (*hardware prefetcher*) e desperdiçando quase toda linha de cache trazida.',
      'O capítulo ensina três transformações concretas: (1) **Arrays contíguos** de componentes homogêneos (sem ponteiros), (2) **Arrays densos de ativos** (manter os `numAtivos` vivos no início usando *swap-and-pop* em `O(1)` ao desativar, eliminando `if (ativo)` no loop) e (3) **Hot/Cold Splitting** & **SoA (Structure of Arrays)**, separando os poucos floats quentes lidos todo quadro (`x, y, z, raio`) dos dados frios (nome, texto, detalhes raros).',
      'No caso de polimorfismo e herança (onde ponteiros virtuais quebram contiguidade), a solução orientada a dados é guardar cada tipo concreto em sua própria coleção contígua ou usar Type Object + componentes homogêneos.'
    ],
    mecanismo: `AoS (lento no culling — traz lixo frio para o cache):
  [{ x,y,z,r, nome, texto, cor, paredes, ... }, { ... }]

SoA + Hot/Cold (rápido — 4 esferas por linha de cache de 64B):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // lido todo frame
  coldDetail = [ ... ]                                         // lido só se visível

Swap-and-Pop (mantém array denso em O(1)):
  remover(i): hot[i] = hot[--numAtivos];   // zero buracos, zero if(ativo)!`,
    quandoUsar: 'Em todo loop quente sobre centenas ou milhares de itens: frustum/occlusion culling, partículas, plantas, colisões, física, animação e preparação de buffers de instâncias.',
    evitar: 'Em código frio (UI, menus, carregamento único), onde legibilidade de objetos normais vale muito mais do que microssegundos.',
    decisoes: [
      ['Como manter o array denso ao remover itens?', 'Troque o item removido pelo último ativo (`swap-and-pop`) e decremente `numAtivos`: remoção em `O(1)` mantendo o loop quente sem buracos nem `if (ativo)`.'],
      ['Como lidar com polimorfismo sem perder cache?', 'Separe coleções homogêneas por tipo concreto (um array de árvores, outro de ervas) ou troque herança por Type Object + flags de dados em vez de um array misto de ponteiros virtuais.'],
      ['Como definir entidades de jogo nesse modelo?', 'A entidade vira um ID/índice leve (ou pequeno conjunto de índices) apontando para slots paralelos nos arrays contíguos de cada subsistema — a fundação do ECS.'],
      ['E em JavaScript / WebGL?', 'Troque arrays de objetos JS e micro-`Float32Array`s individuais por poucos `TypedArray`s planos grandes: além do cache, derruba em 5×–10× a memória retida e o tempo de Garbage Collector.'],
    ],
    custo: 'Pode entregar ganhos de **3× a 50×** em loops quentes de CPU; exige código indexado por inteiros e mais cuidado ao adicionar/remover elementos.',
    verNoJogo: 'Compare o tempo de CPU de um loop de culling ou atualização sobre 10.000 itens antes (objetos dispersos) e depois (`Float32Array` SoA), observando também alocações e pausas de GC.',
    busca: 'data locality localidade dados cache miss l1 l2 prefetcher soa aos hot cold splitting typedarray gc swap and pop polimorfismo',
    fichas: ['instancia', 'culling', 'particulas', 'dispersao'],
    termos: ['cpu', 'perfil', 'instancing', 'culling'],
    engine: ['engenharia-cache', 'sistemas-memoria', 'gameplay-chunks'],
    prompt: 'data-locality',
  },
  {
    id: 'dirty-flag',
    num: 18,
    parte: 'otimizacao',
    paginas: 'pp. 296–310',
    pt: 'Marcador de Sujo (Dirty Flag)',
    en: 'Dirty Flag',
    foco: 'Otimização crítica',
    intencao: 'Evitar trabalho derivado caro adiando seu recálculo até que o resultado seja realmente necessário — e apenas quando os dados de entrada mudaram.',
    comoFunciona: [
      'No exemplo clássico do grafo de cena de Nystrom (navio pirata → mastro → cesto da gávea → pirata → papagaio), mover o navio e o pirata durante a física exigiria recalcular matrizes mundiais múltiplas vezes antes de renderizar qualquer pixel.',
      'Com Dirty Flag, toda alteração nas transformações locais apenas marca `sujo = true` (ou incrementa um contador de versão) em `O(1)`, sem multiplicar nenhuma matriz na hora.',
      'Somente na passagem única de renderização (de cima para baixo na árvore), o motor propaga `sujo |= no.sujo`: se o ramo está limpo, reaproveita a matriz mundial em cache; se está sujo, multiplica `mundoPai × local` uma única vez e limpa a flag.',
      'O mesmo princípio evita refazer frustum culling, ordenação de lotes, horizonte de oclusão ou mapas de sombras quando a câmera ou o cenário não mudaram.'
    ],
    mecanismo: `Física (muitas edições): moverNavio(); moverPirata(); ──▶ sujo = true (0 matrizes!)
                                                                 │
Render (1 passagem top-down):
  renderizar(mundoPai, sujoPai):
    sujo = sujoPai || this.sujo
    if (sujo) { this.mundo = mundoPai * this.local; this.sujo = false; }`,
    quandoUsar: 'Grafo de cena (matrizes mundiais), frustum culling e ordenação de multi-draw quando a câmera não se mexeu, troca de LOD por distância, horizonte de oclusão quando a câmera só gira no lugar, shadow maps estáticos e layout de UI.',
    evitar: 'Quando o dado muda todo quadro e é lido todo quadro (a flag vira overhead inútil), ou quando adiar demais acumula um pico enorme no quadro em que o resultado é pedido.',
    decisoes: [
      ['Quando limpar a flag?', 'Três estratégias: (1) sob demanda na leitura (máxima economia, mas pode gerar pico se o recálculo for pesado), (2) em checkpoints fixos do quadro (previsível, ex.: antes do render) ou (3) em segundo plano por fatias (ideal para mapas/salvamento assíncrono).'],
      ['Qual a granularidade da flag?', 'Grossa demais (ex.: cena inteira) recalcula o que não mudou; fina demais (cada vértice) gasta memória e tempo só gerenciando flags. Agrupe por nó de hierarquia, setor, página ou câmera.'],
      ['Booleano simples ou carimbo de versão (stamp)?', 'Um inteiro monotônico `versao++` funciona melhor quando múltiplos leitores independentes (ex.: câmera principal e shadow map) precisam saber se o dado mudou desde a última vez que cada um o leu.'],
    ],
    custo: '1 bit ou inteiro de versão; risco clássico é esquecer de marcar `sujo = true` em algum caminho de mutação (gerando dado visual desatualizado).',
    verNoJogo: 'Pare a câmera e meça CPU/chamadas de preparação: frustum culling, ordenação de lotes e reconstrução de mapas estáticos devem cair quase a zero.',
    busca: 'dirty flag sujo cache preguicoso adiar calculo grafo de cena navio pirata matrizes frustum sombra versao',
    fichas: ['culling', 'lod', 'sombra'],
    termos: ['cpu', 'culling', 'cadencia'],
    engine: ['motor-renderizacao', 'gameplay-chunks'],
    prompt: 'dirty-flag',
  },
  {
    id: 'object-pool',
    num: 19,
    parte: 'otimizacao',
    paginas: 'pp. 311–324',
    pt: 'Reserva de Objetos (Object Pool)',
    en: 'Object Pool',
    foco: 'Otimização crítica',
    intencao: 'Melhorar desempenho e previsibilidade de memória pré-alocando um bloco fixo de objetos ou buffers reutilizáveis em vez de criar e destruir dinamicamente.',
    comoFunciona: [
      'A reserva aloca um array contíguo de `N` slots na inicialização, evitando fragmentação de heap, chamadas ao alocador do sistema e pausas de Garbage Collector.',
      'Para encontrar um slot livre em `O(1)` sem varrer o array inteiro (que seria `O(n)`), Nystrom mostra o truque da **lista livre intrusiva via `union`**: quando o slot está vivo, a memória guarda `estadoVivo`; quando está morto, os **mesmos bytes** guardam o ponteiro/índice `proximoLivre` — custo extra de **0 bytes**!',
      'Ao descartar, o objeto apenas volta para o topo da *free list* em `O(1)`. Ao criar, retira o topo da *free list* e reinicializa todos os campos.',
      'Quando o pool atinge o teto, o motor escolhe conscientemente entre descartar o novo pedido cosmético, reciclar o item mais antigo/distante ou crescer em blocos — sem jamais travar por falta de memória inesperada.'
    ],
    mecanismo: `Truque de 0 bytes extras (Intrusive Free List com union):
  struct Particula {
    int framesRestantes;   // 0 = livre
    union {
      struct { double x, y, vx, vy; } vivo;   // usado quando ativo
      Particula* proximoLivre;                // usado quando livre!
    } estado;
  };
  primeiroLivre ──▶ slot[1] ──▶ slot[3] ──▶ null   (aloca e libera em O(1))`,
    quandoUsar: 'Partículas, projéteis, decals/marcas de impacto, slots de uniformes de streaming (ex.: reciclar 64 slots de fade para milhares de quadrados da cidade), buffers temporários de descompressão/culling e vozes de áudio.',
    evitar: 'Para objetos de vida longa e criação rara, ou com tamanhos muito heterogêneos (o pool desperdiça memória dimensionando tudo pelo maior objeto).',
    decisoes: [
      ['O que fazer quando o pool lotar?', 'Quatro políticas clássicas: (1) ignorar criação nova (bom para partículas cosméticas), (2) reciclar o mais antigo ou mais distante/menos visível (ótimo para decals, sons e quadrados distantes), (3) crescer sob demanda em blocos fixos, ou (4) falhar em debug para dimensionar o teto real.'],
      ['Os objetos ficam acoplados ao pool ou o pool é genérico (`Pool<T>`)?', 'Acoplados (`Particula` conhece seu estado livre) dispensam wrappers extras e garantem que ninguém crie fora do pool; um `Pool<T>` genérico permite reaproveitar qualquer classe sem modificá-la.'],
      ['Quem inicializa e limpa o objeto reciclado?', 'Dentro do pool (`pool.criar(x, y)`) garante limpeza completa, mas acopla o pool aos parâmetros do objeto; fora do pool (`init()` no objeto retornado) exige disciplina rígida para nunca esquecer de zerar campos antigos.'],
    ],
    custo: 'Alocação/liberação `O(1)` e excelente localidade de cache; reserva memória fixa pelo teto configurado.',
    verNoJogo: 'Execute rajadas longas ou atravesse 30 setores seguidos e verifique se o gráfico de alocações JS/heap fica plano (sem padrão "dente de serra" de GC).',
    busca: 'object pool reserva pooling free list union zero bytes alocacao garbage collector fragmentacao particulas slots',
    fichas: ['particulas', 'decal', 'instancia'],
    termos: ['pool', 'particulas', 'perfil', 'cadencia'],
    engine: ['sistemas-memoria', 'gameplay-chunks'],
    prompt: 'alocadores',
  },
  {
    id: 'spatial-partition',
    num: 20,
    parte: 'otimizacao',
    paginas: 'pp. 325–341',
    pt: 'Partição Espacial',
    en: 'Spatial Partition · Grid, Quadtree, Octree, BVH & k-d Tree',
    foco: 'Otimização crítica',
    intencao: 'Localizar objetos por posição de forma eficiente armazenando-os em uma estrutura de dados organizada pelo espaço, transformando buscas `O(n)` ou `O(n²)` em `O(1)` ou `O(log n)`.',
    comoFunciona: [
      'Sem partição espacial, encontrar vizinhos, testar colisões (todos contra todos = `O(n²)`), fazer raycast de toque ou descartar árvores/casas fora da câmera obriga a percorrer todos os objetos do mundo inteiro.',
      'Na forma mais direta — a **grade uniforme 2D** — divide-se o mapa em células de tamanho fixo (ex.: 32 m ou 62,5 m). A célula de qualquer ponto `(x, z)` é obtida em `O(1)` por `floor(x / tamanho)` e `floor(z / tamanho)`. Quando uma unidade se move (`move(unit, x, y)`), só atualiza as listas se realmente cruzou a borda da célula.',
      'Para evitar testar pares duplicados em células vizinhas (A contra B e depois B contra A), testa-se cada célula consigo mesma e apenas contra **metade dos vizinhos** (Leste, Sul, Sudeste, Sudoeste) — cobrindo 100% dos pares exatamente uma vez.',
      'Quando a densidade varia drasticamente (deserto vazio + centro denso) ou os objetos têm tamanhos muito diferentes, estruturas hierárquicas ou adaptativas assumem: **Quadtree (2D)**, **Octree (3D)**, **BVH**, **k-d tree** e **BSP**.'
    ],
    mecanismo: `Grade 2D uniforme (O(1)):       Quadtree / BVH hierárquica (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Testa só células no frustum / raio (DDA 2D) + metade dos vizinhos sem duplicar.`,
    quandoUsar: 'Frustum culling, occlusion culling (percorrer muros de frente para trás), raycasting/picking de clique, broadphase de colisão, IA de proximidade, streaming de chunks e dispersão de vegetação.',
    evitar: 'Quando `n` é muito pequeno (< 30 objetos), onde um loop linear em array contíguo ganha pela simplicidade e cache.',
    decisoes: [
      ['A partição é plana (Grade) ou hierárquica (Quadtree/Octree/BVH)?', 'Grade plana vence quando a distribuição é razoavelmente uniforme (custo `O(1)`, zero ponteiros de árvore, trivial de percorrer em DDA/espiral); hierarquias vencem quando há grandes vazios ao lado de áreas superdensas.'],
      ['As fronteiras são fixas no espaço ou dependem dos objetos?', 'Grades, Quadtrees e Octrees têm cortes fixos (baratos para objetos que se movem); **BSP**, **k-d trees** e **BVHs** adaptam as divisões à posição real dos objetos (excelentes para geometria estática e raytracing, mais caros de rebalancear).'],
      ['Os objetos vivem apenas na partição ou também em outra coleção?', 'Se vivem só na partição, economiza memória (ex.: lista duplamente encadeada por célula); se outro subsistema precisa iterar todos os objetos independente da posição, mantenha um array mestre contíguo e guarde só índices na partição.'],
    ],
    tabela: {
      titulo: 'Como escolher a estrutura de Partição Espacial',
      colunas: ['Estrutura', 'Divisão', 'Consulta típica', 'Melhor cenário'],
      linhas: [
        ['Grade Uniforme 2D/3D', 'Plana, fixa', 'O(1) por célula', 'Cidades, mapas uniformes, broadphase dinâmica'],
        ['Quadtree / Octree', 'Hierárquica, fixa', 'O(log n)', 'Mundos abertos com vazios enormes e núcleos densos'],
        ['BVH (Bounding Volume)', 'Hierárquica, por objeto', 'O(log n)', 'Raycasting, colisão de malhas, frustum justo'],
        ['k-d Tree / BSP', 'Hierárquica, por objeto', 'O(log n)', 'Vizinho mais próximo, geometria estática de interiores'],
      ],
    },
    custo: 'Derruba buscas de `O(n²)` / `O(n)` para `O(1)` / `O(log n)`; custo de manutenção quase nulo para cenários estáticos (edifícios, ruas, árvores).',
    verNoJogo: 'Dobre a área da cidade (2× mais lotes e árvores) e meça o tempo de frustum culling e raycast de toque: com partição espacial, o custo na rua deve permanecer praticamente constante.',
    busca: 'spatial partition particao espacial grid grade uniforme quadtree octree bvh kd tree bsp broadphase raycast frustum dda',
    fichas: ['culling', 'lod', 'dispersao', 'clipmap'],
    termos: ['culling', 'raio', 'colisao', 'streaming'],
    engine: ['motor-renderizacao', 'colisao-fisica', 'gameplay-chunks'],
    prompt: 'spatial-partition',
  },
];

export const PADROES_MAP = Object.fromEntries(PADROES.map(p => [p.id, p]));
