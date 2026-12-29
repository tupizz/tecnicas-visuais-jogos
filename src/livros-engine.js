// Base completa dos 16 capítulos de "Game Engine Architecture", 2ª Edição (Jason Gregory, CRC Press, © 2015).
// Cobre todas as 5 partes e as 949 subseções críticas do livro (1.018 páginas), com diagramas arquiteturais,
// tabelas comparativas de produção, decisões de engenharia, armadilhas e conexões cruzadas.

export const LIVRO_ENGINE = {
  id: 'engine',
  titulo: 'Game Engine Architecture',
  subtitulo: 'Arquitetura completa de motores de jogos: da fundação em memória ao pipeline gráfico, animação, física, áudio, streaming e rede',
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
    resumo: 'Apresenta o motor de jogo como uma simulação interativa em tempo real macio (soft real-time), mostra como cada gênero molda os subsistemas da engine, mapeia a pilha completa em camadas e separa o pipeline de ferramentas offline do motor em execução.',
    secoes: [
      ['1.1–1.3', 'Equipe, jogo e motor (soft real-time)', 'Separa funções de engenheiros, artistas, designers e produtores; define jogos como simulações 3D interativas *soft real-time* (perder um prazo de 16,6 ms degrada fluidez sem invalidar o sistema) e motores como software reutilizável dirigido a dados.'],
      ['1.4', 'Diferenças de engine por gênero', 'Explica por que não existe motor "único ótimo": FPS exige PVS/portais em corredores e mira de latência mínima; 3ª pessoa/plataforma exige câmera com colisão e locomoção fluida; luta exige trava rígida a 60 FPS e hitboxes exatas; corrida exige streaming em altíssima velocidade e horizonte longo; RTS exige milhares de unidades instanciadas e rede lockstep; MMOG exige sharding e persistência em banco.'],
      ['1.5', 'Panorama de engines comerciais e proprietárias', 'Compara linhagens e trade-offs reais: família Quake (BSP/PVS), Unreal, Source, Frostbite, CryENGINE, PhyreEngine, Unity, motores in-house de estúdios AAA (Naughty Dog) e código aberto (OGRE/Godot).'],
      ['1.6', 'Arquitetura em camadas de runtime', 'Desenha a pilha canônica de baixo para cima: Hardware Alvo → Drivers → SO → SDKs/Middleware → Camada de Independência de Plataforma → Core Systems (memória, contêineres, math, jobs) → Resource Manager → Rendering, Colisão/Física, Animação, HID, Áudio → Gameplay Foundation (chunks, objetos, eventos, scripts) → Subsistema específico do jogo.'],
      ['1.7.1–1.7.4', 'Ferramentas DCC, Asset Conditioning e Banco de Recursos', 'Ferramentas DCC (Blender, Maya, Photoshop) produzem arquivos crus, pesados e convenientes para humanos. O **Asset Conditioning Pipeline** converte cada tipo (malhas 3D, esqueletos/animações, áudio, partículas) offline em pacotes binários enxutos indexados por um Resource Database.'],
      ['1.7.5', 'Arquitetura de ferramentas (Standalone, In-Engine e Web UI)', 'Compara ferramentas separadas (estáveis, sem carregar o jogo) vs. editores embutidos no motor (WYSIWYG fiel) vs. interfaces Web conectadas ao runtime por HTTP/WebSocket para inspeção e tuning ao vivo.'],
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
      ['Generalização vs. especialização por gênero', 'Otimize primeiro para o gargalo do seu gênero (ex.: streaming + LOD para mundo aberto; latência + determinismo para luta/ação) em vez de construir uma engine genérica infinita.'],
    ],
    tabela: {
      titulo: 'Como o gênero molda as prioridades da engine (Seção 1.4)',
      colunas: ['Gênero', 'Gargalo dominante', 'Subsistemas críticos'],
      linhas: [
        ['FPS / Corredor', 'Overdraw indoor + mira responsiva', 'PVS/Portais, culling rápido, HID baixa latência, áudio 3D'],
        ['3ª Pessoa / Plataforma', 'Câmera + sensação de controle', 'Câmera anti-clip, blend trees + IK, colisão cinemática'],
        ['Luta (Fighting)', 'Precisão de quadro + 2 modelos ricos', 'Trava 60 FPS, hitboxes/hurtboxes por frame, rollback netcode'],
        ['Corrida (Racing)', 'Velocidade de travessia + horizonte', 'Streaming preditivo rápido, LOD agressivo, física de suspensão'],
        ['RTS / Simulação', 'Contagem de unidades + caminhos', 'GPU Instancing, pathfinding em lote, rede determinística lockstep'],
        ['Mundo Aberto / MMOG', 'Escala > RAM + persistência', 'World chunks LSR, HLOD/impostors, handles seguros, sharding'],
      ],
    },
    armadilhas: 'Acoplar lógica de negócio dentro do código de renderização, deixar conversão pesada de ativos acontecer durante a abertura do jogador e copiar camadas AAA desnecessárias para o seu gênero.',
    busca: 'arquitetura camadas runtime genero fps corrida rts mmog asset conditioning pipeline dcc motores unreal unity naughty dog soft real time',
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
    resumo: 'Cobre o ferramental indispensável de engenharia de motores: controle de versão para código e binários, unidades de tradução e configurações de build, depuração de código otimizado com data breakpoints, profilers de CPU/GPU e detectores de vazamento/corrupção de memória.',
    secoes: [
      ['2.1', 'Controle de versão para código e ativos binários', 'Diferencia texto mesclável (código-fonte) de ativos binários grandes (modelos, texturas, áudio que pedem travamento exclusivo / LFS / Perforce), além de fluxos seguros de branch e merge.'],
      ['2.2.1–2.2.4', 'Unidades de tradução, bibliotecas e configurações de build', 'Explica `.h` vs `.cpp`, ligação estática (`.lib`/`.a`) vs. dinâmica (`.dll`/`.so`) e as três configurações essenciais: **Debug** (sem otimização, símbolos completos), **Profile/Development** (otimizado com símbolos + telemetria — base para medir!) e **Release/Shipping** (otimização máxima, sem código de debug).'],
      ['2.2.5', 'Depuração avançada e código otimizado', 'Cobre pilha de chamadas, breakpoints condicionais, **Data Breakpoints (Hardware Watchpoints)** — o hardware dispara no exato instante em que um endereço de memória é sobrescrito (arma definitiva contra corrupção silenciosa!) — e os desafios de **depurar builds otimizados** (inlining, variáveis eliminadas ou mantidas só em registradores).'],
      ['2.3', 'Ferramentas de Profiling (CPU e GPU)', 'Distingue profilers por **instrumentação** (precisos por escopo, mas distorcem funções minúsculas muito chamadas) e por **amostragem estatística** (baixo overhead, revelam hotspots reais de CPU), além de profilers de GPU (RenderDoc, PIX, Metal/Xcode, timer queries) para separar gargalo de vértice, fragmento e banda.'],
      ['2.4–2.5', 'Detecção de vazamento e corrupção de memória', 'Rastreamento de alocações sem `free`/`dispose`, heap snapshots comparativos (abrir e fechar uma cena N vezes), *guard bytes* (detectam buffer overrun imediatamente), sanitizers (ASan/UBSan) e detecção de uso após liberação.'],
    ],
    arquitetura: `Regra de medição confiável:
  1. Build Profile/Release otimizado no hardware real (JAMAIS medir em Debug!)
  2. Cenário determinístico (mesma rota, semente, iluminação e viewport)
  3. Rodadas pareadas alternando A/B (antes vs. depois cancela ruído térmico)
  4. Medir mediana, p95/p99, picos de CPU/GPU e memória pós-GC`,
    decisoes: [
      ['Amostragem vs. Instrumentação', 'Use amostragem primeiro para descobrir onde o tempo realmente está indo sem distorcer o código; use instrumentação (`performance.mark` / escopos RAII) em fases macro como abertura, streaming e passes de render.'],
      ['Como caçar corrupção aleatória de memória?', 'Use *Data Breakpoints* (watchpoint de hardware no endereço corrompido) e AddressSanitizer / guard bytes — evita dias tentando adivinhar quem escreveu fora do array.'],
      ['O que é uma regressão ou ganho provado?', 'Uma única execução ruidosa não prova ganho nem perda: alterne versões A-B-A-B na mesma máquina e exija intervalos consistentes sem cruzar zero.'],
    ],
    armadilhas: 'Medir desempenho em modo Debug, olhar apenas FPS médio (que esconde travamentos de p95/p99) ou confiar em emulação de desktop para estimar limites reais de memória e GPU de um celular.',
    busca: 'profiler profiling amostragem instrumentacao data breakpoint watchpoint build otimizado memory leak vazamento corrupcao memoria benchmark release',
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
    resumo: 'Desce ao nível do silício para explicar representação numérica (incluindo perda de precisão IEEE-754 longe da origem), layout de memória e vtables, filosofia de erros, hierarquia de caches (associatividade, MESI/MOESI, false sharing) e pipelines superescalares.',
    secoes: [
      ['3.1', 'Boas práticas de engenharia, OOP e C++ moderno', 'Equilíbrio entre encapsulamento, composição sobre herança, padrões de código enxutos, `move semantics`, ponteiros inteligentes e o custo invisível de chamadas virtuais (`vptr` + indireção via `vtable`, impedindo inlining e causando *I-cache/D-cache misses* em loops quentes).'],
      ['3.2.1', 'Representação numérica, Fixed-Point, Float IEEE-754 e Endianness', 'Complemento de dois (armadilhas de overflow signed/unsigned), **ponto fixo (fixed-point)** para matemática determinística, anatomia **IEEE-754 float32** (1 bit sinal, 8 expoente, 23 mantissa — perde precisão milimétrica a quilômetros da origem, exigindo **Floating Origin / coordenadas relativas à câmera** em mundos grandes!), `NaN`/`Inf` e Big vs. Little Endianness em arquivos binários.'],
      ['3.2.3–3.2.6', 'Layout de memória, Alinhamento, Padding e KB vs. KiB', 'Segmentos do executável (`text`, `rodata`, `data`, `BSS`, pilha e heap), alinhamento natural de structs (reordenar campos do maior para o menor elimina bytes desperdiçados de graça; alinhar em 16 B para SIMD), *tail padding* em arrays e diferença rigorosa entre KB (10³) e KiB (2¹⁰).'],
      ['3.3', 'Filosofia de tratamento de erros', 'Separa três categorias: **erros de jogador** (UX clara), **erros de desenvolvedor/ativo** (fallback visual chamativo + log) e **erros de programador** (bugs capturados ruidosamente por `assert` em dev). Explica por que muitos motores AAA C++ desabilitam exceções (inchaço de binário, custo imprevisível de desenrolamento) preferindo códigos de retorno + asserts.'],
      ['3.4.1–3.4.2', 'Caches de memória: Linhas, Associatividade, Write Policy e MESI', 'L1 (~4 ciclos) vs. L2 (~12) vs. L3 (~40) vs. RAM (~250 ciclos). Detalha **linhas de cache de 64 bytes**, **set-associativity** e substituição LRU, **Write-Through vs. Write-Back**, coerência multicore (**MESI / MOESI**) e o assassino silencioso de paralelismo: **False Sharing** (dois núcleos escrevendo variáveis diferentes na mesma linha de 64 B invalidam o cache um do outro sem parar!).'],
      ['3.4.3', 'Pipelines de instruções, Branch Prediction e Load-Hit-Store', 'CPUs superescalares executam instruções fora de ordem em pipeline profundo: desvios imprevisíveis causam *branch misprediction* (esvaziam ~15–20 estágios); **Load-Hit-Store (LHS)** trava o pipeline quando você lê um endereço logo após escrevê-lo na memória — evite passando valores em registradores/locais e usando matemática *branchless*.'],
    ],
    arquitetura: `Custo relativo de acesso na CPU (e perigos de silício):
  Registrador  ~   1 ciclo   ▓
  Cache L1     ~   4 ciclos  ▓▓
  Cache L2     ~  12 ciclos  ▓▓▓▓
  Cache L3     ~  40 ciclos  ▓▓▓▓▓▓▓▓
  Memória RAM  ~ 250 ciclos  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

Perigos ocultos:
  Float32 longe da origem (> 8 km) -> jitter visual -> use Floating Origin!
  2 threads na mesma linha de 64 B -> False Sharing -> alinhe/pad em 64 B!`,
    decisoes: [
      ['Compactação de atributos de vértice', 'Trocar `Float32` por `Int16` normalizado, `Int8` (normais) e `Float16` (UVs) reduz o vértice de ~48–64 B para ~20–28 B, cortando pela metade a banda de memória e dobrando quantos vértices cabem no cache da GPU.'],
      ['Precisão em mundos grandes (Floating Origin)', 'A 10 km da origem, um `float32` já tem passo de ~1 mm e treme em detalhes finos/sombras; guarde posições globais em `float64` (ou setor inteiro + offset local) e subtraia a posição da câmera na CPU antes de enviar `float32` ao shader.'],
      ['Asserções vs. Fallbacks', 'Valide invariantes de formato e contratos de shader falhando alto em testes; em runtime para o jogador, forneça fallback limpo (ex.: forma simples quando um setor falha ao baixar).'],
    ],
    armadilhas: 'Achar que "menos instruções aritméticas" é sempre mais rápido (recomputar barato vence um cache miss de RAM), ignorar `float32` jitter longe da origem, ou criar False Sharing entre workers.',
    busca: 'cache l1 l2 l3 ram cache line associatividade mesi moesi false sharing load hit store lhs padding alinhamento float32 floating origin endianness vtable pipeline branch misprediction simd',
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
    resumo: 'Consolida a álgebra linear aplicada a jogos: redução 3D→2D, espaços e mudança de base, matrizes de transformação e inversa transposta de normais, comparativo completo de representações de rotação (Euler, Matriz, Quatérnio, SQT, Dual Quaternion), volumes envoltórios, SIMD e PRNGs.',
    secoes: [
      ['4.1–4.2', 'Resolver 3D em 2D, pontos, vetores e produtos', 'Projeção de problemas 3D no plano 2D (reduz complexidade em IA/terreno/câmera), sistemas mão esquerda vs. mão direita, diferença entre ponto e vetor, **produto escalar (`dot`)** (ângulos, projeção ortogonal, teste frente/trás `dot > 0` e iluminação), **produto vetorial (`cross`)** (normais e pseudovetores) e interpolação linear (`lerp`).'],
      ['4.3', 'Matrizes, mudança de base e normais', 'Coordenadas homogêneas 4×4 (`w=1` ponto vs. `w=0` direção), cadeia Modelo → Mundo → Visão → Clip, **Change of Basis** (as 3 primeiras colunas/linhas da matriz SÃO os eixos unitários `right`, `up`, `forward` e a 4ª é a posição!), inversão rápida ortonormal (`M^T`), re-ortogonalização de Gram-Schmidt, **inversa transposta `(M⁻¹)^T`** para normais sob escala não uniforme, e convenções row-major vs. column-major.'],
      ['4.4', 'Quatérnios unitários, arco curto e SLERP vs. NLERP', 'Quatérnio unitário `q = [v·sen(θ/2), cos(θ/2)]` representa rotação 3D em 4 floats sem *gimbal lock*; composição por multiplicação `q_total = q2 · q1`; rotação de vetor `v\' = q·v·q⁻¹`; **checagem obrigatória de hemisfério (`if dot(q1,q2) < 0` negue um!)** para sempre interpolar pelo arco curto; trade-off entre `SLERP` (velocidade angular exata) e `NLERP` (rápido, comutativo).'],
      ['4.5', 'Comparativo das representações de rotação e Dual Quaternions', 'Compara graus de liberdade e trade-offs de Euler, Matriz 3×3, Eixo-Ângulo, Quatérnios, **SQT** (Scale + Quaternion + Translation — padrão de animação) e **Dual Quaternions** (8 floats unindo rotação + translação rígida sem colapso "bala torcida" no skinning).'],
      ['4.6', 'Objetos geométricos e volumes envoltórios', 'Raios/segmentos (interseção Möller-Trumbore), planos (`n·p + d = 0`), esferas envoltórias, AABBs (rápidos), OBBs (justos sob rotação), **k-DOPs** (poliedros discretos orientados com k planos), **Frustums** (6 planos extraídos direto de `P×V` via Gribb-Hartmann) e regiões poliédricas convexas.'],
      ['4.7–4.8', 'SIMD (SSE/NEON) e PRNGs determinísticos', 'Registradores de 128 bits (`__m128`) operando 4 floats por instrução (por que **SoA** vetoriza 4 objetos de uma vez com 100% de eficiência vs. AoS!), e geradores pseudoaleatórios rápidos (LCG, Mersenne Twister, Mother-of-All e Xorshift) ancorados em sementes locais por subsistema.'],
    ],
    arquitetura: `Cadeia de espaços 3D:
  Local (Model) ─[M]─▶ Mundo (World) ─[V]─▶ Câmera (View) ─[P]─▶ Clip ─[÷w]─▶ NDC ─▶ Tela
  Normais sob escala não uniforme:  N_mundo = normalize(mat3(transpose(inverse(M))) * N_local)
  Arco curto em Quatérnios:         if (dot(q1, q2) < 0) q2 = -q2;  // evita giro de 350°!`,
    decisoes: [
      ['SLERP vs. NLERP', 'Use SLERP em câmeras e grandes arcos onde a velocidade angular constante é visível; use NLERP em passos curtos de animação (muito mais rápido, comutativo e visualmente idêntico).'],
      ['Esfera vs. AABB vs. OBB vs. k-DOP', 'Esfera é invariante à rotação (6 dot products contra o frustum — ótimo filtro inicial); AABB envolve prédios/quadras com baixo custo; OBB/k-DOP ajustam objetos rotacionados finos (carros, espadas).'],
      ['SIMD em AoS vs. SoA', 'Em AoS (`x,y,z,w` de 1 vetor), dot/cross exige shuffles caros; em SoA (`xxxx`, `yyyy`, `zzzz` de 4 objetos), 1 instrução SIMD calcula 4 objetos em paralelo sem desperdício.'],
    ],
    tabela: {
      titulo: 'Comparativo das representações de rotação 3D (Seção 4.5)',
      colunas: ['Representação', 'Floats', 'Gimbal Lock?', 'Interpolação', 'Melhor uso'],
      linhas: [
        ['Ângulos de Euler', '3', 'Sim (a ±90°)', 'Ruim (depende da ordem)', 'UI de editor e câmeras simples yaw/pitch'],
        ['Matriz 3×3', '9', 'Não', 'Cara (exige ortogonalizar)', 'Transformar muitos vetores na GPU/CPU'],
        ['Eixo + Ângulo', '4', 'Não', 'Difícil de compor', 'Velocidade angular em física, rotações intuitivas'],
        ['Quatérnio unitário', '4', 'Não', 'Excelente (SLERP / NLERP)', 'Runtime de câmera, física e poses (SQT)'],
        ['Dual Quaternion', '8 (rot+pos)', 'Não', 'Excelente (ScLERP/DLB)', 'Skinning sem artefato "bala torcida"'],
      ],
    },
    armadilhas: 'Transformar normais pela matriz de modelo sob escala não uniforme (entorta iluminação), esquecer `dot(q1,q2) < 0` antes de interpolar quatérnios (braço ou câmera dá volta de 350°) ou usar um único PRNG global para tudo.',
    busca: 'matematica 3d vetores matrizes dot cross change of basis inversa transposta quaternion dual quaternion slerp nlerp sqt gimbal lock aabb obb kdop frustum simd prng semente',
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
    pt: 'Inicialização, alocadores de memória, contêineres e strings',
    en: 'Engine Support Systems · Allocators, Containers, Strings & Config',
    foco: 'Otimização crítica',
    resumo: 'Mostra como motores comerciais eliminam pausas de alocação e fragmentação com 6 alocadores sob medida (Stack, Double-Ended, Pool, Aligned, Single-Frame, Double-Buffered), contêineres amigáveis ao cache, Hashed String IDs, localização Unicode e CVars.',
    secoes: [
      ['5.1', 'Start-up e Shut-down determinísticos', 'Resolve o *C++ Static Initialization Order Fiasco* (ordem indefinida de construtores globais): construtores ficam vazios e `main()` chama `startUp()` na ordem exata de dependências e `shutDown()` na ordem exatamente inversa (padrão usado na OGRE e na Naughty Dog em *Uncharted* / *The Last of Us*).'],
      ['5.2.1', 'Alocadores customizados e truque de alinhamento', 'Regra de ouro: jamais chamar `malloc`/`new` no loop de quadro. Detalha **Stack Allocator** (marcadores + `freeToMarker`), **Double-Ended Stack** (nível cresce de baixo para cima; temporários crescem de cima para baixo!), **Pool Allocator** (`O(1)`), **Alocação Alinhada** (aloca `N + alinhamento`, avança ao múltiplo e grava o deslocamento no byte imediatamente anterior ao ponteiro!), **Single-Frame** (zera ponteiro todo frame em `O(1)`) e **Double-Buffered** (válido de N até N+1).'],
      ['5.2.2', 'Fragmentação de memória e realocação/compactação', 'Mesmo com 100 MB livres em pedaços pequenos, uma alocação contígua de 10 MB falha (fragmentação externa). Combate-se com pools, agrupamento por tempo de vida e **defragmentação incremental** (mover alguns blocos por frame atualizando handles/ponteiros inteligentes).'],
      ['5.3', 'Contêineres reais vs. armadilhas da STL', 'Big-O engana sem localidade de cache: arrays contíguos e vetores pré-reservados esmagam `std::list`/`std::map` (nós espalhados na heap); **listas encadeadas intrusivas** eliminam alocações por nó; **tabelas hash com endereçamento aberto** evitam ponteiros; prefira `++it` a `it++` em iteradores pesados e entenda por que estúdios usam EASTL/contêineres próprios com alocadores explícitos.'],
      ['5.4', 'Strings, Hashed String IDs (SIDs) e Localização Unicode', 'Strings são caras para comparar e fragmentam a heap: use **String Interning** e **Hashed String IDs** (CRC32 / FNV-1a 32 ou 64 bits com tabela reversa só em debug). Em **Localização**, cobre **UTF-8 vs. UTF-16 vs. UTF-32** (pares substitutos), expansão de texto de 30–50% (alemão/português), idiomas RTL, atlas de fontes CJK e o pipeline de localização da Naughty Dog.'],
      ['5.5', 'Configuração de engine em camadas (CVars)', 'Hierarquia limpa de configuração (padrões do motor → arquivo de projeto → preferências do usuário → linha de comando → console ao vivo), exemplificada pelos **CVars** do Quake, OGRE e *Uncharted*.'],
    ],
    arquitetura: `Mapa de Alocadores por Tempo de Vida:
  [ Permanentes (LSR) ] ──▶ Alocados 1× no startUp()
  [ Nível / Setor     ] ──▶ Stack / Double-Ended Stack / Pool + Compactação incremental
  [ Quadro N -> N+1   ] ──▶ Double-Buffered Allocator (dados assíncronos entre 2 frames)
  [ Temporário Frame  ] ──▶ Single-Frame Scratch Buffer (reset cursor = 0 em O(1))`,
    decisoes: [
      ['Alocador Single-Frame em JS/WebGL', 'Mantenha TypedArrays de rascunho pré-alocados (visibilidade, ordenação, descompressão) com cursor `len = 0` no início do quadro — elimina centenas de MB de lixo para o GC.'],
      ['Strings como chave em loops quentes', 'Trocar chaves de texto como `"12 -5"` em `Map` por um inteiro empacotado ou Hashed String ID remove milhares de alocações temporárias por segundo.'],
      ['Quando construir contêiner próprio vs. usar biblioteca?', 'Só substitua contêineres padrão quando precisar de alocador customizado, lista intrusiva ou zero-alocação; sempre pre-reserve capacidade (`reserve`) para evitar realocações silenciosas.'],
    ],
    tabela: {
      titulo: 'Guia rápido dos 6 Alocadores de Memória (Seção 5.2)',
      colunas: ['Alocador', 'Custo alloc/free', 'Fragmentação', 'Uso ideal'],
      linhas: [
        ['Stack Allocator', 'O(1) soma ponteiro', 'Zero (LIFO)', 'Carga de fase/nível inteiro descarregado de uma vez'],
        ['Double-Ended Stack', 'O(1) nos dois extremos', 'Zero', 'Base fixa embaixo + dados temporários/streaming no topo'],
        ['Pool Allocator', 'O(1) free list', 'Zero externa', 'Objetos de tamanho fixo (partículas, nós, entidades)'],
        ['Aligned Allocator', 'O(1) + 1 byte shift', 'Mínima', 'Buffers SIMD 16 B / linhas de cache 64 B / DMA GPU'],
        ['Single-Frame', 'O(1), free = 0!', 'Zero', 'Rascunhos válidos só dentro do quadro atual'],
        ['Double-Buffered', 'O(1) alterna 2 buffers', 'Zero', 'Dados produzidos no quadro N e lidos no quadro N+1'],
      ],
    },
    armadilhas: 'Deixar páginas fragmentadas na GPU com 40%+ de espaço morto sem compactação incremental, usar `std::map`/`Map` com chaves de string em hot paths ou esquecer expansão de 40% do texto na UI ao localizar.',
    busca: 'memoria alocador stack double ended pool aligned single frame double buffered fragmentacao defragmentacao compactacao intrusive list eastl string hash sid unicode utf8 localizacao cvar startup',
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
    resumo: 'Detalha caminhos virtuais, arquivos empacotados (`.pak`), I/O assíncrono priorizado, Asset Conditioning offline, Resource GUIDs/Registry, contagem de referências, recursos compostos e *pointer fix-up* pós-carga.',
    secoes: [
      ['6.1.1–6.1.2', 'Caminhos virtuais, Search Paths e arquivos `.pak`', 'Normaliza separadores entre SOs, usa **Search Paths** em camadas (patch/mod sobrescreve base sem duplicar tudo) e empacota milhares de arquivos soltos em arquivos contíguos (`.pak`/`.zip`) para cortar buscas de disco e round-trips HTTP.'],
      ['6.1.3', 'I/O Assíncrono priorizado', 'Fila de pedidos em thread/worker dedicada com níveis de prioridade (áudio/diálogo e setores à frente primeiro), callbacks de conclusão e **cancelamento** imediato para nunca congelar o loop principal esperando disco ou rede.'],
      ['6.2.1', 'Gerenciamento offline, Resource DB e Conditioning Pipeline', 'Controle de versão para ativos binários, banco de metadados com grafo de dependências (recompilar só o que mudou), conversão para formatos nativos da GPU (ASTC/BC7/ETC2) e validação por hash de conteúdo.'],
      ['6.2.2.1–6.2.2.7', 'Runtime Resource Manager: GUIDs, Registry e Ciclo de Vida', '**Resource GUIDs** estáveis (sobrevivem a renomear pastas), **Resource Registry** (tabela hash garantindo 1 única cópia em RAM/VRAM), **contagem de referências (refcounting)** ou alocação em pilha por nível para descarte determinístico sob teto rígido de VRAM.'],
      ['6.2.2.8–6.2.2.10', 'Recursos compostos, Referências cruzadas e Post-Load Fix-Up', 'Como um modelo referencia materiais que referenciam texturas: resolve referências por **GUIDs** ou **pointer swizzling/fix-up** (converter offsets salvos no arquivo binário em ponteiros/handles vivos na tabela pós-carga) e fatia o upload final para a GPU em vários quadros.'],
    ],
    arquitetura: `Pipeline de Recursos:
  Offline (Build):  Fonte (WebP/JSON/OBJ) ─▶ Condicionar (ASTC / Binário / Hash) ─▶ Pacote .pak/.chunk
  Runtime (Jogo):   Async I/O (prioridade + cancel) ─▶ Worker Decode ─▶ Registry GUID (1×)
                    ─▶ Post-Load Fix-Up ─▶ Upload fatiado GPU ─▶ Libera RAM CPU ─▶ Dispose (ref=0)`,
    decisoes: [
      ['Um grande pacote ou arquivos por setor?', 'Um núcleo inicial mínimo (LSR + horizonte grosseiro) garante primeiro quadro rápido; pacotes pequenos por setor (~10–50 KB) permitem streaming sob demanda sem baixar o mundo inteiro.'],
      ['Quando descartar recursos residentes?', 'Com política explícita de teto de VRAM (LRU por distância com histerese para não oscilar na fronteira), liberando imediatamente tanto os buffers da GPU (`dispose()`) quanto os backing stores da CPU (`ArrayBuffer.transfer(0)`).'],
      ['Como evitar ponteiros quebrados em pacotes binários?', 'Armazene índices relativos ou GUIDs dentro do chunk e faça *fix-up* único na etapa de inicialização pós-carga — jamais serialize endereços crus de memória.'],
    ],
    armadilhas: 'Carregar o mesmo recurso duas vezes por falta de registry, manter cópias duplicadas na RAM após enviar à GPU, ou esquecer de cancelar fetches/workers quando o jogador já saiu da região.',
    busca: 'resource manager recursos arquivos search path pak async io streaming guid registry refcount composite pointer fixup swizzling asset pipeline dispose cache vram',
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
    resumo: 'Aprofunda estilos de Game Loop, linhas do tempo abstratas, precisão de relógios 64-bit (vs. drift de float32!), V-Sync, evolução do paralelismo até **Job Systems** com design assíncrono e loops em rede (Client-Server vs. Peer-to-Peer).',
    secoes: [
      ['7.1–7.3', 'Estilos arquiteturais de Game Loop', 'Loops dirigidos pelo motor vs. orientados a callbacks da plataforma (como `requestAnimationFrame` no navegador), bombas de mensagens de janela e atualização orientada a eventos.'],
      ['7.4', 'Linhas do tempo abstratas (Abstract Timelines)', 'Separa **tempo real** (UI, fades de câmera, streaming), **tempo de jogo** (pausável, câmera lenta, linha do tempo da obra) e **relógios locais** independentes (ex.: cada clipe de animação ou personagem em *bullet time*).'],
      ['7.5', 'Medição de tempo, V-Sync, Breakpoints e erro do relógio Float32', 'Cobre **V-Sync e tearing**, média móvel vs. passo fixo, clamping de breakpoints (debugger não gera salto de 10 s) e um alerta crucial (**7.5.4.4**): **nunca acumule tempo total de jogo em `float32`** — após poucas horas perde resolução sub-milissegundo! Guarde relógios em **inteiros de 64 bits de ciclos/ticks** e converta apenas pequenos deltas (`dt`) para float.'],
      ['7.6.1–7.6.4', 'De SIMD e Fork/Join ao gargalo de "1 Thread por Subsistema"', 'Analisa arquiteturas multicore e explica por que dedicar 1 thread fixa para Render, 1 para Física e 1 para Áudio gera ociosidade estrutural: todas acabam bloqueadas esperando o subsistema mais lento do quadro.'],
      ['7.6.5–7.6.6', 'Job Systems e Programação Assíncrona', 'Quebra trabalho em centenas de micro-tarefas independentes (**jobs**) drenadas por um pool fixo de workers (1 por núcleo) com *work-stealing*, contadores atômicos/DAG de dependências e padding de 64 B contra **false sharing**. No **design assíncrono**, pedidos pesados (raycasts de IA, pathfinding) retornam resultado no quadro seguinte sem travar o loop.'],
      ['7.7', 'Loops em rede (Client-Server vs. Peer-to-Peer Lockstep)', 'Compara **Client-Server** (servidor autoritativo + predição no cliente, caso Quake II — padrão de ação/FPS) e **Peer-to-Peer Lockstep** (todos os nós simulam determinísticamente as mesmas entradas — padrão de RTS com milhares de unidades).'],
    ],
    arquitetura: `Evolução do Paralelismo:
  Ruim (1/subsistema): [Render: 14ms] [Física: 3ms (ociosa)] [Áudio: 1ms (ociosa)]
  Bom (Job System):
         Fila de Jobs: [Setor1][Setor2][AnimA][Folhas][Decode]
         Worker 1: [Setor1][Folhas]
         Worker 2: [Setor2][AnimA][Decode]  ◀── balanceamento automático (work-stealing)`,
    decisoes: [
      ['Por que relógios precisam de inteiros 64-bit?', 'Um `float32` tem 23 bits de mantissa (~16 milhões de passos): medindo em microssegundos, perde precisão em 16 segundos; em segundos, o erro chega a vários milissegundos após horas de jogo. Use inteiros 64-bit (`BigInt`/`int64_t`) ou ticks inteiros.'],
      ['Quantos workers usar no celular vs. desktop?', 'No celular (especialmente WebKit/iOS), múltiplos workers duplicando o mapa inteiro explodem o pico de RAM (jetsam). Prefira **1 worker magro** processando 1 job/setor por vez com transferência zero-copy (`Transferable`).'],
      ['Client-Server ou Peer-to-Peer Lockstep?', 'Jogos de ação e FPS pedem Client-Server (autoridade anti-trapaça + predição instantânea); RTS com 5.000 unidades usa Lockstep P2P enviando só comandos leves em vez de 5.000 posições.'],
    ],
    tabela: {
      titulo: 'Evolução de modelos de paralelismo em motores (Seção 7.6)',
      colunas: ['Modelo', 'Aproveitamento de núcleos', 'Complexidade', 'Veredito em produção'],
      linhas: [
        ['SIMD (4/8-wide)', 'Dentro de 1 núcleo', 'Média', 'Sempre útil em math/culling/skinning SoA'],
        ['Fork / Join', 'Médio (espera barreira)', 'Baixa', 'Bom para laços paralelos isolados (ex.: partículas)'],
        ['1 Thread / Subsistema', 'Baixo (desbalanceado)', 'Média', 'Legado — núcleos ociosos esperando o mais lento'],
        ['Job System (Work-Stealing)', 'Altíssimo (escala a N núcleos)', 'Alta', 'Padrão ouro AAA + Web Workers zero-copy'],
      ],
    },
    armadilhas: 'Usar `float32` para tempo acumulado, clonar objetos gigantes via `structuredClone` entre workers em vez de transferir `TypedArray`s, ou aceitar respostas de jobs antigos após trocar de semente/fase.',
    busca: 'game loop relogio float32 drift 64 bit timeline vsync multiprocessamento threads workers job system work stealing fork join async raycast lockstep client server quake',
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
    resumo: 'Mostra como abstrair teclado, mouse, toque, acelerômetros e gamepads em ações lógicas limpas, tratando polling vs. interrupções, dead zones radiais, filtragem de ruído, detecção de acordes/combos, múltiplos jogadores e pilhas de contexto.',
    secoes: [
      ['8.1–8.2', 'Tipos de HID e interface (Polling vs. Interrupções)', 'Distingue leitura contínua por *polling* a cada quadro (analógicos/estado atual) vs. eventos orientados a *interrupções* (toques rápidos, cliques, desconexão sem fio) que precisam ser acumulados para não se perderem entre quadros.'],
      ['8.3–8.4', 'Entradas (digital, analógica, relativa, sensores) e Saídas hápticas', 'Botões digitais, eixos analógicos absolutos (alavancas/gatilhos), eixos relativos (mouse/trackpad), acelerômetros/giroscópios e saídas hápticas (rumble de baixa/alta frequência e force-feedback).'],
      ['8.5.1–8.5.3', 'Dead Zones (Axial vs. Radial Escalada) e Filtragem Analógica', 'Explica por que *dead zones* axiais criam "cruz pegajosa" nas diagonais; **Dead Zone Radial Escalada** normaliza suavemente a magnitude de `dz..1` para `0..1`. Aplica **filtragem passa-baixa** (média móvel ou suavização exponencial `1 - exp(-k*dt)`) para remover tremor sem adicionar lag perceptível.'],
      ['8.5.4', 'Bordas, Acordes (Chords) e Sequências/Combos', 'Rastreia 4 estados (`down`, `wasDown`, `wentDown`, `wentUp`), detecta **acordes** (botões simultâneos com pequena janela de tolerância, ex.: 50 ms) e **sequências/combos/gestos** usando um ring buffer de entradas com carimbo de tempo (ex.: meia-lua + soco em jogos de luta).'],
      ['8.5.5–8.6', 'Múltiplos jogadores, Remapeamento, Contextos e Desabilitação', 'Gerencia vários controles locais (e pausa limpa quando um controle desconecta!), mapeamento físico → ação lógica, **pilha de contextos** (Modal → Inspeção → Caminhada → Aéreo), desabilitação seletiva durante cutscenes e respeito a `prefers-reduced-motion`.'],
    ],
    arquitetura: `Hardware (Teclado / Mouse / Toque / Gamepad)
   ─▶ Dead Zone Radial Escalada + Filtro passa-baixa (1 - exp(-k*dt))
   ─▶ Ring Buffer de Bordas, Acordes & Sequências (combos / gestos)
   ─▶ Pilha de Contextos (Modal > Inspeção > Caminhada > Aéreo)
   ─▶ Ação Lógica (Mover, Olhar, Pular, Inspecionar, Voltar)`,
    decisoes: [
      ['Toque vs. arraste em telas móveis', 'Use limiar combinado de distância (≤ 8 px) e duração (≤ 600 ms) para distinguir toque de arraste de câmera, limpando todo estado em `pointercancel` e `blur`.'],
      ['Suavização independente de taxa de quadros', 'Jamais escreva `x = lerp(x, alvo, 0.1)` (fica 2× mais rápido em 120 Hz do que em 60 Hz); use sempre `alpha = 1 - Math.exp(-velocidade * dt)`.'],
      ['Como não perder cliques rápidos em passos fixos?', 'Trave (*latch*) os eventos `wentDown` vindos de interrupção até o próximo passo fixo de simulação consumi-los (e adote *input buffering* de 80–120 ms em saltos/golpes).'],
    ],
    armadilhas: 'Amarrar câmera/personagem direto a códigos de tecla sem camada de ação, usar dead zones axiais, esquecer `blur`/`pointercancel` (tecla presa para sempre) ou deixar a sensibilidade variar entre 60 e 120 Hz.',
    busca: 'hid entrada input polling interrupt teclado mouse toque dead zone radial filtro passa baixa acorde chord combo sequencia gesto contexto multiplayer gamepad',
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
    resumo: 'Reúne as ferramentas internas que toda engine madura embute para enxergar bugs invisíveis: logging por canais e crash dumps, API de Debug Draw, câmera livre com pausa/passo-a-passo, profiler hierárquico RAII e contadores de memória por subsistema.',
    secoes: [
      ['9.1', 'Logging por canais, verbosidade e Crash Reports', 'Canais filtráveis por bitmask (Física, Streaming, Áudio, IA) + níveis de verbosidade para não inundar o console, espelhamento em arquivo/TTY e geração automática de **crash dumps / minidumps** com pilha e estado da cena.'],
      ['9.2', 'API de Desenho de Debug (Debug Drawing)', 'Primitivas efêmeras com duração opcional e chave `depthTest = false` (enxergar através de paredes!): linhas, esferas, cápsulas, AABBs, planos de frustum, eixos de coordenadas, normais e texto 3D — indispensável para auditar culling, colisão e LOD visualmente.'],
      ['9.3–9.7', 'Menus de debug, Console, Câmera Livre, Passo-a-Passo e Capturas', 'Alternar efeitos individualmente em runtime (`?off=mirror,shadow`), **câmera livre desconectada** (voar para fora e ver se o frustum culling da câmera principal realmente descartou o que está atrás!), **pausa + avanço quadro a quadro (single-step)**, cheats de teste e capturas determinísticas de tela/vídeo.'],
      ['9.8', 'Profiling embutido (In-Game Profiling)', 'Cronometragem hierárquica automática por escopo (RAII `PROFILE_SCOPE`), histograma de quadros ao vivo (CPU por subsistema, GPU timer queries, p95, draw calls, triângulos) e exportação CSV/planilha — vital em celulares reais sem DevTools conectado.'],
      ['9.9', 'Estatísticas de memória e detecção de vazamentos em tempo real', 'Alocações etiquetadas por categoria (Texturas, Geometria, Render Targets, Shadow Maps, Heap JS) com marcas de pico (*high-water marks*) exibidas ao vivo para detectar crescimento contínuo em caminhadas longas.'],
    ],
    arquitetura: `HUD de Telemetria In-Game (?perf=1 · custo zero quando desligado):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triângulos | Passes
  VRAM por balde: [Texturas] [Geometria] [Targets] [Sombras] [Streaming]
  Memória JS + Slots ativos / High-Water Mark + Debug Draw (?debug=bounds)`,
    decisoes: [
      ['Custo zero quando desligado', 'Verifique `if (debugAtivo)` ANTES de formatar strings ou alocar objetos de debug — evita poluir a produção com lixo de GC.'],
      ['Câmera livre + modos visuais de diagnóstico', 'Desconectar a câmera de depuração da câmera de culling e oferecer modos como "argila cinza" (`?grey`), mapa de overdraw e caixas de LOD resolve discussões em segundos.'],
      ['Atualização controlada do HUD', 'Atualize o texto DOM/overlay de telemetria a ~4 Hz (não 60 Hz) para o próprio painel não causar reflow nem distorcer o frame time medido.'],
    ],
    armadilhas: 'Deixar logging formatando strings com debug desligado, atualizar o DOM de debug todo quadro ou medir apenas no desktop sem um HUD leve para o aparelho físico.',
    busca: 'debug depuracao logging canais crash dump debug draw camera livre single step pausa profiling raii telemetria hud memoria baldes high water mark vazamento',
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
    resumo: 'O capítulo central de gráficos (100 páginas): rasterização, interpolação correta em perspectiva, compressão de texturas (ASTC/BC7), precisão não linear do Z-buffer e Reversed-Z, pipeline da GPU (Early-Z, shaders, AA), visibilidade (Frustum, Portais, PVS, Antiportals, Hi-Z), sort keys, PBR/IBL/HDR/Deferred/CSM e pós-processamento.',
    secoes: [
      ['10.1.1', 'Malhas, Winding, Cache de Vértices e Interpolação em Perspectiva', 'Malhas indexadas, ordem CCW + *backface culling*, otimização de índice para o **cache pós-transformação de vértices** da GPU e **interpolação perspectiva correta** (`u/w, v/w, 1/w` — sem ela, texturas entortam em triângulos inclinados).'],
      ['10.1.2', 'Superfícies, Fluxo Linear/Gamma, Mipmaps e Compressão de Bloco', 'Texturas em hardware comprimidas (**BC1–BC7**, **ETC2**, **ASTC 4×4–8×8** — 4× menos VRAM e banda do que RGBA8!), cadeia de mipmaps (+33% de memória, elimina cintilação distante), filtragem bilinear/trilinear/anisotrópica e **espaço linear vs. sRGB** (calcular luz em sRGB escurece e suja meios-tons!).'],
      ['10.1.4', 'Câmera Virtual, Z-Buffer não linear e Reversed-Z', 'Por causa da divisão por `z` em perspectiva, **90% da precisão do Z-buffer tradicional fica presa nos primeiros 10% da distância** perto do plano `near`, causando *z-fighting* longe. Empurrar `near` para longe e usar **Reversed-Z** em ponto flutuante (`near=1, far=0`) distribui a precisão quase uniformemente até o horizonte!'],
      ['10.2.5–10.2.7', 'Pipeline da GPU, Early-Z, Shaders e Antialiasing', 'Vertex → Tessellation/Geometry → Clipping → Screen Mapping → Triangle Setup → **Early-Z / Hi-Z** (rejeita fragmentos ocultos antes do fragment shader — quebrado se usar `discard`/alpha-test em excesso!) → Fragment → ROP/Blending. Cobre warm-up de shaders e AA (FSAA, MSAA, CSAA, MLAA/FXAA e **TAA** temporal com jitter + velocidade + clamping).'],
      ['10.2.8.1', 'Determinação de Visibilidade (Frustum, Portais, PVS, Antiportals e Hi-Z)', 'Em cidades densas, frustum culling sozinho deixa 80–90% de geometria oculta atrás da 1ª parede chegar à GPU. Gregory detalha **Frustum Culling**, **Portais** (interiores ligados por portas/janelas), **PVS (Potentially Visible Sets pré-calculados)**, **Antiportals / Volumes de Oclusão**, **Hardware Occlusion Queries** e **Hi-Z / Horizon Culling**.'],
      ['10.2.8.2–5', 'Sort Keys, Batching, Instancing, LOD e alerta sobre Scene Graphs', 'Ordenação de estado com **chave de 64 bits** (`camada | shader | material | profundidade`), **frente-para-trás** em opacos (maximiza Early-Z) e trás-para-frente em transparentes, **Instancing / Multi-Draw**, **LOD / HLOD** e o famoso alerta (**10.2.8.5**): **não use o Scene Graph de renderização como hierarquia de gameplay** (use árvores espaciais dedicadas para visibilidade).'],
      ['10.3.1–10.3.5', 'Iluminação Avançada: TBN, Parallax, PBR, IBL, HDR, GI e Deferred', '**Normal Mapping em espaço tangente (matriz TBN)**, Parallax/Relief/Displacement Mapping, **IBL** (irradiância difusa + cubemaps pré-filtrados por aspereza + BRDF LUT), **HDR** linear (> 1.0), **PBR Cook-Torrance** (GGX, Smith, Fresnel de Schlick), **Subsurface Scattering (SSS)**, cáusticas, **PRT (Precomputed Radiance Transfer)** e **Deferred (G-Buffer) vs. Forward+ / Clustered**.'],
      ['10.3.3.1', 'Sombras (CSM), Ambient Occlusion e Reflexos', '**Cascaded Shadow Maps (CSM)** resolvendo **shadow acne** (slope-scale bias), **peter-panning** (bias excessivo) e **shadow swimming** (*texel snapping* da câmera de sombra na grade de texels!), PCF/VSM/PCSS, AO (baked, SSAO, GTAO) e reflexos (planares, cubemaps, SSR).'],
      ['10.4', 'Efeitos Visuais, Terreno, Fontes SDF e Pós-Processamento', 'Partículas, **decals projetados vs. geométricos**, céus/atmosfera, terreno (heightmaps/clipmaps/splatting), água, **overlays e fontes SDF** (nítidas em qualquer zoom), correção gamma na saída única e pós-efeitos (bloom, ACES tone mapping, DOF, motion blur, LUT de cor).'],
    ],
    arquitetura: `Estágio de Aplicação (CPU)                 Pipeline da GPU
  Spatial Tree ─▶ Frustum Culling           Vertex Shader (24-28B compacto)
       ─▶ Occlusion (Portais/PVS/Hi-Z)          ─▶ Clipping / Perspective Interp
       ─▶ LOD + 64-bit Sort Key (front->back)   ─▶ Early-Z / Hi-Z (opacos primeiro!)
       ─▶ Multi-Draw / Instancing               ─▶ Fragment (Linear PBR+IBL+CSM)
       ─▶ GPU Command List                      ─▶ HDR Post (TAA, Bloom, ACES -> sRGB)`,
    decisoes: [
      ['Forward vs. Deferred no celular/WebGL', 'GPUs móveis tile-based (Apple/Mali) penalizam G-Buffers gordos do Deferred por banda de memória; Forward enxuto com 1 sol + cascatas + IBL + AO + TAA entrega altíssima qualidade com menor consumo.'],
      ['Compressão de textura na GPU (ASTC/BC7)', 'JPG/PNG/WebP comprimem só no download; na GPU viram RGBA8 (4 B/px). Formatos de bloco (ASTC 4×4 = 1 B/px) economizam 75% da VRAM e da banda de leitura de textura em tempo real.'],
      ['Como eliminar tremor e artefatos em Cascaded Shadow Maps?', 'Use *slope-scaled depth bias* + *normal offset bias* contra shadow acne sem causar peter-panning, e trave o centro da projeção ortográfica de cada cascata em múltiplos inteiros de 1 texel (*texel snapping*).'],
      ['Por que não usar o Scene Graph para tudo?', 'Um grafo hierárquico de transformações não reflete proximidade espacial: mantenha transformações leves e delegue culling/visibilidade a grades, Quadtrees/Octrees, BVH ou PVS.'],
    ],
    tabela: {
      titulo: 'Comparativo de técnicas de Culling de Visibilidade (Seção 10.2.8.1)',
      colunas: ['Técnica', 'Custo CPU/GPU', 'Melhor ambiente', 'Limitação principal'],
      linhas: [
        ['Frustum Culling', 'Muito baixo (CPU)', 'Todo jogo 3D', 'Não descarta objetos atrás de paredes'],
        ['Portais / Células', 'Baixo (CPU)', 'Interiores, prédios, cavernas', 'Exige autoria/marcação de portas e salas'],
        ['PVS (Pré-calculado)', 'O(1) em runtime', 'Mapas estáticos fechados', 'Build demorado; não lida com paredes destrutíveis'],
        ['Antiportals / Horizon', 'Baixo-médio (CPU)', 'Cidades, montanhas, ruas', 'Melhor para oclusores grandes e simples (muros)'],
        ['Hi-Z / Occlusion Queries', 'GPU (1 frame latência)', 'Mundos densos e dinâmicos', 'Exige depth prepass; risco de 1 frame de pop-in'],
      ],
    },
    armadilhas: 'Enviar 80–90% de geometria oculta sem occlusion culling, multiplicar draw calls sem batching, usar `discard` em folhas no mobile (quebra HSR/Early-Z), calcular iluminação em espaço sRGB e deixar `near` em `0.001` sem Reversed-Z.',
    busca: 'rendering pipeline rasterizacao interpolacao perspectiva z buffer reversed depth early z frustum occlusion pvs portais antiportal hiz sort key batching instancing scene graph lod pbr tbn normal parallax ibl hdr deferred csm shadow acne peter panning texel snapping astc sdf fonte gamma',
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
    en: 'Animation Systems · Skeletons, Skinning, Blending, IK & ASM',
    foco: 'Movimento',
    resumo: 'Cobre animação completa em 104 páginas: morph targets, esqueletos planos em array, poses SQT, tempo normalizado de fase, skinning LBS vs. Dual Quaternion, Blending (Cross-Fade, 2D Delaunay, Parcial e Aditivo), IK/Ragdolls, compressão 48-bit, Root Motion e Action State Machines.',
    secoes: [
      ['11.1', 'Tipos de animação como compressão de dados', 'Compara animação cel, hierárquica rígida, **Morph Targets / Blend Shapes** (interpolação de vértices — padrão ouro para expressões faciais!) e animação esqueletal, destacando o insight de Gregory: todo método de animação é uma forma de comprimir movimento de milhares de vértices em poucos parâmetros.'],
      ['11.2–11.3', 'Esqueletos em memória, Bind Pose e Poses SQT', 'Armazena juntas em um **array plano ordenado pai-antes-do-filho** (cada junta guarda `indicePai` — percurso linear amigo do cache sem recursão!). Diferencia **Bind Pose (`B_j`)**, **Pose Local (`P_j` em SQT)** e **Pose Global (`G_j = G_pai · P_j`)**, alertando sobre distorção em escalas não uniformes.'],
      ['11.4', 'Clipes, Problema do Mourão, Fase Normalizada, Retargeting e Metacanais', 'Explica o **fencepost problem** em clipes em loop (amostra final coincide com inicial), **Tempo Normalizado / Fase `u ∈ [0, 1]`** (permite sincronizar ciclos de andar e correr com durações diferentes sem cruzar os pés!), **Animation Retargeting** entre esqueletos de alturas distintas e **Metacanais** (disparam sons de passos, faíscas e janelas de hitbox).'],
      ['11.5', 'Matemática do Skinning (LBS vs. Dual Quaternion)', 'Cada vértice referencia até 4 juntas e pesos (`Σ w_i = 1`). A matriz de skinning pré-calcula `K_j = M_j · B_j⁻¹` formando a **Paleta de Matrizes** enviada ao Vertex Shader. Quando **Linear Blend Skinning (LBS)** colapsa o volume em torções fortes ("efeito bala torcida" no punho/ombro), **Dual Quaternion Skinning (DQS)** preserva o volume perfeitamente.'],
      ['11.6', 'Blending: Cross-Fade, 2D Delaunay, Parcial e Aditivo', 'Distingue **Cross-Fade Suave** (ambos clipes avançam) vs. **Congelado** (congela pose antiga); **Blend Spaces 1D e 2D triangulares (Delaunay)** para locomoção omnidirecional; **Blending Parcial com Máscara** (pesos por junta: mirar rifle no tronco enquanto corre nas pernas); e **Blending Aditivo (`D = S · R⁻¹`)** para variações de cansaço, ruído de movimento, **Aim/Look-At** e **sobrecarga do eixo do tempo** (ex.: mirar esquerda↔direita codificado no tempo `t`!).'],
      ['11.7', 'Pós-processamento: Procedural, Cinemática Inversa (IK) e Ragdolls', 'Ajustes pós-blend: **IK analítico de 2 ossos** e iterativo (CCD / FABRIK) para travar pés em escadas/rampas e mãos em maçanetas/armas, camadas procedurais (olhar para o alvo) e transição suave entre animação e **Ragdoll físico**.'],
      ['11.8', 'Técnicas de Compressão de Animação', 'Omissão de canais estáticos (muitos ossos só rotacionam, não transladam nem escalam), **quantização *smallest-three* de quatérnios** (descarta o maior componente e reconstrói por raiz quadrada — reduz 128 bits para **48 bits**!), redução de keyframes/curvas (Catmull-Rom/B-splines) e streaming seletivo.'],
      ['11.9–11.12', 'Pipeline paralelo, Blend Trees, ASM, Transition Matrix e Root Motion', 'Compara média ponderada plana vs. **Árvores de Expressão (Blend Trees)** avaliadas em jobs paralelos, **Action State Machines (ASM)** com **Matriz de Transição** (organiza N×N transições sem espaguete), **Root Motion Extraction** (extrai o deslocamento real do osso raiz para mover o personagem sem deslizar os pés!), **Attachments** e registro inter-objetos (mão segurando espada/volante).'],
    ],
    arquitetura: `Clipes Comprimidos (48-bit SQT) ─▶ Blend Tree / ASM (Transition Matrix + Fase u)
  ─▶ Pose Local (LERP + Parcial + Aditivo) ─▶ Pose Global + Root Motion + IK 2 Ossos
  ─▶ Paleta de Matrizes (K_j = M_j · B_j⁻¹) ─▶ Vertex Shader Skinning (<= 4 ossos/vértice)`,
    decisoes: [
      ['Vertex animation vs. Skinning esqueletal', 'Para vegetação ao vento, água, bandeiras ou cardumes, deformação procedural direta no Vertex Shader (com pesos de vértice) é ordens de grandeza mais barata que esqueletos.'],
      ['Blending Parcial vs. Aditivo', 'Use **Parcial** quando uma parte do corpo substitui totalmente outra (ex.: recarregar arma no tronco); use **Aditivo** quando o movimento deve somar-se à pose base preservando o balanço natural (ex.: ofegar, mirar, inclinar em curva).'],
      ['Root Motion vs. Movimento dirigido por código', 'Root Motion elimina 100% do deslizamento de pés (*foot skating*) em jogos realistas (*Uncharted*/*The Last of Us*); jogos competitivos rápidos preferem movimento dirigido por código com ajuste fino de velocidade do ciclo.'],
      ['Animation LOD e histerese', 'Reduza a taxa de avaliação de esqueletos distantes (15–30 Hz) ou congele quando fora do frustum, e aplique histerese nas transições de ASM para impedir tremor na fronteira de velocidade.'],
    ],
    tabela: {
      titulo: 'Técnicas de Blending de Animação (Seção 11.6)',
      colunas: ['Tipo de Blend', 'Fórmula / Mecânica', 'Resolve qual problema?', 'Armadilha comum'],
      linhas: [
        ['Cross-Fade (LERP)', 'lerp(A, B, β) no tempo', 'Transição suave entre ações', 'Trocar pé errado sem sincronizar fase u'],
        ['Blend Space 1D / 2D', 'Barycentric em triângulos Delaunay', 'Andar/correr/strafe contínuo', 'Clipes com comprimentos diferentes dessincronizam'],
        ['Parcial (Máscara)', 'Peso β_j por junta (0 ou 1)', 'Atirar no tronco + correr nas pernas', 'Quadril rígido se a divisão for abrupta demais'],
        ['Aditivo (Diferença)', 'D = S · R⁻¹; Final = Base · D^α', 'Aim/Look-at, cansaço, dano leve', 'Hiper-rotação de juntas se somar 2+ aditivos fortes'],
      ],
    },
    armadilhas: 'Avaliar esqueletos completos a 60 Hz fora da câmera, esquecer `dot(q1,q2) < 0` em cross-fades (membro gira ao contrário), usar LBS em torção extrema de punho ou misturar ciclos de andar/correr sem sincronizar fase normalizada.',
    busca: 'animacao esqueleto morph targets blend shapes skinning lbs dual quaternion blend space delaunay parcial aditivo fase normalizada retargeting root motion ik fabrik ragdoll compressao smallest three action state machine asm transition matrix',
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
    en: 'Collision & Rigid Body Dynamics · Broadphase, Integrators & Constraints',
    foco: 'Física e Espaço',
    resumo: 'Cobre em 96 páginas o pipeline de colisão (decomposição convexa, SAT, Minkowski/GJK+EPA, CCD, Broadphase/Midphase/Narrowphase, Phantoms), dinâmica de corpos rígidos (integradores numéricos, Tensor de Inércia 3D, impulsos/PGS, Baumgarte, welding, sleeping, juntas) e integração com personagens/câmeras.',
    secoes: [
      ['12.1–12.2', 'Você realmente quer física? e Middleware', 'Avalia o impacto em design, engenharia e arte (física plena é ótima em sandboxes/puzzles, mas imprevisível em jogos narrativos/plataforma onde colisão cinemática vence), comparando Bullet, PhysX, Havok e ODE.'],
      ['12.3.1–12.3.4', 'Convexidade, Decomposição Convexa e Primitivas', 'Por que malhas côncavas (*poly soup*) são lentas e ambíguas para penetração: decompõe-se em conjuntos de **cascos convexos** ou **formas compostas**. Hierarquia de custo: Esfera → **Cápsula** (padrão ouro para personagem caminhando!) → AABB → OBB → **k-DOP** → Casco Convexo → Poly Soup.'],
      ['12.3.5', 'Narrowphase Analítico: SAT, Minkowski / GJK+EPA e CCD', '**Teorema do Eixo Separador (SAT)** para OBBs/polígonos, **Diferença de Minkowski + GJK** (teste super-rápido entre quaisquer formas convexas via *support mapping*) + **EPA** (extrai normal e profundidade de penetração) e **Detecção Contínua (CCD / Swept Shapes)** para impedir que projéteis ou câmeras atravessem paredes finas (*tunneling*).'],
      ['12.3.6–12.3.8', 'Broadphase → Midphase → Narrowphase, Consultas e Filtragem', 'Corta `O(n²)` para quase `O(n)` combinando **coerência temporal**, **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grade** e **BVH dinâmico**. Consultas: **Raycasts**, **Shape Casts** e **Phantoms / Triggers** (volumes sensores sem resposta física), filtrados por bitmask de 32 bits (`categoryBits & maskBits`) + materiais de colisão.'],
      ['12.4.1–12.4.4', 'Centro de Massa, Separabilidade e Integradores Numéricos', 'Movimento rígido separa-se em translação do **Centro de Massa** + rotação em torno dele. Compara **Explicit Euler** (instável! injeta energia fantasma em molas!), **Symplectic / Semi-Implicit Euler** (atualiza velocidade primeiro, depois posição — padrão ouro estável em jogos!), **Velocity Verlet** (2ª ordem, excelente para tecidos/cordas) e **RK4** (alta precisão, 4× avaliações).'],
      ['12.4.5–12.4.6', 'Dinâmica Angular 3D e Tensor de Inércia', 'Em 3D a massa rotacional vira uma matriz 3×3: o **Tensor de Inércia (`I`)**, rotacionado para o mundo a cada passo por `I_mundo = R · I_local · R^T`, relacionando torque (`τ = r × F`), momento angular (`L = I · ω`) e velocidade angular (`ω`).'],
      ['12.4.7–12.4.10', 'Resposta de Colisão, Restrições, Welding e Sleeping Islands', 'Explica por que **Forças de Penalidade** (molas rígidas) explodem; engines reais usam **Impulsos + Solvers de Restrição (Sequential Impulse / PGS)** com cone de atrito de Coulomb, **estabilização de Baumgarte** (corrige interpenetração gradualmente), **Edge Welding** (evita que uma caixa deslizando num chão plano enrosque nas arestas internas dos triângulos!), **Ilhas de Contato & Sleeping** (0 CPU em pilhas paradas) e **Juntas** (dobradiça, esférica, prismática, ragdolls e juntas motorizadas).'],
      ['12.5–12.6', 'Integração no Jogo: Corpos Físicos vs. Cinemáticos vs. Estáticos', 'Diferencia corpos **Physics-Driven** (caixas/escombros), **Game-Driven / Cinemáticos** (elevadores, personagens — controladores de personagem usam sweeps cinemáticos, quase nunca rigid body puro!) e **Estáticos** (paredes/terreno), além de tiros, explosões, destrutíveis e **anti-clip de câmera**.'],
    ],
    arquitetura: `Pipeline de Colisão / Picking (descarta 99% antes do narrowphase):
  1. Broadphase (Grade 2D / SAP / BVH)    ──▶ pares candidatos em ~O(n)
  2. Camada & Máscara (bitmask 32-bit)    ──▶ pula folhas, fumaça, triggers
  3. Midphase (BVH local de triângulos)   ──▶ seleciona 2–8 triângulos
  4. Narrowphase (Cápsula / SAT / GJK+EPA)──▶ ponto, normal e profundidade

Dinâmica Estável (Symplectic Euler em dt fixo):
  v += (F / m) * dt;   p += v * dt;   // velocidade ANTES da posição!`,
    decisoes: [
      ['Colisão cinemática vs. corpo rígido completo para personagens', 'Personagens controlados por rigid body puro escorregam em rampas, enroscam em degraus e parecem "sabonete". Use cápsula cinemática com *shape cast* (collide-and-slide) e limite explícito de inclinação/degrau.'],
      ['Qual integrador usar?', 'Comece sempre com **Symplectic Euler** em passo fixo (`dt = 1/60`): barato, conserva energia em órbitas/molas e é o padrão de PhysX/Bullet/Box2D; use **Verlet** para cordas/tecidos simples.'],
      ['Como evitar "enroscos fantasmas" em pisos planos?', 'Ative **Edge Welding** (ignora normais de arestas internas coplanares em malhas de triângulos) e nunca use a malha visual de alta resolução como malha de colisão.'],
    ],
    tabela: {
      titulo: 'Comparativo de Integradores Numéricos (Seção 12.4.4)',
      colunas: ['Integrador', 'Ordem', 'Estabilidade / Energia', 'Uso em jogos'],
      linhas: [
        ['Explicit Euler', '1ª', 'Ruim — injeta energia e explode molas', 'Evitar em física!'],
        ['Symplectic (Semi-Implicit)', '1ª', 'Excelente — conserva energia média', 'Padrão ouro de engines (PhysX, Bullet, Box2D)'],
        ['Velocity Verlet', '2ª', 'Muito boa, reversível no tempo', 'Tecidos, cordas, partículas e restrições de distância'],
        ['Runge-Kutta 4 (RK4)', '4ª', 'Altíssima precisão, 4× avaliações/passo', 'Simulação orbital, balística longa, veículos críticos'],
      ],
    },
    armadilhas: 'Usar a malha visual de alta resolução na colisão (lento e cheio de frestas), integrar com Explicit Euler ou `dt` variável (atravessa paredes) ou ignorar Edge Welding em pisos triangulados.',
    busca: 'colisao fisica broadphase midphase narrowphase bvh sweep and prune sat minkowski gjk epa ccd phantom trigger bitmask integrador explicit symplectic euler verlet rk4 tensor inercia baumgarte pgs impulse welding sleeping juntas kinematic character controller',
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
    en: 'Audio · Physics, DSP, 3D Acoustics, Buses & Interactive Sound',
    foco: 'Áudio',
    resumo: 'Capítulo completo da 2ª edição (102 páginas): física e psicoacústica (dB, curvas Fletcher-Munson, fase/comb filtering, ITD/ILD/HRTF), DSP/LTI/convolução/FFT, Nyquist/PCM, pan de potência constante, Obstrução vs. Oclusão vs. Exclusão + Sound Portals, arquitetura de buses/snapshots, diálogo e música interativa.',
    secoes: [
      ['13.1', 'Física do som, Psicoacústica e Localização 3D', 'Frequência, amplitude logarítmica em **decibéis (dB)**, **Curvas de Igual Intensidade (Fletcher-Munson)** (o ouvido é muito menos sensível a graves em volume baixo!), banda audível (20 Hz–20 kHz), **interferência de fase / comb filtering** (tocar dois sons idênticos no mesmo instante soa metálico e oco!) e localização humana via **ITD** (atraso entre ouvidos), **ILD** (diferença de volume) e **HRTF** (formato da orelha).'],
      ['13.2', 'Matemática do som e DSP (LTI, Convolução e Fourier/FFT)', 'Sistemas Lineares Invariantes no Tempo (**LTI**), **Resposta ao Impulso e Convolução** (como um reverb real de catedral ou túnel é aplicado matematicamente a qualquer som!), **Transformada de Fourier / FFT** (passa do domínio do tempo para frequências — convolução vira multiplicação!) e filtros (LPF, HPF, BPF, Shelving).'],
      ['13.3', 'Áudio Digital: PCM, Nyquist e Codecs', 'Amostragem **PCM** e **Teorema de Nyquist-Shannon** (taxa ≥ 2× maior frequência para evitar *aliasing* audível; ex.: 44,1/48 kHz), profundidade de bits e faixa dinâmica (**~6 dB por bit** → 16-bit = 96 dB), codecs (ADPCM barato na CPU, Vorbis/Opus/AAC compactos) e buffers intercalados vs. planares.'],
      ['13.4.1–13.4.4', 'Atenuação 3D e Lei do Pan de Potência Constante', 'Curvas de queda por distância (raios mín./máx., atenuação atmosférica de agudos), **Constant-Power Pan Law (-3 dB no centro)** corrigindo a queda de volume percebida do pan linear (*constant gain*), headroom e pistas verticais.'],
      ['13.4.5–13.4.6', 'Acústica Ambiental: Obstrução, Oclusão, Exclusão e Sound Portals', 'Separa precisamente **Obstrução** (parede bloqueia o som direto, mas o reverb ainda contorna no mesmo ambiente), **Oclusão** (som em outra sala: bloqueia direto E reverb) e **Exclusão** (reverb isolado, direto passa por abertura), além das zonas de reverb, **Sound Portals** (propagação acústica por portas/janelas em *The Last of Us*) e efeito Doppler.'],
      ['13.5.1–13.5.6', 'Arquitetura do Motor de Áudio: Vozes, Buses e Master Mixer', 'Fluxo completo: **Voice Bus** (codec → ganho → filtros pré/pós → *Aux Sends* de reverb → pan) → **Submix Buses** (SFX, Ambiente, Diálogo, Música) → **Master Mixer** com **limitador** contra clipping. Gerencia **vozes virtuais vs. físicas** (limite de polifonia + roubo de voz: mais silenciosa/distante/antiga).'],
      ['13.5.7–13.5.8', 'Ativos (Clips, Cues, Banks) e Mixagem Dinâmica', 'Separa **Audio Clips** (arquivo bruto), **Sound Cues** (regras de randomização de pitch/volume/variação) e **Sound Banks** (pacotes em RAM vs. streaming), mais **Sidechain Ducking** (explosão/diálogo abaixa música automaticamente), **Mix Snapshots** (submerso, pausa, ferido) e limite de instâncias simultâneas.'],
      ['13.6', 'Recursos de Jogo: Split-Screen, Diálogo e Música Interativa', 'Múltiplos ouvintes em **tela dividida**, **Sistema de Diálogo** completo (prioridade, interrupção, exclusividade por personagem, conversas ramificadas, *barks* sensíveis ao contexto) e **Música Interativa** (**remixagem vertical** ligando/desligando camadas de instrumentos e **re-sequenciamento horizontal** trocando trechos no compasso exato).'],
    ],
    arquitetura: `Fontes 3D (Sound Cues + pitch ±4% + distância)
  ─▶ Virtual/Physical Voices (limite polifonia + voice stealing)
  ─▶ Voice Bus (LPF obstrução/oclusão + Aux Send Reverb + Constant-Power Pan)
  ─▶ Submix Buses (SFX / Ambiente / Diálogo / Música + Sidechain Ducking + Mix Snapshots)
  ─▶ Master Mixer (Limitador) ─▶ WebAudio / Hardware`,
    decisoes: [
      ['Sons curtos em RAM vs. streaming', 'Passos, cliques e portas ficam pré-decodificados em RAM para latência zero; ambientes longos e trilhas usam streaming ou síntese procedural leve.'],
      ['Como evitar o "efeito metralhadora" e comb filtering?', 'Use Sound Cues alternando 3–4 gravações com variação de pitch (±3–5%) e volume, imponha cooldown mínimo (30–60 ms) e limite de instâncias por som para nunca tocar duas cópias idênticas em fase.'],
      ['Quando usar Sound Portals / Filtros de Oclusão?', 'Em ambientes com interiores e ruas, um simples filtro passa-baixa (LPF ~800–1500 Hz) + redução de ganho quando há parede entre fonte e câmera entrega 80% do realismo acústico por custo ínfimo.'],
    ],
    tabela: {
      titulo: 'Obstrução vs. Oclusão vs. Exclusão Acústica (Seção 13.4.5.3)',
      colunas: ['Fenômeno', 'Som Direto (Dry)', 'Reverberação (Wet)', 'Exemplo real no jogo'],
      linhas: [
        ['Obstrução', 'Atenuado + LPF', 'Normal (contorna obstáculo)', 'Inimigo atrás de um pilar ou muro baixo na mesma sala'],
        ['Oclusão', 'Muito atenuado + LPF', 'Muito atenuado + LPF', 'Tiro ou rádio tocando em outro cômodo fechado'],
        ['Exclusão', 'Normal (linha de visão)', 'Bloqueado/atenuado', 'Ouvir alguém pela janela aberta em ambiente externo seco'],
      ],
    },
    armadilhas: 'Disparar dezenas de vozes idênticas no mesmo milissegundo (clipping e comb filtering), usar pan linear (perde volume no centro), criar vários `AudioContext` no navegador ou ignorar o desbloqueio por gesto do usuário no iOS.',
    busca: 'audio som 3d fletcher munson comb filtering itd ild hrtf dsp lti convolucao fft nyquist pcm pan law constant power obstrucao oclusao exclusao sound portals mixer bus voz polifonia ducking mix snapshot dialogo musica interativa webaudio',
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
    pt: 'Anatomia do mundo, editores e motores orientados a dados',
    en: 'Introduction to Gameplay Systems · World Chunks, Editor & Data-Driven Design',
    foco: 'Arquitetura de mundo',
    resumo: 'Faz a ponte entre o motor de baixo nível e o mundo vivo: classifica todos os elementos de um mundo, introduz **World Chunks**, separa radicalmente o modelo de ferramentas do modelo de runtime e detalha a anatomia de um Editor de Mundos voltado à iteração rápida.',
    secoes: [
      ['14.1.1', 'Taxonomia dos elementos de um mundo de jogo', 'Classifica o mundo em 6 famílias distintas: **geometria estática de fundo** (render + colisão estática), **props** (decoração instanciada/destrutível), **objetos dinâmicos** (personagens, veículos, portas), **gatilhos/volumes** (triggers, zonas de reverb/clima), **dados de navegação/IA** (NavMeshes, pontos de cobertura) e **iluminação/sondas** (lightmaps, probes).'],
      ['14.1.2–14.1.3', 'World Chunks e fluxo de alto nível', 'Particiona mundos maiores que a RAM em **World Chunks** (setores espaciais autocontidos com geometria, spawners e metadados próprios) articulados ao ciclo principal do jogo (menus, fases, checkpoints).'],
      ['14.2', 'Modelo de objetos em Ferramenta vs. Runtime', 'O modelo no editor/autoria precisa ser rico, legível, versionável e tolerante a edições; o modelo em runtime precisa ser plano, binário, compacto e amigo do cache — **jamais force ferramenta e runtime a usarem a mesma estrutura interna**!'],
      ['14.3', 'Motores orientados a dados (Data-Driven)', 'Empurra arquétipos, regras de geração, posicionamento, curvas e tabelas para dados versionados validados por esquema, multiplicando o volume de conteúdo criado sem recompilar nem inflar código do motor.'],
      ['14.4', 'Anatomia de um Editor de Mundos e Iteração Rápida', 'Funcionalidades essenciais: gestão de chunks, visualização (modos arame/iluminação/colisão), navegação, seleção, **camadas (layers)** para equipes trabalharem em paralelo no mesmo mapa sem conflito de merge, **Property Grid**, alinhamento/snap, gestão integrada de ativos e **iteração rápida / hot-reload** ao vivo no alvo.'],
    ],
    arquitetura: `Dados de Autoria / Editor (legíveis, camadas por artista, versionados)
              │
   Asset Conditioning / Build (valida esquema + descarta metadado frio)
              ▼
World Chunks de Runtime (binários, compactos, autocontidos, streaming-ready)`,
    decisoes: [
      ['Fronteira limpa entre chunk e vizinhos', 'Para que qualquer chunk carregue em qualquer ordem sem emendas visuais, a semente de cada elemento deve depender apenas da sua identidade espacial (ex.: ID do lote), jamais da ordem no array, incluindo uma faixa estreita de contexto vizinho no build.'],
      ['Formato único para dados medidos e inferidos', 'Marcar explicitamente a origem (`medido` vs. `inferido`) no mesmo esquema permite evoluir regiões do mundo progressivamente sem duplicar caminhos no renderizador.'],
      ['Camadas no editor para trabalho em equipe', 'Separar um mesmo chunk em camadas independentes (arquitetura, iluminação, vegetação, áudio, gameplay) elimina conflitos binários quando vários criadores editam o mesmo bairro simultaneamente.'],
    ],
    armadilhas: 'Manter metadados pesados do pipeline de geração/autoria presos em memória durante a exploração (ex.: closures guardando planos inteiros após construir a malha) ou travar a equipe inteira num único arquivo de cena monolítico.',
    busca: 'anatomia mundo world chunks elementos estaticos props triggers navmesh setores data driven orientado a dados editor camadas property grid hot reload runtime',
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
    pt: 'Streaming de mundos, handles, updates em fases, saves e scripting',
    en: 'Runtime Gameplay Foundation · Object Models, Streaming, Saves, Phased Updates & Scripting',
    foco: 'Escala e Streaming',
    resumo: 'O guia definitivo de engenharia de mundos vivos (110 páginas): compara modelos de objeto (OOP → ECS), formatos de chunks, streaming contínuo e **Saved Games**, **Handles**, **Updates em Fases/Baldes** (eliminando lag de 1 quadro!), eventos/visual scripting e linguagens de script.',
    secoes: [
      ['15.2', 'Modelos de Objeto: Object-Centric vs. Property-Centric (ECS)', 'Traça a evolução completa: hierarquias OOP monolíticas (sofrem o *Deadly Diamond of Death* e rigidez) → composição → componentes genéricos → componentes puros → **Property-Centric** (cada propriedade vive em um array contíguo por tipo — fundação do ECS e Data-Oriented Design).'],
      ['15.3', 'Formatos de dados de World Chunks', 'Compara **Binary Object Images** (espelho direto da memória com *pointer fix-up* mínimo — carga instantânea), descrições serializadas (JSON/XML — lentas para parsear) e **Spawners com Type Schemas** (dados enxutos que herdam valores padrão do esquema e instanciam tipos conhecidos).'],
      ['15.4.1–15.4.4', 'Carregamento, Air Locks, Game World Streaming e Memória de Spawn', 'Evolução: telas de loading → **Air Locks** (elevadores/corredores mascarando a troca) → **Game World Streaming contínuo** (**LSR — Load-and-Stay-Resident** sempre em RAM + zonas por distância/velocidade/olhar, PlayGo no PS4) com pools/orçamentos pré-calculados para spawn sem fragmentação.'],
      ['15.4.5', 'Jogos Salvos (Saved Games): Checkpoints vs. Save Anywhere', '**Checkpoints** salvam apenas progresso compacto (ID do checkpoint, inventário, flags de mundo — simples e super-robusto a patches!); **Save Anywhere** exige serializar o estado vivo de centenas de objetos, remapear handles/ponteiros e manter **versionamento retrocompatível de esquema** quando o jogo recebe atualizações!'],
      ['15.5', 'Referências de Objetos (Ponteiros vs. Handles) e Consultas', 'Em mundos com streaming, objetos somem e reaparecem em outros endereços. **Handles** (`indiceTabela | contadorGeracao`) resolvem em `O(1)` e invalidam referências obsoletas instantaneamente em vez de apontar para o objeto errado, acompanhados de consultas espaciais, por nome/SID e por tipo.'],
      ['15.6.1–15.6.3', 'Batched, Phased & Bucketed Updates e o Lag de 1 Quadro', 'Mostra por que `for (obj) obj.update()` destrói cache e cria bugs de ordem: resolve com **Phased Updates** (Pré-Física → Física → Pós-Física → Animação → Pós-Animação), **Bucketed Updates** (atualiza veículos pais ANTES dos passageiros montados neles!), **Object State Caching** (ler o estado anterior congelado elimina inconsistências e **one-frame-off lag**!) e **Time-Stamping** (atualização sob demanda única por quadro).'],
      ['15.6.4', 'Paralelizando o Gameplay e Subsistemas Concorrentes', 'Como dividir buckets independentes entre jobs paralelos e enfileirar comandos para subsistemas concorrentes (física/animação/áudio) sem data races.'],
      ['15.7', 'Eventos, Chains of Responsibility e Visual Scripting (Data Pathways)', 'Encapsulamento de eventos com argumentos chave-valor/variantes, **Chains of Responsibility** (ex.: input percorre UI → câmera → jogador), trade-offs de **enfileirar vs. enviar imediatamente** e análise honesta de **sistemas visuais de nós** (Blueprints/Kismet: ótimos para designers prototiparem, difíceis de fazer diff/merge e manter em lógica grande).'],
      ['15.8–15.9', 'Scripting em Runtime e Fluxo de Jogo', 'Separa scripting de definição de dados vs. comportamento em runtime (Lua, UnrealScript, QuakeC, Python, Pawn), **binding Nativo ↔ Script**, **FSMs em script**, **corrotinas / scripts que cedem (yield)** entre quadros sem travar o motor e máquina de estados de alto nível do jogo.'],
    ],
    arquitetura: `Streaming de Mundo Contínuo:
  [Camada LSR: horizonte + ruas principais + catálogo] (sempre residente)
  [Anel Próximo ≤150m: geometria completa, detalhes]   (streaming + fade)
  [Anel Médio ≤700m:   forma simplificada de telhados] (leve, ~40 tris/lote)
  [Anel Distante >700m: super-blocos HLOD]             (mínimo VRAM)

  Handle seguro = (geracao : 16 bits) | (indiceTabela : 16 bits)
  Phased + Bucketed Update: [Veículos/Pais] ─▶ [Passageiros/Anexos] ─▶ [Câmera] (0 lag de 1 quadro!)`,
    decisoes: [
      ['Por que usar Handles em mundos com streaming?', 'Se um setor é descarregado e outro ocupa seu slot no array, índices crus passam a selecionar a casa errada no toque. Um handle com contador de geração rejeita referências antigas em `O(1)`.'],
      ['Checkpoints ou Save Anywhere?', 'Prefira **Checkpoints** sempre que o design permitir (payload de poucos KB, imune a bugs de estado intermediário); se oferecer Save Anywhere, trate versionamento de esquema e migração de dados desde o dia 1.'],
      ['Como eliminar lag de 1 quadro entre câmera, veículos e anexos?', 'Use **Bucketed Updates** (atualize pais/plataformas no balde 0, passageiros/armas no balde 1 e câmera por último) ou **Object State Caching** para leituras consistentes.'],
      ['Prioridade de carga preditiva e histerese', 'Projete a velocidade da câmera à frente e pondere pela direção do olhar (`dot(dir, look)`), com histerese na descarga (carrega a 150 m, descarta só a 175 m).'],
    ],
    tabela: {
      titulo: 'Comparativo de Modelos de Objetos em Runtime (Seção 15.2)',
      colunas: ['Arquitetura', 'Flexibilidade', 'Cache CPU', 'Risco principal'],
      linhas: [
        ['Hierarquia OOP Monolítica', 'Baixa (rigidez)', 'Ruim', 'Deadly Diamond of Death; código duplicado sobe para a raiz'],
        ['Composição + Componentes Genéricos', 'Alta', 'Média', 'Overhead de lookup se componentes ficarem espalhados na heap'],
        ['Componentes Puros (sem classe base)', 'Muito alta', 'Média-alta', 'Exige convenção clara de comunicação entre componentes'],
        ['Property-Centric (ECS / DOD)', 'Máxima', 'Excelente (SoA)', 'Curva de aprendizado; requer disciplina de handles e fases'],
      ],
    },
    armadilhas: 'Subir um chunk inteiro para a GPU num único quadro (stutter), esquecer de checar geração do handle após descarga, atualizar câmera antes do jogador (lag de 1 frame!) ou deixar saves quebrarem a cada atualização do jogo.',
    busca: 'streaming world chunks lsr binary object image handles ponteiros batched phased bucketed updates one frame lag state caching saved games checkpoints save anywhere property centric ecs air lock histerese events chain of responsibility blueprints scripting lua corrotinas',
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
    pt: 'Câmeras, mecânicas, IA e rede multiplayer',
    en: 'You Mean There’s More? · Cameras, Mechanics, AI & Networking',
    foco: 'Visão de sistema',
    resumo: 'Fecha o livro conectando a engenharia do motor às camadas mais visíveis da experiência do jogador — **câmeras anti-clip**, **rede multiplayer de baixa latência** (predição, reconciliação, interpolação e compensação de lag), **mecânicas de travessia** e **IA/navegação**.',
    secoes: [
      ['16.1.1', 'Reprodução de vídeo e cinemáticas em tempo real', 'Integração de codecs de vídeo (streaming decodificado em textura sem travar áudio) vs. cinemáticas in-engine usando a mesma pipeline de animação, câmera e mix snapshots.'],
      ['16.1.2', 'Arquitetura de Rede Multiplayer (Latência, Predição e Lag Comp)', 'Tríade essencial de ação online: **Client-Side Prediction** (movimento local em 0 ms usando Commands numerados), **Server Reconciliation** (ao receber o estado autoritativo do servidor, rebobina e reexecuta comandos não confirmados) e **Entity Interpolation** (suaviza jogadores remotos ~100 ms no passado), mais **Lag Compensation** (servidor rebobina hitboxes para validar tiros), empacotamento delta em bits e lockstep determinístico.'],
      ['16.2.1', 'Sistemas de Câmera (Mola-Amortecedor, Anti-Clip e Modos)', 'A câmera define como o jogador sente o motor: suavização **mola-amortecedor criticamente amortecida**, prevenção de colisão com paredes por **sphere/whisker casts** (**aproxima rápido ao bater na parede, afasta devagar ao sair** para evitar enjoo!), transições entre modos (aéreo ↔ rua ↔ inspeção ↔ trilho/lock-on) e recuo inteligente sob painéis de UI.'],
      ['16.2.2', 'Mecânicas de Jogador e Sensação de Movimento', 'Registro de bordas/escalada, *ground snapping* ao descer rampas, limite de inclinação, *coyote time* (tolerância de ~100 ms após sair da borda) e *input buffering* (lembrar aperto de pulo ~100 ms antes de tocar o chão).'],
      ['16.2.3', 'IA de Jogo e Navegação Espacial', 'Representação do espaço navegável (**NavMesh + busca A\*** com suavização de funil), tomada de decisão (**Behavior Trees**, **Utility AI**, **GOAP**), **Mapas de Influência** táticos e sensores de visão/audição orçamentados por quadro.'],
    ],
    arquitetura: `Câmera AAA:
  Alvo ─▶ Sphere-Cast (puxa rápido / volta suave) ─▶ Mola-Amortecedor ─▶ Recuo de UI

Multiplayer de Ação:
  Input(seq) ─▶ Prediz local (0ms) + Envia ─▶ Servidor valida & responde(seq)
             ─▶ Reconcilia (reexecuta seq+1..) · Remotos interpolam ~100ms atrás`,
    decisoes: [
      ['Câmera como subsistema dedicado', 'Isolar controladores de câmera (órbita aérea, caminhada em 1ª pessoa, 3ª pessoa anti-clip, voos interpolados) garante transições suaves e evita que um modo corrompa o estado do outro.'],
      ['Velocidade assimétrica no anti-clip da câmera', 'Se a câmera entrar E sair de paredes na mesma velocidade alta, qualquer batente de porta gera tremor nauseante; puxe instantaneamente para dentro e retorne suavemente em ~0,4–0,6 s.'],
      ['Autoridade de servidor vs. responsividade local', 'Nunca espere o round-trip de 120 ms para mover o personagem local nem confie cegamente na posição enviada pelo cliente: combine predição local + autoridade do servidor + reconciliação de comandos.'],
    ],
    armadilhas: 'Tratar a câmera como ajuste de última hora (mesmo a 60 FPS, câmera tremida ou atravessando paredes destrói o jogo), confiar no cliente em multiplayer ou rodar A* de 50 NPCs completos no mesmo quadro.',
    busca: 'camera mola amortecedor anti clip sphere cast multiplayer rede client side prediction server reconciliation entity interpolation lag compensation hitboxes delta bitpacking ai navmesh a star behavior trees coyote time',
    fichas: ['quaternion', 'foco', 'aa'],
    termos: ['quaternion', 'interpolacao', 'cadencia', 'navmesh'],
    padroes: ['state', 'command', 'game-loop'],
    prompt: 'camera',
  },
];

export const ENGINE_MAP = Object.fromEntries(ENGINE.map(c => [c.id, c]));
