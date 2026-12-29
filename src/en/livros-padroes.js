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
      'Good software architecture minimizes how much code you must load into your head before making a safe change. Lower coupling between subsystems lowers the risk of distant regressions.',
      'Performance and decoupling pull in opposite directions: abstractions add indirection (pointers, virtual dispatch, copies) that hurt CPU caches. Optimizing too early freezes iteration; over-abstracting slows the game down.',
      'The practical game-dev rule is to keep boundaries simple, iterate quickly, and focus heavy engineering on the 10% of code where a profiler proves 90% of frame time is spent.'
    ],
    mecanismo: `Production balance loop:
  1. Keep pure rules and data separate from rendering and I/O
  2. Ship the simplest design that preserves the clean boundary
  3. Measure on target hardware (median, p95, memory peaks, GC)
  4. Optimize the proven hotspot behind a stable interface`,
    quandoUsar: 'Before introducing a generic framework or rewriting a module on a hunch about speed.',
    evitar: 'Building future-proof frameworks for hypothetical features, or scattering obscure micro-optimizations across cold startup code.',
    decisoes: [
      ['When should you abstract?', 'Only when real duplication or frequent change justifies the indirection. Every extra layer carries cognitive and memory cost.'],
      ['When should you trade encapsulation for speed?', 'Only after profiling exposes a hot path (frame loop, culling, physics, streaming), keeping the ugly fast path behind a clear API.'],
    ],
    custo: 'Zero runtime overhead by itself; governs the complexity budget of the whole codebase.',
    verNoJogo: 'Measure how long it takes to add a new level or material variant alongside CPU/GPU times in your main loop.',
    busca: 'architecture coupling decoupling premature optimization abstraction trade-off performance clean code',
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
    intencao: 'Encapsulate a method call or action request as a first-class data object so you can remap controls, queue work, record replays and undo actions.',
    comoFunciona: [
      'Instead of binding a key directly to `jump()`, the input handler emits a parameterized command (`execute(actor)`).',
      'Because a command is plain data, the same stream drives player controls, AI agents, deterministic replays, networked lockstep and editor undo/redo stacks.',
      'To support undo, each command stores the minimal prior state needed (such as previous tile coordinates) and implements `undo()`.'
    ],
    mecanismo: `Input / AI ──> Command { kind, target, payload, priorState }
                    │
                    ├──> execute()    (applies action to actor/scene)
                    ├──> undo()       (restores priorState)
                    └──> serialize()  (replay, network or frame queue)`,
    quandoUsar: 'Remappable controls, RTS/AI order queues, level editors with undo/redo, deterministic benchmark routes and GPU/streaming command queues.',
    evitar: 'Allocating `new Command()` every frame in garbage-collected runtimes without pooling or reusing immutable command objects.',
    decisoes: [
      ['Polymorphic class or flat struct/record?', 'Flat records in a ring buffer avoid heap allocations and stay cache-friendly; classes help mainly in tools with many bespoke behaviors.'],
      ['Bind the actor inside the command or pass it at execute time?', 'Passing the actor to `execute(actor)` lets you share one immutable command instance (Flyweight-style) across player and AI.'],
    ],
    custo: 'Very low CPU cost; watch heap allocations if commands are created per frame without an Object Pool.',
    verNoJogo: 'Record a short walk/camera command stream and replay it twice: path and measured frame times should match.',
    busca: 'command input remapping controls undo redo replay ai action queue',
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
      'A forest of 10,000 trees never stores 10,000 copies of mesh vertices, bark and leaf textures: every tree shares one intrinsic model.',
      'Each instance stores only what differs — position, scale, rotation, tint and seed (extrinsic state) — packed into a compact instance buffer or data texture.',
      'The same pattern governs terrain grids: instead of duplicating grass, road or water properties per cell, each tile holds a small 1-byte index into a shared finish table.'
    ],
    mecanismo: `Intrinsic (1x in RAM / VRAM):
  TreeModel { mesh, leafAtlas, shader }
  FinishTable[256] { baseColor, roughness, relief }

Extrinsic (Nx compact in TypedArray / InstanceBuffer):
  Instance[i] = { x, y, z, yaw, scale, finishId }`,
    quandoUsar: 'Foliage, crowds, bricks, modular facades, terrain tiles, shared material lookup tables and GPU instancing.',
    evitar: 'When every instance must mutate its own geometry or texture at runtime, or when only a handful of copies exist.',
    decisoes: [
      ['Create flyweights eagerly or lazily?', 'Eager creation removes runtime checks when the catalog is finite (e.g. material table); lazy caching saves memory when combinations are sparse.'],
      ['Pointer or small integer index?', '8-bit or 16-bit indices (`Uint8Array`/`Uint16Array`) use 4x-8x less memory than 64-bit pointers and can be fetched directly inside shaders via `texelFetch`.'],
    ],
    custo: 'Massive reduction in RAM, VRAM and draw calls; requires strict immutability of shared data.',
    verNoJogo: 'Count unique meshes, materials and textures needed to draw 1,000 copies of a prop and verify draw calls stay flat.',
    busca: 'flyweight intrinsic extrinsic shared mesh material table instancing memory vram',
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
      'A subject (physics, weather, quality governor) holds a list of observers and invokes `notify(event)` when state changes.',
      'Unrelated domains such as audio, achievements, HUD or shadow-map invalidation subscribe without polluting the subject with cross-dependencies.',
      'For high-performance engines, Nystrom highlights intrusive linked lists of observers (zero heap allocation on subscribe/unsubscribe) or a fixed pool of listener nodes.'
    ],
    mecanismo: `Subject (e.g. QualityChanged / Collision)
  ├── listeners ──> [Audio] ──> [HUD] ──> [ShadowMap]
  └── notify(event) calls each listener synchronously`,
    quandoUsar: 'Cross-domain notifications (physics to sound/achievements, scene change to HUD, WebGL context loss to recovery).',
    evitar: 'Inside tight per-frame/per-particle loops, or deep chains where A notifies B which notifies C and execution order becomes untraceable.',
    decisoes: [
      ['What happens when an observer is destroyed?', 'The classic lapsed-listener leak: in JS/C# forgotten closures pin megabytes in memory; in C++ they become dangling pointers. Always unsubscribe in `dispose()`.'],
      ['Dynamic array or intrusive linked list?', 'Intrusive lists eliminate heap allocations, though each observer can only watch one subject per next-pointer unless backed by a node pool.'],
      ['Synchronous (Observer) or asynchronous (Event Queue)?', 'Observer runs inline on the caller stack (can stall the emitter); switch to Event Queue when you need frame-budgeted deferral.'],
    ],
    custo: 'Fast dispatch, but synchronous; high memory-leak risk if subscriptions are not cleaned up.',
    verNoJogo: 'Open and close a scene 10 times and inspect a heap snapshot to verify listener/closure counts do not climb.',
    busca: 'observer events pub sub signals callback listener memory leak decoupling',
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
      'Instead of coding separate factory classes (`SpawnGreenGhost`, `SpawnBlueGhost`), one spawner takes a configured prototype and clones its properties.',
      'In modern engines, Nystrom emphasizes **prototype-based data modeling**: JSON/YAML records where a building or enemy sets `"prototype": "tower-70s"` and overrides only what differs.',
      'This removes massive data duplication across catalogs without building brittle class hierarchies.'
    ],
    mecanismo: `BasePrototype ("residential_base"): { floorHeight: 3.0, setback: 2.5, window: "slider" }
        ▲ delegates missing fields
Variant ("tower_1970s"): { prototype: "residential_base", floors: 12, louver: true }`,
    quandoUsar: 'Species catalogs, architectural families, vehicle presets, enemy archetypes and item databases.',
    evitar: 'Deep-cloning heavy geometries, textures or large TypedArrays at runtime: clone lightweight metadata and share immutable buffers (Flyweight).',
    decisoes: [
      ['Resolve inheritance at runtime or build time?', 'Flattening prototype chains during the offline Asset Conditioning step gives fast, flat runtime records with zero lookup cost.'],
      ['Live delegation or copy-on-load?', 'Copy-on-load keeps runtime lookups O(1); live delegation is mainly useful inside editors.'],
    ],
    custo: 'Near-zero if flattened at load/build time; watch out for accidental deep copies of large buffers.',
    verNoJogo: 'Edit one field on a base family prototype and verify every child variant inherits the change without duplicating files.',
    busca: 'prototype clone template data inheritance json prefab family variants',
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
    intencao: 'Ensure a class has only one global instance — a chapter dedicated to showing why Singletons usually cause more harm than good in games.',
    comoFunciona: [
      'Singleton fuses two unrelated problems: enforcing a single instance and providing global access. Most code only wanted global convenience yet pays the cost of hidden coupling.',
      'Because it is global mutable state in disguise, it hides dependencies, breaks parallelism (Web Workers / threads), ruins isolated unit tests and leaks stale state across scene reloads or graphics context loss.',
      'Better alternatives: pass dependencies explicitly via factory arguments, grab services from an owning context object, use a private assertion to guard hardware uniqueness without global access, or use a scoped Service Locator.'
    ],
    mecanismo: `Avoid:  Renderer.instance().draw()        (hidden dependency, breaks workers/tests)
Prefer: createDrawing({ renderer, light }) (explicit injection, multi-instance safe)`,
    quandoUsar: 'Almost never. At most, a private debug guard preventing duplicate initialization of a single physical device.',
    evitar: 'Scene managers, material caches, camera state, workers, audio engines or anything that must reset cleanly after reload or context loss.',
    decisoes: [
      ['Do you actually need global access?', 'Passing a context object into factory functions (`createDrawing(view)`) is cleaner, testable headless and concurrency-safe.'],
      ['What about module-level caches in JavaScript?', 'Top-level `const cache = new Map()` acts as a hidden Singleton: after WebGL context loss or seed changes, it can retain dead GPU resources.'],
    ],
    custo: 'High hidden maintenance cost, initialization/shutdown order bugs and blocked concurrency.',
    verNoJogo: 'Instantiate two independent scenes or trigger WebGL context loss and reload: any state leaking between sessions exposes a hidden Singleton.',
    busca: 'singleton global anti-pattern hidden state coupling initialization context loss',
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
      'Instead of tangled booleans (`isJumping`, `isDucking`, `isLoading`) that permit impossible combinations, an FSM enforces exactly one valid state at a time.',
      'Each state owns `onEnter()`, `update()` and `onExit()` hooks, guaranteeing deterministic cleanup (such as aborting fetches and calling `geometry.dispose()` when leaving `LOADING`).',
      'Beyond basic FSMs, the chapter introduces: (1) **Concurrent FSMs** (movement independent from equipment), (2) **HFSM** (substates inherit shared transitions from a superstate like `OnGround`) and (3) **Pushdown Automata** (push `Paused` or `Firing` and pop right back to the previous state).'
    ],
    mecanismo: `Streaming chunk lifecycle (FSM):
  UNLOADED ─> QUEUED ─> FETCHING ─> DECODING ─> UPLOADING ─> RESIDENT
      ▲         │          │           │            │           │
      └─────────┴──────────┴───────────┴────────────┴──(leave)──┘
            onExit() guarantees AbortController + deterministic dispose()`,
    quandoUsar: 'Character/AI behavior, streaming chunk lifecycles, adaptive quality governors, UI screens and game flow.',
    evitar: 'Purely continuous mathematical behavior (interpolation/physics) or deep tactical AI better served by Behavior Trees.',
    decisoes: [
      ['Static Flyweight states or allocated per transition?', 'Stateless states can be shared statically (0 allocation). Stateful ones should store timers on the owner or allocate from a pool.'],
      ['Where do enter/exit side effects belong?', 'Always inside `onEnter()` / `onExit()` on the state itself so no transition can forget to clean up timers, sounds or GPU handles.'],
    ],
    custo: 'Minimal CPU (one branch or switch); prevents inconsistent state bugs and resource leaks on cancellation.',
    verNoJogo: 'Log current state and transition cause; interrupt operations mid-flight (turn away while a chunk loads) to verify `onExit()` leaves zero leaks.',
    busca: 'state fsm finite state machine hfsm hierarchical pushdown stack transitions lifecycle ai',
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
      'While the producer writes pixels, updates cellular agents or renders a shadow cascade across several frames, readers keep seeing the intact current buffer with zero tearing or half-baked state.',
      'When writing completes, `swap()` flips only the two references in `O(1)` time without copying data.'
    ],
    mecanismo: `Frame N:   [Buffer A: reading/displaying]   [Buffer B: writing in slices...]
                                  │
                     swap() (flip pointers in O(1))
                                  ▼
Frame N+1: [Buffer B: reading/displaying]   [Buffer A: ready for next write]`,
    quandoUsar: 'Swap chains, TAA history ping-pong targets, multi-frame spread shadow maps, incremental vertex-page compaction, simulation step isolation and worker handoffs.',
    evitar: 'When doubling a huge mobile VRAM target pushes total GPU memory past the device budget (prefer sliced partial updates instead).',
    decisoes: [
      ['Swap pointers or copy buffer contents?', 'Swapping pointers is `O(1)` and instant, but requires overwriting or clearing the entire next buffer (or ping-ponging with history).'],
      ['What granularity should be buffered?', 'Either one monolithic buffer (framebuffer, shadow map) or per-entity `current`/`next` fields.'],
    ],
    custo: '`O(1)` swap; main cost is **2x memory** for the buffered resource.',
    verNoJogo: 'Spread a shadow-map rebuild over 4 frames and confirm the player never sees half-drawn shadows or flicker during the swap.',
    busca: 'double buffer ping pong swap chain tearing taa shadow atomic two buffers',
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
      'Measure elapsed wall time, clamp spikes (e.g. max 100 ms), accumulate into `lag`, step simulation in fixed deterministic chunks (`MS_PER_UPDATE`, e.g. 16 ms), and render an interpolated pose using `lag / MS_PER_UPDATE`.',
      'Fixed timesteps guarantee identical jumps, collisions and physics on 30, 60 and 120 Hz screens, avoiding numerical blow-ups from variable `dt`.',
      'Clamping elapsed time protects against the "spiral of death" after tab switches, breakpoints or slow frames.'
    ],
    mecanismo: `lag += min(now - previous, 0.1)
while (lag >= FIXED_STEP):
  updateSimulation(FIXED_STEP)
  lag -= FIXED_STEP
render(alpha = lag / FIXED_STEP)`,
    quandoUsar: 'Every interactive real-time simulation or game; vital for stable physics and smooth frame pacing.',
    evitar: 'Feeding raw variable `dt` straight into physics integration, or spinning at 120 Hz when the scene is idle on phones (use idle throttling to save battery and thermals).',
    decisoes: [
      ['Do you own the loop or does the platform?', 'In browsers (`requestAnimationFrame`) and iOS (`CADisplayLink`), the platform drives display callbacks; your code manages the fixed-step accumulator and per-frame work budget inside each tick.'],
      ['How do you manage power on mobile?', 'Drop render cadence to 20-30 Hz while the camera and scene rest, while restoring full refresh rate on the very first touch or key event.'],
      ['How do you prevent the spiral of death?', 'Cap the max simulation sub-steps per frame and profile any update that exceeds `FIXED_STEP`.'],
    ],
    custo: 'The single hottest loop in the engine; directly controls frame pacing, input latency and thermal throttling.',
    verNoJogo: 'Run the same jump and camera path at 30 Hz, 60 Hz and after backgrounding the tab for 10 seconds: speed and height must stay identical.',
    busca: 'game loop timestep fixed delta time interpolation requestanimationframe spiral of death pacing',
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
      'Never mutate the active list mid-iteration directly: defer additions and removals until after the pass so entities are neither skipped nor double-updated.'
    ],
    mecanismo: `for each entity in world.active (or batched by subsystem):
  entity.update(dt)
flushPendingSpawnsAndRemovals()`,
    quandoUsar: 'Independent dynamic actors (AI, projectiles, animations, time-sliced streaming tasks).',
    evitar: 'Polymorphic per-object `update()` calls across tens of thousands of static or dormant props (buildings, trees, rocks) — ruins CPU cache. Use batched subsystem updates instead.',
    decisoes: [
      ['Where does `update()` live?', 'On the entity (simple), on homogeneous component arrays (cache-friendly), or in batched subsystem managers.'],
      ['How should dormant objects be handled?', 'Pack active objects at the front of the array (Data Locality) or keep a separate active list instead of testing `if (active)` on thousands of idle items.'],
    ],
    custo: 'Scales linearly with active count; severe cache-miss penalty if iterating scattered heap objects.',
    verNoJogo: 'Measure update CPU time when nothing moves on screen: idle objects should cost near zero.',
    busca: 'update method simulate entities per frame coroutine time slicing dormant',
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
    intencao: 'Give behavior the flexibility of data by encoding it as compact instructions executed by a lightweight sandboxed virtual machine.',
    comoFunciona: [
      'Define a small instruction set (`OP_ADD`, `OP_PLAY_SOUND`, `OP_DAMAGE`) stored in a contiguous byte array.',
      'A stack-based VM reads opcodes sequentially, pops operands, executes safe engine primitives and pushes results.',
      'Because bytecode is dense, linear in memory and sandboxed, it outperforms tree-walking interpreters and lets designers ship rules or spells without recompiling native code.'
    ],
    mecanismo: `Data:     [OP_LITERAL, 10, OP_GET_HP, OP_ADD, OP_SET_HP]
Stack VM: push(10) ─> push(hp) ─> push(10+hp) ─> apply()`,
    quandoUsar: 'Games requiring designer-authored or modded composable behaviors (spells, card rules, safe sandboxes) where embedding Lua is too heavy.',
    evitar: 'Most Web/JS projects (where the runtime already has a JIT) or cases where simple declarative Type Objects / JSON suffice.',
    decisoes: [
      ['Stack VM or register VM?', 'Stack VMs are much simpler to write and emit smaller bytecode; register VMs execute fewer instructions per expression.'],
      ['How is bytecode authored?', 'Never hand-edit bytes: build a small visual node graph or text compiler that validates errors before emitting bytecode.'],
    ],
    custo: 'Fast linear cache execution, but high tooling cost for compiler, debugger and error diagnostics.',
    verNoJogo: 'Confirm a simple data table (Type Object) cannot solve the problem before investing in a custom VM.',
    busca: 'bytecode vm virtual machine stack opcodes scripting executable data rules',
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
      'When audio or particle internals change, only the base class needs updating.'
    ],
    mecanismo: `Base Class (primitives: move, playSound, spawnParticles, sampleGround)
   ├── Subclass A: activate() { move(); playSound(); }
   ├── Subclass B: activate() { spawnParticles(); move(); }
   └── Subclass C: activate() { sampleGround(); playSound(); }`,
    quandoUsar: 'Large catalogs of similar designer/engineer behaviors needing a clean firewall from engine internals.',
    evitar: 'When the base class bloats into a God Object importing every subsystem; in modern JS/TS, pure functions receiving a `ctx` object achieve the same safety without inheritance.',
    decisoes: [
      ['Which operations belong in the base?', 'Only primitives used by many subclasses; niche helpers should live in small external helper modules.'],
      ['How does the base obtain subsystem references?', 'Two-stage `init()`, constructor injection or passing a context object to `activate(ctx)`.'],
    ],
    custo: 'Risk of coupling centralization in the base class if the primitive surface grows unchecked.',
    verNoJogo: 'Count how many engine subsystems the base class imports: above 4 or 5, split into smaller composable helpers.',
    busca: 'subclass sandbox inheritance base class primitives powers behaviors',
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
      'Instead of coding subclasses `Oak`, `Palm`, `Tower60s`, `ArtDecoShop`, define one `Species`/`Family` Type Object and one generic instance pointing to its descriptor.',
      'Adding new plant species, vehicle kinds, building families or monster breeds becomes a pure data edit — no new class hierarchy or shader explosion.',
      'Type Objects can even inherit defaults from a parent Type Object, blending cleanly with Prototype.'
    ],
    mecanismo: `Type (shared data):  Species { name, avgHeight, crownShape, palette, stiffness }
                         ▲
Instances (many):    Plant { species: ref(Species), x, y, age, seed }`,
    quandoUsar: 'Vegetation species, vehicle catalogs, architectural families, weapons, items, monsters and data-driven biomes.',
    evitar: 'When every type needs radically different algorithmic code (combine with Strategy/Component or keyed functions instead).',
    decisoes: [
      ['Encapsulate or expose the type object?', 'Encapsulating lets instances override attributes dynamically (e.g. a dry tree shifting tint without mutating the species); exposing keeps read-only lookups simple.'],
      ['Can an instance change type at runtime?', 'With Type Object, changing type is swapping one reference/index — trivial compared to reconstructing a new subclass.'],
    ],
    custo: 'Cuts code complexity and memory (acts as a metadata Flyweight); needs schema validation on data files.',
    verNoJogo: 'Try adding a new species or building family solely by adding one table entry: if no `if/switch` needs editing, the pattern works.',
    busca: 'type object species families data driven catalog config table archetypes',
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
      'Instead of a 3,000-line monolithic `Player` class tangling physics, shaders, audio and controls, an entity becomes a thin container (or integer ID in ECS) wired to focused components.',
      'Each domain evolves in its own module and composes freely (a house can have rendering + collision + footstep material without AI).',
      'Storing components of the same type in contiguous arrays per domain unites Component with Data Locality to form modern ECS.'
    ],
    mecanismo: `Entity #42
  ├── TransformComponent (x, y, z, yaw)
  ├── MeshComponent      (page, triangle range)
  ├── CollisionComponent (AABB / layer)
  └── AudioComponent     (surface footstep kind)`,
    quandoUsar: 'Multi-faceted game objects, reusable engine modules and worlds where you want to unload one domain (distant meshes) while keeping another (collision or picking metadata).',
    evitar: 'Tiny homogeneous single-domain items (individual particles or bricks), where component indirection wastes memory and cache.',
    decisoes: [
      ['How do components talk to each other?', 'Three options: (1) shared state on the container (position/velocity), (2) direct reference when coupling is natural (render reads physics), or (3) lightweight messages for full independence.'],
      ['Where should components live in memory?', 'In contiguous per-type pools (Data Locality / Property-Centric) rather than scattered `new` heap objects.'],
    ],
    custo: 'Extra wiring overhead; without contiguous storage, adds pointer chasing.',
    verNoJogo: 'Run physics and world rules headless in Node without importing the renderer: domains should work cleanly in isolation.',
    busca: 'component ecs composition domains physics render audio decouple',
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
      'Producers push compact records to the tail of the queue and return immediately, with zero dynamic allocations when backed by a fixed ring buffer.',
      'Consumers drain the queue at the right point in the frame under a strict time or byte budget (time-slicing), prioritizing, **coalescing** duplicates and canceling stale entries.',
      'Classic example from the book: an audio queue merges 5 simultaneous collisions in one frame into 1 sound at the loudest volume instead of clipping channels.'
    ],
    mecanismo: `Fixed Ring Buffer: [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Producer: enqueue(ev) in O(1) (or coalesce duplicate)
Consumer: drain N items within the frame ms / MB budget`,
    quandoUsar: 'Audio mixing, GPU upload queues, chunk streaming, Web Worker job dispatch, shadow-map invalidation and buffered input events.',
    evitar: 'As a blanket replacement for simple direct calls: queues hide control flow, add 1+ frame latency and can create subtle feedback loops.',
    decisoes: [
      ['Events (broadcast) or messages/jobs (single consumer)?', 'Events allow multiple listeners; directed job queues simplify worker and GPU upload pipelines.'],
      ['How do you handle bursts and staleness?', 'Use **coalescing** (upgrade priority instead of duplicating a pending request) and **cancellation** (drop chunks that left view before finishing).'],
    ],
    custo: 'Ring buffer is `O(1)` with zero allocation; introduces controlled latency of one or more frames.',
    verNoJogo: 'Fire 50 sound or chunk requests in one frame: the queue should coalesce/prioritize and keep frame time under budget without spikes.',
    busca: 'event queue ring buffer async coalescing messages audio gpu upload budget',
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
      'A `Locator` stores a reference to a service interface (`Audio`, `Profiler`, `Logger`) registered during startup.',
      'Implementations can be swapped at runtime — wrapping a service in a logging/profiling **Decorator**, or binding a silent **Null Service** when hardware is unavailable or during headless tests.',
      'Unlike Singleton, the concrete class never enforces global uniqueness and can be replaced freely.'
    ],
    mecanismo: `Caller ──> Locator.audio() ──> Audio Interface
                                  ├── RealAudio (production)
                                  ├── LoggedAudio (decorator)
                                  └── NullAudio (fallback / headless test)`,
    quandoUsar: 'Optional cross-cutting services like in-game telemetry/profiling, logging or audio with silent fallback.',
    evitar: 'As an excuse to hide core domain dependencies; explicit parameter injection is clearer and safer.',
    decisoes: [
      ['What if no service is registered?', 'Initialize the locator with a **Null Service** so callers never scatter `if (audio != null)` checks everywhere.'],
      ['Global scope or restricted scope?', 'Restricting lookup to a subsystem base class reduces global coupling.'],
    ],
    custo: 'One indirect call; defers dependency wiring until runtime.',
    verNoJogo: 'Swap the real service for a Null Service or timing Decorator in automated tests without changing caller code.',
    busca: 'service locator null service decorator audio logger profiler dependency',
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
      'Modern CPUs are hundreds of times faster than RAM. On every *cache miss*, the CPU stalls waiting for a full 64-byte cache line to arrive from main memory.',
      'Classic object-oriented layouts scatter instances across the heap and force *pointer chasing*, wasting almost every fetched cache line.',
      'Three core remedies: (1) **Contiguous arrays** of homogeneous components, (2) **Packed active arrays** (compacting active elements at the front with *swap-and-pop* on removal) and (3) **Hot/Cold Splitting** & **SoA (Structure of Arrays)**, separating the few hot floats read every frame (`x, y, z, radius`) from cold metadata.'
    ],
    mecanismo: `AoS (slow culling — drags cold metadata into cache):
  [{ x,y,z,r, name, text, color, walls, ... }, { ... }]

SoA + Hot/Cold (fast — 4 bounds per 64B cache line):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // read every frame
  coldDetail = [ ... ]                                         // read only if visible`,
    quandoUsar: 'Any hot loop over hundreds or thousands of items: frustum/occlusion culling, particles, plants, collision, physics, animation and instance buffer packing.',
    evitar: 'Cold UI, menus or one-off loaders where readable plain objects matter far more than microseconds.',
    decisoes: [
      ['How do you keep arrays dense on removal?', 'Swap the removed element with the last active element (`swap-and-pop`) and decrement `activeCount`: `O(1)` removal with zero holes or `if (active)` branches.'],
      ['How do you handle polymorphism without losing cache?', 'Store homogeneous collections per concrete type (trees in one array, herbs in another) instead of mixed arrays of virtual pointers.'],
      ['What about JavaScript / WebGL?', 'Replacing thousands of small JS objects and tiny `Float32Array`s with a few flat `TypedArray`s cuts heap overhead and GC pauses by 5x-10x alongside CPU cache gains.'],
    ],
    custo: 'Often yields **3x-50x** speedups in hot CPU loops; requires integer-indexed code and careful add/remove bookkeeping.',
    verNoJogo: 'Benchmark a culling or update loop over 10,000 items before (scattered objects) and after (`Float32Array` SoA), tracking both CPU ms and GC pauses.',
    busca: 'data locality cache miss l1 l2 soa aos hot cold splitting typedarray gc swap and pop',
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
      'Primary state (local scene transforms, camera matrices, edited lot geometry) changes often, and expensive derived data (world matrices, sorted multi-draw lists, shadow maps, occlusion skylines) depends on it.',
      'Mutations simply set a boolean `dirty = true` (or bump a version integer) in `O(1)` without recomputing immediately.',
      'When the consumer needs the derived result (e.g. at draw time), it reuses the cached output if clean, or recomputes once and clears the flag if dirty.'
    ],
    mecanismo: `moveCamera() or editLot() ──> dirty = true (O(1), zero work)
                                  │
at render time: if (!dirty) reuseCachedResult()
                else        recompute(); dirty = false`,
    quandoUsar: 'Scene graph world transforms, frustum culling and multi-draw sorting when the camera has not moved, distance LOD switching, occlusion skylines when only rotating in place, static shadow maps and UI layout.',
    evitar: 'When inputs change and are read every single frame anyway, or when deferring too long triggers a giant stall when finally read.',
    decisoes: [
      ['When should the flag be cleared?', 'On demand at read time (maximum savings), at fixed frame checkpoints (prevents sudden spikes) or asynchronously in background slices.'],
      ['How fine-grained should tracking be?', 'Too coarse (whole scene) recomputes unchanged work; too fine (per vertex) wastes memory managing flags. Track per chunk, page or camera.'],
    ],
    custo: '1 bit or integer version; main risk is forgetting to mark `dirty = true` on a mutation path (stale visuals).',
    verNoJogo: 'Hold the camera still and profile CPU preparation: frustum culling, batch sorting and static map updates should drop near zero.',
    busca: 'dirty flag lazy recompute cache scene graph matrices frustum shadow version',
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
      'Allocate a contiguous array of `N` slots upfront. Each slot tracks whether it is in use or free.',
      'To acquire and release in `O(1)` without scanning, use an **intrusive free list**: each unused slot stores the index/pointer of the next free slot inside its own inactive memory.',
      'Releasing pushes the slot back onto the free-list head — zero OS heap calls, zero fragmentation and zero GC pauses.'
    ],
    mecanismo: `Pool[64] (contiguous memory):
  [ used | free─┐ | used | free─┐ | free(end) ]
                └───────────────┘   ▲
  firstFree ────────────────────────┘  (acquire & release in O(1))`,
    quandoUsar: 'Particles, projectiles, impact decals, active streaming shader uniform slots (recycling 64 fade slots across thousands of city chunks), scratch buffers for decompression/culling and sound voices.',
    evitar: 'Long-lived rare objects or wildly varying sizes (sizing every slot to the largest object wastes RAM).',
    decisoes: [
      ['What happens when the pool is full?', 'Four standard policies: (1) drop new cosmetic requests, (2) recycle the oldest or farthest/off-screen item (great for decals and distant chunks), (3) grow in fixed chunks, or (4) assert in debug to tune capacity.'],
      ['Who resets recycled state?', 'Always wipe every field on acquire/release (`reset()`): any stale field creates ghost bugs from the previous owner.'],
    ],
    custo: '`O(1)` acquire/release and strong cache locality; permanently reserves max pool capacity.',
    verNoJogo: 'Run sustained bursts or walk across 30 sectors and verify the heap graph stays flat without GC sawtooth spikes.',
    busca: 'object pool pooling free list allocation garbage collector fragmentation particles slots',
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
      'Without spatial partitioning, finding neighbors, testing collisions, raycasting clicks or culling trees/houses forces scanning every object in the world.',
      'In a **2D uniform grid**, map space is divided into fixed cells (e.g. 32 m or 62.5 m). Any `(x, z)` maps to its cell in `O(1)` via `floor(x / cellSize)` and `floor(z / cellSize)`.',
      'When object density or sizes vary wildly across the world, hierarchical trees shine: **Quadtree (2D)**, **Octree (3D)**, **BVH (Bounding Volume Hierarchy)**, **BSP** and **k-d tree**.'
    ],
    mecanismo: `2D Uniform Grid (O(1)):         Quadtree / BVH Hierarchy (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Query only cells inside the frustum or crossed by the ray (2D DDA).`,
    quandoUsar: 'Frustum culling, front-to-back wall occlusion culling, click/touch raycasting, collision broadphase, AI proximity queries, chunk streaming and foliage scattering.',
    evitar: 'Tiny sets (`n < 30`) where a flat contiguous array loop is faster and simpler.',
    decisoes: [
      ['Flat uniform grid or hierarchical tree (Quadtree/BVH)?', 'Uniform grids win in urban/regular worlds (`O(1)` index math, trivial front-to-back spiral and DDA ray traversal). Quadtree/BVH wins when sizes or density vary by orders of magnitude.'],
      ['How big should each cell be?', 'Rule of thumb: roughly 2x the typical queried object size, or aligned cleanly to streaming/LOD chunk tiers (e.g. 250 m -> 62.5 m -> 31.25 m).'],
      ['How do you handle objects crossing cell borders?', 'Small items live in one cell by center (queries include neighbors); large items register in every overlapping cell or stay in a higher tree level.'],
    ],
    custo: 'Cuts `O(n²)` / `O(n)` down to `O(1)` / `O(log n)`; maintenance cost is nearly zero for static scenery (buildings, streets, trees).',
    verNoJogo: 'Double your map area (2x lots and trees) and measure street-level culling and touch raycast time: CPU cost should stay virtually constant.',
    busca: 'spatial partition grid uniform quadtree octree bvh kd tree bsp broadphase raycast frustum',
    fichas: ['culling', 'lod', 'dispersao', 'clipmap'],
    termos: ['culling', 'raio', 'colisao', 'streaming'],
    engine: ['motor-renderizacao', 'colisao-fisica', 'gameplay-chunks'],
    prompt: 'spatial-partition',
  },
];

export const PADROES_MAP = Object.fromEntries(PADROES.map(p => [p.id, p]));
