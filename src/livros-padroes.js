// Base completa dos 20 capítulos de "Game Programming Patterns" (Robert Nystrom, © 2009–2015).
// Cada capítulo traz intenção, mecanismo, exemplo estrutural, decisões de design, armadilhas, custos e conexões cruzadas.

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
      'Boa arquitetura de software serve para reduzir quanto código você precisa carregar na cabeça antes de fazer uma mudança segura. Quanto menos acoplamento entre subsistemas, menor o risco de quebrar algo distante.',
      'Desempenho e desacoplamento vivem em tensão: abstrações acrescentam indireção (ponteiros, despacho dinâmico, cópias) que atrapalha o cache da CPU. Otimizar cedo demais engessa o código; abstrair demais deixa o jogo lento.',
      'A estratégia prática para jogos é manter fronteiras limpas e simples, prototipar rápido e concentrar a engenharia pesada nos 10% do código onde o profiler mostra que 90% do tempo realmente vai embora.'
    ],
    mecanismo: `Regra de equilíbrio no ciclo de produção:
  1. Separe dados puros e regras (lógica) de renderização e I/O
  2. Construa a versão mais simples que preserva a fronteira limpa
  3. Meça no hardware alvo (mediana, p95, picos de memória e GC)
  4. Otimize o gargalo comprovado preservando a interface externa`,
    quandoUsar: 'Em toda decisão estrutural: antes de criar uma hierarquia genérica ou reescrever um módulo por intuição de desempenho.',
    evitar: 'Criar arquiteturas "à prova de futuro" para requisitos que ainda não existem, ou espalhar otimizações crípticas por código frio que roda uma vez na abertura.',
    decisoes: [
      ['Quando abstrair?', 'Só quando a duplicação real ou a mudança frequente justificar a indireção. Uma camada extra sempre tem custo cognitivo e de memória.'],
      ['Quando quebrar o encapsulamento por velocidade?', 'Somente após o profiler apontar gargalo em caminho quente (loop de quadro, culling, física, streaming), mantendo o isolamento atrás de uma API simples.'],
    ],
    custo: 'Zero custo extra por si só; define o orçamento de complexidade do projeto inteiro.',
    verNoJogo: 'Meça quanto tempo leva adicionar uma variação simples de fase ou material e compare com os tempos de CPU/GPU do seu loop principal.',
    busca: 'arquitetura acoplamento desacoplamento otimizacao prematura abstracao trade-off performance codigo limpo',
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
    intencao: 'Transformar uma chamada de método ou pedido de ação em um objeto/registro de dados de primeira classe, permitindo enfileirar, remapear, gravar, reproduzir e desfazer ações.',
    comoFunciona: [
      'Em vez de amarrar diretamente uma tecla ou botão a `pular()`, o sistema de entrada produz ou devolve um comando parametrizado (`Executar(ator)`).',
      'Como o comando é um valor de dados, o mesmo fluxo serve para controle do jogador, IA, replays determinísticos, rede (lockstep/input stream) e fila de operações com desfazer/refazer (`undo`/`redo`).',
      'Para desfazer, cada comando guarda o estado anterior mínimo necessário (ex.: posição prévia antes de mover uma unidade) e implementa `desfazer()`.'
    ],
    mecanismo: `Entrada / IA ──▶ Comando { tipo, alvo, dados, estadoAnterior }
                       │
                       ├──▶ executar()   (aplica ação no ator/cena)
                       ├──▶ desfazer()   (restaura estadoAnterior)
                       └──▶ serializar() (replay, rede ou fila de frame)`,
    quandoUsar: 'Controles remapeáveis, fila de ordens de IA/RTS, editores com desfazer/refazer, gravação de rotas de benchmark e filas de comandos de GPU/streaming.',
    evitar: 'Criar uma classe pesada e alocar `new Comando()` a cada quadro sem reciclagem (gera pressão no Garbage Collector em linguagens gerenciadas).',
    decisoes: [
      ['Classe polimórfica ou struct/registro de dados?', 'Registros planos em array/ring-buffer evitam alocações e cabem em cache; classes ajudam só quando há muitos comportamentos distintos em ferramentas/editores.'],
      ['O comando conhece o ator ou recebe o ator ao executar?', 'Receber o ator em `executar(ator)` permite reutilizar a mesma instância de comando (estilo Flyweight) para jogador e IA.'],
    ],
    custo: 'CPU muito baixa; atenção a alocações de memória se comandos forem criados por frame sem Object Pool.',
    verNoJogo: 'Grave uma sequência de comandos de caminhada/câmera e reproduza duas vezes: a trajetória e os quadros medidos devem coincidir.',
    busca: 'command entrada input remapear controles undo desfazer replay ia fila de comandos',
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
      'Uma floresta com 10.000 árvores não guarda 10.000 cópias de malha, casca e folhas: todas apontam para um único modelo compartilhado (estado intrínseco).',
      'Cada ocorrência guarda apenas o que muda de uma árvore para outra — posição, escala, rotação, matiz e semente (estado extrínseco) — enviado em um buffer compacto ou textura de instâncias.',
      'O mesmo princípio vale para terreno em grade: em vez de duplicar propriedades de grama, rio ou asfalto em cada célula, cada célula guarda um ponteiro ou índice pequeno (1 byte) para uma tabela de tipos de terreno.'
    ],
    mecanismo: `Intrínseco (1× na memória / GPU):
  ModeloArvore { malha, texturaFolha, shader }
  TabelaAcabamentos[256] { corBase, aspereza, relevo }

Extrínseco (N× compacto em TypedArray / InstanceBuffer):
  Instancia[i] = { x, y, z, rotacao, escala, idAcabamento }`,
    quandoUsar: 'Vegetação, multidões, tijolos, fachadas modulares, tiles de terreno, tabelas de materiais compartilhados e GPU instancing.',
    evitar: 'Quando cada objeto precisa mutar a própria geometria ou textura em tempo real, ou quando há poucas dezenas de cópias e o custo de indireção não compensa.',
    decisoes: [
      ['Criar os flyweights antecipadamente ou sob demanda?', 'Criar antes simplifica o acesso e elimina checagens em runtime quando o conjunto é finito (ex.: catálogo de materiais); sob demanda (com cache) economiza RAM quando há milhares de combinações raras.'],
      ['Ponteiro direto ou índice inteiro?', 'Índices de 8 ou 16 bits (`Uint8Array`/`Uint16Array`) ocupam 4×–8× menos memória que ponteiros de 64 bits e podem ser lidos diretamente no shader via `texelFetch`.'],
    ],
    custo: 'Redução massiva de RAM, VRAM e draw calls; exige disciplina para nunca mutar o dado compartilhado.',
    verNoJogo: 'Conte quantas malhas, materiais e texturas únicas existem para desenhar 1.000 cópias do mesmo elemento e confira se o número de chamadas permanece constante.',
    busca: 'flyweight estado intrinseco extrinseco compartilhar malha material tabela instancing memoria vram',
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
      'O sujeito (ex.: física, sistema de clima ou jogador) mantém uma lista de observadores e dispara `notificar(evento)` quando muda de estado.',
      'Subsistemas como áudio, conquistas, HUD ou invalidação de mapas de sombra se inscrevem no sujeito e reagem sem poluir o código do emissor com dependências cruzadas.',
      'Em jogos de alto desempenho, Nystrom destaca a lista encadeada intrusiva de observadores (zero alocação dinâmica ao adicionar/remover ouvintes) ou um pool fixo de nós de assinatura.'
    ],
    mecanismo: `Sujeito (ex.: MudancaDeQualidade / Colisao)
  ├── lista de ouvintes ──▶ [Audio] ──▶ [HUD] ──▶ [ShadowMap]
  └── notificar(evento) chama cada ouvinte em sequência síncrona`,
    quandoUsar: 'Comunicação entre domínios ortogonais (física → som/conquistas, mudança de cena → HUD, perda de contexto gráfico → recuperação).',
    evitar: 'Em laços quentes por quadro/partícula, ou em cadeias profundas onde A notifica B que notifica C e ninguém consegue rastrear a ordem de execução.',
    decisoes: [
      ['O que acontece quando um observador é destruído?', 'O bug clássico de "lapsed listener": em JS/C#, closures registradas impedem o GC e vazam megabytes; em C++, viram ponteiro pendente. Sempre cancelar assinatura no `dispose()` ou usar referências fracas.'],
      ['Lista dinâmica ou lista encadeada intrusiva?', 'Lista intrusiva elimina alocações de heap, mas cada observador só pode observar um sujeito por ponteiro (a menos que use pool de nós).'],
      ['Síncrono (Observer) ou assíncrono (Event Queue)?', 'Observer roda imediatamente na mesma pilha de chamada (pode travar o emissor se o ouvinte for pesado); use Event Queue quando precisar adiar ou controlar orçamento por quadro.'],
    ],
    custo: 'Despacho rápido (quase um loop de ponteiros), mas síncrono; alto risco de vazamento de memória se assinaturas não forem removidas.',
    verNoJogo: 'Abra e feche uma cena ou nível 10 vezes seguidas e verifique no snapshot de heap se o número de listeners/closures parou de crescer.',
    busca: 'observer eventos pub sub sinais callback listener vazamento memoria desacoplar',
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
      'Em vez de codificar dezenas de fábricas (`CriarFantasmaVerde`, `CriarFantasmaAzul`), um gerador recebe um protótipo configurado e clona suas propriedades.',
      'Na prática de motores modernos, Nystrom mostra que o valor real do padrão está na **modelagem de dados por protótipos** (ex.: arquivos JSON/YAML onde um inimigo ou prédio herda campos de um `"prototype": "torre-anos-80"` e sobrescreve apenas o que muda).',
      'Isso reduz drasticamente a duplicação de dados de design sem criar hierarquias rígidas de classes em código.'
    ],
    mecanismo: `PrototipoBase ("residencial_padrao"): { alturaAndar: 3.0, recuo: 2.5, janela: "correr" }
        ▲ delega campos ausentes
Variacao ("torre_anos_70"): { prototype: "residencial_padrao", andares: 12, brise: true }`,
    quandoUsar: 'Catálogos de espécies, famílias arquitetônicas, tipos de veículos, inimigos e itens definidos em arquivos de dados externos.',
    evitar: 'Clonagem profunda (deep copy) de geometrias, texturas ou grandes TypedArrays em runtime: clone metadados leves e compartilhe buffers imutáveis (Flyweight).',
    decisoes: [
      ['Clonagem em runtime ou resolução em tempo de build?', 'Resolver a herança de protótipos durante o empacotamento/build (Asset Conditioning) entrega dados planos e prontos para o jogo sem custo de lookup em runtime.'],
      ['Delegação viva ou cópia na carga?', 'Cópia na carga evita cadeias de busca em tempo de quadro; delegação viva só ajuda em editores com edição ao vivo.'],
    ],
    custo: 'Quase zero se resolvido na carga/build; cuidado com deep-copy acidental de buffers grandes.',
    verNoJogo: 'Altere um atributo em um protótipo base de família e confirme que todas as variantes filhas herdam o ajuste sem duplicar arquivos.',
    busca: 'prototype clone template heranca de dados json prefab familia variacoes',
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
    intencao: 'Garantir uma única instância global de uma classe com acesso global — capítulo dedicado a mostrar por que quase sempre causa mais dano do que benefício em jogos.',
    comoFunciona: [
      'O Singleton mistura duas responsabilidades distintas: limitar o número de instâncias a 1 e expor um ponto global de acesso. Quase sempre o código só queria o segundo, mas paga o preço dos dois.',
      'Como é uma variável global disfarçada, esconde dependências, impede paralelismo seguro (Web Workers / threads), dificulta testes isolados e cria bugs sutis ao recarregar níveis ou recuperar perda de contexto gráfico.',
      'Nystrom apresenta alternativas superiores: passar dependências por parâmetro/construtor, obter a partir de um objeto pai existente, usar variáveis estáticas privadas para garantir unicidade sem expor acesso global, ou usar Service Locator com escopo controlado.'
    ],
    mecanismo: `Evite:   Renderer.instancia().desenhar()     (dependência oculta, quebra workers/testes)
Prefira: function criarCena({ renderer, luz }) (injeção explícita, múltiplas instâncias seguras)`,
    quandoUsar: 'Quase nunca. No máximo, uma guarda interna para impedir duas inicializações simultâneas de hardware físico único, sem acesso global espalhado.',
    evitar: 'Em gerenciadores de cena, cache de materiais, estado de câmera, workers, áudio ou qualquer subsistema que precise ser testado, reiniciado ou rodado em paralelo.',
    decisoes: [
      ['Preciso mesmo de acesso global?', 'Na maioria das vezes, passar o contexto na criação da fábrica (`createDrawing(view)`) resolve com mais clareza e sem acoplamento oculto.'],
      ['E se a engine tiver estado de módulo em JS?', 'Caches globais de módulo (`const cache = new Map()`) agem como Singletons disfarçados: ao perder o contexto WebGL ou trocar de cena, podem reter recursos antigos ou corrompidos.'],
    ],
    custo: 'Alto custo oculto de manutenção, bugs de ordem de inicialização/destruição e bloqueio de concorrência.',
    verNoJogo: 'Tente instanciar duas cenas independentes ou reiniciar o jogo após perda de contexto WebGL: qualquer estado que "vazar" de uma sessão para outra denuncia um Singleton oculto.',
    busca: 'singleton global antipadrao estado global acoplamento inicializacao context loss',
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
      'Em vez de dezenas de flags booleanas (`estaPulando`, `estaAgachado`, `estaCarregando`) que permitem combinações impossíveis, uma FSM garante que o sistema esteja em exatamente um estado válido por vez.',
      'Cada estado encapsula sua lógica de entrada (`entrar`), atualização (`atualizar`) e saída (`sair`), garantindo limpeza determinística (ex.: cancelar fetch/timer e liberar VRAM ao sair do estado `CARREGANDO`).',
      'Para domínios maiores, o capítulo estende FSM básica para: (1) Máquinas Concorrentes (movimento separado de equipamento/arma), (2) HFSM (subestados herdam transições comuns de um superestado como `NoChao`) e (3) Autômato de Pilha (empilha `Pausa` ou `Atirando` e volta exatamente ao estado anterior ao desempilhar).'
    ],
    mecanismo: `Exemplo de ciclo de vida de um setor com streaming (FSM):
  DESCARREGADO ─▶ NA_FILA ─▶ BAIXANDO ─▶ DECODIFICANDO ─▶ SUBINDO_GPU ─▶ VISIVEL
       ▲             │          │              │               │            │
       └─────────────┴──────────┴──────────────┴───────────────┴───(sair)───┘
                 onExit() garante cancelamento e dispose() determinístico`,
    quandoUsar: 'Comportamento de personagem/IA, ciclo de vida de chunks/recursos em streaming, governador adaptativo de qualidade gráfica, menus e fluxo de jogo.',
    evitar: 'Quando há comportamento contínuo puramente matemático (interpolação/física) ou IA muito complexa que pede Árvores de Comportamento (Behavior Trees) ou planejamento.',
    decisoes: [
      ['Instâncias estáticas (Flyweight) ou instanciadas por transição?', 'Se o estado não guarda dados próprios, reutilize uma instância estática (0 alocação). Se guarda temporizador ou alvo, aloque em pool ou armazene o estado numérico + dados no dono.'],
      ['Onde ficam as ações de entrada e saída?', 'Sempre em `onEnter()` / `onExit()` do próprio estado, nunca espalhadas antes de cada transição — evita esquecer de resetar animações, áudio ou recursos.'],
    ],
    custo: 'CPU mínima (1 despacho ou switch); elimina bugs de estado inconsistente e vazamento em cancelamentos.',
    verNoJogo: 'Imprima o estado atual e o motivo de cada transição; interrompa ações no meio (ex.: virar a câmera enquanto um setor carrega) para conferir se `onExit` limpa tudo.',
    busca: 'state fsm maquina de estados hfsm hierarquica pushdown pilha transicoes ciclo de vida ia',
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
      'Enquanto o produtor escreve pixel por pixel, atualiza estados de agentes ou constrói um mapa de sombras ao longo de vários quadros, o leitor continua vendo o buffer atual intacto — sem "rasgos" (tearing) nem estado pela metade.',
      'Ao final da escrita, `trocar()` alterna apenas os ponteiros/referências dos dois buffers em tempo `O(1)`, sem copiar os dados.'
    ],
    mecanismo: `Quadro N:   [Buffer A: exibindo/lendo]   [Buffer B: escrevendo em fatias...]
                                   │
                       swap() (troca ponteiros)
                                   ▼
Quadro N+1: [Buffer B: exibindo/lendo]   [Buffer A: pronto para próxima escrita]`,
    quandoUsar: 'Framebuffers (swap chain), histórico de TAA (ping-pong), mapas de sombra atualizados em vários quadros, compactação de páginas de vértices, simulação de IA/autômatos celulares (evitar viés de ordem de atualização) e troca de dados com Workers.',
    evitar: 'Quando o buffer é gigantesco em VRAM/RAM no celular e dobrar a memória estoura o orçamento (nesse caso, troque apenas fatias menores ou use anel parcial).',
    decisoes: [
      ['Trocar ponteiros ou copiar dados?', 'Trocar ponteiros é `O(1)` e instantâneo, mas exige que o próximo buffer seja totalmente reescrito ou limpo (se precisar do frame anterior, copie apenas a diferença ou use ping-pong).'],
      ['Qual a granularidade do buffer?', 'Pode ser um buffer único monolítico (framebuffer inteiro, mapa de sombras) ou um par de campos em cada ator (`estadoAtual` / `proximoEstado`).'],
    ],
    custo: 'Tempo de troca `O(1)`; custo principal é **2× a memória** do recurso duplicado.',
    verNoJogo: 'Distribua a atualização de um mapa de sombras ou grade em 4 quadros e verifique se o jogador nunca vê sombras pela metade ou piscando durante a troca.',
    busca: 'double buffer ping pong swap chain tearing taa sombra atomico dois buffers',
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
      'Um laço contínuo mede o tempo real decorrido (`elapsed`), acumula em `lag`, avança a simulação em passos fixos determinísticos (`MS_PER_UPDATE`, ex.: 16 ms) enquanto houver tempo acumulado, e renderiza o estado interpolado usando o resto (`lag / MS_PER_UPDATE`).',
      'Passo fixo garante que saltos, física e colisões tenham exatamente o mesmo resultado em monitores de 30, 60 ou 120 Hz, evitando instabilidade numérica de `dt` variável.',
      'Um limite máximo para `elapsed` (clamping, ex.: 100–250 ms) evita a "espiral da morte" quando a aba fica em segundo plano ou um quadro sofre um travamento.'
    ],
    mecanismo: `acumulador += min(agora - anterior, 0.1)
enquanto (acumulador >= PASSO_FIXO):
  atualizarSimulacao(PASSO_FIXO)
  acumulador -= PASSO_FIXO
renderizar(interpolacao = acumulador / PASSO_FIXO)`,
    quandoUsar: 'Em todo jogo ou simulação interativa em tempo real; essencial para física estável e cadência suave.',
    evitar: 'Usar `dt` cru direto na integração de física (varia altura de pulo com FPS) ou rodar a 120 Hz quando a cena está totalmente parada no celular (aquece e drena bateria — adote *idle throttling*).',
    decisoes: [
      ['Você controla o loop ou a plataforma controla?', 'No navegador (`requestAnimationFrame`) e iOS (`CADisplayLink`), a plataforma dita o ritmo de desenho; seu código gerencia o acumulador de passos e o orçamento de trabalho auxiliar dentro de cada callback.'],
      ['Como economizar bateria/calor em dispositivos móveis?', 'Reduzir a taxa de renderização quando a câmera e a cena estão em repouso (ex.: 20–30 Hz em idle) mantendo a leitura de entrada imediata ao primeiro toque.'],
      ['E a espiral da morte?', 'Se `atualizar()` levar mais que `PASSO_FIXO`, o acumulador cresce sem fim. Limite o número máximo de sub-passos por quadro e meça o custo da simulação.'],
    ],
    custo: 'Código central mais quente do jogo; define diretamente frame pacing, latência de toque e consumo térmico.',
    verNoJogo: 'Teste o mesmo percurso em 30 Hz, 60 Hz e após alternar de aba por 10 segundos: física e animações devem manter a mesma velocidade sem saltos.',
    busca: 'game loop timestep passo fixo delta time interpolacao requestanimationframe espiral da morte cadencia',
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
      'O mundo mantém uma coleção de entidades ativas e, a cada iteração do Game Loop, chama `atualizar(dt)` em cada uma para que avance um passo sem bloquear as demais.',
      'Como cada entidade executa apenas uma fatia curta por quadro, tarefas longas (patrulhar, construir uma malha em fatias, abrir uma porta) precisam guardar seu progresso explícito entre quadros (ou usar geradores cooperativos/corrotinas).',
      'Atenção crítica: inserir ou remover entidades durante a iteração pode pular itens ou atualizar um recém-criado no mesmo quadro; adie adições/remoções para o fim da passagem.'
    ],
    mecanismo: `para cada entidade em mundo.ativas (ou por subsistema em lote):
  entidade.atualizar(dt)
aplicarAdicoesERemocoesPendentes()`,
    quandoUsar: 'Entidades independentes com comportamento contínuo ao longo do tempo (IA, projéteis, animações, streaming cooperativo por fatias).',
    evitar: 'Chamar `update()` polimórfico individualmente em dezenas de milhares de objetos estáticos ou dormentes (casas, árvores, pedras) — destrói o cache da CPU. Prefira atualizações em lote por subsistema.',
    decisoes: [
      ['Onde vive o `atualizar()`?', 'Na própria entidade (simples), em componentes separados (melhor cache quando agrupados por tipo) ou em gerenciadores de subsistema em lote (*Batched Updates*).'],
      ['Como tratar objetos dormentes/inativos?', 'Em vez de testar `if (ativo)` em milhares de itens toda vez, mantenha os ativos compactados no início do array (Data Locality) ou em uma lista separada.'],
    ],
    custo: 'Escala linearmente com objetos ativos; alto risco de cache miss se iterar objetos heterogêneos espalhados na heap.',
    verNoJogo: 'Meça quanto tempo de CPU o loop de atualização gasta quando nada se move na tela: objetos parados devem custar próximo de zero.',
    busca: 'update method atualizar entidades comportamento por quadro corrotina fatias dormentes',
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
    intencao: 'Dar ao comportamento a flexibilidade de dados codificando-o como instruções compactas executadas por uma máquina virtual simples e isolada.',
    comoFunciona: [
      'Define-se um conjunto pequeno de opcodes (`OP_SOMAR`, `OP_TOCAR_SOM`, `OP_DANO`) armazenados em um array contíguo de bytes.',
      'Uma VM baseada em pilha (*stack-based VM*) lê instrução por instrução, desempilha operandos, executa a primitiva segura da engine e empilha o resultado.',
      'Como o bytecode é compacto, sandboxed e linear na memória, roda muito mais rápido que árvores de objetos (Interpreter) e permite atualizar regras/magias/habilidades sem recompilar o binário.'
    ],
    mecanismo: `Dados: [OP_LITERAL, 10, OP_VIDA_ATUAL, OP_SOMAR, OP_DEFINIR_VIDA]
VM (pilha): push(10) ─▶ push(vida) ─▶ push(10+vida) ─▶ aplicar()`,
    quandoUsar: 'Jogos que exigem comportamento definido por designers ou mods em grande escala (magias combináveis, regras de cartas, pipelines de comportamento sandboxed) quando linguagens embutidas como Lua são pesadas demais.',
    evitar: 'Na maioria dos projetos web/JS (onde o motor já tem JIT) ou quando dados declarativos simples (Type Object / JSON) já resolvem. Criar uma linguagem interna cresce rápido e exige ferramentas de depuração.',
    decisoes: [
      ['VM de pilha ou de registradores?', 'Pilha é muito mais simples de implementar e gera bytecode menor; registradores (como Lua 5+) executam menos instruções por expressão.'],
      ['Como gerar o bytecode?', 'Nunca edite bytes à mão: construa um pequeno editor visual de nós ou compilador textual que emite o array de bytes e valida erros antes de rodar.'],
    ],
    custo: 'Execução em cache linear e segura, mas alto custo de engenharia em compilador, depurador e ferramentas de autoria.',
    verNoJogo: 'Antes de adotar uma VM própria, confirme se uma tabela de parâmetros (Type Object) ou uma linguagem de script pronta não resolve em 1/10 do esforço.',
    busca: 'bytecode vm maquina virtual pilha opcodes scripting regras dados executaveis',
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
      'A classe base (ex.: `Superpoder` ou `GeradorDeBloco`) declara um método abstrato `ativar()` e expõe operações seguras (`mover()`, `tocarSom()`, `criarParticulas()`).',
      'Dezenas de subclasses implementam `ativar()` combinando só essas primitivas, mantendo o resto do motor completamente isolado das subclasses.',
      'Quando o sistema de áudio ou partículas muda, apenas a classe base precisa ser atualizada — as dezenas de subclasses continuam intactas.'
    ],
    mecanismo: `Classe Base (fornece primitivas: mover, som, particula, consultarChao)
   ├── Subclasse A: ativar() { mover(); som(); }
   ├── Subclasse B: ativar() { particula(); mover(); }
   └── Subclasse C: ativar() { consultarChao(); som(); }`,
    quandoUsar: 'Quando há grande variedade de poderes, habilidades ou comportamentos parecidos criados por várias pessoas e você quer uma parede de proteção entre eles e o núcleo do motor.',
    evitar: 'Quando a classe base começa a virar um "objeto Deus" acoplado a todos os subsistemas do jogo; em JS/TS moderno, funções puras recebendo um objeto de operações (`ctx`) cumprem o mesmo papel sem herança rígida.',
    decisoes: [
      ['Quais operações incluir na base?', 'Só as usadas por várias subclasses. Operações usadas por uma ou duas subclasses devem viver em classes auxiliares para não inflar a base.'],
      ['Como a base recebe o estado dos subsistemas?', 'Injeção em duas etapas (`init()`), parâmetro no construtor ou passagem de um objeto `contexto` ao chamar `ativar(ctx)`.'],
    ],
    custo: 'Risco de acoplamento centralizado na classe base se não houver disciplina no tamanho da API protegida.',
    verNoJogo: 'Conte quantos subsistemas a classe base importa: se passar de 4 ou 5, quebre as operações em helpers menores ou composição.',
    busca: 'subclass sandbox caixa de areia heranca classe base primitivas poderes comportamentos',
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
      'Em vez de criar classes `Carvalho`, `Palmeira`, `Ipe` ou `Torre60`, `LojaDeco`, cria-se apenas `Especie` (o Type Object) e `Planta` (a instância que guarda uma referência para sua `Especie`).',
      'Novas espécies, tipos de carros, famílias de prédios ou raças de monstros são adicionados apenas editando tabelas/JSON, sem compilar código novo nem explodir hierarquias.',
      'O padrão suporta inclusive herança entre tipos (cada `Especie` pode apontar para um `pai` e herdar valores não preenchidos — unindo-se ao Prototype).'
    ],
    mecanismo: `Tipo (dados compartilhados):  Especie { nome, alturaMedia, copa, paleta, rigidez }
                                  ▲
Instâncias (muitas):          Planta { especie: ref(Especie), x, y, idade, semente }`,
    quandoUsar: 'Catálogos de espécies de vegetação, tipos de veículos, famílias arquitetônicas, armas, itens, monstros e biomas orientados a dados.',
    evitar: 'Quando cada tipo exige comportamento algorítmico radicalmente diferente (nesse caso, combine com Strategy/Component ou funções registradas por chave).',
    decisoes: [
      ['O objeto de tipo fica encapsulado ou exposto?', 'Encapsular permite que a instância modifique ou sobrescreva atributos dinamicamente (ex.: uma árvore seca que muda a cor sem alterar a espécie); expor simplifica consultas de leitura.'],
      ['O tipo de uma instância pode mudar em runtime?', 'Com Type Object, mudar o tipo de um objeto é trocar um único ponteiro/índice — trivial comparado a recriar uma instância de outra classe.'],
    ],
    custo: 'Reduz complexidade de código e memória (atua como Flyweight de metadados); exige validação de esquema dos dados.',
    verNoJogo: 'Tente adicionar uma nova espécie ou família de prédio apenas incluindo uma entrada na tabela de dados: se não precisar editar nenhum `if/switch`, o padrão está bem aplicado.',
    busca: 'type object objeto de tipo especies familias data driven catalogo configuracao tabela',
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
      'Em vez de uma classe monolítica `Jogador` de 3.000 linhas misturando física, shaders, som e controles, a entidade vira um contêiner enxuto (ou apenas um ID inteiro em ECS) ligado a componentes especializados.',
      'Cada domínio evolui no seu próprio módulo (`Fisica`, `Render`, `Audio`, `Entrada`) e pode ser reaproveitado livremente em combinações diferentes (ex.: uma casa pode ter renderização + colisão + áudio de piso, sem IA).',
      'Quando os componentes do mesmo tipo são armazenados juntos em arrays contíguos por domínio, Component se junta a Data Locality e nasce o modelo ECS (Entity-Component-System).'
    ],
    mecanismo: `Entidade #42
  ├── TransformComponent (x, y, z, rot)
  ├── MeshComponent      (pagina, intervalo de triângulos)
  ├── CollisionComponent (AABB / camada)
  └── AudioComponent     (material de passo)`,
    quandoUsar: 'Objetos de jogo com múltiplas facetas independentes, motores reutilizáveis e cenas onde você quer descartar um domínio (ex.: malha visual distante) mantendo outro (ex.: colisão ou metadado de toque).',
    evitar: 'Em entidades minúsculas e homogêneas de um só domínio (ex.: uma partícula ou um tijolo individual), onde a indireção de múltiplos objetos só desperdiça memória e cache.',
    decisoes: [
      ['Como os componentes se comunicam entre si?', 'Três caminhos: (1) estado compartilhado no objeto contêiner (posição/velocidade), (2) referência direta quando há acoplamento natural (ex.: render lê física), ou (3) mensagens leves/eventos para manter independência total.'],
      ['Onde armazenar os componentes?', 'Em pools contíguos por tipo (Data Locality / Property-Centric) em vez de `new` avulso na heap para evitar cache misses ao iterar.'],
    ],
    custo: 'Mais peças para inicializar e coordenar; sem arrays contíguos, gera saltos de ponteiro na memória.',
    verNoJogo: 'Remova o componente gráfico de uma entidade em teste automatizado (headless em Node): física e regras devem continuar rodando sem importar o renderizador.',
    busca: 'component componente ecs composicao dominios fisica render audio desacoplar',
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
      'Produtores empurram mensagens curtas de dados na cauda da fila e retornam imediatamente, sem esperar execução nem alocar memória dinâmica se usarem um ring buffer de tamanho fixo.',
      'O consumidor drena a fila no momento certo do quadro, respeitando um orçamento de tempo ou bytes (time-slicing), podendo priorizar, mesclar duplicatas (*coalescing*) ou descartar pedidos obsoletos.',
      'Exemplo clássico do livro: fila de pedidos de áudio que agrega 5 colisões simultâneas no mesmo quadro em 1 único som com o maior volume, em vez de saturar os canais.'
    ],
    mecanismo: `Ring Buffer fixo:  [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Produtor: enfileira(ev) em O(1) (ou mescla duplicata)
Consumidor: processa N itens dentro do orçamento do frame`,
    quandoUsar: 'Áudio, filas de upload para GPU, streaming de setores/chunks, comunicação com Web Workers, invalidação de shadow maps e eventos de entrada entre passos de física.',
    evitar: 'Como substituto universal para chamadas diretas simples: filas escondem o fluxo de controle, introduzem latência de 1+ quadros e podem criar ciclos de feedback difíceis de depurar.',
    decisoes: [
      ['O que vai na fila: eventos (o que aconteceu) ou mensagens/jobs (o que fazer)?', 'Eventos permitem vários ouvintes (broadcast); mensagens/jobs direcionados simplificam filas de trabalho (workers, uploads de GPU).'],
      ['Como evitar estouro e redundância?', 'Use **coalescing** (se já existe um pedido pendente para o mesmo recurso/som, atualize a prioridade em vez de duplicar) e **cancelamento** (descarte pedidos de áreas que já saíram de vista).'],
    ],
    custo: 'Ring buffer tem `O(1)` e zero alocação; adiciona latência controlada de 1 ou mais quadros.',
    verNoJogo: 'Dispare 50 pedidos de carga ou sons no mesmo quadro: a fila deve mesclar/priorizar e manter o frame time abaixo do orçamento sem picos.',
    busca: 'event queue fila de eventos ring buffer assincrono coalescing mensagens audio upload gpu',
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
      'Um objeto `Localizador` guarda uma referência para a interface de um serviço (ex.: `Audio`, `Profiler`, `Logger`), registrada na inicialização da engine.',
      'Isso permite trocar implementações em runtime sem alterar quem chama — por exemplo, envolver o serviço num **Decorator** que registra logs/métricas, ou instalar um **Null Service** silencioso quando o áudio falha ou em testes automatizados.',
      'Diferente do Singleton, a classe concreta não se impõe como única e pode ser substituída livremente.'
    ],
    mecanismo: `Chamador ──▶ Localizador.audio() ──▶ Interface Audio
                                        ├── AudioReal (produção)
                                        ├── AudioComLog (depuração)
                                        └── AudioNulo (fallback / testes sem som)`,
    quandoUsar: 'Serviços realmente transversais e opcionais como telemetria/profiler in-game, logging ou subsistema de áudio com fallback silencioso.',
    evitar: 'Como desculpa para esconder dependências obrigatórias de domínio; injeção explícita de dependências costuma ser mais clara e segura.',
    decisoes: [
      ['O que acontece se o serviço não foi registrado?', 'Inicializar o localizador com um **Null Service** evita verificações `if (audio != null)` espalhadas pelo código inteiro e impede crashes silenciosos.'],
      ['Escopo global ou restrito a uma hierarquia?', 'Restringir o acesso apenas à classe base ou a um módulo reduz o raio de acoplamento global.'],
    ],
    custo: '1 indireção de chamada; oculta a ligação concreta até o tempo de execução.',
    verNoJogo: 'Troque o serviço real por um Null Service ou Decorator de medição nos testes: o restante do jogo deve rodar sem alterar uma única linha.',
    busca: 'service locator localizador servicos null service decorator audio logger profiler injecao',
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
      'A CPU moderna é centenas de vezes mais rápida que a RAM. Quando lê um endereço fora do cache (*cache miss*), ela fica parada esperando uma linha inteira (geralmente 64 bytes) viajar da RAM.',
      'Estruturas orientadas a objetos clássicas espalham instâncias pela heap e obrigam a CPU a seguir ponteiros (*pointer chasing*), desperdiçando quase toda linha de cache trazida.',
      'Três técnicas centrais do capítulo resolvem isso: (1) **Arrays contíguos** de componentes homogêneos (sem ponteiros), (2) **Arrays densos de ativos** (compactar ativos no início usando *swap-and-pop* ao desativar) e (3) **Hot/Cold Splitting** e **SoA (Structure of Arrays)**, separando os poucos números lidos todo quadro (ex.: `x, y, z, raio`) dos metadados frios (ex.: nome, descrição, semente).'
    ],
    mecanismo: `AoS (lento no culling — traz lixo frio para o cache):
  [{ x,y,z,r, nome, texto, cor, paredes, ... }, { ... }]

SoA + Hot/Cold (rápido — 4 caixas por linha de cache de 64B):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // lido todo frame
  coldDetail = [ ... ]                                         // lido só se visível`,
    quandoUsar: 'Em todo loop quente sobre centenas ou milhares de itens: frustum/occlusion culling, partículas, plantas, colisões, física, animação e preparação de buffers de instâncias.',
    evitar: 'Em código frio (UI, menus, carregamento único), onde legibilidade de objetos normais vale muito mais do que microssegundos.',
    decisoes: [
      ['Como manter o array denso ao remover itens?', 'Troque o item removido pelo último ativo (`swap-and-pop`) e decremente `numAtivos`: remoção em `O(1)` mantendo o loop quente sem buracos nem `if (ativo)`.'],
      ['Como lidar com polimorfismo sem perder cache?', 'Separe coleções homogêneas por tipo (ex.: um array de árvores, outro de ervas) em vez de um array misto de ponteiros virtuais.'],
      ['E em JavaScript / WebGL?', 'Troque arrays de objetos JS e micro-`Float32Array`s individuais por poucos `TypedArray`s planos grandes: além do cache, derruba em 5×–10× a memória retida e o tempo de Garbage Collector.'],
    ],
    custo: 'Pode entregar ganhos de **3× a 50×** em loops quentes de CPU; exige código indexado por inteiros e mais cuidado ao adicionar/remover elementos.',
    verNoJogo: 'Compare o tempo de CPU de um loop de culling ou atualização sobre 10.000 itens antes (objetos dispersos) e depois (`Float32Array` SoA), observando também alocações e pausas de GC.',
    busca: 'data locality localidade dados cache miss l1 l2 soa aos hot cold splitting typedarray gc swap and pop',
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
      'Um conjunto de dados primários (ex.: transformações locais de uma hierarquia de cena, posição da câmera ou geometria de um lote) muda com frequência, e deles deriva um dado caro (matriz mundial, lista ordenada de multi-draw, mapa de sombras ou skyline de oclusão).',
      'Toda mudança nos dados primários apenas liga uma flag booleana `sujo = true` (ou incrementa um contador de versão), sem recalcular nada na hora.',
      'Quando o consumidor precisa do resultado derivado (ex.: na hora de renderizar), verifica a flag: se estiver limpa, reaproveita o resultado em cache em `O(1)`; se estiver suja, recalcula uma única vez e limpa a flag.'
    ],
    mecanismo: `moverCamera() ou editarLote() ──▶ sujo = true (O(1), nenhum cálculo)
                                        │
na hora de desenhar: se (!sujo) usarCache()
                     senão      recalcular(); sujo = false`,
    quandoUsar: 'Grafo de cena (matrizes mundiais), frustum culling e ordenação de multi-draw quando a câmera não se mexeu, troca de LOD por distância, horizonte de oclusão quando a câmera só gira no lugar, shadow maps estáticos e layout de UI.',
    evitar: 'Quando o dado muda todo quadro e é lido todo quadro (a flag vira overhead inútil), ou quando adiar demais acumula um pico enorme no quadro em que o resultado é pedido.',
    decisoes: [
      ['Quando limpar a flag?', 'No momento exato da leitura (máxima economia), em pontos fixos do quadro (evita picos imprevistos) ou em segundo plano (streaming/time-slicing).'],
      ['Qual a granularidade da flag?', 'Grossa demais (ex.: cena inteira) recalcula o que não mudou; fina demais (cada vértice) gasta memória e tempo só gerenciando flags. Agrupe por setor/página/câmera.'],
    ],
    custo: '1 bit ou inteiro de versão; risco clássico é esquecer de marcar `sujo = true` em algum caminho de mutação (gerando dado visual desatualizado).',
    verNoJogo: 'Pare a câmera e meça CPU/chamadas de preparação: frustum culling, ordenação de lotes e reconstrução de mapas estáticos devem cair quase a zero.',
    busca: 'dirty flag sujo cache preguicoso adiar calculo grafo de cena matrizes frustum sombra',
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
      'A reserva aloca um array contíguo de `N` slots na inicialização. Cada slot sabe se está em uso ou livre.',
      'Para encontrar um slot livre em `O(1)` (sem varrer o array inteiro), o padrão usa uma **lista livre intrusiva (*free list*)**: cada objeto inativo guarda no próprio espaço livre o índice/ponteiro do próximo slot livre.',
      'Ao descartar, o objeto apenas volta para o topo da *free list* — zero chamada ao alocador do SO, zero fragmentação de heap e zero pausas de Garbage Collector.'
    ],
    mecanismo: `Pool[64] (contíguo na memória):
  [ ativo | livre─┐ | ativo | livre─┐ | livre(fim) ]
                  └─────────────────┘   ▲
  primeiroLivre ────────────────────────┘  (alocar e liberar em O(1))`,
    quandoUsar: 'Partículas, projéteis, decals/marcas de impacto, slots de uniformes de streaming (ex.: reciclar 64 slots de fade para milhares de quadrados da cidade), buffers temporários de descompressão/culling e efeitos sonoros.',
    evitar: 'Para objetos de vida longa e criação rara, ou com tamanhos muito heterogêneos (o pool desperdiça memória dimensionando tudo pelo maior objeto).',
    decisoes: [
      ['O que fazer quando o pool lotar?', 'Quatro políticas clássicas: (1) impedir criação (bom para partículas cosméticas), (2) reciclar o mais antigo ou mais distante/menos visível (ótimo para decals e quadrados distantes), (3) crescer sob demanda em blocos, ou (4) falhar em debug para dimensionar o teto real.'],
      ['Quem limpa o estado do objeto reciclado?', 'Sempre redefinir todos os campos na inicialização/liberação (`reset()`): esquecer um campo cria bugs fantasmas do dono anterior.'],
    ],
    custo: 'Alocação/liberação `O(1)` e excelente localidade de cache; reserva memória fixa pelo teto configurado.',
    verNoJogo: 'Execute rajadas longas ou atravesse 30 setores seguidos e verifique se o gráfico de alocações JS/heap fica plano (sem padrão "dente de serra" de GC).',
    busca: 'object pool reserva pooling free list alocacao garbage collector fragmentacao particulas slots',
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
      'Sem partição espacial, encontrar vizinhos, testar colisões, fazer raycast de toque ou descartar árvores/casas fora da câmera obriga a percorrer todos os objetos do mundo inteiro.',
      'Na forma mais direta — a **grade uniforme 2D** — divide-se o mapa em células de tamanho fixo (ex.: 32 m ou 62,5 m). A célula de qualquer ponto `(x, z)` é obtida em `O(1)` por `floor(x / tamanho)` e `floor(z / tamanho)`.',
      'Para mundos com densidade muito desigual (deserto vazio + centro denso) ou consulta de raios/frustum em múltiplas escalas, usam-se estruturas hierárquicas: **Quadtree (2D)**, **Octree (3D)**, **BVH (Bounding Volume Hierarchy)**, **BSP** ou **k-d tree**.'
    ],
    mecanismo: `Grade 2D uniforme (O(1)):       Quadtree / BVH hierárquica (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Testa só células no frustum / raio (DDA 2D) em vez do mapa inteiro.`,
    quandoUsar: 'Frustum culling, occlusion culling (percorrer muros de frente para trás), raycasting/picking de clique, broadphase de colisão, IA de proximidade, streaming de chunks e dispersão de vegetação.',
    evitar: 'Quando `n` é muito pequeno (< 30 objetos), onde um loop linear em array contíguo ganha pela simplicidade e cache.',
    decisoes: [
      ['Grade fixa ou árvore hierárquica (Quadtree/BVH)?', 'Grade fixa vence em mundos urbanos/regulares (custo `O(1)` sem saltos de árvore, trivial de iterar em espiral/DDA). Quadtree/BVH vence quando objetos variam muito de tamanho ou concentração.'],
      ['Qual o tamanho ideal da célula?', 'Regra prática: cerca de 2× o tamanho típico do objeto consultado (ou alinhado ao tamanho dos seus chunks de streaming/LOD, ex.: 250 m → 62,5 m → 31,25 m).'],
      ['E objetos que cruzam a fronteira entre células?', 'Objetos pequenos (lotes/árvores) ficam numa única célula (pelo centro) e a consulta testa a célula + vizinhas; objetos grandes são referenciados em todas as células que tocam (ou sobem de nível numa hierarquia).'],
    ],
    custo: 'Derruba buscas de `O(n²)` / `O(n)` para `O(1)` / `O(log n)`; custo de manutenção quase nulo para cenários estáticos (edifícios, ruas, árvores).',
    verNoJogo: 'Dobre a área da cidade (2× mais lotes e árvores) e meça o tempo de frustum culling e raycast de toque: com partição espacial, o custo na rua deve permanecer praticamente constante.',
    busca: 'spatial partition particao espacial grid grade uniforme quadtree octree bvh kd tree bsp broadphase raycast frustum',
    fichas: ['culling', 'lod', 'dispersao', 'clipmap'],
    termos: ['culling', 'raio', 'colisao', 'streaming'],
    engine: ['motor-renderizacao', 'colisao-fisica', 'gameplay-chunks'],
    prompt: 'spatial-partition',
  },
];

export const PADROES_MAP = Object.fromEntries(PADROES.map(p => [p.id, p]));
