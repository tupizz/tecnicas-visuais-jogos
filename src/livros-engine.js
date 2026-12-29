// Base completa dos 16 capítulos de "Game Engine Architecture", 2ª Edição (Jason Gregory, CRC Press, © 2015).
// Cobre todas as 5 partes e seções principais, com diagramas arquiteturais, decisões de produção, armadilhas e conexões cruzadas.

export const LIVRO_ENGINE = {
  id: 'engine',
  titulo: 'Game Engine Architecture',
  subtitulo: 'Arquitetura completa de motores de jogos: da fundação em memória ao pipeline gráfico, física, áudio e streaming de mundos',
  autor: 'Jason Gregory (Lead Programmer, Naughty Dog)',
  edicao: '2ª Edição (CRC Press, © 2015 · ISBN 978-1-4665-6006-2 · 5 partes · 16 capítulos · 1.018 páginas)',
  url: 'https://www.gameenginebook.com/',
};

export const PARTES_ENGINE = {
  fundacoes: 'I · Fundações',
  baixoNivel: 'II · Sistemas de baixo nível',
  graficos: 'III · Gráficos, movimento e som',
  gameplay: 'IV · Gameplay e mundos',
  conclusao: 'V · Conclusão e além',
};

export const ENGINE = [
  {
    id: 'arquitetura-runtime',
    num: 1,
    parte: 'fundacoes',
    paginas: 'pp. 3–62',
    pt: 'Introdução e arquitetura de runtime',
    en: 'Introduction & Runtime Engine Architecture',
    foco: 'Visão de sistema',
    resumo: 'Apresenta o motor de jogo como uma simulação interativa em tempo real macio (soft real-time), organiza a pilha completa em camadas — do hardware e drivers até gameplay — e separa claramente o pipeline de ferramentas offline do motor em execução.',
    secoes: [
      ['1.1–1.3', 'Equipe, jogo e motor', 'Separa funções (engenheiros, artistas, designers) e define jogos como simulações 3D em tempo real onde perder o prazo de um quadro degrada fluidez sem invalidar o sistema (soft real-time).'],
      ['1.4–1.5', 'Diferenças por gênero e panorama de engines', 'Mostra por que um FPS (espaços fechados, PVS/portais), um jogo de corrida (streaming em alta velocidade, LOD distante) e um mundo aberto exigem trade-offs distintos, comparando Quake, Unreal, Source, Frostbite, CryENGINE, Unity e engines proprietárias.'],
      ['1.6', 'Arquitetura em camadas de runtime', 'Desenha o mapa clássico de baixo para cima: Hardware → Drivers → SO → SDKs/Middleware → Camada de Independência de Plataforma → Core Systems (memória, contêineres, matemática) → Resource Manager → Rendering, Física, Animação, HID, Áudio → Gameplay Foundation → Subsistema específico do jogo.'],
      ['1.7', 'Ferramentas e Asset Conditioning Pipeline', 'Ferramentas DCC (Blender, Maya, Photoshop) produzem arquivos crus, pesados e convenientes para humanos. O Asset Conditioning Pipeline converte tudo offline para formatos binários enxutos e prontos para carga direta na GPU/CPU.'],
    ],
    arquitetura: `┌──────────────────────────────────────────────────────────┐
│  Jogo específico (regras, câmera, UI, IA)                │
├──────────────────────────────────────────────────────────┤
│  Gameplay Foundation (objetos, chunks, streaming, eventos)│
├──────────────┬──────────────┬──────────────┬─────────────┤
│  Rendering   │  Física/Col. │  Animação    │   Áudio/HID │
├──────────────┴──────────────┴──────────────┴─────────────┤
│  Resource Manager  ·  Core Systems (Memória, Math, Jobs) │
├──────────────────────────────────────────────────────────┤
│  Camada de Plataforma  ·  SO / Navegador  ·  Drivers/GPU │
└──────────────────────────────────────────────────────────┘`,
    decisoes: [
      ['Dados crus vs. condicionados', 'Nunca faça o dispositivo final (especialmente celular) pagar o custo de parsear texto, calcular normais ou descomprimir imagens cruas que podiam ser pré-processadas no build.'],
      ['Fronteiras em camadas', 'Camadas inferiores nunca dependem das superiores: física e geometria pura não devem conhecer o DOM nem o renderizador, facilitando testes headless e execução em workers.'],
    ],
    armadilhas: 'Acoplar lógica de negócio dentro do código de renderização e deixar conversão pesada de ativos acontecer durante a abertura do jogador.',
    busca: 'arquitetura camadas runtime asset conditioning pipeline dcc motores unreal unity naughty dog soft real time',
    fichas: ['instancia', 'lod', 'culling'],
    termos: ['cpu', 'gpu', 'streaming'],
    padroes: ['arquitetura-performance', 'component'],
    prompt: 'texturas-gpu',
  },
  {
    id: 'ferramentas-perfil',
    num: 2,
    parte: 'fundacoes',
    paginas: 'pp. 63–96',
    pt: 'Ferramentas, profilers e vazamentos',
    en: 'Tools of the Trade & Profiling',
    foco: 'Engenharia',
    resumo: 'Cobre o ferramental indispensável para desenvolver motores robustos: controle de versão (incluindo ativos binários grandes), builds/compilação, profilers de CPU/GPU e detectores de vazamento e corrupção de memória.',
    secoes: [
      ['2.1–2.2', 'Controle de versão e configuração de build', 'Diferencia código-fonte de ativos binários pesados, explica branches/merges seguros e configurações de build (Debug, Profile/Release otimizado com símbolos — nunca meça desempenho em modo Debug!).'],
      ['2.3', 'Ferramentas de Profiling', 'Distingue profilers por instrumentação (precisos por escopo, mas com overhead em funções minúsculas) e por amostragem estatística (baixo overhead, revelam hotspots reais de CPU), além de profilers de GPU (RenderDoc, PIX, Metal/Xcode, timer queries).'],
      ['2.4–2.5', 'Detecção de vazamento e corrupção de memória', 'Rastreamento de alocações sem `free`/`dispose`, heap snapshots comparativos (abrir e fechar uma cena N vezes), guard bytes e detecção de uso após liberação.'],
    ],
    arquitetura: `Regra de medição confiável:
  1. Build de produção (otimizado) no hardware real
  2. Cenário determinístico (mesma rota, semente e câmera)
  3. Rodadas pareadas alternando A/B (antes vs. depois)
  4. Medir mediana, p95, picos de CPU/GPU e memória pós-GC`,
    decisoes: [
      ['Amostragem vs. Instrumentação', 'Use amostragem para descobrir onde o tempo realmente está indo sem distorcer o código; use instrumentação (ex.: `performance.mark`) em fases macro como abertura, streaming e passes de render.'],
      ['O que é uma regressão provada?', 'Uma única execução ruidosa não prova ganho nem perda: alterne versões na mesma máquina e exija intervalos pareados consistentes sem cruzar zero.'],
    ],
    armadilhas: 'Otimizar olhando apenas FPS médio (que esconde travamentos de p95/p99) ou confiar em emulação de desktop para estimar limites reais de memória e GPU de um celular.',
    busca: 'profiler profiling amostragem instrumentacao memory leak vazamento memoria benchmark build release',
    fichas: ['instancia', 'lod'],
    termos: ['perfil', 'orcamento', 'cadencia'],
    padroes: ['arquitetura-performance'],
    prompt: 'floresta',
  },
  {
    id: 'engenharia-cache',
    num: 3,
    parte: 'fundacoes',
    paginas: 'pp. 97–164',
    pt: 'Dados, memória, pipelines e cache de CPU',
    en: 'Fundamentals of Software Engineering · Pipelines & Caches',
    foco: 'Otimização crítica',
    resumo: 'Desce ao nível do silício para explicar representação numérica, alinhamento em memória, hierarquia de caches (L1/L2/L3), pipelines de instruções superescalares e por que o layout dos dados domina a performance moderna.',
    secoes: [
      ['3.1–3.2', 'Representação de dados e layout de memória', 'IEEE-754 float/half-float, inteiros com/sem sinal, big vs. little endianness, memória virtual e paginação, padding e alinhamento de structs (reordenar campos encolhe structs de graça; alinhamento de 16 B para SIMD), Load-Hit-Store (LHS), segmentos text/data/BSS/stack/heap e KB (10³) vs. KiB (2¹⁰).'],
      ['3.3', 'Detecção e tratamento de erros', 'Diferencia erros de programação (bugs detectados por `assert` em desenvolvimento) de erros de ambiente/runtime (arquivo corrompido, queda de rede, perda de contexto gráfico) que exigem recuperação graciosa.'],
      ['3.4.1', 'A mudança de paradigma para paralelismo', 'O clock individual estagnou; o ganho vem de múltiplos núcleos, vetorização SIMD e evitar gargalos de banda de memória.'],
      ['3.4.2', 'Caches de memória (I-Cache e D-Cache)', 'Um acerto no L1 leva ~3–4 ciclos; uma busca na RAM leva 150–300 ciclos. O hardware traz blocos inteiros (cache lines de 64 B) e faz prefetch automático quando o acesso é linear e previsível.'],
      ['3.4.3', 'Pipelining de instruções e CPUs superescalares', 'Desvios imprevisíveis (`if` dependente de dados aleatórios) causam *branch misprediction* e esvaziam o pipeline da CPU; código branchless ou ordenado reduz stalls drasticamente.'],
    ],
    arquitetura: `Custo relativo de acesso na CPU:
  Registrador  ~ 1 ciclo    ▓
  Cache L1     ~ 4 ciclos   ▓▓
  Cache L2     ~ 12 ciclos  ▓▓▓▓
  Cache L3     ~ 40 ciclos  ▓▓▓▓▓▓▓▓
  Memória RAM  ~ 250 ciclos ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`,
    decisoes: [
      ['Compactação de atributos de vértice', 'Trocar `Float32` por `Int16` normalizado, `Int8` (normais) e `Float16` (UVs) reduz o vértice de ~48–64 B para ~24–28 B, cortando pela metade a banda de memória e dobrando quantos vértices cabem no cache da GPU.'],
      ['Asserções vs. Fallbacks', 'Valide invariantes de formato e contratos de shader falhando alto em testes; em runtime para o jogador, tenha fallback limpo (ex.: forma simples quando um setor falha ao baixar).'],
    ],
    armadilhas: 'Achar que "menos instruções aritméticas" é sempre mais rápido: frequentemente recomputar um valor barato (como uma normal ou peso) custa muito menos do que sofrer um cache miss para lê-lo da RAM.',
    busca: 'cache l1 l2 l3 ram cache line padding alinhamento half float pipeline branch misprediction simd',
    fichas: ['instancia', 'culling'],
    termos: ['cpu', 'perfil', 'vertices'],
    padroes: ['data-locality', 'flyweight'],
    prompt: 'data-locality',
  },
  {
    id: 'matematica-3d',
    num: 4,
    parte: 'fundacoes',
    paginas: 'pp. 165–228',
    pt: 'Matemática 3D, volumes e SIMD',
    en: '3D Math for Games · Vectors, Matrices, Quaternions & SIMD',
    foco: 'Matemática',
    resumo: 'Consolida a álgebra linear aplicada a jogos: sistemas de coordenadas, produtos escalar e vetorial, matrizes de transformação e normais, quatérnios e SQT, volumes envoltórios (AABB, OBB, esferas, frustums), SIMD e PRNGs determinísticos.',
    secoes: [
      ['4.1–4.2', 'Pontos, vetores e espaços', 'Diferença entre ponto e vetor, produto escalar (`dot` para ângulos, projeções e iluminação), produto vetorial (`cross` para normais), interpolação linear (`lerp`) e sistemas mão esquerda vs. mão direita.'],
      ['4.3', 'Matrizes e espaços de coordenadas', 'Coordenadas homogêneas 4×4 (`w=1` ponto vs. `w=0` direção), composição Modelo → Mundo → Visão → Clip, inversão rápida ortonormal (`M^T`), re-ortogonalização de Gram-Schmidt, transformação correta de normais pela **inversa transposta `(M⁻¹)^T`** (essencial sob escala não uniforme!) e row-major vs. column-major.'],
      ['4.4–4.5', 'Quatérnios, Euler, SQT e Dual Quaternions', 'Por que ângulos de Euler sofrem *gimbal lock*, quatérnios unitários (`v\' = q·v·q⁻¹`), checagem de hemisfério no arco curto (`dot(q1,q2) < 0` nega um!) antes de `SLERP`/`NLERP`, Dual Quaternions para transformações rígidas e formato compacto **SQT** (Scale + Quaternion + Translation).'],
      ['4.6', 'Objetos geométricos úteis', 'Raios/segmentos (interseção raio-triângulo de Möller-Trumbore), planos (`n·p + d = 0`), esferas envoltórias, AABBs (rápidos), OBBs (justos sob rotação) e frustums (6 planos extraídos via Gribb-Hartmann direto da matriz View-Projection).'],
      ['4.7–4.8', 'SIMD e geradores pseudoaleatórios (PRNG)', 'Vetorização SSE/NEON operando 4 floats numa única instrução; PRNGs rápidos e reproduzíveis (LCG, Mersenne Twister, Xorshift) ancorados em sementes estáveis.'],
    ],
    arquitetura: `Cadeia de espaços 3D:
  Local (Model) ─[M]─▶ Mundo (World) ─[V]─▶ Câmera (View) ─[P]─▶ Clip ─[÷w]─▶ NDC ─▶ Tela
  Extração dos 6 planos do Frustum direto da matriz P×V para culling rápido.`,
    decisoes: [
      ['SLERP vs. NLERP', 'SLERP mantém velocidade angular constante (melhor para câmera); NLERP é muito mais barato, comutativo e quase indistinguível em passos curtos de animação.'],
      ['Esfera vs. AABB vs. OBB no culling', 'Esfera é invariante à rotação e custa 6 produtos escalares contra o frustum (ótimo primeiro filtro); AABB ajusta muito melhor prédios e quadras retangulares.'],
    ],
    armadilhas: 'Transformar vetores normais com a mesma matriz de escala não uniforme das posições (entorta a iluminação) ou usar PRNG global compartilhado entre subsistemas (qualquer mudança em pedras bagunça as árvores).',
    busca: 'matematica 3d vetores matrizes dot cross quaternion slerp nlerp gimbal lock aabb obb frustum simd prng semente',
    fichas: ['quaternion', 'culling', 'ruido'],
    termos: ['quaternion', 'semente', 'raio', 'culling'],
    padroes: ['spatial-partition', 'dirty-flag'],
    prompt: 'camera',
  },
  {
    id: 'sistemas-memoria',
    num: 5,
    parte: 'baixoNivel',
    paginas: 'pp. 231–296',
    pt: 'Inicialização, alocadores de memória e contêineres',
    en: 'Engine Support Systems · Memory Management, Containers & Strings',
    foco: 'Otimização crítica',
    resumo: 'Explica como motores reais eliminam lentidão e fragmentação de memória com alocadores sob medida (Stack, Pool, Single-Frame, Double-Buffered), contêineres amigáveis ao cache e identificadores numéricos no lugar de strings.',
    secoes: [
      ['5.1', 'Start-up e Shut-down determinísticos', 'Nunca dependa da ordem implícita de inicialização estática; inicialize subsistemas explicitamente em ordem de dependência e encerre na ordem exatamente inversa.'],
      ['5.2.1', 'Alocadores customizados de alto desempenho', 'Regra de ouro: nunca alocar da heap geral no loop de quadro. Usa **Stack Allocators** (empilha dados de nível e libera tudo de uma vez), **Double-Ended Stack** (dois lados crescem em direções opostas), **Pool Allocators** (blocos fixos `O(1)`), **Single-Frame Allocators** (ponteiro volta a zero no fim de todo frame — zero `free`!) e **Double-Buffered Allocators** (dados válidos do quadro N até N+1).'],
      ['5.2.2', 'Fragmentação de memória e realocação/compactação', 'Mesmo havendo 100 MB livres somados, buracos pequenos impedem alocar 10 MB contíguos. Combate-se com pools, alocação por vida útil semelhante e **defragmentação incremental** (mover alguns blocos por frame atualizando handles).'],
      ['5.3', 'Contêineres e complexidade algorítmica', 'Entender custo real (não só Big-O, mas localidade de cache): arrays contíguos superam listas encadeadas na prática; tabelas hash com endereçamento aberto evitam ponteiros; cuidado com realocações ocultas ao crescer vetores.'],
      ['5.4–5.5', 'Strings, Hashed String IDs (SIDs) e configuração', 'Strings são lentas para comparar e fragmentam a heap. Engines usam **String Interning** e **Hashed String IDs** (CRC32 / FNV-1a de 32/64 bits) em runtime, tabelas de localização UTF-8/UTF-16 para UI e configuração em camadas/CVars.'],
    ],
    arquitetura: `Mapa de Alocadores por Tempo de Vida:
  [ Permanentes (LSR) ] ──▶ Alocados 1× na abertura
  [ Por Nível / Setor ] ──▶ Stack / Pool + Compactação incremental
  [ Por Quadro        ] ──▶ Single-Frame Scratch Buffer (reset em O(1) a cada frame)`,
    decisoes: [
      ['Alocador de quadro único (Single-Frame) em JS/WebGL', 'Mantenha TypedArrays de rascunho pré-alocados (ex.: buffers de visibilidade, ordenação e descompressão) com um cursor `offset = 0` no início do quadro — elimina centenas de MB de lixo para o GC.'],
      ['Strings como chave em loops quentes', 'Trocar chaves de texto como `"12 -5"` em `Map` por um inteiro empacotado `((ix & 0xffff) << 16) | (iy & 0xffff)` remove milhares de alocações temporárias por segundo.'],
    ],
    armadilhas: 'Deixar vazamentos silenciosos de páginas fragmentadas na GPU (ex.: malhas que saem de um mega-buffer deixando 40% de espaço morto até uma compactação recolher os vivos).',
    busca: 'memoria alocador stack allocator pool single frame double buffered fragmentacao defragmentacao compactacao string hash sid container',
    fichas: ['instancia', 'particulas', 'decal'],
    termos: ['pool', 'perfil', 'cpu'],
    padroes: ['object-pool', 'data-locality', 'double-buffer', 'singleton'],
    prompt: 'alocadores',
  },
  {
    id: 'recursos-streaming',
    num: 6,
    parte: 'baixoNivel',
    paginas: 'pp. 297–338',
    pt: 'Sistema de arquivos e Gerenciador de Recursos',
    en: 'Resources and the File System · Async I/O & Resource Manager',
    foco: 'Carregamento e Streaming',
    resumo: 'Detalha como organizar, empacotar, identificar, carregar de forma assíncrona, manter em cache e descartar deterministically todos os ativos de um jogo (malhas, texturas, áudio, chunks de mundo).',
    secoes: [
      ['6.1', 'Sistema de arquivos e I/O Assíncrono', 'Separação entre caminhos lógicos e físicos, leitura em pacotes contíguos (menos seeks/requests HTTP) e **I/O assíncrono com prioridades e callbacks/cancelamento** para jamais travar a thread principal esperando disco ou rede.'],
      ['6.2.1', 'Gerenciamento offline e banco de recursos', 'Asset Conditioning Pipeline, controle de dependências entre ativos (se uma textura muda, só os pacotes afetados recompilam), geração de formatos nativos por plataforma (ASTC/BC7/ETC2) e validação determinística (hashes).'],
      ['6.2.2', 'Gerenciador de recursos em runtime', '**Resource GUIDs** (identificadores únicos estáveis), **Resource Registry** (garante que cada recurso exista 1 única vez na RAM/VRAM), **contagem de referências (refcounting)** para tempo de vida e descarte seguro, **streaming por prioridade** e **inicialização pós-carga** (fix-up de referências e upload fatiado para a GPU).'],
    ],
    arquitetura: `Pipeline de Recursos:
  Offline (Build):  Fonte (WebP/JSON/OBJ) ─▶ Condicionar (ASTC / Binário / Hash) ─▶ Pacote
  Runtime (Jogo):   Fetch Assíncrono (prioridade) ─▶ Decode no Worker ─▶ Registry (1×) ─▶ Upload fatiado GPU ─▶ Dispose (refCount=0)`,
    decisoes: [
      ['Um grande pacote ou arquivos por setor?', 'Um arquivo inicial mínimo (LSR + horizonte grosseiro) abre o primeiro quadro rápido; arquivos pequenos por setor (~10–50 KB) permitem streaming sob demanda sem baixar a cidade inteira.'],
      ['Quando descartar recursos?', 'Com política explícita de teto de VRAM (ex.: LRU por distância com histerese para não oscilar na fronteira), liberando imediatamente tanto os buffers da GPU (`dispose()`) quanto os backing stores da CPU (`ArrayBuffer.transfer(0)`).'],
    ],
    armadilhas: 'Carregar o mesmo recurso duas vezes por falta de registry, manter cópias duplicadas na RAM após enviar à GPU, ou esquecer de cancelar fetches/workers quando o jogador já saiu da região.',
    busca: 'resource manager recursos arquivos async io streaming guid registry refcount asset pipeline dispose cache vram',
    fichas: ['lod', 'clipmap', 'splat'],
    termos: ['streaming', 'mip-streaming'],
    padroes: ['flyweight', 'state', 'event-queue'],
    prompt: 'setores',
  },
  {
    id: 'loop-multiprocessamento',
    num: 7,
    parte: 'baixoNivel',
    paginas: 'pp. 339–380',
    pt: 'Laço de jogo, tempo e multiprocessamento',
    en: 'The Game Loop, Real-Time Simulation & Multiprocessor Job Systems',
    foco: 'Paralelismo e Cadência',
    resumo: 'Aprofunda o gerenciamento de múltiplas linhas do tempo (tempo real, tempo de jogo, relógios locais pausáveis), medição de tempo de alta resolução e arquiteturas paralelas modernas — culminando em Job Systems.',
    secoes: [
      ['7.1–7.3', 'Estilos arquiteturais de Game Loop', 'Loops dirigidos pelo motor vs. orientados a callbacks da plataforma (como o navegador) e bombas de mensagens de janela.'],
      ['7.4–7.5', 'Linhas do tempo abstratas e medição de tempo', 'Separa **tempo real** (UI, fades de câmera, streaming) de **tempo de jogo** (pausável, câmera lenta, linha do tempo da obra) e **relógios locais**; usa timers monotônicos de alta resolução (`performance.now()`), clamping de breakpoints e conversão correta de taxa para velocidade.'],
      ['7.6.1–7.6.4', 'De Fork/Join e One-Thread-per-Subsystem ao paralelismo real', 'Explica por que "1 thread por subsistema" (render numa, física noutra, áudio noutra) costuma deixar núcleos ociosos esperando o subsistema mais lento.'],
      ['7.6.5–7.6.6', 'Job Systems e design assíncrono', 'Quebra o trabalho em tarefas pequenas e independentes (**jobs**) drenadas por um pool fixo de workers (1 por núcleo livre) com work-stealing, contadores atômicos/DAG de dependências e padding de 64 B contra **false sharing** entre núcleos; na Web, casa com transferência zero-copy (`Transferable` `ArrayBuffer`).'],
      ['7.7', 'Loops em rede (Client-Server e Peer-to-Peer)', 'Visão geral de sincronização em rede (estado autoritativo, predição no cliente, caso Quake II).'],
    ],
    arquitetura: `Evolução do Paralelismo:
  Ruim:  [Thread A: 14ms] [Thread B: 3ms (ociosa)] [Thread C: 2ms (ociosa)]
  Bom (Job System):
         Fila de Jobs: [Setor1][Setor2][MalhaA][Folhas][Decode]
         Worker 1: [Setor1][Folhas]
         Worker 2: [Setor2][Decode]   ◀── balanceamento automático`,
    decisoes: [
      ['Quantos workers usar no celular vs. desktop?', 'No celular (especialmente WebKit/iOS), muitos workers duplicando o mapa inteiro explodem o pico de RAM. Prefira **1 worker magro** que processa 1 setor/job por vez e transfere buffers zero-copy.'],
      ['Vários relógios (Abstract Timelines)', 'Permita pausar a simulação ou avançar/voltar a linha do tempo de uma construção mantendo vento, UI e streaming suaves no relógio real.'],
    ],
    armadilhas: 'Clonar objetos gigantes via `structuredClone` entre threads (gera pico de RAM e pausa de serialização) em vez de transferir `TypedArray`s brutos, ou deixar respostas de jobs antigos sobrescreverem uma nova semente/cena.',
    busca: 'game loop relogio timeline multiprocessamento threads workers job system fork join paralelo assincrono transferable',
    fichas: ['quaternion', 'vento', 'wfc'],
    termos: ['loop', 'passo', 'cadencia', 'orcamento'],
    padroes: ['game-loop', 'event-queue', 'double-buffer'],
    prompt: 'job-system',
  },
  {
    id: 'entrada-hid',
    num: 8,
    parte: 'baixoNivel',
    paginas: 'pp. 381–410',
    pt: 'Dispositivos de entrada (HID)',
    en: 'Human Interface Devices (HID)',
    foco: 'Interação',
    resumo: 'Mostra como abstrair teclado, mouse, toque e controles analógicos em ações lógicas limpas, tratando zonas mortas, filtragem de ruído, detecção de gestos/sequências e troca de contexto de entrada.',
    secoes: [
      ['8.1–8.4', 'Tipos de dispositivos, polling vs. eventos e saídas', 'Entradas digitais, analógicas (eixos 1D/2D), ponteiros/toque e saídas hápticas/vibração.'],
      ['8.5', 'Arquitetura de um sistema de HID', '**Dead zones radiais escaladas** (muito superiores às axiais em analógicos e essenciais contra micro-jitter no toque), suavização exponencial independente de FPS (`1 - exp(-k*dt)`), detecção de borda (`down`/`wasDown`/`wentDown`/`wentUp`), **acordes e sequências**, **mapeamento físico → ação lógica** e **pilha de contextos** (menu vs. caminhada vs. inspeção).'],
      ['8.6', 'HID na prática', 'Desabilitar entradas seletivamente (ex.: ao abrir um modal ou durante transição), sensibilidade independente de FPS e respeito a acessibilidade (`prefers-reduced-motion`).'],
    ],
    arquitetura: `Hardware (Teclado/Mouse/Toque/Gamepad)
   ─▶ Normalização & Dead Zone (ex.: arraste > 8px ≠ toque)
   ─▶ Contexto Ativo (Caminhada / Vista Aérea / Casa Aberta)
   ─▶ Ação Lógica (Mover, Olhar, Inspecionar, Voltar)`,
    decisoes: [
      ['Toque vs. arraste em telas móveis', 'Use limiar combinado de distância (ex.: ≤ 8 px) e duração (≤ 600 ms) para distinguir toque de intenção de arrastar câmera, cancelando em `pointercancel`.'],
      ['Contextos de entrada', 'Desacople atalhos de teclado/toque por modo ativo para que `Escape`, setas ou gestos nunca disparem ações conflitantes ao mesmo tempo.'],
    ],
    armadilhas: 'Amarrar código de câmera ou personagem direto a códigos de tecla sem camada de ação, ou perder eventos rápidos que acontecem entre dois passos fixos de física.',
    busca: 'hid entrada input teclado mouse toque dead zone gesto contexto controle gamepad',
    fichas: ['quaternion'],
    termos: ['loop', 'passo'],
    padroes: ['command', 'state'],
    prompt: 'pulo',
  },
  {
    id: 'depuracao-profiling',
    num: 9,
    parte: 'baixoNivel',
    paginas: 'pp. 411–440',
    pt: 'Depuração, visualização técnica e telemetria in-game',
    en: 'Tools for Debugging and Development · In-Game Profiling & Memory Stats',
    foco: 'Observabilidade',
    resumo: 'Reúne as ferramentas internas que toda engine madura embute para enxergar bugs invisíveis: desenho de debug (caixas, raios, vetores), câmera livre, captura determinística, profiler hierárquico e contadores de memória por subsistema.',
    secoes: [
      ['9.1–9.2', 'Logging por canais/verbosidade e Debug Drawing', 'Canais filtráveis para não inundar o console; API leve de desenho de debug (linhas, esferas, AABBs, frustums, normais, raios) essencial para auditar culling, colisão e LOD visualmente.'],
      ['9.3–9.7', 'Menus de debug, console, câmera livre e capturas', 'Alternar efeitos individualmente em runtime (ex.: `?off=mirror,shadow`), câmera livre para inspecionar culling de fora, congelar relógio/vento para comparações pixel a pixel e capturas automatizadas.'],
      ['9.8', 'Profiling embutido (In-Game Profiling)', 'Cronometragem hierárquica de quadros diretamente na tela (CPU por subsistema, GPU timer queries, p95, contagem de draw calls e triângulos) — vital em dispositivos onde o DevTools não conecta facilmente (como iPhone real).'],
      ['9.9', 'Estatísticas de memória e detecção de vazamentos', 'Orçamentos explícitos por categoria (Texturas, Geometria, Render Targets, Shadow Maps, Heap JS) exibidos ao vivo para detectar crescimento contínuo em caminhadas longas.'],
    ],
    arquitetura: `HUD de Telemetria In-Game (?perf=1):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triângulos | Passes
  VRAM por categoria: [Texturas] [Geometria] [Targets] [Sombras] [Streaming]
  Memória JS + Slots ativos / descartados`,
    decisoes: [
      ['Medição embutida para hardware real', 'Emuladores de desktop escondem a GPU tile-based e o limite rígido de RAM (jetsam) de celulares reais. Um overlay leve opcional (`?perf=1`) traz visibilidade direta no aparelho físico.'],
      ['Modos de diagnóstico visual', 'Ter modos como "tudo cinza" (`?grey`), visualização de máscaras, caixas de culling e comparação de 2 builds lado a lado evita discussões subjetivas.'],
    ],
    armadilhas: 'Deixar o código de instrumentação/logging alocando strings mesmo quando o debug está desligado, ou medir apenas em uma máquina potente de desenvolvimento.',
    busca: 'debug depuracao profiling telemetria hud memoria stats vazamento camera livre captura log',
    fichas: ['culling', 'lod', 'ao'],
    termos: ['perfil', 'orcamento', 'cadencia', 'cpu', 'gpu'],
    padroes: ['service-locator'],
    prompt: 'floresta',
  },
  {
    id: 'motor-renderizacao',
    num: 10,
    parte: 'graficos',
    paginas: 'pp. 443–542',
    pt: 'O Motor de Renderização',
    en: 'The Rendering Engine · Pipeline, Culling, Batching, Lighting & Post',
    foco: 'Gráficos e Performance',
    resumo: 'O capítulo central de gráficos do livro: rasterização com Z-buffer, compressão de texturas, pipeline da GPU (Early-Z, shaders, MSAA/TAA), estágio de aplicação (frustum/occlusion culling, PVS, portais, ordenação de estado, batching, instancing, LOD), PBR/IBL/HDR/GI/Deferred e pós-processamento.',
    secoes: [
      ['10.1', 'Fundações da rasterização com Depth Buffer', 'Malhas indexadas, winding CCW, otimização de cache pós-transformação de vértices, **formatos de textura comprimidos em hardware** (BC1–BC7, ETC2, ASTC 4×4–8×8 — 4× menos VRAM e banda!), cadeia de mipmaps (+33% de memória), filtragem anisotrópica, bases de PBR Cook-Torrance e **precisão do Z-buffer** (**Reversed-Z** em float `near=1, far=0` elimina z-fighting distante).'],
      ['10.2.1–10.2.7', 'O Pipeline da GPU, Shaders e Antialiasing', 'Vertex Shader → Rasterização → **Early-Z / Hi-Z** (descarta fragmentos ocultos antes do pixel shader — quebrado se usar `discard`/alpha-test em excesso!) → Fragment Shader → ROP/Blending. Cobre compilação/warm-up de shaders e AA (FSAA, MSAA, FXAA, MLAA, **TAA** com jitter + velocity buffer + neighborhood clamping).'],
      ['10.2.8', 'Estágio de Aplicação (o coração da performance)', '**Frustum Culling**, **Occlusion Culling** (PVS, Portais, Antiportals/Volumes de Oclusão, Horizonte), **State Sorting** (minimizar trocas de shader/textura), **Batching / Multi-Draw / Instancing**, **ordenação frente-para-trás** de opacos (maximiza Early-Z) e trás-para-frente de transparentes, **Scene Graphs**, **Quadtrees/Octrees** e **LOD/HLOD**.'],
      ['10.3', 'Iluminação avançada e Global Illumination', '**IBL** (irradiância difusa, cubemaps pré-filtrados por aspereza + BRDF LUT), **HDR** linear (> 1.0), **GI** (baked lightmaps vs. dinâmica), **Deferred Rendering** (G-Buffer) vs. **Forward+ / Clustered Forward** e **PBR** (GGX, Smith, Fresnel de Schlick, conservação de energia).'],
      ['10.4', 'Efeitos visuais, sombras e pós-processamento', 'Partículas, decals, céu/neblina/água, **Cascaded Shadow Maps** (com texel snapping contra tremor de sombras, PCF/PCSS), correção gamma (calcular em espaço linear e codificar sRGB uma única vez na saída) e pós-efeitos (bloom, tone mapping ACES, SSAO/GTAO, DOF).'],
    ],
    arquitetura: `Estágio de Aplicação (CPU)                 Pipeline da GPU
  Spatial Partition ─▶ Frustum Culling      Vertex Shader (27B compacto)
       ─▶ Occlusion Culling (muros)              ─▶ Clipping / Raster
       ─▶ LOD + State/Front-to-Back Sort         ─▶ Early-Z (opacos na frente!)
       ─▶ Multi-Draw / Instancing                ─▶ Fragment (PBR/IBL/Sombras)
       ─▶ GPU Command List                       ─▶ HDR Post (TAA, Bloom, ACES)`,
    decisoes: [
      ['Forward vs. Deferred no celular/WebGL', 'GPUs móveis tile-based (Apple/Mali) sofrem com G-Buffers gordos do Deferred; Forward enxuto com 1 sol + cascatas + IBL + mapa de AO + TAA entrega qualidade altíssima com menos banda.'],
      ['Compressão de textura na GPU (ASTC/BC7)', 'JPG/PNG/WebP comprimem só no download; na GPU viram RGBA8 (4 bytes/pixel). Formatos de bloco (ASTC 4×4 = 1 byte/pixel) economizam 75% da VRAM e da banda de leitura de textura em tempo real.'],
      ['Ordem de desenho de opacos', 'Ordenar opacos do mais próximo ao mais distante permite ao Early-Z/HSR da GPU pular o fragment shader caro de tudo que ficou atrás de um muro ou fachada.'],
    ],
    armadilhas: 'Enviar 80–90% de geometria oculta atrás de muros sem occlusion culling, multiplicar draw calls criando 1 mesh por objeto/setor, abusar de `discard` em folhas no mobile (quebra HSR/Early-Z) e acumular render targets `HalfFloat` desnecessários em telas Retina.',
    busca: 'rendering pipeline rasterizacao z buffer reversed depth early z frustum occlusion pvs portais batching instancing multi draw lod pbr ibl hdr deferred shadow maps astc textura',
    fichas: ['culling', 'instancia', 'lod', 'pbr', 'ibl', 'sombra', 'aa', 'aces', 'ao', 'bloom', 'recorte', 'decal'],
    termos: ['gpu', 'draw-call', 'batching', 'instancing', 'culling', 'lod', 'overdraw', 'fill-rate', 'profundidade', 'z-fighting', 'pbr', 'ibl', 'hdr', 'tom', 'taa', 'msaa', 'mip-streaming'],
    padroes: ['flyweight', 'double-buffer', 'spatial-partition', 'dirty-flag', 'data-locality'],
    prompt: 'texturas-gpu',
  },
  {
    id: 'sistema-animacao',
    num: 11,
    parte: 'graficos',
    paginas: 'pp. 543–646',
    pt: 'Sistemas de Animação',
    en: 'Animation Systems · Skeletons, Skinning, Blending & State Machines',
    foco: 'Movimento',
    resumo: 'Cobre animação de personagens e objetos articulados: esqueletos hierárquicos, poses em SQT, clipes temporais, skinning por paleta de matrizes na GPU, blending linear/aditivo/parcial, IK, compressão de curvas e Máquinas de Estado de Ação (ASM).',
    secoes: [
      ['11.1–11.4', 'Tipos de animação, esqueletos, poses e clipes', 'Animação rígida, morph targets, animação esqueletal, espaço local vs. modelo, poses em SQT e loops de clipes com meta-canais (eventos de passos/sons).'],
      ['11.5', 'Skinning e paleta de matrizes', 'Inversa da bind-pose (`B_j⁻¹`) multiplicada pela pose atual (`M_j`) produz a matriz de skinning `K_j = M_j · B_j⁻¹`; mistura ponderada por até 4 ossos no Vertex Shader (Linear Blend Skinning ou **Dual Quaternion Skinning** para evitar colapso em torções).'],
      ['11.6–11.7', 'Blending de animações e pós-processamento', 'Cross-fade suave, Blend Spaces 1D/2D (velocidade × direção), camadas parciais com máscara (tronco vs. pernas), **blending aditivo** (`D = S · R⁻¹`), IK analítico de 2 ossos / FABRIK com travamento de pés em terreno irregular e transição para ragdoll.'],
      ['11.8–11.12', 'Compressão, pipeline paralelo e Action State Machines', '**Quantização smallest-three de quatérnios** (comprime 128 bits em 48 bits!), omissão de canais estáticos, redução de keyframes, avaliação de poses em jobs paralelos e Action State Machines (ASM) com histerese e meta-canais de eventos.'],
    ],
    arquitetura: `Clipes (comprimidos) ─▶ Árvore de Blend / ASM ─▶ Pose Local (SQT)
  ─▶ Pose Global + IK ─▶ Paleta de Matrizes ─▶ Vertex Shader Skinning`,
    decisoes: [
      ['Vertex animation vs. Skinning esqueletal', 'Para vegetação ao vento, água, bandeiras ou cardumes simples, deformação procedural direta no Vertex Shader (com máscara de peso) é ordens de grandeza mais barata que esqueletos.'],
      ['Histerese nas transições', 'Use limiares ligeiramente diferentes para entrar e sair de um estado de animação (ex.: entra em corrida a 3,2 m/s, volta a andar a 2,8 m/s) para evitar tremor na fronteira.'],
    ],
    armadilhas: 'Avaliar animações completas de personagens fora da câmera ou distantes a 60 Hz (reduza taxa de atualização ou congele pose por distância — LOD de animação).',
    busca: 'animacao esqueleto skinning blend sqt ik cinematica inversa compressao action state machine asm',
    fichas: ['vento', 'carpas', 'quaternion'],
    termos: ['deformacao', 'transicao', 'quaternion', 'fsm'],
    padroes: ['state', 'data-locality'],
    prompt: 'camera',
  },
  {
    id: 'colisao-fisica',
    num: 12,
    parte: 'graficos',
    paginas: 'pp. 647–742',
    pt: 'Colisão e Dinâmica de Corpos Rígidos',
    en: 'Collision and Rigid Body Dynamics · Broadphase, Queries & Integration',
    foco: 'Física e Espaço',
    resumo: 'Explica como construir ou integrar detecção de colisão rápida (pipeline Broadphase → Midphase → Narrowphase, primitivas analíticas, SAT/GJK, raycasts/sweeps) e simulação física estável (integração numérica, impulsos e restrições).',
    secoes: [
      ['12.1–12.2', 'Quando usar física e middleware', 'Avalia se o jogo precisa de dinâmica completa ou apenas detecção geométrica/colisão cinemática (muito mais previsível e barata para caminhada e câmera), comparando Bullet, PhysX, Havok e ODE.'],
      ['12.3.1–12.3.5', 'Primitivas e testes analíticos (Narrowphase)', 'Esferas, cápsulas (padrão ouro para personagem caminhando!), AABBs, OBBs, k-DOPs, cascos convexos e malhas; diferença de Minkowski + testes exatos via Teorema do Eixo Separador (**SAT**) e **GJK + EPA** (profundidade e normal de penetração).'],
      ['12.3.6', 'Otimizações de desempenho (Broadphase & Coerência)', 'Reduz `O(n²)` para quase `O(n)` usando **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grade**, **BVH dinâmico**, **coerência temporal** e **sleeping islands** para corpos em repouso.'],
      ['12.3.7–12.3.8', 'Consultas espaciais e filtragem', '**Raycasts**, **shape casts / Continuous Collision Detection (CCD)** (contra túnel em projéteis ou câmera atravessando paredes) e filtragem de 32 bits (`categoryBits & maskBits`).'],
      ['12.4–12.6', 'Dinâmica de corpos rígidos e integração', 'Integradores explícitos vs. semi-implícitos (**Symplectic Euler** / **Velocity Verlet**), passo fixo, resolução por impulsos + **estabilização de Baumgarte**, cone de atrito, solvers Sequential Impulse / PGS e sincronização de ragdolls.'],
    ],
    arquitetura: `Pipeline de Colisão / Picking:
  1. Broadphase (Grid 2D / SAP / BVH)     ──▶ descarta 99% dos pares/objetos
  2. Camada & Máscara (bitmask & filter)  ──▶ ignora folhas, fumaça, triggers
  3. Midphase (BVH local de triângulos)   ──▶ seleciona poucos triângulos
  4. Narrowphase (Cápsula / SAT / Ray)    ──▶ ponto exato e normal de contato`,
    decisoes: [
      ['Colisão cinemática vs. corpo rígido completo', 'Para exploração a pé, câmera e seleção de objetos, colisão geométrica dedicada (cápsula contra altura do chão + paredes + broadphase em grade) é muito mais leve e controlável que um motor de física rígida completo.'],
      ['Raycast de clique/toque em mundos grandes', 'Nunca atravesse o grafo da cena inteiro testando cada malha; use broadphase 2D (DDA na grade de setores) para testar apenas os 2–5 blocos cruzados pelo raio.'],
    ],
    armadilhas: 'Usar a mesma malha visual de alta resolução para colisão (lento e cheio de frestas onde o jogador enrosca), ou rodar física com `dt` variável (faz objetos atravessarem paredes em quedas de FPS).',
    busca: 'colisao fisica broadphase narrowphase bvh sweep and prune sat gjk raycast shape cast capsula bitmask integracao',
    fichas: ['deslocamento', 'culling', 'decal'],
    termos: ['colisao', 'raio', 'passo', 'interpolacao'],
    padroes: ['spatial-partition', 'game-loop'],
    prompt: 'spatial-partition',
  },
  {
    id: 'sistema-audio',
    num: 13,
    parte: 'graficos',
    paginas: 'pp. 743–844',
    pt: 'Tecnologia e Arquitetura de Áudio',
    en: 'Audio · Physics, DSP, 3D Sound & Engine Architecture',
    foco: 'Áudio',
    resumo: 'Capítulo introduzido na 2ª edição: cobre física e percepção sonora (decibéis, localização binaural), matemática de sinais/DSP (convolução, filtros, Fourier), renderização 3D (atenuação, pan, reverberação, Doppler) e arquitetura de mixagem por barramentos (buses).',
    secoes: [
      ['13.1–13.3', 'Física, matemática e tecnologia digital do som', 'Frequência, amplitude em escala logarítmica (dB), amostragem PCM (Teorema de Nyquist), compressão (OGG/AAC/Opus) e sistemas LTI/filtros.'],
      ['13.4', 'Renderização de áudio em 3D', 'Curvas de atenuação por distância, panning estéreo/HRTF, oclusão/obstrução por paredes, zonas de reverberação (acústica de interior vs. rua aberta) e efeito Doppler.'],
      ['13.5–13.6', 'Arquitetura de motor de áudio e recursos de jogo', 'Vozes virtuais vs. vozes físicas (limite de polifonia + roubo de voz: mais baixa/antiga/distante), **Voice Bus → Submix Buses (SFX, Ambiente, Diálogo, Música) → Master Mixer** com limitador, streaming de faixas longas vs. sons curtos em RAM, sidechain ducking e música interativa (**remixagem vertical** e **re-sequenciamento horizontal**).'],
    ],
    arquitetura: `Fontes 3D (passos, portas, ambiente) ─▶ Prioridade/Polifonia
  ─▶ Submix Buses (Passos / Ambiente / UI) + Filtros/Reverb
  ─▶ Master Mixer (Limitador) ─▶ Saída WebAudio / Hardware`,
    decisoes: [
      ['Sons curtos em RAM vs. streaming', 'Passos, cliques e portas ficam pré-decodificados em RAM para latência zero; ambientes longos e trilhas usam streaming ou síntese procedural leve.'],
      ['Variação sutil sem multiplicar arquivos', 'Pequenas variações aleatórias de pitch (±3–5%) e volume + escolha pelo material do piso (asfalto, cerâmica, madeira, grama) eliminam a sensação mecânica de "metralhadora" nos passos.'],
    ],
    armadilhas: 'Disparar dezenas de vozes idênticas no mesmo milissegundo (saturação/clipping) ou esquecer de respeitar a política de desbloqueio de áudio por gesto do usuário em navegadores e iOS.',
    busca: 'audio som 3d dsp mixer bus voz polifonia reverb oclusao sonora passos webaudio',
    fichas: ['particulas'],
    termos: ['pool', 'loop'],
    padroes: ['event-queue', 'object-pool', 'service-locator'],
    prompt: 'event-queue',
  },
  {
    id: 'anatomia-mundo',
    num: 14,
    parte: 'gameplay',
    paginas: 'pp. 847–868',
    pt: 'Anatomia do mundo e motores orientados a dados',
    en: 'Introduction to Gameplay Systems · World Chunks & Data-Driven Design',
    foco: 'Arquitetura de mundo',
    resumo: 'Faz a ponte entre o motor de baixo nível e o mundo do jogo: classifica elementos estáticos e dinâmicos, define a divisão espacial em **World Chunks** e estabelece os princípios de motores orientados a dados (Data-Driven).',
    secoes: [
      ['14.1', 'Anatomia de um mundo de jogo e World Chunks', 'Separa geometria de fundo estática, props, objetos dinâmicos, gatilhos e dados de navegação; explica como mundos maiores que a RAM são particionados em **chunks** (setores espaciais autocontidos).'],
      ['14.2', 'Modelo de objetos em ferramenta vs. runtime', 'O modelo no editor/preparação precisa ser rico, legível e flexível; o modelo em runtime precisa ser enxuto, plano e otimizado para memória e cache — nunca force os dois a terem a mesma estrutura interna!'],
      ['14.3–14.4', 'Motores orientados a dados e editor de mundo', 'Mover regras, catálogos, posicionamento e parâmetros para dados versionados permite iterar muito mais rápido e separar código do motor do conteúdo de cada região/bairro.'],
    ],
    arquitetura: `Dados de Autoria / Leitura (legíveis, completos, versionados)
              │
   Asset Conditioning / Build
              ▼
World Chunks de Runtime (binários, compactos, autocontidos, prontos para streaming)`,
    decisoes: [
      ['Fronteira limpa entre chunk e vizinhos', 'Para que um chunk possa carregar em qualquer ordem sem emendas visuais, a semente de cada item deve depender de sua identidade espacial (ex.: ID do lote), jamais da ordem no array, e o chunk pode carregar uma faixa estreita de contexto vizinho apenas para decisão.'],
      ['Formato único para dados medidos e inferidos', 'Marcar explicitamente a origem (`medido` vs. `inferido`) no mesmo esquema permite evoluir regiões do mundo progressivamente sem mudar o código do motor.'],
    ],
    armadilhas: 'Manter metadados pesados do pipeline de geração/autoria presos em memória durante a exploração (ex.: closures guardando planos inteiros da cidade sem utilidade após construir a malha).',
    busca: 'anatomia mundo world chunks setores data driven orientado a dados editor runtime',
    fichas: ['wfc', 'gramatica', 'clipmap'],
    termos: ['streaming', 'semente', 'checkpoint'],
    padroes: ['type-object', 'prototype', 'component'],
    prompt: 'setores',
  },
  {
    id: 'gameplay-chunks',
    num: 15,
    parte: 'gameplay',
    paginas: 'pp. 869–978',
    pt: 'Streaming de mundos, handles, updates em lote e eventos',
    en: 'Runtime Gameplay Foundation · Streaming, Handles, Batched Updates & Scripting',
    foco: 'Escala e Streaming',
    resumo: 'O guia definitivo de engenharia de mundos vivos: compara modelos de objeto, formatos binários de chunks, carregamento contínuo (**Game World Streaming**), referências seguras por **Handles**, atualizações em lote paralelizáveis, mensageria e scripting.',
    secoes: [
      ['15.2', 'Arquitetura Object-Centric vs. Property-Centric', 'Object-Centric agrupa tudo no objeto (fácil de entender, ruim de cache); Property-Centric armazena cada propriedade em arrays homogêneos por tipo (base do ECS e do Data-Oriented Design).'],
      ['15.3', 'Formatos de dados de World Chunks', 'Compara **Binary Object Images** (espelho direto da memória, carga quase instantânea com fix-up mínimo), descrições serializadas e **Spawners com Type Schemas** (dados compactos que instanciam tipos conhecidos).'],
      ['15.4', 'Carregamento e Streaming de Mundos', 'Evolução de telas de loading simples → **Air Locks** (corredores/portas que escondem trocas) → **Game World Streaming contínuo** (dados **LSR — Load-and-Stay-Resident** sempre em RAM + zonas carregadas/descarregadas por distância, velocidade e direção do olhar, com memória plana ao revisitar áreas).'],
      ['15.5', 'Referências de objetos: Ponteiros vs. Handles', 'Em mundos com streaming, objetos somem e voltam em outros endereços. **Handles** (índice na tabela + contador de geração/salt) resolvem em `O(1)` e detectam com segurança se o objeto original já foi descarregado, evitando apontar para o lote errado!'],
      ['15.6', 'Atualização em tempo real: Batched Updates e paralelismo', 'Mostra por que o loop ingênuo `for (obj) obj.update()` quebra cache e interdependências; resolve com **atualizações em lote por subsistema/fase** (ex.: Física → Animação → Culling → Render) projetadas para rodar em paralelo.'],
      ['15.7–15.9', 'Eventos, Scripting e fluxo de jogo', 'Encapsulamento de eventos, enfileiramento vs. envio imediato, arquiteturas de scripting (VM embarcada, hot-reload) e controle de estado global/saves.'],
    ],
    arquitetura: `Streaming de Mundo Contínuo:
  [Camada LSR: horizonte + ruas principais + catálogo] (sempre residente)
  [Anel Próximo ≤150m: geometria completa, detalhes]   (streaming + fade)
  [Anel Médio ≤700m:   forma simplificada de telhados] (leve, 40 tris/lote)
  [Anel Distante >700m: super-blocos HLOD]             (mínimo VRAM)

  Handle seguro = (indiceTabela : 16 bits) | (geracao : 16 bits)`,
    decisoes: [
      ['Por que usar Handles em mundos com streaming?', 'Se um quadrado é descarregado e outro ocupa seu lugar no array, índices puros passam a apontar para a casa errada no toque ou na seleção. Um handle com contador de geração invalida referências obsoletas instantaneamente.'],
      ['Prioridade de carga preditiva', 'Não carregue só por distância radial: projete a velocidade da câmera alguns segundos à frente e priorize os setores na direção do olhar (`dot(dir, look)`), usando histerese na descarga (ex.: carrega a 150 m, descarrega só a 175 m).'],
      ['Atualizações em lote por fase', 'Agrupar atualizações por domínio (`roads.update`, `pages.gather`, `cars.update`, `plants.show`) respeita o orçamento do quadro e evita dependências circulares entre objetos.'],
    ],
    armadilhas: 'Carregar e subir para a GPU um chunk inteiro no mesmo quadro (stutter visível), esquecer de validar a geração de uma referência após descarga, ou deixar memória subir a cada nova rua visitada por falta de descarte simétrico.',
    busca: 'streaming world chunks lsr binary object image handles ponteiros batched updates property centric ecs air lock histerese',
    fichas: ['lod', 'clipmap', 'culling', 'impostor'],
    termos: ['streaming', 'mip-streaming', 'checkpoint', 'pool'],
    padroes: ['spatial-partition', 'object-pool', 'state', 'event-queue', 'data-locality', 'update-method'],
    prompt: 'handles',
  },
  {
    id: 'alem-do-motor',
    num: 16,
    parte: 'conclusao',
    paginas: 'pp. 981–986',
    pt: 'Sistemas adicionais e camadas de gameplay',
    en: 'You Mean There’s More? · Cameras, Mechanics & Networking',
    foco: 'Visão de sistema',
    resumo: 'Fecha o livro conectando o motor às camadas de experiência percebida pelo jogador — sistemas de câmera, mecânicas de movimento, IA, vídeo e rede — reforçando que a arquitetura existe para servir à fluidez e clareza da experiência.',
    secoes: [
      ['16.1', 'Subsistemas complementares do motor', 'Reprodução de vídeo em tempo real e arquitetura de rede multiplayer (**Client-Side Prediction**, **Server Reconciliation**, **Entity Interpolation**, compensação de lag e empacotamento delta de snapshots).'],
      ['16.2', 'Sistemas de Gameplay: Mecânicas e Câmeras', 'A câmera é um dos subsistemas mais sensíveis do jogo: suavização mola-amortecedor (*spring-damper*), prevenção de colisão com paredes (sphere/whisker casts), transições entre modos (aéreo ↔ rua ↔ inspeção) e enquadramento inteligente junto à interface.'],
    ],
    arquitetura: `Experiência percebida pelo jogador:
  Estabilidade de câmera + Resposta imediata de entrada
  + Ritmo uniforme de quadros + Transições invisíveis de detalhe/streaming`,
    decisoes: [
      ['Câmera como subsistema dedicado', 'Separar o controlador de câmera (órbita aérea, caminhada em 1ª pessoa, voos interpolados, recuo sob painéis de UI) garante transições suaves e evita que um modo corrompa o estado do outro.'],
    ],
    armadilhas: 'Tratar a câmera como um detalhe final: mesmo com 60 FPS, uma câmera sem suavização correta, sem histerese de LOD ou que atravessa paredes faz o jogo parecer quebrado.',
    busca: 'camera mecanicas movimento gameplay experiencia rede video',
    fichas: ['quaternion', 'foco', 'aa'],
    termos: ['quaternion', 'interpolacao', 'cadencia', 'navmesh'],
    padroes: ['state', 'command', 'game-loop'],
    prompt: 'camera',
  },
];

export const ENGINE_MAP = Object.fromEntries(ENGINE.map(c => [c.id, c]));
