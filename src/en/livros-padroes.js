// Complete reference for all 20 chapters of "Game Programming Patterns" (Robert Nystrom, © 2009-2015).
// English edition served under /livros/padroes. Same IDs and structure as ../livros-padroes.js.

export const LIVRO_PADROES = {
  id: 'padroes',
  titulo: 'Game Programming Patterns',
  subtitulo: 'Architecture, sequencing, behavioral, decoupling and optimization patterns for games',
  autor: 'Robert Nystrom',
  edicao: 'Complete edition (2009-2015 · 6 parts · 20 chapters · 19 patterns)',
  url: 'https://gameprogrammingpatterns.com/',
};

export const PARTES_PADROES = {
  intro: 'I · Introduction',
  revisitados: 'II · Design Patterns Revisited',
  sequencia: 'III · Sequencing Patterns',
  comportamento: 'IV · Behavioral Patterns',
  desacoplamento: 'V · Decoupling Patterns',
  otimizacao: 'VI · Optimization Patterns',
};

export const PADROES = [
  {
    id: 'arquitetura-performance',
    num: 1,
    parte: 'intro',
    paginas: 'pp. 17-27',
    pt: 'Architecture, Performance, and Games',
    en: 'Foundations · Coupling vs. Speed',
    foco: 'Foundation',
    intencao: 'Balance clean architecture for fast iteration with real runtime speed — without speculative abstractions or blind premature optimization.',
    comoFunciona: [
      'Nystrom defines coupling simply: if you must understand file B to safely edit file A, then A is coupled to B. Good architecture exists to shrink how much code you must hold in your head before making a change.',
      'Performance and decoupling pull in opposite directions: abstractions add indirection (pointers, virtual dispatch, copies) that hurt CPU caches. Optimizing too early freezes iteration; over-abstracting slows the game down.',
      'Rapid prototyping demands throwaway discipline: prototype code exists to test whether a mechanic is fun, not to become engine bedrock. If you refuse to delete or cleanly rebuild prototype spaghetti, it poisons the rest of development.',
      'The production rule is to keep clean, simple boundaries across the cold 90% of the codebase and focus data-oriented engineering on the hot 10% where a profiler proves frame time is actually spent.'
    ],
    mecanismo: `Production balance loop:
  1. Keep pure rules and data separate from rendering and I/O
  2. Prototype fast to prove fun — discard or rebuild cleanly before scaling
  3. Measure on target hardware (median, p95, memory peaks, GC)
  4. Optimize the proven hotspot behind a stable interface`,
    quandoUsar: 'Before introducing a generic framework, shipping prototype code straight into production, or rewriting a module on a hunch about speed.',
    evitar: 'Building future-proof frameworks for hypothetical features, or scattering obscure micro-optimizations across cold startup code.',
    decisoes: [
      ['When should you abstract?', 'Only when real duplication or frequent change justifies the indirection. Every extra layer carries cognitive, memory and debugging cost.'],
      ['When should you trade encapsulation for speed?', 'Only after profiling exposes a hot path (frame loop, culling, physics, streaming), keeping the ugly fast path behind a clear API.'],
      ['Throwaway prototype vs. production code?', 'Label experiments clearly as disposable; once the mechanic proves fun, establish clean module boundaries before stacking five more systems on top.'],
    ],
    custo: 'Zero runtime overhead by itself; governs the complexity budget and iteration speed of the whole codebase.',
    verNoJogo: 'Measure how long it takes to add a new level or material variant alongside CPU/GPU times in your main loop.',
    busca: 'architecture coupling decoupling premature optimization abstraction prototype throwaway trade-off performance clean code',
    fichas: ['instancia', 'lod', 'culling'],
    termos: ['perfil', 'orcamento', 'cpu', 'gpu'],
    engine: ['arquitetura-runtime', 'engenharia-cache', 'depuracao-profiling'],
    prompt: 'floresta',
  },
  {
    id: 'command',
    num: 2,
    parte: 'revisitados',
    paginas: 'pp. 28-39',
    pt: 'Command',
    en: 'Reified Actions · Input, Undo & Replay',
    foco: 'Decoupling',
    intencao: 'Encapsulate a method call or action request as a first-class data object so you can remap controls, queue work, record replays and undo/redo actions.',
    comoFunciona: [
      'Instead of binding a key directly to `jump()`, the input handler emits a parameterized command (`execute(actor)`). Control remapping becomes swapping entries in a binding table.',
      'Because a command is plain data decoupled from its source, the exact same pipeline drives player controls, AI agents, deterministic replays, networked lockstep and GPU/streaming command queues.',
      'For full `undo`/`redo`, store executed commands in a list with a `current` cursor: undo invokes `cmd.undo()` and steps back; redo steps forward and re-executes; executing a fresh command mid-history truncates the stale redo branch.',
      'In languages with first-class functions and closures (JS/TS, C++11 lambdas), Nystrom notes that a lightweight command can be a plain closure or flat record `{ kind, actor, payload }` instead of a class hierarchy.'
    ],
    mecanismo: `Input / AI ──> Command { kind, target, payload, priorState }
                    │
                    ├──> execute(actor) (applies action to actor/scene)
                    ├──> undo()         (restores priorState)
                    └──> serialize()    (replay, network or frame queue)

Undo/Redo Stack: [ cmd0 | cmd1 | cmd2 | cmd3 ]  (new cmd truncates after current)
                                  ▲ current`,
    quandoUsar: 'Remappable controls, RTS/AI order queues, level editors with undo/redo, deterministic benchmark routes and GPU/streaming command queues.',
    evitar: 'Allocating `new Command()` every frame in garbage-collected runtimes without pooling or reusing immutable command objects.',
    decisoes: [
      ['Polymorphic class, closure or flat struct/record?', 'Flat records in a ring buffer avoid heap allocations and stay cache-friendly; closures or classes help mainly in tools with rich undo logic.'],
      ['Bind the actor inside the command or pass it at execute time?', 'Passing the actor to `execute(actor)` lets you share one immutable command instance (Flyweight-style) across player and AI; undoable commands still capture the actor and prior state per edit.'],
      ['How do you prevent history memory churn?', 'Cap undo history in a fixed ring buffer (e.g. last 128 commands) or recycle command records from an Object Pool.'],
    ],
    custo: 'Very low CPU cost; watch heap allocations if commands are created per frame without an Object Pool.',
    verNoJogo: 'Record a short walk/camera command stream and replay it twice: path and measured frame times should match.',
    busca: 'command input remapping controls undo redo closure replay ai action queue',
    fichas: ['quaternion', 'aa'],
    termos: ['loop', 'cadencia', 'pool'],
    engine: ['entrada-hid', 'gameplay-chunks'],
    prompt: 'camera',
  },
  {
    id: 'flyweight',
    num: 3,
    parte: 'revisitados',
    paginas: 'pp. 40-49',
    pt: 'Flyweight',
    en: 'Intrinsic vs. Extrinsic Shared State',
    foco: 'Memory & GPU',
    intencao: 'Slash memory and draw calls by separating intrinsic state (shared and immutable) from extrinsic state (unique per instance).',
    comoFunciona: [
      'A forest of 10,000 trees never stores 10,000 copies of mesh vertices, bark and leaf textures: every tree shares one intrinsic model stored once in RAM and VRAM.',
      'Each instance stores only what differs — position, scale, rotation, tint and seed (extrinsic state) — packed into a compact instance buffer or data texture for GPU instancing.',
      'In Nystrom’s terrain grid example, duplicating `movementCost`, `isWater` and `texture` inside every tile of a 1,000x1,000 map burns tens of megabytes; storing just a pointer (or `Uint8` index) to 4 immutable `Terrain` objects shrinks the entire grid to ~1 MB.',
      'Replacing scattered `switch (terrainEnum)` blocks with methods on the Flyweight (`tile.getMovementCost()`) also yields cleaner object-oriented code at nearly the same memory footprint.'
    ],
    mecanismo: `Intrinsic (1x in RAM / VRAM):
  TreeModel { mesh, leafAtlas, shader }
  TerrainTable[4] { movementCost, isWater, texture }

Extrinsic (Nx compact in TypedArray / InstanceBuffer):
  Grid[1000x1000] = Uint8Array (1 MB for 1 million tiles!)
  Instance[i]     = { x, y, z, yaw, scale, finishId }`,
    quandoUsar: 'Foliage, crowds, bricks, modular facades, terrain tiles, shared material lookup tables and GPU instancing.',
    evitar: 'When every instance must mutate its own geometry or texture at runtime, or when only a handful of copies exist.',
    decisoes: [
      ['Create flyweights eagerly or lazily?', 'Eager creation removes runtime checks when the catalog is finite (e.g. terrain/material tables); lazy caching saves memory when combinations are sparse.'],
      ['Pointer or small integer index?', '8-bit or 16-bit indices (`Uint8Array`/`Uint16Array`) use 4x-8x less memory than 64-bit pointers, stay compact in cache and can be fetched directly inside shaders via `texelFetch`.'],
      ['What about the extra indirection cost in cache?', 'Because there are very few intrinsic descriptors (e.g. 4 terrain kinds), they remain permanently hot inside the CPU L1 cache.'],
    ],
    custo: 'Massive reduction in RAM, VRAM and draw calls; requires strict immutability of shared data.',
    verNoJogo: 'Count unique meshes, materials and textures needed to draw 1,000 copies of a prop and verify draw calls stay flat.',
    busca: 'flyweight intrinsic extrinsic terrain grid shared mesh material table instancing memory vram',
    fichas: ['instancia', 'variacao', 'gramatica', 'recorte'],
    termos: ['instancing', 'batching', 'draw-call'],
    engine: ['motor-renderizacao', 'recursos-streaming', 'sistemas-memoria'],
    prompt: 'instancia',
  },
  {
    id: 'observer',
    num: 4,
    parte: 'revisitados',
    paginas: 'pp. 50-66',
    pt: 'Observer',
    en: 'Synchronous Event Notification',
    foco: 'Decoupling',
    intencao: 'Allow one subsystem to notify interested listeners when something happens without knowing who is listening.',
    comoFunciona: [
      'A subject (physics, weather, quality governor) holds a list of observers and invokes `notify(event)` when state changes without importing audio, achievements or HUD code.',
      'Nystrom debunks two myths: (1) Observer is not inherently slow — it is a tight synchronous loop of function calls with no threads or queuing; (2) however, because it is synchronous, one heavy listener immediately stalls the emitter.',
      'To avoid dynamic heap allocations on subscribe/unsubscribe, the book shows two production patterns: an **intrusive linked list** (`next_` inside each observer — zero allocations, but 1 subject per observer) and a **fixed pool of list nodes** (supports observing many subjects with zero heap churn).',
      'He also flags a key maintenance caveat ("What is going on?"): because wiring happens dynamically at runtime, overusing Observer breaks static code traceability — reserve it strictly for genuinely unrelated domains.'
    ],
    mecanismo: `Subject (e.g. QualityChanged / Collision)
  ├── intrusive list or node pool ──> [Audio] ──> [HUD] ──> [ShadowMap]
  └── notify(event) calls each listener inline on the same stack (synchronous!)
  ! Destructor / dispose() MUST unsubscribe (prevents lapsed-listener leaks)`,
    quandoUsar: 'Cross-domain notifications (physics to sound/achievements, scene change to HUD, WebGL context loss to recovery).',
    evitar: 'Inside tight per-frame/per-particle loops, within one cohesive domain (where direct calls read far clearer), or deep chains A -> B -> C.',
    decisoes: [
      ['What happens when an observer or subject is destroyed?', 'The classic lapsed-listener leak: in JS/C# forgotten closures pin megabytes in RAM; in C++ they become dangling pointers. A doubly-linked intrusive list unlinks itself in `O(1)` on destroy; dying subjects can also emit a `DESTROYED` event.'],
      ['Dynamic array, intrusive linked list or node pool?', 'Dynamic arrays allocate and resize; intrusive lists allocate nothing but allow 1 subject per observer; a preallocated pool of `{ observer, next }` nodes supports many-to-many subscriptions with zero heap churn.'],
      ['Synchronous (Observer) or asynchronous (Event Queue)?', 'Observer executes inline (zero latency, risks stalling or re-entrancy); switch to Event Queue when you need frame-budgeted deferral.'],
    ],
    custo: 'Fast dispatch, but synchronous; high memory-leak risk and lower static traceability if overused.',
    verNoJogo: 'Open and close a scene 10 times and inspect a heap snapshot to verify listener/closure counts do not climb.',
    busca: 'observer events pub sub signals callback listener intrusive list node pool lapsed listener memory leak decoupling',
    fichas: ['sombra', 'aa'],
    termos: ['loop', 'perfil'],
    engine: ['gameplay-chunks', 'sistemas-memoria'],
    prompt: 'desacoplar',
  },
  {
    id: 'prototype',
    num: 5,
    parte: 'revisitados',
    paginas: 'pp. 67-81',
    pt: 'Prototype',
    en: 'Cloning & Data-Driven Delegation',
    foco: 'Data Modeling',
    intencao: 'Define object archetypes with a template instance (or delegating data record) and create variants by cloning or overriding only changed fields.',
    comoFunciona: [
      'Instead of coding separate factory classes (`GhostSpawner`, `DemonSpawner`), one spawner takes a configured prototype and calls `prototype.clone()`.',
      'Nystrom gives an honest critique in C++: writing `clone()` on every subclass is nearly as tedious as writing factories — **spawn callback functions** (`spawnGhost`) or class templates (`SpawnerFor<Ghost>`) are often cleaner in code.',
      'Where Prototype truly shines in modern games is **data modeling** (inspired by Self/JavaScript prototype chains): JSON files where `"goblin_archer"` sets `"prototype": "goblin_base"` and overrides only weapon and HP.',
      'This eliminates massive data duplication across enemy, weapon and building catalogs without freezing the engine into brittle class hierarchies.'
    ],
    mecanismo: `In code (lighter alternatives to clone()):
  SpawnFn = () => new Ghost(...)   or   SpawnerFor<Ghost>

In data (prototype delegation):
  BasePrototype ("residential_base"): { floorHeight: 3.0, setback: 2.5, window: "slider" }
          ▲ delegates missing fields
  Variant ("tower_1970s"): { prototype: "residential_base", floors: 12, louver: true }`,
    quandoUsar: 'Species catalogs, architectural families, vehicle presets, enemy archetypes and item databases with many subtle variants.',
    evitar: 'Deep-cloning heavy geometries, textures or large TypedArrays at runtime: clone lightweight metadata and share immutable buffers (Flyweight).',
    decisoes: [
      ['`clone()` method or spawn functions / templates?', 'In typed languages, passing a spawn function or generic template eliminates maintaining error-prone `clone()` overrides on every subclass.'],
      ['Resolve data inheritance at build time or runtime?', 'Flattening prototype chains during offline Asset Conditioning yields `O(1)` runtime records and catches cycles before launch.'],
      ['Live delegation (JS-style) or copy-on-load?', 'Live delegation propagates edits instantly inside editors; copy-on-load avoids walking prototype chains inside hot loops.'],
    ],
    custo: 'Near-zero if flattened at load/build time; watch out for accidental shallow copies sharing mutable nested sub-objects.',
    verNoJogo: 'Edit one field on a base family prototype and verify every child variant inherits the change cleanly with cycle detection.',
    busca: 'prototype clone spawn function template javascript delegation data inheritance json prefab family variants',
    fichas: ['gramatica', 'variacao', 'fractal'],
    termos: ['semente'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'singleton',
    num: 6,
    parte: 'revisitados',
    paginas: 'pp. 82-96',
    pt: 'Singleton (and Why to Avoid It)',
    en: 'Global State Anti-Pattern',
    foco: 'Anti-Pattern',
    intencao: 'Ensure a class has only one global instance — a chapter dedicated to showing why Singletons usually cause more harm than good in games and the 5 concrete alternatives to use instead.',
    comoFunciona: [
      'Singleton fuses two unrelated problems: enforcing a single instance and providing global access. Most code only wanted global convenience yet pays the price of hidden coupling.',
      'Because it is global mutable state in disguise, it hides dependencies, breaks parallelism (Web Workers / threads), ruins isolated unit tests, creates initialization-order bugs and leaks stale state across scene reloads or WebGL context loss.',
      'Nystrom notes one narrow historic justification: **compile-time platform subclassing** (`FileSystem::instance()` returning `PS3FileSystem` or `SwitchFileSystem` via `#if`). Even there, explicit context wiring is cleaner.',
      'He lists 5 concrete alternatives: (1) delete pointless "Manager" classes altogether, (2) enforce single instantiation with a private `static bool instantiated` assertion and NO global getter, (3) pass dependencies as arguments, (4) expose from a base class, or (5) read from an existing root context (`Game`/`EngineContext`) or Service Locator.'
    ],
    mecanismo: `Avoid:  Renderer.instance().draw()        (hidden dependency, breaks workers/tests)

Nystrom's 5 Alternatives:
  1. Delete redundant "Manager" classes (put methods on the actual objects)
  2. Enforce 1 instance via assert(!instantiated) with NO global getter
  3. Pass dependencies explicitly by parameter: draw(renderer, light)
  4. Obtain from a protected base class or explicit EngineContext root
  5. Service Locator (backed by a Null Service for headless tests)`,
    quandoUsar: 'Almost never. At most, a private debug assertion preventing duplicate initialization of one physical device, without exposing global access.',
    evitar: 'Scene managers, material caches, camera state, workers, audio engines or anything that must reset cleanly after reload or context loss.',
    decisoes: [
      ['Do you actually need global access?', 'Passing a context object into factory functions (`createDrawing(view)`) is cleaner, testable headless and concurrency-safe.'],
      ['How do you enforce a single instance without global access?', 'Use a private static boolean `instantiated_` checked via `assert` in the constructor — enforces uniqueness without creating a global variable.'],
      ['What about module-level caches in ES Modules / JS?', 'Top-level `const cache = new Map()` acts as an invisible Singleton: after WebGL context loss or seed changes, it retains dead GPU resources unless owned by a disposable factory.'],
    ],
    custo: 'High hidden maintenance cost, initialization/shutdown order bugs and blocked concurrency.',
    verNoJogo: 'Instantiate two independent scenes or trigger WebGL context loss and reload: any state leaking between sessions exposes a hidden Singleton.',
    busca: 'singleton global anti-pattern hidden state coupling initialization context loss alternatives manager',
    fichas: ['culling'],
    termos: ['cpu'],
    engine: ['sistemas-memoria', 'arquitetura-runtime'],
    prompt: 'desacoplar',
  },
  {
    id: 'state',
    num: 7,
    parte: 'revisitados',
    paginas: 'pp. 97-116',
    pt: 'State & Finite State Machines',
    en: 'FSM, Concurrent, Hierarchical (HFSM) & Pushdown',
    foco: 'Control Flow',
    intencao: 'Let an object change behavior cleanly based on internal state using FSMs, concurrent machines, hierarchical states (HFSM) or pushdown stacks.',
    comoFunciona: [
      'Nystrom opens with 4 real bug hunts: boolean flags (`isJumping`, `isDucking`) invite impossible bugs like air-jumping or releasing duck mid-dive to stand up in mid-air. An FSM replaces flag soup with exactly one valid state at a time.',
      'Each state owns `onEnter()`, `update()` and `onExit()` hooks, guaranteeing deterministic cleanup (such as aborting fetches and calling `geometry.dispose()` when leaving `LOADING`).',
      'To scale past flat FSM limits, the chapter adds 3 extensions: (1) **Concurrent FSMs** (movement independent from weapon state, preventing M x N state explosion), (2) **HFSM** (substates `Standing`/`Ducking` delegate shared inputs to superstate `OnGround`) and (3) **Pushdown Automata** (push `Firing` or `Paused` and pop right back to the exact prior state).',
      'He also states the honest boundary of FSMs: when tactical AI needs dynamic planning or dozens of interacting conditions, graduate to Behavior Trees or planning systems (GOAP).'
    ],
    mecanismo: `Streaming chunk lifecycle (FSM):
  UNLOADED ─> QUEUED ─> FETCHING ─> DECODING ─> UPLOADING ─> RESIDENT
      ▲         │          │           │            │           │
      └─────────┴──────────┴───────────┴────────────┴──(leave)──┘
            onExit() guarantees AbortController + deterministic dispose()

HFSM:  Superstate [OnGround] ──(Jump)──> [Jumping]
         ├── Substate [Standing]
         └── Substate [Ducking]   (both inherit OnGround transitions)`,
    quandoUsar: 'Character/AI behavior, streaming chunk lifecycles, adaptive quality governors, camera modes, UI screens and game flow.',
    evitar: 'Purely continuous mathematical behavior (interpolation/physics) or deep tactical AI better served by Behavior Trees.',
    decisoes: [
      ['Enum + `switch` or State objects?', 'Enum + `switch` is tiny and zero-alloc for 3-6 simple states without internal fields; State objects win when states hold timers, sub-behaviors or rich `onEnter`/`onExit` hooks.'],
      ['Static Flyweight states or allocated per transition?', 'Stateless states can be shared statically (0 allocation). Stateful ones should store timers on the owner or allocate from a pool.'],
      ['Where do enter/exit side effects belong?', 'Always inside `onEnter()` / `onExit()` on the state itself so no transition can forget to swap sprites, stop loops or abort fetches.'],
    ],
    tabela: {
      titulo: 'State Machine Variants Compared',
      colunas: ['Variant', 'Solves which limit?', 'Memory / Cost', 'Best fit'],
      linhas: [
        ['Enum + switch', 'Kills boolean flag soup', 'Minimal (1 integer)', '3-6 simple states with no internal data'],
        ['Static State FSM', 'Encapsulates enter/exit hooks', '0 alloc (Flyweight)', 'Stateless states with distinct behaviors'],
        ['Concurrent FSM', 'Prevents M x N state explosion', '2+ state pointers', 'Orthogonal axes (locomotion x weapon)'],
        ['HFSM (Hierarchical)', 'Eliminates duplicated transitions', 'Delegation chain', 'Substates sharing parent rules (OnGround)'],
        ['Pushdown Stack', 'Remembers exact prior state', 'Small fixed stack', 'Pause, temporary firing, nested menus'],
      ],
    },
    custo: 'Minimal CPU (one branch or switch); prevents inconsistent state bugs and resource leaks on cancellation.',
    verNoJogo: 'Log current state and transition cause; interrupt operations mid-flight (turn away while a chunk loads) to verify `onExit()` leaves zero leaks.',
    busca: 'state fsm finite state machine hfsm hierarchical pushdown stack concurrent transitions lifecycle ai',
    fichas: ['carpas', 'quaternion', 'lod'],
    termos: ['fsm', 'transicao', 'streaming'],
    engine: ['sistema-animacao', 'gameplay-chunks'],
    prompt: 'patrulha',
  },
  {
    id: 'double-buffer',
    num: 8,
    parte: 'sequencia',
    paginas: 'pp. 117-132',
    pt: 'Double Buffer',
    en: 'Atomic Swap & Ping-Pong Buffers',
    foco: 'Sequencing & Render',
    intencao: 'Make a sequence of slow incremental writes appear instantaneous and atomic to readers.',
    comoFunciona: [
      'Maintain two identical buffers: a **current** buffer (read-only for display or queries) and a **next** buffer (write-only for the producer).',
      'In classic graphics, while rendering writes pixels to the backbuffer, the display scans out the intact frontbuffer — eliminating tearing. `swap()` flips only the two pointers in `O(1)`.',
      'In Nystrom’s famous AI slapstick example (three actors slapping each other on stage), mutating actors in-place causes **order bias**: Actor 0 slapping Actor 1 cascades across the entire room in a single tick depending purely on array order! Double-buffering `currentSlapped` / `nextSlapped` lets every actor read the prior tick and write the next tick simultaneously.',
      'The exact same pattern hides multi-frame work: draw a shadow cascade across 4 frames or compact a vertex page into a spare buffer, then swap atomically on completion.'
    ],
    mecanismo: `Frame N:   [Buffer A: reading/displaying]   [Buffer B: writing in slices...]
                                  │
                     swap() (flip pointers in O(1))
                                  ▼
Frame N+1: [Buffer B: reading/displaying]   [Buffer A: ready for next write]

Order-independent AI / Cellular Automata:
  read(currentState[neighbor]) ──> write(nextState[self]) ──> swap() at tick end`,
    quandoUsar: 'Swap chains, TAA history ping-pong targets, multi-frame spread shadow maps, incremental vertex-page compaction, AI/cellular automata and worker handoffs.',
    evitar: 'When doubling a huge mobile VRAM target pushes total GPU memory past the device budget (prefer sliced partial updates instead).',
    decisoes: [
      ['Swap pointers or copy buffer contents?', 'Swapping pointers is `O(1)` and instant, but requires overwriting or clearing the entire next buffer (or ping-ponging history).'],
      ['What granularity should be buffered?', 'Either one monolithic buffer (framebuffer, shadow map) or per-entity `current`/`next` fields swapped together at tick end.'],
      ['What if 2x memory hurts mobile VRAM?', 'On high-DPR phones, size auxiliary ping-pong targets at half resolution or update only dirty sub-regions.'],
    ],
    custo: '`O(1)` swap; main cost is **2x memory** for the buffered resource.',
    verNoJogo: 'Spread a shadow-map rebuild over 4 frames and confirm the player never sees half-drawn shadows or flicker during the swap.',
    busca: 'double buffer ping pong swap chain tearing taa shadow atomic two buffers order bias automata',
    fichas: ['aa', 'sombra', 'reflexo'],
    termos: ['framebuffer', 'taa', 'cadencia'],
    engine: ['motor-renderizacao', 'sistemas-memoria', 'loop-multiprocessamento'],
    prompt: 'double-buffer',
  },
  {
    id: 'game-loop',
    num: 9,
    parte: 'sequencia',
    paginas: 'pp. 133-147',
    pt: 'Game Loop',
    en: 'Fixed Timestep, Interpolation & Pacing',
    foco: 'Time & Pacing',
    intencao: 'Decouple the progression of simulation time from user input, processor speed and display refresh rate.',
    comoFunciona: [
      'Nystrom walks through the 4 classic loop stages to prove why only the last holds up: (1) busy fixed loop (runs 10x fast on newer CPUs), (2) fixed step + `sleep()` (slows down on weak hardware), (3) raw variable `dt` (unstable physics, refresh-rate-dependent jump arcs, non-deterministic) and (4) **fixed simulation step + variable interpolated render**.',
      'In the canonical loop, measure elapsed wall time, clamp spikes (e.g. max 100 ms against the spiral of death), accumulate into `lag`, step simulation in fixed chunks (`MS_PER_UPDATE`, e.g. 16 ms), and render an interpolated pose using `lag / MS_PER_UPDATE`.',
      'Render interpolation removes micro-judder when refresh rates (120/144 Hz) are not exact multiples of physics (60 Hz), trading at most one simulation step of visual latency.',
      'The chapter also covers **power management** (yielding or dropping cadence when idle on phones/laptops) and **gameplay speed control** (pause, slow-mo or fast-forward via a time multiplier).'
    ],
    mecanismo: `lag += min(now - previous, 0.1) * timeScale
steps = 0
while (lag >= FIXED_STEP && steps < 5):
  savePreviousState()
  updateSimulation(FIXED_STEP)
  lag -= FIXED_STEP; steps++
render(alpha = lag / FIXED_STEP)`,
    quandoUsar: 'Every interactive real-time simulation or game; vital for stable physics, deterministic replays and smooth frame pacing.',
    evitar: 'Feeding raw variable `dt` straight into physics integration, or spinning at 120 Hz when the scene is idle on phones (use idle throttling to save battery and thermals).',
    decisoes: [
      ['Do you own the loop or does the platform?', 'In browsers (`requestAnimationFrame`) and iOS (`CADisplayLink`), the platform drives display callbacks; your code manages the fixed-step accumulator and per-frame work budget inside each tick.'],
      ['How do you manage power on mobile?', 'Drop render cadence to 20-30 Hz while the camera and scene rest, while restoring full refresh rate on the very first touch or key event.'],
      ['How do you control gameplay speed (pause / slow-mo)?', 'Multiply `elapsed` by `timeScale` (`0.0` pause, `0.25` slow-mo) on the game timeline while keeping UI and camera smooth on real time.'],
      ['How do you prevent the spiral of death?', 'Cap max simulation sub-steps per frame (e.g. 4-5) and profile any update that exceeds `FIXED_STEP`.'],
    ],
    tabela: {
      titulo: 'Evolution of the 4 Game Loop Designs (Nystrom)',
      colunas: ['Loop Variant', 'Fast Hardware', 'Slow Hardware', 'Physics & Determinism'],
      linhas: [
        ['1. Busy fixed step', 'Runs way too fast', 'Runs in slow motion', 'Deterministic, tied to CPU speed'],
        ['2. Fixed step + sleep()', 'Correct speed', 'Runs in slow motion', 'Deterministic, cannot catch up'],
        ['3. Variable dt', 'Smooth', 'Huge step jumps', 'Unstable! Jump height varies with FPS, tunnels'],
        ['4. Fixed update + interpolated render', 'Silky (60/120/144 Hz)', 'Preserves real speed', '100% deterministic and stable (gold standard)'],
      ],
    },
    custo: 'The single hottest loop in the engine; directly controls frame pacing, input latency and thermal throttling.',
    verNoJogo: 'Run the same jump and camera path at 30 Hz, 60 Hz and after backgrounding the tab for 10 seconds: speed and height must stay identical.',
    busca: 'game loop timestep fixed delta time interpolation requestanimationframe spiral of death pacing power battery',
    fichas: ['quaternion', 'vento', 'carpas'],
    termos: ['loop', 'passo', 'interpolacao', 'orcamento', 'cadencia'],
    engine: ['loop-multiprocessamento', 'colisao-fisica'],
    prompt: 'pulo',
  },
  {
    id: 'update-method',
    num: 10,
    parte: 'sequencia',
    paginas: 'pp. 148-163',
    pt: 'Update Method',
    en: 'Per-Frame Cooperative Simulation',
    foco: 'Simulation',
    intencao: 'Simulate a collection of independent objects by telling each to process one small frame slice of behavior at a time.',
    comoFunciona: [
      'The world holds a list of active entities and invokes `update(dt)` on each during every frame so all progress concurrently without blocking one another.',
      'Long-running behaviors (patrolling, time-sliced mesh building, opening doors) save explicit progress across frames or use cooperative generators/coroutines.',
      'Nystrom flags two subtle mid-loop mutation bugs: (1) **spawning a new entity at the tail** makes it update on the exact frame it was born before ever rendering — fix by looping only up to `initialCount`; (2) **deleting an earlier entity** shifts the array left and **silently skips the next entity** — defer removals until after the pass.',
      'For thousands of dormant/sleeping objects (distant props or idle enemies), packing active elements at the front of the array or keeping a separate awake list avoids burning cache on `if (active)` checks.'
    ],
    mecanismo: `const initialCount = world.active.length;
for (let i = 0; i < initialCount; i++) {
  world.active[i].update(dt);  // newly spawned items sit past initialCount
}
flushPendingRemovalsAndSpawns();`,
    quandoUsar: 'Independent dynamic actors (AI, projectiles, animations, time-sliced streaming tasks).',
    evitar: 'Polymorphic per-object `update()` calls across tens of thousands of static or dormant props (buildings, trees, rocks) — ruins CPU cache. Use batched subsystem updates instead.',
    decisoes: [
      ['Where does `update()` live?', 'On the entity (simple, invites deep inheritance), on homogeneous component arrays (cache-friendly), or in batched subsystem managers.'],
      ['How should dormant objects be handled?', 'Testing `if (!active) continue` pollutes cache and branch prediction; pack active elements in `[0..activeCount)` or keep a separate awake list.'],
      ['How do you handle mid-loop spawning and destruction?', 'Snapshot `initialCount` before iterating and queue removals until the end of the phase so nothing is skipped or double-ticked.'],
    ],
    custo: 'Scales linearly with active count; severe cache-miss penalty if iterating scattered heap objects.',
    verNoJogo: 'Measure update CPU time when nothing moves on screen: idle objects should cost near zero.',
    busca: 'update method simulate entities per frame coroutine time slicing dormant skip bug',
    fichas: ['carpas', 'particulas'],
    termos: ['loop', 'cpu', 'passo'],
    engine: ['gameplay-chunks', 'loop-multiprocessamento'],
    prompt: 'camera',
  },
  {
    id: 'bytecode',
    num: 11,
    parte: 'comportamento',
    paginas: 'pp. 164-188',
    pt: 'Bytecode (Virtual Machine)',
    en: 'Data-Encoded Instructions & Stack VM',
    foco: 'Executable Data',
    intencao: 'Give behavior the flexibility of data by encoding it as compact instructions executed by a lightweight, safe, sandboxed virtual machine.',
    comoFunciona: [
      'Whereas the classic GoF Interpreter builds pointer-heavy AST object trees that thrash CPU caches, Bytecode flattens behavior into a dense linear byte array (`Uint8Array`) streamed sequentially.',
      'A stack-based VM reads opcodes in order, pops operands, invokes safe engine primitives (`OP_ADD`, `OP_PLAY_SOUND`, `OP_DAMAGE`) and pushes results — running inside a strict sandbox with an instruction cap ("gas limit") against infinite loops.',
      'For stack values, Nystrom compares three representations: (1) single uniform type (all `int` or `double` — simplest), (2) a **tagged union** `{ type, union { int, double, str } }` for mixed types, and (3) NaN-boxing in full scripting VMs.',
      'A practical instruction set spans 4 groups: literals/stack ops, arithmetic/comparisons, conditional jumps (`JMP`/`JZ`) and domain primitives — always emitted by a visual node editor or text compiler, never hand-assembled.'
    ],
    mecanismo: `Data:     [OP_LITERAL, 10, OP_GET_HP, OP_ADD, OP_SET_HP]
Stack VM (gas cap 256): push(10) ─> push(hp) ─> push(10+hp) ─> apply()

Typed stack value (Tagged Union):
  struct Value { ValueType type; union { int i; double d; const char* s; }; }`,
    quandoUsar: 'Games requiring designer-authored, modded or AI-authored composable behaviors (spells, card rules, safe sandboxes) where embedding Lua is too heavy.',
    evitar: 'Most Web/JS projects (where the runtime already has a JIT) or cases where simple declarative Type Objects / JSON suffice.',
    decisoes: [
      ['Stack VM or register VM?', 'Stack VMs are much simpler to write and emit smaller bytecode; register VMs (like Lua 5+) execute fewer instructions per expression.'],
      ['How are values represented on the stack?', 'Stick to one numeric type (`double`/`int32`) if your domain allows; add a tagged union when you need mixed strings, booleans and entity handles.'],
      ['Which instructions should you expose?', 'Only high-level game primitives plus basic math and bounded jumps; never expose raw pointers or unrestricted allocation.'],
      ['How is bytecode authored?', 'Build a small visual node graph or text compiler that catches syntax and type errors before emitting bytes.'],
    ],
    custo: 'Fast linear cache execution and full sandboxing, but high tooling cost for compiler, debugger and error diagnostics.',
    verNoJogo: 'Confirm a simple Type Object table or Lua cannot solve the problem first; if you ship a VM, fuzz-test 1,000 random programs against crashes and infinite loops.',
    busca: 'bytecode vm virtual machine stack register tagged union opcodes scripting sandbox executable data rules',
    fichas: ['gramatica', 'wfc'],
    termos: ['cpu'],
    engine: ['gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'subclass-sandbox',
    num: 12,
    parte: 'comportamento',
    paginas: 'pp. 189-201',
    pt: 'Subclass Sandbox',
    en: 'Protected Base Operations',
    foco: 'Behavior',
    intencao: 'Define varied behaviors across many subclasses using only a controlled set of high-level operations exposed by a base class.',
    comoFunciona: [
      'A base class (e.g. `Superpower`) declares an abstract `activate()` method and provides safe primitives (`move()`, `playSound()`, `spawnParticles()`).',
      'Dozens of subclasses implement `activate()` purely via those primitives, shielding them from the rest of the engine.',
      'To keep the base class from bloating into an 80-method God Object, Nystrom recommends **extracting helper classes**: instead of dumping 10 audio methods on the base, expose `getSoundPlayer()` (or `ctx.audio`) to group domain helpers.',
      'In modern JS/TS and composition-first engines, pure functions accepting a narrow `ctx` operations object deliver the same firewall without rigid inheritance.'
    ],
    mecanismo: `Base Class (coupling firewall — only IT touches engine subsystems):
  primitives: move(), spawnParticles(), ctx.audio.play(), sampleGround()
   ├── Subclass A: activate() { move(); ctx.audio.play(); }
   ├── Subclass B: activate() { spawnParticles(); move(); }
   └── Subclass C: activate() { sampleGround(); ctx.audio.play(); }`,
    quandoUsar: 'Large catalogs of similar designer, engineer or AI-authored behaviors needing a clean firewall from engine internals.',
    evitar: 'When the base class bloats into a God Object importing every subsystem and forcing wide rebuilds on every tweak.',
    decisoes: [
      ['Which operations belong directly in the base?', 'Only primitives used by many subclasses; niche helpers (1-2 subclasses) or large families (audio, VFX) belong in focused helper objects exposed by the base.'],
      ['How does the base obtain subsystem references?', 'Nystrom compares 4 options: (1) constructor pass-through (painful in subclasses), (2) two-stage `init()`, (3) static shared state (single instance) or (4) Service Locator / passing a `ctx` object into `activate(ctx)`.'],
    ],
    custo: 'Risk of coupling centralization in the base class if the primitive surface grows unchecked.',
    verNoJogo: 'Count how many engine subsystems the base class imports: above 4 or 5, split into smaller helper objects or context injection.',
    busca: 'subclass sandbox inheritance base class primitives helper powers behaviors',
    fichas: ['gramatica', 'particulas'],
    termos: ['fsm', 'particulas'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'desacoplar',
  },
  {
    id: 'type-object',
    num: 13,
    parte: 'comportamento',
    paginas: 'pp. 202-218',
    pt: 'Type Object',
    en: 'Data-Defined Archetypes & Families',
    foco: 'Data-Driven',
    intencao: 'Create new object "types" flexibly in data without adding new code classes, by giving each generic instance a reference to a shared type descriptor.',
    comoFunciona: [
      'Instead of coding subclasses `Oak`, `Palm`, `Tower60s` or `TrollArcher`, define one `Species`/`Breed` Type Object and one generic instance pointing to its descriptor.',
      'Adding new plant species, vehicle kinds, building families or monster breeds becomes a pure data edit — no new class hierarchy or shader explosion.',
      'For single-inheritance defaults between types (`parent`), Nystrom contrasts **copy-down delegation** (copy inherited fields from parent at load time — `O(1)` runtime reads with zero pointer chains) vs. **dynamic delegation** (walk parent links on lookup — great for live editors).',
      'Putting a factory method on the Type Object (`breed.newMonster()`) also lets the type control pooling and guarantee every instance starts validly initialized.'
    ],
    mecanismo: `Type (shared data):  Species { parent?, name, avgHeight, crownShape, palette }
                         ▲  (copy-down on load OR dynamic delegation)
Instances (many):    Plant { species: ref(Species), x, y, age, seed }
Factory on type:     const p = species.spawn(x, y);`,
    quandoUsar: 'Vegetation species, vehicle catalogs, architectural families, weapons, items, monsters and data-driven biomes.',
    evitar: 'When every type needs radically different algorithmic code (combine with Strategy/Component or keyed functions instead).',
    decisoes: [
      ['Encapsulate or expose the type object?', 'Encapsulating lets instances override attributes dynamically (e.g. a dry tree shifting tint without mutating the species); exposing keeps read-only lookups and debugging simple.'],
      ['How are typed objects created?', 'Via constructor `new Monster(breed)` (caller controls memory) or a factory method `breed.newMonster()` (the type controls pooling and setup).'],
      ['Can an instance change type at runtime?', 'Yes — polymorphing an enemy or renovating a building is swapping one reference/index, just remember to revalidate derived fields like max HP.'],
      ['Copy-down or dynamic delegation for type inheritance?', 'Copy-down on load gives `O(1)` reads with zero pointer hops; dynamic delegation only pays off when designers edit parent types live.'],
    ],
    custo: 'Cuts code complexity and memory (acts as a metadata Flyweight); needs schema validation on data files.',
    verNoJogo: 'Try adding a new species or building family solely by adding one table entry: if no `if/switch` needs editing, the pattern works.',
    busca: 'type object species families copy down delegation data driven catalog config table archetypes',
    fichas: ['gramatica', 'variacao', 'fractal', 'instancia'],
    termos: ['semente'],
    engine: ['anatomia-mundo', 'gameplay-chunks'],
    prompt: 'desacoplar',
  },
  {
    id: 'component',
    num: 14,
    parte: 'desacoplamento',
    paginas: 'pp. 219-239',
    pt: 'Component',
    en: 'Domain Composition & ECS Roots',
    foco: 'Decoupling',
    intencao: 'Allow a single entity to span multiple independent domains (input, physics, rendering, audio) without coupling those domains together.',
    comoFunciona: [
      'Instead of a 3,000-line monolithic `Bjorn` class tangling physics, shaders, audio and controls, an entity becomes a thin container wired to focused components (`Input`, `Physics`, `Graphics`).',
      'Each domain evolves in its own module and composes freely (a house can have rendering + collision + footstep material without AI; a ghost can have input + graphics without physics).',
      'In the closing section ("No Bjorn at all?"), Nystrom reveals the leap that births modern **ECS**: if the container only holds pointers to components, the `GameObject` class can vanish entirely — an entity becomes just an **integer ID** indexing parallel per-domain component arrays!',
      'Storing components of the same type in contiguous arrays (uniting Component + Data Locality) delivers both clean decoupling and peak CPU cache throughput.'
    ],
    mecanismo: `Step 1 — Container with Components:
  Entity #42 ──> { Transform, Mesh, Collision, Audio }

Step 2 — "No Container" (ECS / Property-Centric):
  Entity = integer 42 (just an ID!)
  transforms[42]  ·  meshes[42]  ·  colliders[42]  ·  audios[42]`,
    quandoUsar: 'Multi-faceted game objects, reusable engine modules and worlds where you want to unload one domain (distant meshes) while keeping another (collision or picking metadata).',
    evitar: 'Tiny homogeneous single-domain items (individual particles or bricks), where component indirection wastes memory and cache.',
    decisoes: [
      ['How does the object get its components?', 'If the archetype is fixed, instantiate directly in the constructor (simpler); for data-driven composition, use a factory that reads component specs from an archetype file.'],
      ['How do components talk to each other?', 'Three options: (1) shared state on the container (position/velocity), (2) direct reference when coupling is natural (render reads physics), or (3) lightweight messages (`send(msg)`) for full independence.'],
      ['Where should components live in memory?', 'In contiguous per-type pools (Data Locality / Property-Centric) rather than scattered `new` heap objects.'],
    ],
    custo: 'Extra wiring overhead; without contiguous storage, adds pointer chasing.',
    verNoJogo: 'Run physics and world rules headless in Node without importing the renderer: domains should work cleanly in isolation.',
    busca: 'component ecs bjorn entity id composition domains physics render audio decouple',
    fichas: ['instancia', 'culling'],
    termos: ['colisao', 'loop', 'cpu'],
    engine: ['gameplay-chunks', 'anatomia-mundo'],
    prompt: 'desacoplar',
  },
  {
    id: 'event-queue',
    num: 15,
    parte: 'desacoplamento',
    paginas: 'pp. 240-258',
    pt: 'Event Queue',
    en: 'Ring Buffers, Coalescing & Frame Budgets',
    foco: 'Async & Budgets',
    intencao: 'Decouple **when** a message or job is sent from **when** it is processed, using a FIFO queue (often a fixed ring buffer).',
    comoFunciona: [
      'Producers push compact records to the tail of the queue and return immediately, with zero dynamic allocations when backed by a fixed **ring buffer** (`tail = (tail + 1) % MAX`).',
      'Consumers drain the queue at the right point in the frame under a strict time or byte budget (time-slicing), prioritizing, **coalescing** duplicates and canceling stale entries.',
      'In Nystrom’s classic audio example, 5 simultaneous collisions in one frame merge in the queue into **1 sound** at the loudest volume instead of distorting channels.',
      'The chapter warns against global queues: feedback loops where handling A enqueues B and B enqueues A surface late and are hard to trace; keep queues narrow and directed.'
    ],
    mecanismo: `Fixed Ring Buffer: [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Producer: enqueue(ev) in O(1) (or coalesce duplicate already queued)
Consumer: drain N items within the frame budget (e.g. <= 2 ms / <= 4 MB)`,
    quandoUsar: 'Audio mixing, GPU upload queues, chunk streaming, Web Worker job dispatch, shadow-map invalidation and buffered input events.',
    evitar: 'As a blanket replacement for simple direct calls: queues hide control flow, add 1+ frame latency and can create subtle feedback loops.',
    decisoes: [
      ['Events (past fact) or messages/jobs (request)?', 'Events broadcast "something happened" to many listeners; messages/jobs tell one target subsystem "do this" (audio, GPU upload).'],
      ['Who can read from the queue?', 'Three topologies: **Single-cast** (1 reader — simplest), **Broadcast** (all listeners receive — watch copies) or **Work Queue** (multiple workers pull 1 job each — needs synchronization).'],
      ['Who can write to the queue?', 'A single producer needs no locks; multiple producers across threads/workers need thread safety (mutex or lock-free MPSC ring buffer).'],
      ['What is the lifetime / ownership of queued objects?', 'Copy small structs by value directly inside the ring buffer (best cache, zero heap!); for large payloads, transfer ownership (`move`/`Transferable`) or refcount.'],
    ],
    tabela: {
      titulo: 'Async Queue Topologies vs. Synchronous Observer',
      colunas: ['Topology', 'Readers', 'Latency', 'Best fit'],
      linhas: [
        ['Observer (sync)', 'Many', '0 frames (inline call)', 'Lightweight immediate reactions (HUD, flags)'],
        ['Single-Cast Queue', '1 consumer', '1+ frames (budgeted)', 'Audio mixer, GPU upload queue'],
        ['Broadcast Queue', 'All subscribers', '1+ frames', 'Global gameplay/achievement events'],
        ['Work Queue', 'Worker pool', 'Async parallel', 'Chunk decode, pathfinding, generation'],
      ],
    },
    custo: 'Ring buffer is `O(1)` with zero allocation; introduces controlled latency of one or more frames.',
    verNoJogo: 'Fire 50 sound or chunk requests in one frame: the queue should coalesce/prioritize and keep frame time under budget without spikes.',
    busca: 'event queue ring buffer async coalescing single cast broadcast work queue ownership messages audio gpu upload budget',
    fichas: ['sombra', 'lod'],
    termos: ['streaming', 'orcamento', 'cadencia'],
    engine: ['gameplay-chunks', 'recursos-streaming', 'sistema-audio', 'loop-multiprocessamento'],
    prompt: 'event-queue',
  },
  {
    id: 'service-locator',
    num: 16,
    parte: 'desacoplamento',
    paginas: 'pp. 259-273',
    pt: 'Service Locator',
    en: 'Abstract Services, Decorators & Null Service',
    foco: 'Decoupling',
    intencao: 'Provide a central lookup point for an abstract service without coupling callers to the concrete implementation.',
    comoFunciona: [
      'A `Locator` stores a reference to a service interface (`Audio`, `Profiler`, `Logger`) registered during startup without exposing the concrete class.',
      'It shines with two classic pairings: (1) always defaulting to a silent **Null Service** (eliminates `if (audio != null)` checks everywhere and enables headless tests), and (2) wrapping the real service in a **Decorator** (`LoggedAudio`) at runtime for profiling or debugging without editing any caller.',
      'Unlike Singleton, the concrete class never enforces global uniqueness and can be swapped freely for mocks, stubs or platform backends.',
      'Nystrom notes the trade-off: concrete wiring is deferred to runtime, hiding dependencies — prefer explicit parameter injection for core domain collaborators.'
    ],
    mecanismo: `Caller ──> Locator.audio() ──> Audio Interface
                                  ├── RealAudio (production)
                                  ├── LoggedAudio (runtime Decorator)
                                  └── NullAudio (default / headless test)`,
    quandoUsar: 'Optional cross-cutting services like in-game telemetry/profiling, logging or audio with silent fallback.',
    evitar: 'As an excuse to hide core domain dependencies; explicit parameter injection is clearer and safer.',
    decisoes: [
      ['How is the service located?', 'Three options: (1) runtime registration via `provide()` (best for tests/decorators), (2) compile-time binding via `#if` (zero virtual call, rigid) or (3) config-file loading at startup.'],
      ['What if no service is registered?', 'Initialize the locator with a **Null Service** so callers never scatter null checks; optionally assert in debug builds to catch missing registration.'],
      ['Global scope or restricted scope?', 'Global access is convenient but widens coupling; restricting lookup to a subsystem base class keeps the blast radius small.'],
    ],
    custo: 'One indirect call; defers dependency wiring until runtime.',
    verNoJogo: 'Swap the real service for a Null Service or timing Decorator in automated tests without changing caller code.',
    busca: 'service locator null service decorator audio logger profiler dependency scope',
    fichas: ['aa'],
    termos: ['perfil'],
    engine: ['depuracao-profiling', 'sistemas-memoria'],
    prompt: 'desacoplar',
  },
  {
    id: 'data-locality',
    num: 17,
    parte: 'otimizacao',
    paginas: 'pp. 274-295',
    pt: 'Data Locality',
    en: 'CPU Cache, SoA & Hot/Cold Splitting',
    foco: 'Core Optimization',
    intencao: 'Accelerate memory access dramatically by laying out data contiguously to ride CPU L1/L2 cache lines.',
    comoFunciona: [
      'The memory wall: CPUs scaled hundreds of times faster than RAM. On every *cache miss*, the CPU stalls ~150-300 cycles waiting for a full 64-byte cache line from main memory — even if it only needed 4 bytes.',
      'Classic OOP layouts scatter instances across the heap and force *pointer chasing*, defeating the hardware prefetcher and wasting almost every fetched cache line.',
      'The chapter provides three concrete remedies: (1) **Contiguous arrays** of homogeneous components (no pointer hops), (2) **Packed active arrays** (`numActive_` kept dense at the front via `O(1)` *swap-and-pop*, removing `if (active)` branches) and (3) **Hot/Cold Splitting** & **SoA (Structure of Arrays)** separating hot per-frame floats (`x, y, z, radius`) from cold metadata.',
      'When polymorphism or inheritance breaks contiguity via virtual pointers, the data-oriented fix is storing each concrete type in its own contiguous collection or using Type Object + homogeneous component arrays.'
    ],
    mecanismo: `AoS (slow culling — drags cold metadata into cache):
  [{ x,y,z,r, name, text, color, walls, ... }, { ... }]

SoA + Hot/Cold (fast — 4 spheres per 64B cache line):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // read every frame
  coldDetail = [ ... ]                                         // read only if visible

Swap-and-Pop (keeps array dense in O(1)):
  remove(i): hot[i] = hot[--activeCount];   // zero holes, zero if(active)!`,
    quandoUsar: 'Any hot loop over hundreds or thousands of items: frustum/occlusion culling, particles, plants, collision, physics, animation and instance buffer packing.',
    evitar: 'Cold UI, menus or one-off loaders where readable plain objects matter far more than microseconds.',
    decisoes: [
      ['How do you keep arrays dense on removal?', 'Swap the removed element with the last active element (`swap-and-pop`) and decrement `activeCount`: `O(1)` removal with zero holes or `if (active)` branches.'],
      ['How do you handle polymorphism without losing cache?', 'Store homogeneous collections per concrete type (trees in one array, herbs in another) or use Type Object + data flags instead of mixed arrays of virtual pointers.'],
      ['How are game entities defined in this layout?', 'Each entity becomes a lightweight integer ID indexing parallel slots across contiguous subsystem arrays — the root of modern ECS.'],
      ['What about JavaScript / WebGL?', 'Replacing thousands of small JS objects and tiny `Float32Array`s with a few flat `TypedArray`s cuts heap overhead and GC pauses by 5x-10x alongside CPU cache gains.'],
    ],
    custo: 'Often yields **3x-50x** speedups in hot CPU loops; requires integer-indexed code and careful add/remove bookkeeping.',
    verNoJogo: 'Benchmark a culling or update loop over 10,000 items before (scattered objects) and after (`Float32Array` SoA), tracking both CPU ms and GC pauses.',
    busca: 'data locality cache miss l1 l2 prefetcher soa aos hot cold splitting typedarray gc swap and pop polymorphism',
    fichas: ['instancia', 'culling', 'particulas', 'dispersao'],
    termos: ['cpu', 'perfil', 'instancing', 'culling'],
    engine: ['engenharia-cache', 'sistemas-memoria', 'gameplay-chunks'],
    prompt: 'data-locality',
  },
  {
    id: 'dirty-flag',
    num: 18,
    parte: 'otimizacao',
    paginas: 'pp. 296-310',
    pt: 'Dirty Flag',
    en: 'Lazy Recompute & Version Caching',
    foco: 'Core Optimization',
    intencao: 'Avoid expensive redundant recomputation by deferring derived work until the result is actually needed — and only when inputs changed.',
    comoFunciona: [
      'In Nystrom’s classic scene-graph example (pirate ship -> mast -> crow’s nest -> pirate -> parrot), updating local transforms during physics would trigger redundant matrix multiplications before a single pixel is drawn.',
      'With Dirty Flag, every local mutation merely sets `dirty = true` (or increments a version stamp) in `O(1)` without multiplying any matrix immediately.',
      'During the single top-down render traversal, the engine propagates `dirty |= node.dirty`: clean subtrees reuse cached world matrices in `O(1)`; dirty branches multiply `parentWorld * local` once and clear the flag.',
      'The exact same rule skips redundant frustum culling, batch sorting, occlusion skylines and static shadow maps whenever camera or world inputs have not changed.'
    ],
    mecanismo: `Physics (many edits): moveShip(); movePirate(); ──> dirty = true (0 matrices!)
                                                             │
Render (1 top-down pass):
  render(parentWorld, parentDirty):
    dirty = parentDirty || this.dirty
    if (dirty) { this.world = parentWorld * this.local; this.dirty = false; }`,
    quandoUsar: 'Scene graph world transforms, frustum culling and multi-draw sorting when the camera has not moved, distance LOD switching, occlusion skylines when only rotating in place, static shadow maps and UI layout.',
    evitar: 'When inputs change and are read every single frame anyway, or when deferring too long triggers a giant stall when finally read.',
    decisoes: [
      ['When should the flag be cleared?', 'Three options: (1) lazily on demand (maximum savings, watch for spikes on heavy work), (2) at fixed frame checkpoints (predictable pre-render pass) or (3) asynchronously in background slices.'],
      ['How fine-grained should tracking be?', 'Too coarse (whole scene) recomputes unchanged work; too fine (per vertex) wastes memory managing flags. Track per hierarchy node, chunk, page or camera.'],
      ['Boolean flag or monotonic version stamp?', 'An integer `version++` shines when multiple independent readers (e.g. main camera and shadow cascade) must each know whether data changed since their own last read.'],
    ],
    custo: '1 bit or integer version; main risk is forgetting to mark `dirty = true` on a mutation path (stale visuals).',
    verNoJogo: 'Hold the camera still and profile CPU preparation: frustum culling, batch sorting and static map updates should drop near zero.',
    busca: 'dirty flag lazy recompute cache scene graph pirate ship matrices frustum shadow version',
    fichas: ['culling', 'lod', 'sombra'],
    termos: ['cpu', 'culling', 'cadencia'],
    engine: ['motor-renderizacao', 'gameplay-chunks'],
    prompt: 'dirty-flag',
  },
  {
    id: 'object-pool',
    num: 19,
    parte: 'otimizacao',
    paginas: 'pp. 311-324',
    pt: 'Object Pool',
    en: 'Preallocated Slots & O(1) Free Lists',
    foco: 'Core Optimization',
    intencao: 'Improve speed and memory predictability by recycling objects or buffers from a fixed preallocated pool instead of allocating and freeing individually.',
    comoFunciona: [
      'Allocate a contiguous array of `N` slots upfront to eliminate heap fragmentation, OS allocator calls and GC stutters.',
      'To acquire and release in `O(1)` without an `O(n)` linear scan, Nystrom presents the **intrusive `union` free list**: while alive, a slot holds `liveState`; while dead, the **exact same bytes** store the `nextFree` pointer/index — **0 extra bytes** of overhead!',
      'Releasing pushes the slot back onto the free-list head in `O(1)`; acquiring pops the head and resets every field cleanly.',
      'When capacity is reached, you make an intentional product decision (drop new cosmetic particle, recycle oldest/farthest slot, or grow in fixed chunks) instead of suffering random allocation failures.'
    ],
    mecanismo: `Zero-overhead Intrusive Free List (union trick):
  struct Particle {
    int framesLeft;        // 0 = free
    union {
      struct { double x, y, vx, vy; } live;   // used while active
      Particle* nextFree;                     // used while free!
    } state;
  };
  firstFree ──> slot[1] ──> slot[3] ──> null  (O(1) acquire & release)`,
    quandoUsar: 'Particles, projectiles, impact decals, active streaming shader uniform slots (recycling 64 fade slots across thousands of city chunks), scratch buffers for decompression/culling and sound voices.',
    evitar: 'Long-lived rare objects or wildly varying sizes (sizing every slot to the largest object wastes RAM).',
    decisoes: [
      ['What happens when the pool is full?', 'Four standard policies: (1) drop new cosmetic requests, (2) recycle the oldest or farthest/off-screen item (great for decals, audio and distant chunks), (3) grow in fixed chunks, or (4) assert in debug to tune capacity.'],
      ['Are objects coupled to the pool or generic (`Pool<T>`)?', 'Coupled objects (`Particle` owns its free flag) eliminate wrappers and prevent bypassing the pool; a generic `Pool<T>` lets you pool existing classes untouched.'],
      ['Who initializes and resets recycled objects?', 'Inside `pool.create(x, y)` guarantees full cleanup but couples the pool to constructor parameters; external `init()` decouples the pool but requires strict discipline to wipe every stale field.'],
    ],
    custo: '`O(1)` acquire/release and strong cache locality; permanently reserves max pool capacity.',
    verNoJogo: 'Run sustained bursts or walk across 30 sectors and verify the heap graph stays flat without GC sawtooth spikes.',
    busca: 'object pool pooling free list union zero bytes allocation garbage collector fragmentation particles slots',
    fichas: ['particulas', 'decal', 'instancia'],
    termos: ['pool', 'particulas', 'perfil', 'cadencia'],
    engine: ['sistemas-memoria', 'gameplay-chunks'],
    prompt: 'alocadores',
  },
  {
    id: 'spatial-partition',
    num: 20,
    parte: 'otimizacao',
    paginas: 'pp. 325-341',
    pt: 'Spatial Partition',
    en: 'Uniform Grid, Quadtree, Octree, BVH & k-d Tree',
    foco: 'Core Optimization',
    intencao: 'Locate objects efficiently by position using a spatially organized data structure, cutting `O(n)` or `O(n²)` queries down to `O(1)` or `O(log n)`.',
    comoFunciona: [
      'Without spatial partitioning, finding neighbors, testing all-pairs collision (`O(n²)`), raycasting clicks or culling trees/houses forces scanning every object in the world.',
      'In a **2D uniform grid**, map space divides into fixed cells (e.g. 32 m or 62.5 m). Any `(x, z)` maps to its cell in `O(1)` via `floor(x / cellSize)` and `floor(z / cellSize)`. When a unit moves (`move(unit, x, y)`), lists update only when it crosses a cell boundary.',
      'To prevent testing duplicate neighbor pairs across borders (A vs B and B vs A), test each cell internally and against only **half of its neighbors** (East, South, SE, SW) — covering every pair once.',
      'When density varies wildly (empty desert + dense downtown) or object sizes span orders of magnitude, switch to hierarchical or object-adaptive trees: **Quadtree (2D)**, **Octree (3D)**, **BVH**, **k-d tree** or **BSP**.'
    ],
    mecanismo: `2D Uniform Grid (O(1)):         Hierarchical Quadtree / BVH (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Test only cells in frustum / DDA ray + half of neighbors (0 duplicates).`,
    quandoUsar: 'Frustum culling, occlusion culling (walking walls front-to-back), click/tap raycasting, collision broadphase, proximity AI, chunk streaming and vegetation scattering.',
    evitar: 'When `n` is tiny (< 30 objects), where a flat contiguous linear scan wins on simplicity and CPU cache.',
    decisoes: [
      ['Flat (Grid) or hierarchical (Quadtree/Octree/BVH)?', 'Flat grids win on fairly uniform maps (`O(1)` math, zero tree hops, trivial DDA/spiral traversal); hierarchies win when huge empty regions coexist with dense clusters.'],
      ['Fixed spatial splits or object-dependent splits?', 'Grids, Quadtrees and Octrees split space at fixed boundaries (cheap for moving objects); **BSP**, **k-d trees** and **BVHs** fit splits to actual object positions (great for static geometry and raycasts, pricier to rebalance).'],
      ['Are objects stored only in the partition or also elsewhere?', 'Storing only in the partition (e.g. doubly-linked cell lists) saves memory; keeping a contiguous master array plus integer indices in the partition gives fast non-spatial sweeps too.'],
    ],
    tabela: {
      titulo: 'Choosing the Right Spatial Partition Structure',
      colunas: ['Structure', 'Split Rule', 'Typical Query', 'Best Scenario'],
      linhas: [
        ['Uniform Grid 2D/3D', 'Flat, fixed', 'O(1) per cell', 'Cities, uniform maps, dynamic broadphase'],
        ['Quadtree / Octree', 'Hierarchical, fixed', 'O(log n)', 'Open worlds with vast voids and dense hubs'],
        ['BVH (Bounding Volume)', 'Hierarchical, object-fit', 'O(log n)', 'Raycasting, triangle meshes, tight frustums'],
        ['k-d Tree / BSP', 'Hierarchical, object-fit', 'O(log n)', 'Nearest neighbor, static indoor visibility'],
      ],
    },
    custo: 'Cuts queries from `O(n²)` / `O(n)` to `O(1)` / `O(log n)`; near-zero maintenance cost for static worlds (buildings, streets, trees).',
    verNoJogo: 'Double city area (2x lots and trees) and benchmark frustum culling and tap raycast: with spatial partitioning, street-level CPU cost stays nearly flat.',
    busca: 'spatial partition uniform grid quadtree octree bvh kd tree bsp broadphase raycast frustum dda',
    fichas: ['culling', 'lod', 'dispersao', 'clipmap'],
    termos: ['culling', 'raio', 'colisao', 'streaming'],
    engine: ['motor-renderizacao', 'colisao-fisica', 'gameplay-chunks'],
    prompt: 'spatial-partition',
  },
];

export const PADROES_MAP = Object.fromEntries(PADROES.map(p => [p.id, p]));
