// Complete reference for all 16 chapters of "Game Engine Architecture", 2nd Edition (Jason Gregory, CRC Press, 2015).
// English edition served under /livros/engine. Same IDs and structure as ../livros-engine.js.

export const LIVRO_ENGINE = {
  id: 'engine',
  titulo: 'Game Engine Architecture',
  subtitulo: 'End-to-end game engine design: from memory and caches to rendering pipelines, physics, audio and world streaming',
  autor: 'Jason Gregory (Lead Programmer, Naughty Dog)',
  edicao: '2nd Edition (CRC Press, 2015 · ISBN 978-1-4665-6006-2 · 5 parts · 16 chapters · 1,018 pages)',
  url: 'https://www.gameenginebook.com/',
};

export const PARTES_ENGINE = {
  fundacoes: 'I · Foundations',
  baixoNivel: 'II · Low-Level Engine Systems',
  graficos: 'III · Graphics, Motion and Sound',
  gameplay: 'IV · Gameplay',
  conclusao: 'V · Conclusion',
};

export const ENGINE = [
  {
    id: 'arquitetura-runtime',
    num: 1,
    parte: 'fundacoes',
    paginas: 'pp. 3-62',
    pt: 'Introduction & Runtime Engine Architecture',
    en: 'Layered Runtime Stack & Asset Pipeline',
    foco: 'System Overview',
    resumo: 'Frames a game engine as a soft real-time interactive simulation, maps the full layered runtime stack from hardware to gameplay, and draws a sharp line between offline content tools and the runtime engine.',
    secoes: [
      ['1.1-1.3', 'Game teams, games and engines', 'Clarifies team roles (engineers, artists, designers) and defines video games as soft real-time 3D simulations where missing a frame deadline degrades fluidity without crashing.'],
      ['1.4-1.5', 'Engine differences across genres & survey', 'Explains why FPS (tight interiors, PVS/portals), racing (high-speed streaming, distant LOD) and open worlds demand different trade-offs, surveying Quake, Unreal, Source, Frostbite, CryENGINE, Unity and proprietary engines.'],
      ['1.6', 'Runtime engine architecture layers', 'Maps the canonical bottom-up stack: Target Hardware -> Drivers -> OS -> SDKs/Middleware -> Platform Independence Layer -> Core Systems (memory, containers, math) -> Resource Manager -> Rendering, Collision/Physics, Animation, HID, Audio -> Gameplay Foundation -> Game-Specific Subsystems.'],
      ['1.7', 'Tools & the Asset Conditioning Pipeline', 'DCC tools (Blender, Maya, Photoshop) output raw, heavy, human-friendly formats. The offline Asset Conditioning Pipeline transforms them into compact binary data ready for direct GPU/CPU consumption.'],
    ],
    arquitetura: `┌──────────────────────────────────────────────────────────┐
│  Game-Specific Subsystems (rules, camera, UI, AI)        │
├──────────────────────────────────────────────────────────┤
│  Gameplay Foundation (objects, chunks, streaming, events)│
├──────────────┬──────────────┬──────────────┬─────────────┤
│  Rendering   │ Physics/Col. │  Animation   │  Audio/HID  │
├──────────────┴──────────────┴──────────────┴─────────────┤
│  Resource Manager  ·  Core Systems (Memory, Math, Jobs)  │
├──────────────────────────────────────────────────────────┤
│  Platform Layer  ·  OS / Browser  ·  Drivers / GPU       │
└──────────────────────────────────────────────────────────┘`,
    decisoes: [
      ['Raw vs. conditioned assets', 'Never make end-user hardware (especially phones) parse text, recompute smooth normals or decode raw RGBA images that could be conditioned offline at build time.'],
      ['Strict layer boundaries', 'Lower layers never depend on upper layers: pure geometry and world rules must not import the DOM or renderer, enabling headless Node tests and worker execution.'],
    ],
    armadilhas: 'Mixing gameplay logic into rendering code and letting expensive asset conversion happen during player startup.',
    busca: 'architecture layers runtime asset conditioning pipeline dcc engines unreal unity naughty dog soft real time',
    fichas: ['instancia', 'lod', 'culling'],
    termos: ['cpu', 'gpu', 'streaming'],
    padroes: ['arquitetura-performance', 'component'],
    prompt: 'texturas-gpu',
  },
  {
    id: 'ferramentas-perfil',
    num: 2,
    parte: 'fundacoes',
    paginas: 'pp. 63-96',
    pt: 'Tools of the Trade & Profiling',
    en: 'Version Control, Builds, Profilers & Leak Detection',
    foco: 'Engineering',
    resumo: 'Covers the engineering toolchain needed for production engines: version control (including large binary assets), build configurations, CPU/GPU profilers and memory leak/corruption detectors.',
    secoes: [
      ['2.1-2.2', 'Version control and build configurations', 'Separates source code from heavy binary assets, reviews safe branching/merging and contrasts Debug vs. optimized Profile/Release builds (never benchmark Debug builds!).'],
      ['2.3', 'Profiling tools', 'Contrasts instrumented profilers (exact scope timing, overhead on tiny functions) with statistical sampling profilers (low overhead, reveals true CPU hotspots), plus GPU profilers (RenderDoc, PIX, Metal/Xcode, timer queries).'],
      ['2.4-2.5', 'Memory leak and corruption detection', 'Tracks unmatched allocations without `free`/`dispose`, comparative heap snapshots (opening/closing a scene N times), guard bytes and use-after-free checks.'],
    ],
    arquitetura: `Reliable benchmarking discipline:
  1. Optimized production build on real target hardware
  2. Deterministic route (same camera path, seed and lighting)
  3. Paired alternating A/B runs (before vs. after)
  4. Track median, p95, CPU/GPU peaks and post-GC memory`,
    decisoes: [
      ['Sampling vs. Instrumentation', 'Use sampling first to uncover real hotspots without distorting execution; add instrumentation (`performance.mark`) on coarse phases like startup, streaming and render passes.'],
      ['What proves a win or regression?', 'A single noisy run proves nothing: alternate before/after builds on the same machine and require paired intervals that do not cross zero.'],
    ],
    armadilhas: 'Judging performance by average FPS (which hides p95/p99 stutters) or trusting desktop emulation to represent phone VRAM limits and tile-based GPUs.',
    busca: 'profiler profiling sampling instrumentation memory leak benchmark build release',
    fichas: ['instancia', 'lod'],
    termos: ['perfil', 'orcamento', 'cadencia'],
    padroes: ['arquitetura-performance'],
    prompt: 'floresta',
  },
  {
    id: 'engenharia-cache',
    num: 3,
    parte: 'fundacoes',
    paginas: 'pp. 97-164',
    pt: 'Data, Memory, Pipelines & CPU Caches',
    en: 'Fundamentals of Software Engineering · Memory & Caches',
    foco: 'Core Optimization',
    resumo: 'Goes down to silicon reality: numeric formats, struct alignment, L1/L2/L3 cache hierarchies, superscalar instruction pipelines and why memory layout dominates modern performance.',
    secoes: [
      ['3.1-3.2', 'Numeric representations and memory layout', 'IEEE-754 float/half-float, signed/unsigned integers, big vs. little endianness, virtual memory & paging, struct padding and alignment (reordering fields shrinks structs for free; 16-byte SIMD alignment), Load-Hit-Store (LHS) hazards, text/data/BSS/stack/heap segments, and KB (10³) vs. KiB (2¹⁰).'],
      ['3.3', 'Catching and handling errors', 'Separates programming bugs (caught loudly via assertions during development/testing) from runtime environment failures (corrupt files, dropped networks, WebGL context loss) requiring graceful recovery.'],
      ['3.4.1', 'The parallelism paradigm shift', 'Single-core clock scaling stalled; modern gains come from multicore parallelism, SIMD vectorization and reducing memory bandwidth bottlenecks.'],
      ['3.4.2', 'Memory caches (I-Cache & D-Cache)', 'An L1 hit takes ~3-4 cycles while RAM takes 150-300 cycles. Hardware fetches 64-byte cache lines and prefetches automatically when access is linear and predictable.'],
      ['3.4.3', 'Instruction pipelining & superscalar CPUs', 'Unpredictable data-dependent branches cause *branch misprediction* pipeline flushes; branchless math or sorted streams eliminate pipeline stalls.'],
    ],
    arquitetura: `Relative CPU memory access latency:
  Register   ~   1 cycle   ▓
  L1 Cache   ~   4 cycles  ▓▓
  L2 Cache   ~  12 cycles  ▓▓▓▓
  L3 Cache   ~  40 cycles  ▓▓▓▓▓▓▓▓
  Main RAM   ~ 250 cycles  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`,
    decisoes: [
      ['Vertex attribute packing', 'Replacing `Float32` with normalized `Int16`, `Int8` normals and `Float16` UVs shrinks vertices from ~48-64 B to ~24-28 B, halving GPU memory bandwidth and doubling vertex cache utilization.'],
      ['Assertions vs. fallbacks', 'Fail loud in tests when data formats or shader anchors drift; ship clean fallbacks at runtime (e.g. keep plain shells if a chunk download fails).'],
    ],
    armadilhas: 'Assuming fewer ALU instructions always run faster: recomputing a cheap value often beats suffering a single RAM cache miss to load it.',
    busca: 'cache l1 l2 l3 ram cache line padding alignment half float pipeline branch misprediction simd',
    fichas: ['instancia', 'culling'],
    termos: ['cpu', 'perfil', 'vertices'],
    padroes: ['data-locality', 'flyweight'],
    prompt: 'data-locality',
  },
  {
    id: 'matematica-3d',
    num: 4,
    parte: 'fundacoes',
    paginas: 'pp. 165-228',
    pt: '3D Math, Bounding Volumes & SIMD',
    en: 'Vectors, Matrices, Quaternions, Frusta & PRNGs',
    foco: 'Math',
    resumo: 'Unifies practical 3D math for games: coordinate spaces, dot/cross products, transformation and normal matrices, quaternions and SQT, bounding volumes (AABB, OBB, spheres, frusta), SIMD intrinsics and deterministic PRNGs.',
    secoes: [
      ['4.1-4.2', 'Points, vectors and coordinate systems', 'Points vs. vectors, dot product (angles, projections, lighting), cross product (surface normals), linear interpolation (`lerp`) and left-handed vs. right-handed systems.'],
      ['4.3', 'Matrices and coordinate spaces', 'Homogeneous 4x4 matrices (`w=1` points vs. `w=0` directions), Model -> World -> View -> Clip transforms, fast orthonormal inverses (`M^T`), Gram-Schmidt re-orthogonalization, transforming normals via the **inverse transpose `(M^-1)^T`** (critical under non-uniform scale!) and row-major vs. column-major storage.'],
      ['4.4-4.5', 'Quaternions, Euler, SQT & Dual Quaternions', 'Why Euler pitch/yaw/roll suffers *gimbal lock*, unit quaternions for 4-float rotations (`v\' = q·v·q^-1`), shortest-arc hemisphere check (`if dot(q1,q2) < 0` negate one!) before `SLERP`/`NLERP`, Dual Quaternions for rigid transforms, and compact **SQT** (Scale + Quaternion + Translation) animation transforms.'],
      ['4.6', 'Useful geometric primitives', 'Rays/segments (Moller-Trumbore ray-triangle), planes (`n·p + d = 0`), bounding spheres, AABBs (fast overlap), OBBs (tighter under rotation) and frusta (6 planes extracted directly via Gribb-Hartmann from View-Projection for culling).'],
      ['4.7-4.8', 'SIMD math and pseudo-random number generators', 'SSE/NEON processing 4 floats per instruction; fast deterministic PRNGs (LCG, Mersenne Twister, Xorshift) keyed by stable seeds.'],
    ],
    arquitetura: `3D space pipeline:
  Local (Model) ─[M]─> World ─[V]─> View ─[P]─> Clip ─[÷w]─> NDC ─> Screen
  Extract 6 Frustum planes directly from P×V for fast visibility culling.`,
    decisoes: [
      ['SLERP vs. NLERP', 'SLERP keeps constant angular speed (ideal for cameras); NLERP is much cheaper, commutative and indistinguishable over short animation steps.'],
      ['Sphere vs. AABB vs. OBB for culling', 'Spheres are rotation-invariant and cost 6 dot products against the frustum (great broad filter); AABBs fit buildings and city blocks much tighter.'],
    ],
    armadilhas: 'Transforming normals with a non-uniformly scaled model matrix (skews lighting) or sharing one global PRNG stream across subsystems (adding one rock reshuffles every tree).',
    busca: '3d math vectors matrices dot cross quaternion slerp nlerp gimbal lock aabb obb frustum simd prng seed',
    fichas: ['quaternion', 'culling', 'ruido'],
    termos: ['quaternion', 'semente', 'raio', 'culling'],
    padroes: ['spatial-partition', 'dirty-flag'],
    prompt: 'camera',
  },
  {
    id: 'sistemas-memoria',
    num: 5,
    parte: 'baixoNivel',
    paginas: 'pp. 231-296',
    pt: 'Start-Up, Memory Allocators & Containers',
    en: 'Engine Support Systems · Custom Allocators & Fragmentation',
    foco: 'Core Optimization',
    resumo: 'Shows how commercial engines eliminate allocation stalls and memory fragmentation using specialized allocators (Stack, Pool, Single-Frame, Double-Buffered), cache-friendly containers and hashed integer IDs instead of strings.',
    secoes: [
      ['5.1', 'Deterministic start-up and shut-down', 'Never rely on implicit static initialization order; start subsystems explicitly in dependency order and tear them down in exact reverse order.'],
      ['5.2.1', 'High-performance custom allocators', 'Golden rule: never hit the general heap inside the frame loop. Use **Stack Allocators** (push level data, pop all at once), **Double-Ended Stacks**, **Pool Allocators** (fixed blocks `O(1)`), **Single-Frame Allocators** (reset pointer to zero every frame — zero `free`!) and **Double-Buffered Allocators** (data lives across frame N and N+1).'],
      ['5.2.2', 'Memory fragmentation & incremental defragmentation', 'Even with 100 MB free in total, tiny holes block a 10 MB contiguous request. Fight fragmentation with pools, lifetime grouping and **incremental relocation/compaction** (move a few live blocks per frame and update handles).'],
      ['5.3', 'Containers and real-world complexity', 'Big-O alone misleads: contiguous arrays crush linked lists in cache; open-addressing hash tables avoid pointer chasing; pre-reserve capacity to avoid silent vector reallocations.'],
      ['5.4-5.5', 'Strings, Hashed String IDs (SIDs) & config', 'Dynamic strings compare slowly and fragment heaps. Use **String Interning** and **Hashed String IDs** (CRC32 / FNV-1a 32/64-bit integers) at runtime, UTF-8 vs. UTF-16 localization tables for UI text, and layered config/CVar overrides.'],
    ],
    arquitetura: `Allocators matched to lifetime:
  [ Permanent (LSR) ] ──> Allocated once at startup
  [ Level / Sector  ] ──> Stack / Pool + incremental compaction
  [ Per-Frame Temp  ] ──> Single-Frame Scratch Buffer (reset to 0 in O(1))`,
    decisoes: [
      ['Single-Frame scratch buffers in JS/WebGL', 'Preallocate reusable TypedArrays (for frustum lists, sorting, decompression) and reset `length = 0` each frame — eliminates hundreds of MB of GC churn.'],
      ['String keys in hot loops', 'Replacing string keys like `"12 -5"` in a `Map` with a packed integer `((ix & 0xffff) << 16) | (iy & 0xffff)` eliminates thousands of short-lived allocations per second.'],
    ],
    armadilhas: 'Letting fragmented GPU mega-buffers retain 40%+ dead vertices after meshes leave until incremental compaction repacks live ranges.',
    busca: 'memory allocator stack pool single frame double buffered fragmentation defragmentation compaction string hash sid container',
    fichas: ['instancia', 'particulas', 'decal'],
    termos: ['pool', 'perfil', 'cpu'],
    padroes: ['object-pool', 'data-locality', 'double-buffer', 'singleton'],
    prompt: 'alocadores',
  },
  {
    id: 'recursos-streaming',
    num: 6,
    parte: 'baixoNivel',
    paginas: 'pp. 297-338',
    pt: 'File System & Resource Manager',
    en: 'Async I/O, Asset Conditioning, GUIDs & Streaming',
    foco: 'Loading & Streaming',
    resumo: 'Details how to organize, condition, identify, asynchronously stream, cache and deterministically release every asset in a game (meshes, textures, audio and world chunks).',
    secoes: [
      ['6.1', 'File system & Asynchronous File I/O', 'Virtual vs. physical paths, contiguous archive packing (fewer seeks/HTTP round-trips) and **prioritized asynchronous I/O with cancellation** so the main thread never blocks waiting on disk or network.'],
      ['6.2.1', 'Offline resource management & tool chain', 'Asset Conditioning Pipeline, dependency tracking (rebuilding only affected outputs), platform-native texture compression (ASTC/BC7/ETC2) and content hashes for cache validation.'],
      ['6.2.2', 'Runtime Resource Manager', '**Resource GUIDs** (stable unique IDs), **Resource Registry** (ensures each asset lives in RAM/VRAM only once), **reference counting** for deterministic lifetime and eviction, **priority streaming** and **post-load initialization** (pointer/handle fix-up and sliced GPU upload).'],
    ],
    arquitetura: `Resource Pipeline:
  Offline (Build):  Source (WebP/JSON/OBJ) ─> Condition (ASTC / Binary / Hash) ─> Bundle
  Runtime (Game):   Async Fetch (priority) ─> Worker Decode ─> Registry (1x) ─> Sliced GPU Upload ─> Dispose (ref=0)`,
    decisoes: [
      ['One monolith or per-sector files?', 'Ship a tiny initial core (LSR + coarse horizon) for fast first paint; stream small per-sector files (~10-50 KB) on demand as the camera moves.'],
      ['When to evict resident resources?', 'Enforce a hard VRAM ceiling (distance-based LRU with hysteresis so borders do not thrash), freeing both GPU objects (`dispose()`) and CPU backing stores (`ArrayBuffer.transfer(0)`).'],
    ],
    armadilhas: 'Loading duplicate copies for lack of a registry, holding CPU TypedArrays alive after GPU upload, or forgetting to cancel in-flight fetches when the camera leaves a zone.',
    busca: 'resource manager files async io streaming guid registry refcount asset pipeline dispose cache vram',
    fichas: ['lod', 'clipmap', 'splat'],
    termos: ['streaming', 'mip-streaming'],
    padroes: ['flyweight', 'state', 'event-queue'],
    prompt: 'setores',
  },
  {
    id: 'loop-multiprocessamento',
    num: 7,
    parte: 'baixoNivel',
    paginas: 'pp. 339-380',
    pt: 'Game Loop, Time & Multiprocessor Job Systems',
    en: 'Abstract Timelines, Clocks & Parallel Jobs',
    foco: 'Parallelism & Pacing',
    resumo: 'Deep-dives into abstract timelines (real time, game time, pausable local clocks), high-resolution timers and multicore architectures — culminating in modern Job Systems.',
    secoes: [
      ['7.1-7.3', 'Rendering loop & Game Loop styles', 'Engine-driven loops vs. platform callback loops (browser `requestAnimationFrame`) and window message pumps.'],
      ['7.4-7.5', 'Abstract timelines & measuring time', 'Separates **real time** (UI, fades, streaming) from **game time** (pausable, slow-motion, construction timeline) and **local timelines**; uses monotonic high-res timers (`performance.now()`), breakpoint clamping and clean rate-to-speed conversion.'],
      ['7.6.1-7.6.4', 'From Fork/Join & One-Thread-per-Subsystem to real scaling', 'Explains why dedicating one thread per subsystem leaves fast threads idle waiting on the slowest bottleneck.'],
      ['7.6.5-7.6.6', 'Job Systems & asynchronous design', 'Splits work into small independent **jobs** drained by a fixed worker pool (1 per free core) with work-stealing queues, atomic counters/DAG dependencies and 64-byte padding to avoid **false sharing** between cores; pairs on the Web with zero-copy `Transferable` `ArrayBuffer`s.'],
      ['7.7', 'Networked multiplayer loops', 'Overview of client-server vs. peer-to-peer synchronization (Quake II case study).'],
    ],
    arquitetura: `Scaling parallelism:
  Weak: [Thread A: 14ms] [Thread B: 3ms (idle)] [Thread C: 2ms (idle)]
  Strong (Job System):
        Job Queue: [Chunk1][Chunk2][MeshA][Leaves][Decode]
        Worker 1:  [Chunk1][Leaves]
        Worker 2:  [Chunk2][Decode]   <── automatic load balance`,
    decisoes: [
      ['How many workers on mobile vs. desktop?', 'On mobile (especially iOS WebKit), spawning 4 workers that each clone the whole map blows up peak RAM. Run **1 lean worker** handling 1 chunk/job at a time with zero-copy transfers.'],
      ['Multiple abstract timelines', 'Keep UI, camera damping and streaming on real time while letting gameplay or construction playback pause and scrub freely.'],
    ],
    armadilhas: 'Structured-cloning giant JS object graphs across workers (RAM spikes + serialization pauses) instead of transferring flat `TypedArray`s, or accepting stale job replies after a seed/scene change.',
    busca: 'game loop clock timeline multiprocessor threads workers job system fork join parallel async transferable',
    fichas: ['quaternion', 'vento', 'wfc'],
    termos: ['loop', 'passo', 'cadencia', 'orcamento'],
    padroes: ['game-loop', 'event-queue', 'double-buffer'],
    prompt: 'job-system',
  },
  {
    id: 'entrada-hid',
    num: 8,
    parte: 'baixoNivel',
    paginas: 'pp. 381-410',
    pt: 'Human Interface Devices (HID)',
    en: 'Dead Zones, Filtering, Gestures & Input Contexts',
    foco: 'Interaction',
    resumo: 'Explains how to abstract keyboards, mice, touchscreens and gamepads into logical actions with dead zones, smoothing, gesture/sequence detection and input contexts.',
    secoes: [
      ['8.1-8.4', 'Device kinds, polling vs. events & outputs', 'Digital buttons, analog axes, pointers/touch and haptic feedback.'],
      ['8.5', 'Game engine HID architecture', '**Scaled radial dead zones** (beating naive axial dead zones on analog sticks and eliminating micro-jitter on touch taps), framerate-independent exponential smoothing (`1 - exp(-k*dt)`), edge detection (`down`/`wasDown`/`wentDown`/`wentUp`), **chords and sequences**, **physical-to-logical action mapping** and **input context stacks** (menu vs. walking vs. inspection).'],
      ['8.6', 'HID in practice', 'Selectively disabling input during transitions, framerate-independent look sensitivity and honoring `prefers-reduced-motion`.'],
    ],
    arquitetura: `Hardware (Keyboard / Mouse / Touch / Gamepad)
   ─> Normalization & Dead Zone (e.g. drag > 8px != tap)
   ─> Active Context (Walk / Orbit / Inspect)
   ─> Logical Action (Move, Look, Pick, Back)`,
    decisoes: [
      ['Tap vs. drag on touchscreens', 'Combine a distance threshold (<= 8 px) and duration cap (<= 600 ms) to separate selection taps from camera drags, clearing state on `pointercancel`.'],
      ['Input contexts', 'Scope key/gesture bindings to the active mode so `Escape`, arrows or taps never trigger conflicting actions across layers.'],
    ],
    armadilhas: 'Hardcoding raw key codes inside camera/character logic, or dropping brief button presses that occur between two fixed physics steps.',
    busca: 'hid input keyboard mouse touch dead zone gesture context gamepad',
    fichas: ['quaternion'],
    termos: ['loop', 'passo'],
    padroes: ['command', 'state'],
    prompt: 'pulo',
  },
  {
    id: 'depuracao-profiling',
    num: 9,
    parte: 'baixoNivel',
    paginas: 'pp. 411-440',
    pt: 'Debugging, Profiling & Memory Stats',
    en: 'Debug Drawing, In-Game Profiling & Leak Telemetry',
    foco: 'Observability',
    resumo: 'Covers the built-in diagnostic tools serious engines ship internally: debug drawing (boxes, rays, vectors), free debug cameras, deterministic captures, hierarchical in-game profiling and per-subsystem memory budgets.',
    secoes: [
      ['9.1-9.2', 'Channeled logging & Debug Drawing API', 'Filterable log channels and lightweight debug drawing (lines, spheres, AABBs, frusta, normals, rays) to visually audit culling, collision and LOD.'],
      ['9.3-9.7', 'Debug menus, console, free camera & captures', 'Runtime toggles per effect (`?off=mirror,shadow`), detached debug camera to inspect culling from outside, frozen clock/wind for pixel-exact comparisons and automated screenshots.'],
      ['9.8', 'In-Game Profiling', 'Live hierarchical frame timings on screen (CPU per subsystem, GPU timer queries, p95, draw calls, triangles) — indispensable on real phones where DevTools cannot easily attach.'],
      ['9.9', 'In-Game Memory Stats & Leak Detection', 'Explicit memory budgets per bucket (Textures, Geometry, Render Targets, Shadow Maps, JS Heap) displayed live to verify flat memory over long walks.'],
    ],
    arquitetura: `In-Game Telemetry HUD (?perf=1):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triangles | Passes
  VRAM buckets: [Textures] [Geometry] [Targets] [Shadows] [Streaming]
  JS Heap + Active / Freed Streaming Slots`,
    decisoes: [
      ['On-device telemetry for real phones', 'Desktop emulators hide tile-based GPU costs and iOS jetsam kills. An optional lightweight `?perf=1` HUD exposes real behavior on physical devices.'],
      ['Visual diagnostic modes', 'Clay/grey modes (`?grey`), mask views, culling boxes and paired side-by-side captures replace guesswork with visual proof.'],
    ],
    armadilhas: 'Leaving debug instrumentation allocating strings even when disabled, or trusting measurements taken only on a fast workstation.',
    busca: 'debug profiling telemetry hud memory stats leak free camera capture logging',
    fichas: ['culling', 'lod', 'ao'],
    termos: ['perfil', 'orcamento', 'cadencia', 'cpu', 'gpu'],
    padroes: ['service-locator'],
    prompt: 'floresta',
  },
  {
    id: 'motor-renderizacao',
    num: 10,
    parte: 'graficos',
    paginas: 'pp. 443-542',
    pt: 'The Rendering Engine',
    en: 'Pipeline, Culling, Batching, Instancing, LOD, PBR & Post',
    foco: 'Graphics & Performance',
    resumo: 'The centerpiece graphics chapter: depth-buffered rasterization, hardware texture compression, GPU pipeline (Early-Z, shaders, AA), application stage (frustum/occlusion culling, PVS, portals, state sorting, batching, instancing, LOD), PBR/IBL/HDR/GI/Deferred and post-processing.',
    secoes: [
      ['10.1', 'Foundations of depth-buffered rasterization', 'Indexed meshes, CCW winding, post-transform vertex cache optimization, **hardware-compressed texture formats** (BC1-BC7, ETC2, ASTC 4x4-8x8 — 4x less VRAM & bandwidth!), mipmap chains (+33% memory), anisotropic filtering, Cook-Torrance PBR basics and **Z-buffer precision** (float **Reversed-Z** `near=1, far=0` eliminates distant z-fighting).'],
      ['10.2.1-10.2.7', 'GPU pipeline, programmable shaders & antialiasing', 'Vertex Shader -> Rasterizer -> **Early-Z / Hi-Z** (rejects hidden fragments before pixel shading — disabled by excessive `discard`/alpha-test!) -> Fragment Shader -> ROP/Blending. Covers shader compilation/warm-up and AA (FSAA, MSAA, FXAA, MLAA, **TAA** with jitter + velocity + neighborhood clamping).'],
      ['10.2.8', 'The Application Stage (performance centerpiece)', '**Frustum Culling**, **Occlusion Culling** (PVS, Portals, Antiportals/Occlusion Volumes, Horizon), **State Sorting** (minimize shader/texture switches), **Batching / Multi-Draw / Instancing**, **front-to-back opaque sorting** (maximizes Early-Z) and back-to-front transparents, **Scene Graphs**, **Quadtrees/Octrees** and **LOD/HLOD**.'],
      ['10.3', 'Advanced lighting & Global Illumination', '**IBL** (diffuse irradiance, roughness-prefiltered specular cubemaps + BRDF LUT), **HDR** linear lighting (> 1.0), **GI** (baked lightmaps vs. real-time), **Deferred Rendering** (G-Buffer) vs. **Forward+ / Clustered Forward** and **PBR** (GGX normal distribution, Smith geometry, Schlick Fresnel, energy conservation).'],
      ['10.4', 'Visual effects, shadows & post-processing', 'Particles, decals, sky/haze/water, **Cascaded Shadow Maps** (with texel snapping to stop shadow swimming, PCF/PCSS), gamma correction (compute in linear space, encode sRGB once on output) and full-screen post passes (bloom, ACES filmic tone mapping, SSAO/GTAO, DOF).'],
    ],
    arquitetura: `Application Stage (CPU)                    GPU Pipeline
  Spatial Partition ─> Frustum Culling     Vertex Shader (compact 27B)
       ─> Occlusion Culling (walls)             ─> Clipping / Raster
       ─> LOD + State/Front-to-Back Sort        ─> Early-Z (near opaque first!)
       ─> Multi-Draw / Instancing               ─> Fragment (PBR/IBL/Shadows)
       ─> GPU Command List                      ─> HDR Post (TAA, Bloom, ACES)`,
    decisoes: [
      ['Forward vs. Deferred on mobile/WebGL', 'Tile-based mobile GPUs (Apple/Mali) penalize fat G-Buffers in Deferred; lean Forward with 1 sun + cascades + IBL + baked AO + TAA delivers crisp visuals at far lower bandwidth.'],
      ['GPU texture compression (ASTC/BC7)', 'JPEG/PNG/WebP shrink downloads only; on the GPU they expand to RGBA8 (4 B/px). Block formats like ASTC 4x4 (1 B/px) save 75% of VRAM and live texture fetch bandwidth.'],
      ['Opaque submission order', 'Sorting opaques front-to-back lets hardware Early-Z/HSR skip expensive fragment shaders on everything hidden behind the first row of walls.'],
    ],
    armadilhas: 'Submitting 80-90% hidden street geometry without occlusion culling, creating 1 mesh per streamed chunk without batching, overusing `discard` on mobile foliage (breaks TBDR HSR) and stacking unnecessary `HalfFloat` targets on Retina displays.',
    busca: 'rendering pipeline rasterization z buffer reversed depth early z frustum occlusion pvs portals batching instancing multi draw lod pbr ibl hdr deferred shadow maps astc texture',
    fichas: ['culling', 'instancia', 'lod', 'pbr', 'ibl', 'sombra', 'aa', 'aces', 'ao', 'bloom', 'recorte', 'decal'],
    termos: ['gpu', 'draw-call', 'batching', 'instancing', 'culling', 'lod', 'overdraw', 'fill-rate', 'profundidade', 'z-fighting', 'pbr', 'ibl', 'hdr', 'tom', 'taa', 'msaa', 'mip-streaming'],
    padroes: ['flyweight', 'double-buffer', 'spatial-partition', 'dirty-flag', 'data-locality'],
    prompt: 'texturas-gpu',
  },
  {
    id: 'sistema-animacao',
    num: 11,
    parte: 'graficos',
    paginas: 'pp. 543-646',
    pt: 'Animation Systems',
    en: 'Skeletons, Skinning, Blending, IK & Action State Machines',
    foco: 'Motion',
    resumo: 'Covers articulated character and object animation: hierarchical skeletons, SQT poses, clips, GPU matrix-palette skinning, linear/additive/partial blending, IK, curve compression and Action State Machines (ASM).',
    secoes: [
      ['11.1-11.4', 'Animation kinds, skeletons, poses & clips', 'Rigid-body animation, morph targets, skeletal hierarchies, local vs. model space, SQT poses and looping clips with meta-channels (footstep sound triggers).'],
      ['11.5', 'Skinning & matrix palette generation', 'Precomputed inverse bind-pose (`B_j^-1`) times current model pose (`M_j`) yields skinning matrix `K_j = M_j · B_j^-1`; weighted vertex blending across up to 4 joints in the Vertex Shader (Linear Blend Skinning or **Dual Quaternion Skinning** to prevent candy-wrapper twist collapse).'],
      ['11.6-11.7', 'Blending & post-processing', 'Smooth cross-fades, 1D/2D Blend Spaces (speed x direction), partial-skeleton masked layers (upper vs. lower body), **additive blending** (`D = S · R^-1`), 2-bone analytic IK / FABRIK foot locking for uneven terrain and ragdoll physics handoff.'],
      ['11.8-11.12', 'Compression, parallel pipelines & Action State Machines', '**Smallest-three quaternion quantization** (packs a 128-bit quaternion into 48 bits!), channel omission, curve keyframe reduction, parallel job pose evaluation and Action State Machines (ASM) with hysteresis and meta-channel triggers.'],
    ],
    arquitetura: `Compressed Clips ─> Blend Tree / ASM ─> Local Pose (SQT)
  ─> Global Pose + IK ─> Matrix Palette ─> Vertex Shader Skinning`,
    decisoes: [
      ['Vertex animation vs. skeletal skinning', 'For wind-blown foliage, water, banners or swimming fish, procedural Vertex Shader deformation (with vertex weights) is orders of magnitude cheaper than full skeletons.'],
      ['Transition hysteresis', 'Use slightly different enter/exit thresholds (e.g. start running at 3.2 m/s, drop to walk at 2.8 m/s) to stop jitter at the boundary.'],
    ],
    armadilhas: 'Evaluating full 60 Hz skeletal poses on off-screen or distant characters (use distance-based animation LOD or pose throttling).',
    busca: 'animation skeleton skinning blend sqt ik inverse kinematics compression action state machine asm',
    fichas: ['vento', 'carpas', 'quaternion'],
    termos: ['deformacao', 'transicao', 'quaternion', 'fsm'],
    padroes: ['state', 'data-locality'],
    prompt: 'camera',
  },
  {
    id: 'colisao-fisica',
    num: 12,
    parte: 'graficos',
    paginas: 'pp. 647-742',
    pt: 'Collision & Rigid Body Dynamics',
    en: 'Broadphase, SAT/GJK, Raycasts & Numerical Integration',
    foco: 'Physics & Space',
    resumo: 'Explains how to build or integrate fast collision detection (Broadphase -> Midphase -> Narrowphase, analytical primitives, SAT/GJK, raycasts/sweeps) and stable rigid-body dynamics (integrators, impulses and constraints).',
    secoes: [
      ['12.1-12.2', 'Do you want physics & middleware survey', 'Evaluates whether you need full dynamics or dedicated geometric/kinematic collision (far cheaper and more predictable for walking and cameras), surveying Bullet, PhysX, Havok and ODE.'],
      ['12.3.1-12.3.5', 'Collision primitives & analytical narrowphase', 'Spheres, capsules (gold standard for walking characters!), AABBs, OBBs, k-DOPs, convex hulls and triangle meshes; Minkowski difference + exact tests via Separating Axis Theorem (**SAT**) and **GJK + EPA** (for penetration depth and contact normal).'],
      ['12.3.6', 'Performance optimizations (Broadphase & Coherence)', 'Cuts `O(n²)` to near `O(n)` using **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grids**, **Dynamic BVH**, **temporal coherence** and **sleeping islands** for resting bodies.'],
      ['12.3.7-12.3.8', 'Collision queries & filtering', '**Raycasts**, **shape casts / Continuous Collision Detection (CCD)** (preventing bullet tunneling or camera wall clipping) and 32-bit `categoryBits & maskBits` filtering.'],
      ['12.4-12.6', 'Rigid body dynamics & integration', 'Explicit vs. semi-implicit integrators (**Symplectic Euler** / **Velocity Verlet**), fixed timesteps, impulse contact resolution + **Baumgarte stabilization**, friction cones, Sequential Impulse / PGS constraint solvers and ragdoll syncing.'],
    ],
    arquitetura: `Collision / Picking Pipeline:
  1. Broadphase (2D Grid / SAP / BVH)   ──> rejects 99% of candidates
  2. Layer & Mask (bitmask filter)      ──> skips foliage, fog, triggers
  3. Midphase (local triangle BVH)      ──> isolates a few triangles
  4. Narrowphase (Capsule / SAT / Ray)  ──> exact hit point & normal`,
    decisoes: [
      ['Kinematic collision vs. full rigid-body engine', 'For walking exploration, camera clipping and touch picking, dedicated geometric collision (capsule vs. ground height + walls + grid broadphase) is far leaner and more controllable.'],
      ['Click/touch raycasting in large worlds', 'Never traverse the whole scene graph testing every mesh; step a 2D DDA through the sector grid and test only the 2-5 intersected cells.'],
    ],
    armadilhas: 'Using high-detail visual meshes as collision geometry (slow and snags players on tiny ledges), or stepping physics with variable `dt` (tunneling through walls on lag spikes).',
    busca: 'collision physics broadphase narrowphase bvh sweep and prune sat gjk raycast shape cast capsule bitmask integration',
    fichas: ['deslocamento', 'culling', 'decal'],
    termos: ['colisao', 'raio', 'passo', 'interpolacao'],
    padroes: ['spatial-partition', 'game-loop'],
    prompt: 'spatial-partition',
  },
  {
    id: 'sistema-audio',
    num: 13,
    parte: 'graficos',
    paginas: 'pp. 743-844',
    pt: 'Audio Technology & Architecture',
    en: 'Sound Physics, DSP, 3D Acoustics & Mixer Buses',
    foco: 'Audio',
    resumo: 'Added in the 2nd edition: covers sound physics and perception (decibels, binaural cues), signal math/DSP (convolution, filters, Fourier), 3D sound rendering (attenuation, pan, reverb, Doppler) and bus-based audio engine architecture.',
    secoes: [
      ['13.1-13.3', 'Sound physics, signal math & digital audio', 'Frequency, logarithmic loudness (dB), PCM sampling (Nyquist theorem), compression (OGG/AAC/Opus) and LTI systems/filters.'],
      ['13.4', 'Rendering audio in 3D', 'Distance attenuation curves, stereo panning / HRTF, wall occlusion and obstruction, reverb zones (indoors vs. open street) and Doppler shift.'],
      ['13.5-13.6', 'Audio engine architecture & game features', 'Virtual vs. physical voices (polyphony limits + voice stealing: quietest/oldest/farthest), **Voice Bus -> Submix Buses (SFX, Ambience, Dialog, Music) -> Master Mixer** with limiter, streaming long tracks vs. RAM-resident short clips, sidechain ducking and interactive music (**vertical remixing** & **horizontal re-sequencing**).'],
    ],
    arquitetura: `3D Sources (footsteps, doors, street) ─> Priority / Polyphony
  ─> Submix Buses (Steps / Ambience / UI) + Filters/Reverb
  ─> Master Mixer (Limiter) ─> WebAudio / Hardware Output`,
    decisoes: [
      ['RAM-resident clips vs. streaming', 'Keep short footsteps, clicks and doors decoded in RAM for zero latency; stream long ambiences/music or use light procedural synthesis.'],
      ['Subtle variation without asset bloat', 'Tiny pitch (±3-5%) and gain variation paired with floor-material selection (asphalt, tile, wood, grass) kills mechanical "machine-gun" repetition.'],
    ],
    armadilhas: 'Firing dozens of identical voices in the same millisecond (clipping/distortion) or forgetting user-gesture audio unlock policies on browsers and iOS.',
    busca: 'audio sound 3d dsp mixer bus voice polyphony reverb occlusion footsteps webaudio',
    fichas: ['particulas'],
    termos: ['pool', 'loop'],
    padroes: ['event-queue', 'object-pool', 'service-locator'],
    prompt: 'event-queue',
  },
  {
    id: 'anatomia-mundo',
    num: 14,
    parte: 'gameplay',
    paginas: 'pp. 847-868',
    pt: 'Anatomy of a Game World & Data-Driven Engines',
    en: 'World Elements, World Chunks & Tool vs. Runtime Models',
    foco: 'World Architecture',
    resumo: 'Bridges low-level engine tech and the living world: classifies static and dynamic elements, introduces spatial **World Chunks** and establishes data-driven engine design.',
    secoes: [
      ['14.1', 'Anatomy of a game world & World Chunks', 'Separates static background geometry, props, dynamic actors, triggers and navigation data; shows how worlds larger than RAM split into self-contained spatial **chunks**.'],
      ['14.2', 'Tool-side vs. runtime object models', 'Authoring tools need rich, editable, human-readable schemas; runtime needs flat, compact, cache-friendly memory layouts — never force both sides to share one structure!'],
      ['14.3-14.4', 'Data-driven engines & the world editor', 'Moving rules, catalogs, placement and tuning into versioned data lets teams iterate quickly and scale content without rewriting engine code.'],
    ],
    arquitetura: `Authoring / Measured Data (readable, rich, versioned)
              │
   Asset Conditioning / Build
              ▼
Runtime World Chunks (binary, compact, self-contained, streaming-ready)`,
    decisoes: [
      ['Seamless chunk boundaries', 'Seed every lot or prop from its stable spatial identity (never its array order) and include a narrow neighbor context strip so chunks generate identically regardless of load order.'],
      ['Unified schema for measured and inferred data', 'Flagging provenance (`measured` vs. `inferred`) inside one shared chunk format lets regions upgrade progressively without touching renderer code.'],
    ],
    armadilhas: 'Keeping heavy authoring/generation metadata pinned in RAM during exploration (e.g. closures capturing entire city plans after meshes are built).',
    busca: 'anatomy world chunks sectors data driven editor runtime schema',
    fichas: ['wfc', 'gramatica', 'clipmap'],
    termos: ['streaming', 'semente', 'checkpoint'],
    padroes: ['type-object', 'prototype', 'component'],
    prompt: 'setores',
  },
  {
    id: 'gameplay-chunks',
    num: 15,
    parte: 'gameplay',
    paginas: 'pp. 869-978',
    pt: 'World Streaming, Handles, Batched Updates & Events',
    en: 'Runtime Gameplay Foundation · Chunks, Handles & Parallel Updates',
    foco: 'Scale & Streaming',
    resumo: 'The production playbook for huge worlds: compares runtime object models, binary chunk formats, seamless **Game World Streaming**, safe **Handles**, parallelizable **Batched Updates**, messaging and scripting.',
    secoes: [
      ['15.2', 'Object-Centric vs. Property-Centric architectures', 'Object-Centric groups fields per object (intuitive, poor cache); Property-Centric stores each property in contiguous per-type arrays (foundation of ECS and Data-Oriented Design).'],
      ['15.3', 'World Chunk data formats', 'Compares **Binary Object Images** (direct memory image, near-instant load with minimal fix-up), serialized descriptions and **Spawners with Type Schemas** (compact data spawning known types).'],
      ['15.4', 'Loading & Streaming Game Worlds', 'Progression from simple level loads -> **Air Locks** (corridors/doors masking loads) -> seamless **Game World Streaming** (**LSR — Load-and-Stay-Resident** core always in RAM + zones streamed in/out by distance, velocity and look direction, with flat memory on return visits).'],
      ['15.5', 'Object references: Pointers vs. Handles', 'In streamed worlds, objects unload and reload at new addresses. **Handles** (table index + generation/salt counter) resolve in `O(1)` and safely detect unloaded targets instead of pointing at the wrong lot!'],
      ['15.6', 'Updating in real time: Batched Updates & parallelism', 'Shows why naive `for (obj) obj.update()` breaks cache and interdependencies; solves it with **phased batched subsystem updates** (Physics -> Animation -> Culling -> Render) built for multicore execution.'],
      ['15.7-15.9', 'Events, Scripting & high-level game flow', 'Event encapsulation, queued vs. immediate dispatch, scripting architectures (embedded VM, hot reload) and save/load flow.'],
    ],
    arquitetura: `Seamless World Streaming:
  [LSR Layer: coarse horizon + main roads + catalog] (always resident)
  [Near Ring <=150m: full geometry & fine detail]    (streamed + fade)
  [Mid Ring  <=700m: simplified roof boxes]          (light, ~40 tris/lot)
  [Far Ring   >700m: HLOD super-blocks]              (minimal VRAM)

  Safe Handle = (tableIndex : 16 bits) | (generation : 16 bits)`,
    decisoes: [
      ['Why use Handles in streamed worlds?', 'When a square unloads and another reuses its array slot, raw indices point to the wrong house on tap. A generation-tagged handle catches stale references instantly.'],
      ['Predictive streaming priority', 'Project camera velocity a few seconds ahead and weight chunks in the look direction (`dot(dir, look)`), adding hysteresis on eviction (load at 150 m, drop at 175 m).'],
      ['Phased batched updates', 'Running updates per domain (`roads.update`, `pages.gather`, `cars.update`, `plants.show`) fits cleanly inside a frame budget and avoids circular object dependencies.'],
    ],
    armadilhas: 'Uploading an entire chunk to the GPU in one frame (visible hitch), forgetting generation checks after unload, or letting VRAM climb on every new street visited due to asymmetric cleanup.',
    busca: 'streaming world chunks lsr binary object image handles pointers batched updates property centric ecs air lock hysteresis',
    fichas: ['lod', 'clipmap', 'culling', 'impostor'],
    termos: ['streaming', 'mip-streaming', 'checkpoint', 'pool'],
    padroes: ['spatial-partition', 'object-pool', 'state', 'event-queue', 'data-locality', 'update-method'],
    prompt: 'handles',
  },
  {
    id: 'alem-do-motor',
    num: 16,
    parte: 'conclusao',
    paginas: 'pp. 981-986',
    pt: 'Additional Systems & Gameplay Layers',
    en: 'You Mean There Is More? · Cameras, Mechanics & Networking',
    foco: 'System Overview',
    resumo: 'Closes the book by linking low-level engine engineering back to perceived player experience — cameras, movement mechanics, AI, video and networking — emphasizing that architecture exists to serve fluidity and feel.',
    secoes: [
      ['16.1', 'Additional engine subsystems', 'Real-time movie playback and multiplayer networking architecture (**Client-Side Prediction**, **Server Reconciliation**, **Entity Interpolation**, lag compensation and delta-compressed snapshot bitpacking).'],
      ['16.2', 'Gameplay systems: Mechanics & Cameras', 'Camera control is one of the most delicate subsystems: spring-damper follow smoothing, collision avoidance (sphere/whisker shape casts), mode transitions (aerial <-> street <-> inspect) and smart framing around UI overlays.'],
    ],
    arquitetura: `Perceived player experience:
  Camera stability + Immediate input response
  + Even frame pacing + Invisible LOD and streaming transitions`,
    decisoes: [
      ['Dedicated camera controller', 'Isolating camera modes (aerial orbit, first-person walk, eased flights, UI framing lift) keeps transitions smooth and prevents modes from clobbering each other.'],
    ],
    armadilhas: 'Treating the camera as an afterthought: even at locked 60 FPS, a camera without proper damping, LOD hysteresis or wall collision makes the whole game feel rough.',
    busca: 'camera mechanics movement gameplay experience networking video',
    fichas: ['quaternion', 'foco', 'aa'],
    termos: ['quaternion', 'interpolacao', 'cadencia', 'navmesh'],
    padroes: ['state', 'command', 'game-loop'],
    prompt: 'camera',
  },
];

export const ENGINE_MAP = Object.fromEntries(ENGINE.map(c => [c.id, c]));
