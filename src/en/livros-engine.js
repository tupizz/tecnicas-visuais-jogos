// Complete reference for all 16 chapters of "Game Engine Architecture", 2nd Edition (Jason Gregory, CRC Press, 2015).
// Covers all 5 parts and critical subsections across 1,018 pages with architecture diagrams,
// production reference matrices, engineering trade-offs, pitfalls and cross-links.

export const LIVRO_ENGINE = {
  id: 'engine',
  titulo: 'Game Engine Architecture',
  subtitulo: 'End-to-end game engine design: from memory and caches to rendering pipelines, animation, physics, audio, streaming and networking',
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
    en: 'Layered Runtime Stack, Genres & Asset Pipeline',
    foco: 'System Overview',
    resumo: 'Frames a game engine as a soft real-time interactive simulation, explains how each genre shapes engine priorities, maps the full layered runtime stack and draws a sharp line between offline content tools and the runtime engine.',
    secoes: [
      ['1.1-1.3', 'Game teams, games and soft real-time engines', 'Clarifies roles across engineers, artists, designers and producers; defines games as soft real-time 3D simulations (missing a 16.6 ms deadline degrades fluidity without crashing) and engines as reusable data-driven software.'],
      ['1.4', 'Engine differences across genres', 'Explains why no single engine layout fits every game: FPS demands indoor PVS/portals and low-latency aiming; 3rd-person/platformers demand anti-clip cameras and responsive locomotion; fighting games lock 60 FPS with frame-exact hitboxes; racing demands high-speed streaming and long horizons; RTS needs thousands of instanced units and lockstep networking; MMOGs need sharding and persistent databases.'],
      ['1.5', 'Game engine survey', 'Compares lineages and trade-offs across Quake (BSP/PVS), Unreal, Source, Frostbite, CryENGINE, PhyreEngine, Unity, proprietary AAA in-house engines (Naughty Dog) and open-source engines.'],
      ['1.6', 'Runtime engine architecture layers', 'Maps the canonical bottom-up stack: Target Hardware -> Drivers -> OS -> SDKs/Middleware -> Platform Independence Layer -> Core Systems (memory, containers, math, jobs) -> Resource Manager -> Rendering, Collision/Physics, Animation, HID, Audio -> Gameplay Foundation (chunks, objects, events, scripts) -> Game-Specific Subsystems.'],
      ['1.7.1-1.7.4', 'DCC tools, Asset Conditioning & Resource Database', 'DCC tools (Blender, Maya, Photoshop) output raw, heavy, human-friendly formats. The offline **Asset Conditioning Pipeline** transforms every asset type (3D meshes, skeletal animation, audio, particles) into compact binary bundles tracked by a Resource Database.'],
      ['1.7.5', 'Tool architecture (Standalone, In-Engine & Web UI)', 'Contrasts standalone tools (stable, lightweight) vs. in-engine editors (true WYSIWYG) vs. web-based tool UIs connected to the live runtime over HTTP/WebSocket for real-time tuning.'],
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
      ['Genre focus vs. over-generalization', 'Optimize first for your genre’s primary bottleneck (e.g. streaming + LOD for open worlds; latency + determinism for action/fighting) rather than building an infinite generic engine.'],
    ],
    tabela: {
      titulo: 'How Genre Shapes Engine Priorities (Section 1.4)',
      colunas: ['Genre', 'Primary Bottleneck', 'Critical Subsystems'],
      linhas: [
        ['FPS / Indoor', 'Indoor overdraw + crisp aim', 'PVS/Portals, fast culling, low-latency HID, 3D audio'],
        ['3rd-Person / Platformer', 'Camera + traversal feel', 'Anti-clip camera, blend trees + IK, kinematic collision'],
        ['Fighting', 'Frame-exact timing + 2 rich rigs', 'Locked 60 FPS, per-frame hitboxes, rollback netcode'],
        ['Racing', 'Traversal speed + long horizon', 'Predictive fast streaming, aggressive LOD, tire physics'],
        ['RTS / Sim', 'Unit count + pathfinding', 'GPU Instancing, batched pathing, deterministic lockstep'],
        ['Open World / MMOG', 'World > RAM + persistence', 'LSR world chunks, HLOD/impostors, safe handles, sharding'],
      ],
    },
    armadilhas: 'Mixing gameplay logic into rendering code, letting expensive asset conversion happen during player startup and copying unnecessary AAA layers that do not match your genre.',
    busca: 'architecture layers runtime genre fps racing rts mmog asset conditioning pipeline dcc engines unreal unity naughty dog soft real time',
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
    en: 'Version Control, Builds, Data Breakpoints & Profilers',
    foco: 'Engineering',
    resumo: 'Covers the engineering toolchain required for production engines: version control for source and large binaries, translation units and build configs, debugging optimized code with hardware data breakpoints, CPU/GPU profilers and leak/corruption detectors.',
    secoes: [
      ['2.1', 'Version control for code and binary assets', 'Separates mergeable source files from large binary assets (models, textures, audio needing locking / LFS / Perforce), alongside safe branching and merging habits.'],
      ['2.2.1-2.2.4', 'Translation units, libraries and build configurations', 'Explains headers vs. translation units, static (`.lib`/`.a`) vs. dynamic libraries (`.dll`/`.so`) and the three essential build targets: **Debug** (unoptimized, full symbols), **Profile/Development** (optimized with symbols + telemetry — the right build to benchmark!) and **Release/Shipping** (max optimization, debug stripped).'],
      ['2.2.5', 'Advanced debugging & debugging optimized builds', 'Covers call stacks, conditional breakpoints, **Data Breakpoints (Hardware Watchpoints)** — the CPU halts on the exact instruction that overwrites a memory address (the ultimate weapon against silent memory corruption!) — and navigating **optimized builds** (inlined calls, dead-code elimination, register-only locals).'],
      ['2.3', 'Profiling tools (CPU & GPU)', 'Contrasts **instrumented profilers** (exact scope timing, distorts tiny frequent functions) with **statistical sampling profilers** (low overhead, reveals real CPU hotspots), plus GPU profilers (RenderDoc, PIX, Metal/Xcode, timer queries) to separate vertex, fragment and bandwidth limits.'],
      ['2.4-2.5', 'Memory leak and corruption detection', 'Tracks unmatched allocations without `free`/`dispose`, comparative heap snapshots (opening/closing a scene N times), *guard bytes* (catch buffer overruns immediately), sanitizers (ASan/UBSan) and use-after-free checks.'],
    ],
    arquitetura: `Reliable benchmarking discipline:
  1. Optimized Profile/Release build on real target hardware (NEVER benchmark Debug!)
  2. Deterministic route (same camera path, seed, lighting and viewport)
  3. Paired alternating A/B runs (A-B-A-B cancels thermal and OS noise)
  4. Track median, p95/p99, CPU/GPU peaks and post-GC memory`,
    decisoes: [
      ['Sampling vs. Instrumentation', 'Use sampling first to uncover real hotspots without distorting execution; add instrumentation (`performance.mark` / RAII scopes) on coarse phases like startup, streaming and render passes.'],
      ['How do you hunt silent memory corruption?', 'Set a hardware **Data Breakpoint (Watchpoint)** on the corrupted address or enable AddressSanitizer / guard bytes instead of guessing which module overran an array.'],
      ['What proves a win or regression?', 'A single noisy run proves nothing: alternate before/after builds on the same machine and require consistent paired intervals that do not cross zero.'],
    ],
    armadilhas: 'Benchmarking Debug builds, judging performance by average FPS (which hides p95/p99 stutters) or trusting desktop emulation to represent phone VRAM limits and tile-based GPUs.',
    busca: 'profiler profiling sampling instrumentation data breakpoint watchpoint optimized build memory leak corruption benchmark release',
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
    en: 'Numeric Precision, Memory Layout, MESI Caches & Pipelines',
    foco: 'Core Optimization',
    resumo: 'Goes down to silicon reality: numeric formats (including IEEE-754 precision loss far from origin), memory layout and vtables, error philosophy, CPU cache microarchitecture (associativity, MESI/MOESI, false sharing) and superscalar pipelines.',
    secoes: [
      ['3.1', 'Software engineering, OOP & modern C++', 'Balances encapsulation, composition over inheritance, clean coding standards, move semantics, smart pointers and the hidden runtime cost of virtual calls (`vptr` + `vtable` indirection blocking inlining and causing I-cache/D-cache misses in hot loops).'],
      ['3.2.1', 'Numeric representations, Fixed-Point, IEEE-754 Float & Endianness', 'Two’s complement signed/unsigned overflow traps, **fixed-point math** for deterministic cross-platform physics, **IEEE-754 float32** anatomy (1 sign, 8 exponent, 23 mantissa bits — loses millimeter precision kilometers from the origin, requiring **Floating Origin / camera-relative rendering** in large worlds!), `NaN`/`Inf` propagation and Big vs. Little Endianness in binary formats.'],
      ['3.2.3-3.2.6', 'Memory layout, Alignment, Packing & KB vs. KiB', 'Executable segments (`text`, `rodata`, `data`, `BSS`, stack and heap), natural struct alignment (ordering fields largest-to-smallest removes wasted padding for free; 16-byte alignment for SIMD), tail padding in arrays and KB (10³) vs. KiB (2¹⁰).'],
      ['3.3', 'Error handling philosophy', 'Separates three classes: **player errors** (clean UX), **developer/asset errors** (loud visual fallback + log) and **programmer bugs** (caught loudly via `assert` in dev). Explains why many AAA C++ engines disable exceptions (binary bloat, unpredictable unwind cost) in favor of return codes + assertions.'],
      ['3.4.1-3.4.2', 'Memory caches: Lines, Associativity, Write Policy & MESI', 'L1 (~4 cycles) vs. L2 (~12) vs. L3 (~40) vs. RAM (~250 cycles). Explains **64-byte cache lines**, **set-associativity** and LRU replacement, **Write-Through vs. Write-Back**, multicore coherency (**MESI / MOESI**) and the silent multicore killer: **False Sharing** (two cores writing distinct variables on the same 64 B line ping-pong invalidations continuously!).'],
      ['3.4.3', 'Instruction pipelining, Branch Prediction & Load-Hit-Store', 'Deep superscalar pipelines stall ~15-20 cycles on unpredictable *branch mispredictions*; **Load-Hit-Store (LHS)** stalls when reading a memory address immediately after writing it — fix by keeping values in locals/registers and using branchless math.'],
    ],
    arquitetura: `Relative CPU memory access latency (and silicon hazards):
  Register   ~   1 cycle   ▓
  L1 Cache   ~   4 cycles  ▓▓
  L2 Cache   ~  12 cycles  ▓▓▓▓
  L3 Cache   ~  40 cycles  ▓▓▓▓▓▓▓▓
  Main RAM   ~ 250 cycles  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

Silent hazards:
  Float32 far from origin (> 8 km)  -> visual jitter -> use Floating Origin!
  2 threads on same 64B cache line  -> False Sharing -> pad/align to 64 B!`,
    decisoes: [
      ['Vertex attribute packing', 'Replacing `Float32` with normalized `Int16`, `Int8` normals and `Float16` UVs shrinks vertices from ~48-64 B to ~20-28 B, halving GPU memory bandwidth and doubling vertex cache utilization.'],
      ['Large-world precision (Floating Origin)', 'At 10 km from the world origin, `float32` steps degrade past ~1 mm causing vertex and shadow jitter; keep world positions in `float64` (or integer sector + local offset) and subtract the camera position on CPU before uploading `float32` to shaders.'],
      ['Assertions vs. fallbacks', 'Fail loud in tests when data formats or shader anchors drift; ship clean fallbacks at runtime (e.g. keep plain shells if a chunk download fails).'],
    ],
    armadilhas: 'Assuming fewer ALU ops always run faster (cheap recomputation beats a RAM miss), ignoring `float32` jitter far from origin, or triggering False Sharing across worker threads.',
    busca: 'cache l1 l2 l3 ram cache line associativity mesi moesi false sharing load hit store lhs padding alignment float32 floating origin endianness vtable pipeline branch misprediction simd',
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
    en: 'Vectors, Matrices, Quaternions, Dual Quaternions, Frusta & SIMD',
    foco: 'Math',
    resumo: 'Unifies practical 3D math for games: 3D-to-2D projection tricks, coordinate spaces and change of basis, normal inverse-transpose matrices, full rotational representation comparison (Euler, Matrix, Quaternion, SQT, Dual Quaternion), bounding volumes, SIMD and PRNGs.',
    secoes: [
      ['4.1-4.2', 'Solving 3D in 2D, points, vectors and products', 'Projecting 3D problems onto a 2D plane (simplifies AI/terrain/camera math), left-handed vs. right-handed systems, points vs. vectors, **dot product** (angles, projection, front/back half-space test `dot > 0`, lighting), **cross product** (surface normals & pseudovectors) and linear interpolation (`lerp`).'],
      ['4.3', 'Matrices, change of basis & transforming normals', 'Homogeneous 4x4 matrices (`w=1` points vs. `w=0` directions), Model -> World -> View -> Clip chain, **Change of Basis** (the first 3 columns/rows ARE the unit `right`, `up`, `forward` basis vectors and the 4th is translation!), fast orthonormal inverses (`M^T`), Gram-Schmidt re-orthogonalization, **inverse transpose `(M^-1)^T`** for normals under non-uniform scale, and row-major vs. column-major conventions.'],
      ['4.4', 'Unit quaternions, shortest arc & SLERP vs. NLERP', 'Unit quaternion `q = [v·sin(θ/2), cos(θ/2)]` encodes 3D rotation in 4 floats with zero gimbal lock; composition via `q_total = q2 · q1`; rotating vectors `v\' = q·v·q^-1`; **mandatory hemisphere check (`if dot(q1,q2) < 0` negate one!)** so interpolation always follows the shortest arc; `SLERP` (exact angular speed) vs. `NLERP` (fast, commutative).'],
      ['4.5', 'Rotational representations compared & Dual Quaternions', 'Compares degrees of freedom and trade-offs across Euler angles, 3x3 Matrices, Axis-Angle, Quaternions, **SQT** (Scale + Quaternion + Translation — animation standard) and **Dual Quaternions** (8 floats combining rigid rotation + translation with zero candy-wrapper skinning collapse).'],
      ['4.6', 'Useful geometric objects & bounding volumes', 'Rays/segments (Moller-Trumbore intersection), planes (`n·p + d = 0`), bounding spheres, AABBs (fast), OBBs (tight under rotation), **k-DOPs** (discrete oriented polytopes), **Frusta** (6 planes extracted directly from `P×V` via Gribb-Hartmann) and convex polyhedral regions.'],
      ['4.7-4.8', 'Hardware SIMD (SSE/NEON) & deterministic PRNGs', '128-bit registers (`__m128`) processing 4 floats per instruction (why **SoA** vectorizes 4 objects cleanly at 100% lane utilization vs. AoS!), plus fast deterministic PRNGs (LCG, Mersenne Twister, Mother-of-All and Xorshift) seeded per subsystem.'],
    ],
    arquitetura: `3D space pipeline:
  Local (Model) ─[M]─> World ─[V]─> View ─[P]─> Clip ─[÷w]─> NDC ─> Screen
  Normals under non-uniform scale:  N_world = normalize(mat3(transpose(inverse(M))) * N_local)
  Quaternion shortest-arc check:    if (dot(q1, q2) < 0) q2 = -q2;  // avoids 350-deg spin!`,
    decisoes: [
      ['SLERP vs. NLERP', 'Use SLERP for cameras and wide arcs where constant angular speed matters; use NLERP for short animation steps (much cheaper, commutative and visually identical).'],
      ['Sphere vs. AABB vs. OBB vs. k-DOP', 'Spheres are rotation-invariant (6 dot products against the frustum — ideal broad filter); AABBs fit buildings/blocks tightly; OBBs and k-DOPs fit slender rotated props (cars, blades).'],
      ['SIMD in AoS vs. SoA', 'AoS (`x,y,z,w` of 1 vector) requires pricey lane shuffles; SoA (`xxxx`, `yyyy`, `zzzz` of 4 objects) runs 4 objects in lockstep per instruction at full width.'],
    ],
    tabela: {
      titulo: '3D Rotation Representations Compared (Section 4.5)',
      colunas: ['Representation', 'Floats', 'Gimbal Lock?', 'Interpolation', 'Best Use'],
      linhas: [
        ['Euler Angles', '3', 'Yes (at ±90 deg)', 'Poor (order-dependent)', 'Editor UI & simple yaw/pitch cameras'],
        ['3x3 Matrix', '9', 'No', 'Costly (needs Gram-Schmidt)', 'Transforming many vectors on CPU/GPU'],
        ['Axis + Angle', '4', 'No', 'Awkward to compose', 'Physics angular velocity, intuitive twists'],
        ['Unit Quaternion', '4', 'No', 'Excellent (SLERP / NLERP)', 'Runtime cameras, physics & animation (SQT)'],
        ['Dual Quaternion', '8 (rot+pos)', 'No', 'Excellent (ScLERP/DLB)', 'Volume-preserving skinning without twist collapse'],
      ],
    },
    armadilhas: 'Transforming normals with a non-uniformly scaled model matrix (skews lighting), omitting `dot(q1,q2) < 0` before quaternion interpolation (350-degree flip!) or sharing one global PRNG stream across subsystems.',
    busca: '3d math vectors matrices dot cross change of basis inverse transpose quaternion dual quaternion slerp nlerp sqt gimbal lock aabb obb kdop frustum simd prng seed',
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
    pt: 'Start-Up, Memory Allocators, Containers & Strings',
    en: 'Engine Support Systems · Custom Allocators, Containers, SIDs & Config',
    foco: 'Core Optimization',
    resumo: 'Shows how commercial engines eliminate allocation stalls and memory fragmentation with 6 tailored allocators (Stack, Double-Ended, Pool, Aligned, Single-Frame, Double-Buffered), cache-friendly containers, Hashed String IDs, Unicode localization and CVars.',
    secoes: [
      ['5.1', 'Deterministic start-up and shut-down', 'Fixes the *C++ Static Initialization Order Fiasco* (unspecified global constructor order): keep constructors empty and invoke explicit `startUp()` in dependency order and `shutDown()` in exact reverse order (as in OGRE and Naughty Dog’s *Uncharted* / *The Last of Us*).'],
      ['5.2.1', 'Custom allocators & the aligned-allocation shift trick', 'Golden rule: never call `malloc`/`new` inside the frame loop. Covers **Stack Allocator** (markers + `freeToMarker`), **Double-Ended Stack** (level grows upward; temp/streaming grows downward!), **Pool Allocator** (`O(1)`), **Aligned Allocation** (allocate `N + align`, round up and store the byte shift directly before the returned pointer!), **Single-Frame** (reset pointer to 0 every frame in `O(1)`) and **Double-Buffered** (valid across N and N+1).'],
      ['5.2.2', 'Memory fragmentation & incremental relocation/compaction', 'Even with 100 MB free in small holes, a 10 MB contiguous allocation fails (external fragmentation). Fight it with pools, lifetime grouping and **incremental defragmentation** (relocate a few live blocks per frame updating handles/smart pointers).'],
      ['5.3', 'Production containers vs. STL cache traps', 'Big-O alone misleads: contiguous arrays crush `std::list`/`std::map` (scattered heap nodes); **intrusive linked lists** avoid per-node allocations; **open-addressing hash tables** kill pointer chasing; prefer `++it` over `it++` on complex iterators and understand why studios adopt EASTL/custom-allocator containers.'],
      ['5.4', 'Strings, Hashed String IDs (SIDs) & Unicode localization', 'Dynamic strings compare slowly and fragment heaps: use **String Interning** and **Hashed String IDs** (CRC32 / FNV-1a 32/64-bit integers with a debug reverse-lookup map). For **Localization**, covers **UTF-8 vs. UTF-16 vs. UTF-32** (surrogate pairs), 30-50% text expansion (German/Romance languages), RTL scripts, CJK font atlases and Naughty Dog’s localization pipeline.'],
      ['5.5', 'Layered engine configuration (CVars)', 'Layered overrides (engine defaults -> project config -> per-user preferences -> command line -> live console), exemplified by Quake’s **CVars**, OGRE and *Uncharted*.'],
    ],
    arquitetura: `Allocators matched to lifetime:
  [ Permanent (LSR)  ] ──> Allocated once in startUp()
  [ Level / Sector   ] ──> Stack / Double-Ended Stack / Pool + incremental compaction
  [ Frame N -> N+1   ] ──> Double-Buffered Allocator (async data bridging 2 frames)
  [ Per-Frame Temp   ] ──> Single-Frame Scratch Buffer (reset cursor = 0 in O(1))`,
    decisoes: [
      ['Single-Frame scratch buffers in JS/WebGL', 'Preallocate reusable TypedArrays (for frustum lists, sorting, decompression) and reset `length = 0` each frame — eliminates hundreds of MB of GC churn.'],
      ['String keys in hot loops', 'Replacing string keys like `"12 -5"` in a `Map` with a packed integer or Hashed String ID removes thousands of short-lived allocations per second.'],
      ['Custom containers vs. standard library?', 'Build custom containers only when you need custom allocators, intrusive lists or guaranteed zero-alloc pools; always call `reserve()` on dynamic arrays to stop silent reallocations.'],
    ],
    tabela: {
      titulo: 'Quick Reference: The 6 Game Memory Allocators (Section 5.2)',
      colunas: ['Allocator', 'Alloc / Free Cost', 'Fragmentation', 'Ideal Use Case'],
      linhas: [
        ['Stack Allocator', 'O(1) bump pointer', 'Zero (LIFO)', 'Whole level loaded and freed together'],
        ['Double-Ended Stack', 'O(1) both ends', 'Zero', 'Base level at bottom + transient/streaming at top'],
        ['Pool Allocator', 'O(1) free list', 'Zero external', 'Fixed-size items (particles, nodes, entities)'],
        ['Aligned Allocator', 'O(1) + 1-byte shift', 'Minimal', '16B SIMD buffers, 64B cache lines, GPU DMA'],
        ['Single-Frame', 'O(1), free = 0!', 'Zero', 'Scratch buffers valid only for the current frame'],
        ['Double-Buffered', 'O(1) flip 2 buffers', 'Zero', 'Data produced on frame N and read on frame N+1'],
      ],
    },
    armadilhas: 'Letting fragmented GPU mega-buffers retain 40%+ dead space without incremental compaction, using string map keys in hot loops or forgetting 40% UI text expansion during localization.',
    busca: 'memory allocator stack double ended pool aligned single frame double buffered fragmentation defragmentation compaction intrusive list eastl string hash sid unicode utf8 localization cvar startup',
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
    en: 'Virtual Paths, Async I/O, GUIDs, RefCounts & Post-Load Fix-Up',
    foco: 'Loading & Streaming',
    resumo: 'Details virtual paths and `.pak` archives, prioritized async I/O, offline Asset Conditioning, Resource GUIDs/Registries, reference counting, composite resources and post-load pointer swizzling/fix-up.',
    secoes: [
      ['6.1.1-6.1.2', 'Virtual paths, Search Paths & `.pak` archives', 'Normalizes OS separators, supports layered **Search Paths** (patches/mods override base assets without copying) and packs thousands of loose files into contiguous archives (`.pak`/`.zip`) to eliminate disk seeks and HTTP round-trips.'],
      ['6.1.3', 'Prioritized Asynchronous File I/O', 'Dedicated I/O worker queue with priority tiers (audio/dialog and forward chunks first), completion callbacks and instant **cancellation** so the main thread never stalls on disk or network.'],
      ['6.2.1', 'Offline Resource DB & Conditioning Pipeline', 'Binary asset version control, dependency-tracked metadata database (reconditioning only dirty outputs), platform-native GPU compression (ASTC/BC7/ETC2) and content hashing.'],
      ['6.2.2.1-6.2.2.7', 'Runtime Resource Manager: GUIDs, Registry & Lifetime', 'Stable **Resource GUIDs** (survive folder renames), **Resource Registry** (hash table guaranteeing 1 copy in RAM/VRAM) and **reference counting** or level-stack lifetime for deterministic eviction under a hard VRAM ceiling.'],
      ['6.2.2.8-6.2.2.10', 'Composite resources, Cross-References & Post-Load Fix-Up', 'Resolves multi-asset graphs (model -> material -> texture) via **GUID lookups** or **pointer swizzling/fix-up** (turning stored binary file offsets into live memory pointers/handles right after load) followed by sliced GPU upload.'],
    ],
    arquitetura: `Resource Pipeline:
  Offline (Build):  Source (WebP/JSON/OBJ) ─> Condition (ASTC / Binary / Hash) ─> .pak/.chunk
  Runtime (Game):   Async I/O (priority + cancel) ─> Worker Decode ─> GUID Registry (1x)
                    ─> Post-Load Fix-Up ─> Sliced GPU Upload ─> Free CPU RAM ─> Dispose (ref=0)`,
    decisoes: [
      ['One monolith or per-sector files?', 'Ship a tiny initial core (LSR + coarse horizon) for fast first paint; stream small per-sector bundles (~10-50 KB) on demand as the camera moves.'],
      ['When to evict resident resources?', 'Enforce a hard VRAM ceiling (distance-based LRU with hysteresis so borders never thrash), freeing both GPU objects (`dispose()`) and CPU backing stores (`ArrayBuffer.transfer(0)`).'],
      ['How do binary bundles avoid broken pointers?', 'Store relative byte offsets or GUIDs inside the bundle and run one post-load fix-up pass — never serialize raw memory addresses.'],
    ],
    armadilhas: 'Loading duplicate copies for lack of a registry, holding CPU TypedArrays alive after GPU upload, or forgetting to cancel in-flight fetches when the camera leaves a zone.',
    busca: 'resource manager files search path pak async io streaming guid registry refcount composite pointer fixup swizzling asset pipeline dispose cache vram',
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
    en: 'Abstract Timelines, 64-Bit Clocks, Job Systems & Network Loops',
    foco: 'Parallelism & Pacing',
    resumo: 'Deep-dives into game loop styles, abstract timelines, 64-bit integer clocks (vs. float32 precision drift!), V-Sync, multicore scaling culminating in **Job Systems** with async design, and networked loops (Client-Server vs. Lockstep P2P).',
    secoes: [
      ['7.1-7.3', 'Game Loop architectural styles', 'Engine-driven loops vs. platform callback loops (browser `requestAnimationFrame`), OS window message pumps and event-driven updating.'],
      ['7.4', 'Abstract timelines', 'Separates **real time** (UI, fades, streaming), **game time** (pausable, slow-motion, construction playback) and **local timelines** (individual animation clips or bullet-time characters).'],
      ['7.5', 'Measuring time, V-Sync, Breakpoints & the Float32 Clock Trap', 'Covers **V-Sync & screen tearing**, running-average vs. fixed step, breakpoint clamping (debugger pause will not jump 10 s) and a critical warning (**7.5.4.4**): **never store total elapsed time in `float32`** — within hours it loses sub-millisecond precision! Store clocks as **64-bit integers of hardware ticks** and convert only small frame deltas (`dt`) to float.'],
      ['7.6.1-7.6.4', 'From SIMD & Fork/Join to the "1 Thread per Subsystem" bottleneck', 'Examines multicore hardware and explains why dedicating 1 fixed thread to Render, 1 to Physics and 1 to Audio leaves fast threads idle waiting on the slowest bottleneck every frame.'],
      ['7.6.5-7.6.6', 'Job Systems & Asynchronous Program Design', 'Splits work into hundreds of tiny independent **jobs** drained by a fixed worker pool (1 per core) with *work-stealing*, atomic DAG dependency counters and 64-byte padding against **false sharing**. Under **async design**, heavy queries (AI raycasts, pathfinding) complete on the next frame without stalling callers.'],
      ['7.7', 'Networked multiplayer loops (Client-Server vs. Peer-to-Peer)', 'Contrasts **Client-Server** (authoritative server + client prediction, Quake II case study — standard for action/FPS) with **Peer-to-Peer Lockstep** (deterministic simulation of shared inputs — standard for RTS with thousands of units).'],
    ],
    arquitetura: `Scaling parallelism:
  Weak (1/subsystem): [Render: 14ms] [Physics: 3ms (idle)] [Audio: 1ms (idle)]
  Strong (Job System):
        Job Queue: [Chunk1][Chunk2][AnimA][Leaves][Decode]
        Worker 1:  [Chunk1][Leaves]
        Worker 2:  [Chunk2][AnimA][Decode]  <── automatic work-stealing load balance`,
    decisoes: [
      ['Why must game clocks use 64-bit integers?', 'A `float32` has only 23 mantissa bits (~16M steps): in microseconds it drifts within 16 seconds; in seconds it loses millisecond accuracy after hours of play. Store 64-bit integer ticks (`int64_t`/`BigInt`).'],
      ['How many workers on mobile vs. desktop?', 'On mobile (especially iOS WebKit), spawning 4 workers that each clone the whole map blows up peak RAM (jetsam). Run **1 lean worker** handling 1 chunk/job at a time with zero-copy `Transferable` buffers.'],
      ['Client-Server or Peer-to-Peer Lockstep?', 'Action and FPS games need Client-Server (anti-cheat authority + instant prediction); 5,000-unit RTS games use Lockstep P2P sending only tiny input commands instead of 5,000 transforms.'],
    ],
    tabela: {
      titulo: 'Multiprocessor Engine Models Compared (Section 7.6)',
      colunas: ['Model', 'Core Utilization', 'Complexity', 'Production Verdict'],
      linhas: [
        ['SIMD (4/8-wide)', 'Within 1 core', 'Medium', 'Always valuable in math, culling and skinning SoA'],
        ['Fork / Join', 'Medium (barrier wait)', 'Low', 'Good for isolated parallel loops (e.g. particles)'],
        ['1 Thread / Subsystem', 'Poor (imbalanced)', 'Medium', 'Legacy — fast threads stall waiting on slowest'],
        ['Job System (Work-Stealing)', 'Excellent (scales to N cores)', 'High', 'AAA gold standard + zero-copy Web Workers'],
      ],
    },
    armadilhas: 'Storing accumulated time in `float32`, structured-cloning giant JS object graphs across workers instead of transferring `TypedArray`s, or accepting stale job replies after a scene/seed change.',
    busca: 'game loop clock float32 drift 64 bit timeline vsync multiprocessor threads workers job system work stealing fork join async raycast lockstep client server quake',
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
    en: 'Polling, Radial Dead Zones, Filtering, Chords, Combos & Contexts',
    foco: 'Interaction',
    resumo: 'Explains how to abstract keyboards, mice, touchscreens, accelerometers and gamepads into clean logical actions covering polling vs. interrupts, radial dead zones, signal filtering, chords/combos, multiplayer pads and context stacks.',
    secoes: [
      ['8.1-8.2', 'HID kinds & interfacing (Polling vs. Interrupts)', 'Separates per-frame *polling* (current analog stick/key state) from *interrupt-driven* events (brief taps, clicks, wireless disconnects) that must be latched so they never vanish between frames.'],
      ['8.3-8.4', 'Inputs (digital, analog, relative, sensors) & Haptic outputs', 'Digital buttons, absolute analog axes (sticks/triggers), relative axes (mouse/trackpad), accelerometers/gyros and haptic outputs (low/high rumble and force-feedback).'],
      ['8.5.1-8.5.3', 'Dead Zones (Axial vs. Scaled Radial) & Analog Filtering', 'Explains why axial dead zones create clunky cardinal snapping; a **Scaled Radial Dead Zone** smoothly remaps magnitude from `dz..1` onto `0..1`. Adds **low-pass filtering** (moving average or `1 - exp(-k*dt)` smoothing) to kill jitter without sluggish lag.'],
      ['8.5.4', 'Edges, Chords & Sequences / Combos', 'Tracks 4 states (`down`, `wasDown`, `wentDown`, `wentUp`), detects **chords** (simultaneous buttons with a forgiving ~50 ms tolerance window) and **sequences/combos/gestures** via a ring buffer of timestamped inputs (e.g. quarter-circle + punch).'],
      ['8.5.5-8.6', 'Multiple Players, Remapping, Contexts & Disabling Input', 'Manages multiple local controllers (including clean pause on wireless disconnect!), physical-to-logical remapping, **input context stacks** (Modal > Inspect > Walk > Aerial), selective cutscene disabling and honoring `prefers-reduced-motion`.'],
    ],
    arquitetura: `Hardware (Keyboard / Mouse / Touch / Gamepad)
   ─> Scaled Radial Dead Zone + Low-Pass Filter (1 - exp(-k*dt))
   ─> Edge / Chord / Combo Sequence Ring Buffer
   ─> Input Context Stack (Modal > Inspect > Walk > Aerial)
   ─> Logical Action (Move, Look, Jump, Pick, Back)`,
    decisoes: [
      ['Tap vs. drag on touchscreens', 'Combine a distance threshold (<= 8 px) and duration cap (<= 600 ms) to separate selection taps from camera drags, clearing state on `pointercancel` and window `blur`.'],
      ['Framerate-independent smoothing', 'Never write `x = lerp(x, target, 0.1)` (runs 2x faster at 120 Hz than 60 Hz); always use `alpha = 1 - Math.exp(-speed * dt)`.'],
      ['How do you never drop brief clicks under fixed timesteps?', 'Latch interrupt `wentDown` edges until the next fixed simulation step consumes them (and add 80-120 ms input buffering for jumps/attacks).'],
    ],
    armadilhas: 'Hardcoding raw key codes inside camera/character logic, using axial dead zones, forgetting `blur`/`pointercancel` (permanently stuck keys) or letting look sensitivity vary between 60 and 120 Hz.',
    busca: 'hid input polling interrupt keyboard mouse touch dead zone radial low pass filter chord combo sequence gesture context multiplayer gamepad',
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
    en: 'Channeled Logs, Debug Draw, Free Camera, RAII Profiler & Memory Buckets',
    foco: 'Observability',
    resumo: 'Covers the built-in diagnostic tools serious engines ship internally: channeled logging and crash dumps, Debug Drawing API, detached debug camera with freeze/single-step, RAII hierarchical profiling and per-subsystem memory buckets.',
    secoes: [
      ['9.1', 'Channeled logging, verbosity & Crash Reports', 'Bitmask-filterable channels (Physics, Streaming, Audio, AI) plus verbosity levels to keep output readable, mirrored to disk/TTY, alongside automatic **crash dumps / minidumps** capturing stack and world state.'],
      ['9.2', 'Debug Drawing API', 'Ephemeral primitives with optional lifetime and `depthTest = false` toggle (see through walls!): lines, spheres, capsules, AABBs, frustum cones, coordinate axes, normals and 3D text — vital to visually audit culling, collision and LOD.'],
      ['9.3-9.7', 'Debug menus, Console, Free Camera, Single-Step & Captures', 'Runtime toggles per effect (`?off=mirror,shadow`), **detached free debug camera** (fly outside the main frustum to verify off-screen culling really works!), **pause + single-frame step**, test cheats and deterministic screenshot/movie capture.'],
      ['9.8', 'In-Game Hierarchical Profiling', 'Automatic RAII scope timers (`PROFILE_SCOPE`), live on-screen frame breakdown (CPU per subsystem, GPU timer queries, p95, draw calls, triangles) and CSV/Excel export — indispensable on real phones without DevTools attached.'],
      ['9.9', 'In-Game Memory Stats & High-Water Marks', 'Tagged allocation buckets (Textures, Geometry, Render Targets, Shadow Maps, JS Heap) with live **high-water marks** to prove flat memory across long walks.'],
    ],
    arquitetura: `In-Game Telemetry HUD (?perf=1 · zero cost when off):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triangles | Passes
  VRAM buckets: [Textures] [Geometry] [Targets] [Shadows] [Streaming]
  JS Heap + Active Slots / High-Water Mark + Debug Draw (?debug=bounds)`,
    decisoes: [
      ['Zero cost when disabled', 'Gate with `if (debugEnabled)` BEFORE formatting strings or allocating debug arrays — keeps production completely free of GC noise.'],
      ['Detached debug camera & visual modes', 'Separating the debug camera from the culling camera and offering clay/grey modes (`?grey`), overdraw heatmaps and LOD wireframes replaces guesswork with proof.'],
      ['Throttled HUD updates', 'Refresh telemetry DOM/text overlays at ~4 Hz (not 60 Hz) so the overlay itself does not trigger layout thrash or skew timings.'],
    ],
    armadilhas: 'Formatting debug log strings even when logging is disabled, refreshing DOM overlays every frame or trusting measurements taken only on a fast workstation.',
    busca: 'debug logging channels crash dump debug draw free camera single step pause profiling raii telemetry hud memory buckets high water mark leak',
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
    en: 'Pipeline, Reversed-Z, Visibility Culling, Sort Keys, PBR, CSM & Post',
    foco: 'Graphics & Performance',
    resumo: 'The centerpiece 100-page graphics chapter: depth-buffered rasterization, perspective-correct interpolation, block texture compression (ASTC/BC7), non-linear Z-buffer & Reversed-Z, GPU pipeline (Early-Z, shaders, AA), visibility determination (Frustum, Portals, PVS, Antiportals, Hi-Z), sort keys, PBR/IBL/HDR/Deferred/CSM and post-processing.',
    secoes: [
      ['10.1.1', 'Meshes, Winding, Vertex Cache & Perspective Interpolation', 'Indexed triangle meshes, CCW winding + backface culling, index ordering for the GPU **post-transform vertex cache** and **perspective-correct attribute interpolation** (`u/w, v/w, 1/w` — without it, sloped textures warp).'],
      ['10.1.2', 'Surfaces, Linear/Gamma Workflow, Mipmaps & Block Compression', 'Hardware-compressed texture formats (**BC1-BC7**, **ETC2**, **ASTC 4x4-8x8** — 4x less VRAM & bandwidth than RGBA8!), mipmap chains (+33% memory, kills distant shimmer), bilinear/trilinear/anisotropic filtering and **linear vs. sRGB workflow** (shading in sRGB crushes and muddies midtones!).'],
      ['10.1.4', 'Virtual Camera, Non-Linear Depth & Reversed-Z', 'Because perspective divides by `z`, **90% of standard depth-buffer precision packs into the first 10% of distance** near the `near` plane, causing distant z-fighting. Pushing `near` out and using float **Reversed-Z** (`near=1, far=0`) spreads precision evenly all the way to the horizon!'],
      ['10.2.5-10.2.7', 'GPU Pipeline, Early-Z, Shaders & Antialiasing', 'Vertex -> Tessellation/Geometry -> Clipping -> Screen Mapping -> Triangle Setup -> **Early-Z / Hi-Z** (skips pixel shaders for hidden fragments — broken by excessive `discard`/alpha-test!) -> Fragment -> ROP/Blending. Covers shader warm-up and AA (FSAA, MSAA, CSAA, MLAA/FXAA and temporal **TAA** with jitter + velocity + clamping).'],
      ['10.2.8.1', 'Visibility Determination (Frustum, Portals, PVS, Antiportals & Hi-Z)', 'In dense streets, frustum culling alone leaves 80-90% hidden geometry behind the first wall row reaching the GPU. Gregory covers **Frustum Culling**, **Portals** (rooms linked by doors/windows), **PVS (precomputed Potentially Visible Sets)**, **Antiportals / Occlusion Volumes**, **Hardware Occlusion Queries** and **Hi-Z / Horizon Culling**.'],
      ['10.2.8.2-5', '64-Bit Sort Keys, Batching, Instancing, LOD & Scene Graph Warning', 'State sorting via packed **64-bit sort keys** (`layer | shader | material | depth`), **front-to-back** opaque submission (maximizes Early-Z) and back-to-front transparents, **Instancing / Multi-Draw**, **LOD / HLOD** and Gregory’s classic warning (**10.2.8.5**): **never abuse the rendering Scene Graph as your gameplay hierarchy** (use dedicated spatial trees for visibility).'],
      ['10.3.1-10.3.5', 'Advanced Lighting: TBN, Parallax, PBR, IBL, HDR, GI & Deferred', '**Tangent-space Normal Mapping (TBN matrix)**, Parallax/Relief/Displacement Mapping, **IBL** (diffuse irradiance + roughness-prefiltered specular cubemaps + BRDF LUT), **HDR** linear lighting (> 1.0), **PBR Cook-Torrance** (GGX, Smith, Schlick Fresnel), **Subsurface Scattering (SSS)**, caustics, **PRT (Precomputed Radiance Transfer)** and **Deferred (G-Buffer) vs. Forward+ / Clustered**.'],
      ['10.3.3.1', 'Cascaded Shadow Maps (CSM), AO & Reflections', '**Cascaded Shadow Maps (CSM)** solving **shadow acne** (slope-scale bias), **peter-panning** (excessive bias) and **shadow swimming** (**texel snapping** the shadow frustum to whole texel increments!), PCF/VSM/PCSS, AO (baked, SSAO, GTAO) and reflections (planar, cubemaps, SSR).'],
      ['10.4', 'Visual Effects, Terrain, SDF Fonts & Full-Screen Post', 'Particles, **projected vs. geometry decals**, skies/atmosphere, terrain (heightmaps/clipmaps/splatting), water, **overlays & SDF fonts** (razor-sharp at any scale), single final gamma encode and full-screen post passes (bloom, ACES filmic tone mapping, DOF, motion blur, color LUTs).'],
    ],
    arquitetura: `Application Stage (CPU)                    GPU Pipeline
  Spatial Tree ─> Frustum Culling          Vertex Shader (compact 24-28B)
       ─> Occlusion (Portals/PVS/Hi-Z)         ─> Clipping / Perspective Interp
       ─> LOD + 64-bit Sort Key (front->back)  ─> Early-Z / Hi-Z (near opaque first!)
       ─> Multi-Draw / Instancing              ─> Fragment (Linear PBR+IBL+CSM)
       ─> GPU Command List                     ─> HDR Post (TAA, Bloom, ACES -> sRGB)`,
    decisoes: [
      ['Forward vs. Deferred on mobile/WebGL', 'Tile-based mobile GPUs (Apple/Mali) penalize fat G-Buffers in Deferred; lean Forward with 1 sun + cascades + IBL + baked AO + TAA delivers crisp visuals at far lower memory bandwidth.'],
      ['GPU texture compression (ASTC/BC7)', 'JPEG/PNG/WebP shrink downloads only; on the GPU they expand to RGBA8 (4 B/px). Block formats like ASTC 4x4 (1 B/px) save 75% of VRAM and live texture fetch bandwidth.'],
      ['How do you stop Cascaded Shadow Map artifacts?', 'Combine slope-scaled + normal-offset bias to prevent shadow acne without peter-panning, and snap each cascade orthographic center to whole texel multiples (*texel snapping*) to kill shadow swimming.'],
      ['Why not use the Scene Graph for everything?', 'A transform hierarchy does not mirror spatial proximity: keep transforms flat and delegate visibility culling to grids, Quadtrees/Octrees, BVH or PVS.'],
    ],
    tabela: {
      titulo: 'Visibility Culling Techniques Compared (Section 10.2.8.1)',
      colunas: ['Technique', 'CPU / GPU Cost', 'Best Environment', 'Key Limitation'],
      linhas: [
        ['Frustum Culling', 'Very low (CPU)', 'Every 3D game', 'Does not reject objects hidden behind walls'],
        ['Portals & Cells', 'Low (CPU)', 'Interiors, buildings, caves', 'Requires authoring rooms and portal openings'],
        ['PVS (Precomputed)', 'O(1) at runtime', 'Static enclosed maps', 'Slow offline bake; breaks on destructible walls'],
        ['Antiportals / Horizon', 'Low-med (CPU)', 'Cities, streets, mountains', 'Best with large simple occluders (walls/ridges)'],
        ['Hi-Z / Occlusion Queries', 'GPU (1-frame lag)', 'Dense dynamic worlds', 'Needs depth prepass; risk of 1-frame pop-in'],
      ],
    },
    armadilhas: 'Submitting 80-90% hidden street geometry without occlusion culling, creating 1 mesh per streamed chunk without batching, overusing `discard` on mobile foliage (breaks TBDR HSR), lighting in sRGB space or setting `near = 0.001` without Reversed-Z.',
    busca: 'rendering pipeline rasterization perspective interpolation z buffer reversed depth early z frustum occlusion pvs portals antiportal hiz sort key batching instancing scene graph lod pbr tbn normal parallax ibl hdr deferred csm shadow acne peter panning texel snapping astc sdf font gamma',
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
    en: 'Morph Targets, Skeletons, Skinning, Blending, IK, Compression & ASM',
    foco: 'Motion',
    resumo: 'Covers character and articulated motion across 104 pages: morph targets, flat skeleton arrays, SQT poses, normalized phase time, LBS vs. Dual Quaternion skinning, Blending (Cross-Fade, 2D Delaunay, Masked & Additive), IK/Ragdolls, 48-bit compression, Root Motion and Action State Machines.',
    secoes: [
      ['11.1', 'Animation methods as data compression', 'Compares cel, rigid hierarchical, **Morph Targets / Blend Shapes** (per-vertex interpolation — gold standard for facial expressions!) and skinned skeletal animation, highlighting Gregory’s core insight: every animation scheme compresses thousands of vertex paths into compact controls.'],
      ['11.2-11.3', 'Flat skeleton arrays, Bind Pose & SQT Poses', 'Stores joints in a **flat array sorted parent-before-child** (each joint holds `parentIndex` — linear cache-friendly traversal with zero recursion!). Distinguishes **Bind Pose (`B_j`)**, **Local Pose (`P_j` in SQT)** and **Global Pose (`G_j = G_parent · P_j`)**, noting non-uniform joint scale pitfalls.'],
      ['11.4', 'Clips, Fencepost Problem, Normalized Phase, Retargeting & Metachannels', 'Covers the **fencepost problem** in looping clips (last sample matches first), **Normalized Time / Phase `u ∈ [0, 1]`** (synchronizes walk and run cycles of different lengths so feet stay in step!), **Animation Retargeting** across proportions and **Metachannels** (triggering footsteps, VFX and hitbox windows).'],
      ['11.5', 'Skinning Math (LBS vs. Dual Quaternion Skinning)', 'Each vertex binds up to 4 joints (`Σ w_i = 1`). Skinning matrices precompute `K_j = M_j · B_j^-1` into the **Matrix Palette** sent to the Vertex Shader. Where **Linear Blend Skinning (LBS)** collapses volume on severe twists ("candy-wrapper artifact" at wrists/shoulders), **Dual Quaternion Skinning (DQS)** preserves volume cleanly.'],
      ['11.6', 'Animation Blending: Cross-Fade, 2D Delaunay, Masked & Additive', 'Contrasts **Smooth Cross-Fades** (both clips advance) vs. **Frozen Cross-Fades**; **1D & 2D triangular (Delaunay) Blend Spaces** for omnidirectional locomotion; **Partial-Skeleton Masked Blending** (per-joint weights: aim upper body while running lower body); and **Additive Blending (`D = S · R^-1`)** for fatigue, locomotion noise, **Aim/Look-At** and **overloading the time axis** (encoding aim left-to-right along clip time `t`!).'],
      ['11.7', 'Post-Processing: Procedural Overlays, Inverse Kinematics (IK) & Ragdolls', 'Post-blend adjustments: **2-bone analytic IK** and iterative solvers (CCD / FABRIK) for foot locking on slopes/stairs and hand registration on handles/weapons, procedural look-at overlays and smooth animated-to-**Ragdoll** handoffs.'],
      ['11.8', 'Animation Compression Techniques', 'Static channel omission (most joints rotate only, never translate/scale), **smallest-three quaternion quantization** (drops the largest component and reconstructs via square root — shrinks 128 bits down to **48 bits**!), keyframe/curve fitting (Catmull-Rom/B-splines) and selective clip streaming.'],
      ['11.9-11.12', 'Parallel Pipeline, Blend Trees, ASM, Transition Matrix & Root Motion', 'Compares flat weighted averages vs. **Expression Blend Trees** evaluated in parallel jobs, **Action State Machines (ASM)** with a **Transition Matrix** (organizes N x N transitions cleanly), **Root Motion Extraction** (drives character motion directly from root-bone travel to eliminate foot sliding!), **Attachments** and interobject registration.'],
    ],
    arquitetura: `Compressed Clips (48-bit SQT) ─> Blend Tree / ASM (Transition Matrix + Phase u)
  ─> Local Pose (LERP + Masked + Additive) ─> Global Pose + Root Motion + 2-Bone IK
  ─> Matrix Palette (K_j = M_j · B_j^-1) ─> Vertex Shader Skinning (<= 4 joints/vert)`,
    decisoes: [
      ['Vertex animation vs. skeletal skinning', 'For wind-blown foliage, water, banners or fish schools, procedural Vertex Shader deformation (with vertex weights) is orders of magnitude cheaper than full skeletons.'],
      ['Masked Partial Blending vs. Additive Blending', 'Use **Masked Blending** when upper-body action completely replaces base motion (reloading a rifle); use **Additive Blending** when motion should layer on top of natural locomotion bounce (breathing, aiming, leaning into turns).'],
      ['Root Motion vs. Code-Driven Movement', 'Root Motion eliminates 100% of foot skating in realistic grounded games (*Uncharted*/*The Last of Us*); twitch competitive games favor code-driven motion with clip playback rate scaling.'],
      ['Animation LOD & hysteresis', 'Step distant skeletons at 15-30 Hz or freeze when culled, and put hysteresis on ASM transition thresholds to prevent rapid jitter.'],
    ],
    tabela: {
      titulo: 'Animation Blending Techniques Compared (Section 11.6)',
      colunas: ['Blend Type', 'Mechanism / Formula', 'Solves Which Problem?', 'Common Pitfall'],
      linhas: [
        ['Cross-Fade (LERP)', 'lerp(A, B, β) over time', 'Smooth action-to-action blend', 'Crossed legs if phase u is not synchronized'],
        ['1D / 2D Blend Space', 'Barycentric Delaunay triangles', 'Continuous walk/run/strafe', 'Mismatched cycle lengths drift out of phase'],
        ['Partial (Masked)', 'Per-joint weight β_j (0..1)', 'Aim upper body + run lower body', 'Stiff hips if mask cut is too abrupt'],
        ['Additive (Diff)', 'D = S · R^-1; Out = Base · D^α', 'Aim/look-at, fatigue, hit flinch', 'Joint hyper-extension if stacking heavy additives'],
      ],
    },
    armadilhas: 'Evaluating 60 Hz full skeletons off-screen, omitting `dot(q1,q2) < 0` in cross-fades (backwards limb snap), using LBS on extreme wrist twists or blending walk/run cycles without normalized phase sync.',
    busca: 'animation skeleton morph targets blend shapes skinning lbs dual quaternion blend space delaunay partial masked additive normalized phase retargeting root motion ik fabrik ragdoll compression smallest three action state machine asm transition matrix',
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
    en: 'Broadphase, SAT/GJK, Integrators, Inertia Tensor, Constraints & Welding',
    foco: 'Physics & Space',
    resumo: 'Covers the 96-page physics stack: collision detection (convex decomposition, SAT, Minkowski/GJK+EPA, CCD, Broadphase/Midphase/Narrowphase, Phantoms), rigid-body dynamics (numerical integrators, 3D Inertia Tensor, Impulse/PGS solvers, Baumgarte, welding, sleeping, joints) and character/camera integration.',
    secoes: [
      ['12.1-12.2', 'Do you want physics? & Middleware survey', 'Weighs design, engineering and art impacts (full dynamics shines in sandboxes/puzzles, while kinematic collision beats full physics in tight platformers/story games), surveying Bullet, PhysX, Havok and ODE.'],
      ['12.3.1-12.3.4', 'Convexity, Convex Decomposition & Primitives', 'Why concave *poly soups* are slow and ambiguous for penetration depth: decompose into **convex hulls** or **compound shapes**. Cost ladder: Sphere -> **Capsule** (gold standard for walking characters!) -> AABB -> OBB -> **k-DOP** -> Convex Hull -> Poly Soup.'],
      ['12.3.5', 'Analytical Narrowphase: SAT, Minkowski / GJK+EPA & CCD', '**Separating Axis Theorem (SAT)** for OBBs/polygons, **Minkowski Difference + GJK** (ultra-fast convex overlap via *support mapping*) + **EPA** (extracts penetration depth and contact normal) and **Continuous Collision Detection (CCD / Swept Shapes)** to stop fast bullets or cameras tunneling through thin walls.'],
      ['12.3.6-12.3.8', 'Broadphase -> Midphase -> Narrowphase, Queries & Filtering', 'Cuts `O(n²)` to near `O(n)` using **temporal coherency**, **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grids** and **Dynamic BVH**. Queries: **Raycasts**, **Shape Casts** and **Phantoms / Triggers** (sensor volumes with no physical pushback), filtered by 32-bit `categoryBits & maskBits` + collision materials.'],
      ['12.4.1-12.4.4', 'Center of Mass, Separability & Numerical Integrators', 'Rigid motion splits into translation of the **Center of Mass** plus rotation around it. Compares **Explicit Euler** (unstable! injects phantom energy into springs!), **Symplectic / Semi-Implicit Euler** (updates velocity first, then position — the game-engine gold standard!), **Velocity Verlet** (2nd order, ideal for cloth/ropes) and **RK4** (high precision, 4x evaluations).'],
      ['12.4.5-12.4.6', '3D Angular Dynamics & the Inertia Tensor', 'In 3D, rotational inertia becomes a 3x3 matrix: the **Inertia Tensor (`I`)**, rotated into world space each step by `I_world = R · I_body · R^T`, linking torque (`τ = r × F`), angular momentum (`L = I · ω`) and angular velocity (`ω`).'],
      ['12.4.7-12.4.10', 'Collision Response, Constraints, Edge Welding & Sleeping Islands', 'Shows why **Penalty Forces** (stiff springs) blow up; production engines use **Impulse + Constraint Solvers (Sequential Impulse / PGS)** with Coulomb friction cones, **Baumgarte stabilization** (fixes overlap drift smoothly), **Edge Welding** (stops sliding boxes snagging on flat internal triangle seams!), **Contact Islands & Sleeping** (0 CPU on resting piles) and **Joints** (hinge, ball-socket, prismatic, ragdolls, powered).'],
      ['12.5-12.6', 'Game Integration: Physics-Driven vs. Kinematic vs. Static Bodies', 'Separates **Physics-Driven** bodies (crates/debris), **Game-Driven / Kinematic** bodies (elevators, characters — player controllers use kinematic shape sweeps, almost never raw rigid bodies!) and **Static** world geometry, plus bullet traces, blasts, destructibles and **camera anti-clip sweeps**.'],
    ],
    arquitetura: `Collision / Picking Pipeline (rejects 99% before narrowphase):
  1. Broadphase (2D Grid / SAP / BVH)   ──> candidate pairs in ~O(n)
  2. Layer & Mask (32-bit bitmask)      ──> skips foliage, fog, triggers
  3. Midphase (local triangle BVH)      ──> isolates 2-8 triangles
  4. Narrowphase (Capsule / SAT / GJK)  ──> exact point, normal & depth

Stable Dynamics (Symplectic Euler on fixed dt):
  v += (F / m) * dt;   p += v * dt;   // velocity BEFORE position!`,
    decisoes: [
      ['Kinematic collision vs. full rigid-body player controller', 'Raw rigid-body players slide down slopes, bounce off stairs and snag on ledges. Use a kinematic capsule with *collide-and-slide* sweeps and explicit slope/step limits.'],
      ['Which numerical integrator should you pick?', 'Default to **Symplectic Euler** on a fixed timestep (`dt = 1/60`): cheap, energy-bounded and used by PhysX/Bullet/Box2D; reach for **Verlet** on simple ropes/cloth.'],
      ['How do you kill ghost snags on flat floors?', 'Enable **Edge Welding** (suppresses coplanar internal triangle normals) and never collide directly against high-poly visual meshes.'],
    ],
    tabela: {
      titulo: 'Numerical Integrators Compared (Section 12.4.4)',
      colunas: ['Integrator', 'Order', 'Stability / Energy', 'Game Usage'],
      linhas: [
        ['Explicit Euler', '1st', 'Poor — adds energy, explodes springs', 'Avoid in physics!'],
        ['Symplectic (Semi-Implicit)', '1st', 'Excellent — bounds energy smoothly', 'Engine gold standard (PhysX, Bullet, Box2D)'],
        ['Velocity Verlet', '2nd', 'Very good, time-reversible', 'Cloth, ropes, particles & distance constraints'],
        ['Runge-Kutta 4 (RK4)', '4th', 'Highest accuracy, 4x force evals/step', 'Orbital math, long ballistics, critical vehicles'],
      ],
    },
    armadilhas: 'Colliding against high-detail visual meshes (slow and snags players), using Explicit Euler or variable `dt` (tunneling through walls) or omitting Edge Welding on triangulated floors.',
    busca: 'collision physics broadphase midphase narrowphase bvh sweep and prune sat minkowski gjk epa ccd phantom trigger bitmask integrator explicit symplectic euler verlet rk4 inertia tensor baumgarte pgs impulse welding sleeping joints kinematic character controller',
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
    en: 'Sound Physics, DSP, 3D Acoustics, Sound Portals, Buses & Dialog/Music',
    foco: 'Audio',
    resumo: 'Full 2nd-edition audio chapter (102 pages): sound physics and psychoacoustics (dB, Fletcher-Munson contours, comb filtering, ITD/ILD/HRTF), LTI/convolution/FFT DSP, Nyquist/PCM, Constant-Power Pan Law, Obstruction vs. Occlusion vs. Exclusion + Sound Portals, mixer bus architecture, dialog systems and interactive music.',
    secoes: [
      ['13.1', 'Sound physics, Psychoacoustics & 3D Localization', 'Frequency, logarithmic loudness in **decibels (dB)**, **Fletcher-Munson Equal-Loudness Contours** (ears lose bass sensitivity at low volume!), audible band (20 Hz-20 kHz), **phase interference / comb filtering** (playing two identical clips simultaneously sounds hollow/metallic!) and human localization via **ITD** (inter-aural time delay), **ILD** (level difference) and **HRTF** (pinna filtering).'],
      ['13.2', 'Signal Math & DSP (LTI, Convolution & Fourier/FFT)', 'Linear Time-Invariant (**LTI**) systems, **Impulse Response & Convolution** (applying a real cathedral or tunnel acoustic signature to any sound!), **Fourier Transform / FFT** (time domain -> frequency domain where convolution becomes multiplication!) and digital filters (LPF, HPF, BPF, Shelving).'],
      ['13.3', 'Digital Audio: PCM, Nyquist & Codecs', '**PCM** sampling and the **Nyquist-Shannon Theorem** (sample rate >= 2x highest frequency to avoid audible aliasing, e.g. 44.1/48 kHz), bit depth dynamic range (**~6 dB per bit** -> 16-bit = 96 dB), codecs (low-CPU ADPCM vs. compact Vorbis/Opus/AAC) and interleaved vs. planar buffers.'],
      ['13.4.1-13.4.4', '3D Attenuation & the Constant-Power Pan Law', 'Distance rolloff curves (min/max radius, atmospheric high-frequency absorption), **Constant-Power Pan Law (-3 dB at center)** fixing the perceived center volume dip of linear *constant-gain* panning, headroom and verticality cues.'],
      ['13.4.5-13.4.6', 'Environmental Acoustics: Obstruction, Occlusion, Exclusion & Sound Portals', 'Sharply distinguishes **Obstruction** (wall blocks direct dry path while wet reverb still wraps around in the same room), **Occlusion** (sound in another closed room: both dry AND wet muffled) and **Exclusion** (wet isolated while dry passes through an opening), plus reverb regions, **Sound Portals** (*The Last of Us* acoustic propagation through doors/windows) and Doppler shift.'],
      ['13.5.1-13.5.6', 'Audio Engine Pipeline: Voices, Buses & Master Mixer', 'Full signal graph: **Voice Bus** (codec -> gain -> pre/post filters -> reverb *Aux Sends* -> pan) -> **Submix Buses** (SFX, Ambience, Dialog, Music) -> **Master Mixer** with a **brickwall limiter**. Manages **virtual vs. physical voices** (polyphony cap + voice stealing: quietest/farthest/oldest).'],
      ['13.5.7-13.5.8', 'Asset Layers (Clips, Cues, Banks) & Dynamic Mixing', 'Separates raw **Audio Clips**, logical **Sound Cues** (randomization of pitch/gain/variations) and **Sound Banks** (RAM vs. streamed), plus **Sidechain Ducking** (dialog/explosions dip music smoothly), **Mix Snapshots** (underwater, pause, low-health presets) and instance limiting.'],
      ['13.6', 'Game Audio Features: Split-Screen, Dialog & Interactive Music', 'Multiple listeners in **split-screen**, full **Character Dialog Systems** (priority, interruption, per-speaker exclusivity, branching conversations, context-sensitive barks) and **Interactive Music** (**vertical remixing** fading stem layers + **horizontal re-sequencing** switching bars on exact musical beats).'],
    ],
    arquitetura: `3D Sources (Sound Cues + pitch +/-4% + rolloff)
  ─> Virtual/Physical Voices (polyphony cap + voice stealing)
  ─> Voice Bus (Obstruction/Occlusion LPF + Aux Reverb Send + Constant-Power Pan)
  ─> Submix Buses (SFX / Ambience / Dialog / Music + Sidechain Ducking + Mix Snapshots)
  ─> Master Mixer (Brickwall Limiter) ─> WebAudio / Hardware`,
    decisoes: [
      ['RAM-resident clips vs. streaming', 'Keep short footsteps, clicks and doors decoded in RAM for zero latency; stream long ambiences/music or use light procedural synthesis.'],
      ['How do you stop machine-gun repetition and comb filtering?', 'Use Sound Cues cycling 3-4 takes with +/-3-5% pitch and gain variation, enforce a 30-60 ms cooldown and cap concurrent instances so two identical samples never stack in phase.'],
      ['When should you use Sound Portals / Occlusion LPF?', 'In indoor-outdoor worlds, a cheap low-pass filter (~800-1500 Hz) + gain drop when a wall blocks line-of-sight delivers 80% of acoustic realism for negligible CPU cost.'],
    ],
    tabela: {
      titulo: 'Acoustic Obstruction vs. Occlusion vs. Exclusion (Section 13.4.5.3)',
      colunas: ['Effect', 'Direct Sound (Dry)', 'Reverb (Wet)', 'In-Game Example'],
      linhas: [
        ['Obstruction', 'Damped + LPF', 'Unchanged (wraps around)', 'Enemy behind a pillar or low wall in the same room'],
        ['Occlusion', 'Heavily damped + LPF', 'Heavily damped + LPF', 'Gunshot or radio playing inside another closed room'],
        ['Exclusion', 'Clear (line of sight)', 'Blocked / damped', 'Hearing someone through an open window into dry outdoors'],
      ],
    },
    armadilhas: 'Firing dozens of identical voices in the same millisecond (clipping & comb filtering), using linear constant-gain panning (volume dip at center), spawning multiple `AudioContext`s or forgetting user-gesture unlock on iOS.',
    busca: 'audio sound 3d fletcher munson comb filtering itd ild hrtf dsp lti convolution fft nyquist pcm pan law constant power obstruction occlusion exclusion sound portals mixer bus voice polyphony ducking mix snapshot dialog interactive music webaudio',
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
    pt: 'Anatomy of a Game World, Editors & Data-Driven Engines',
    en: 'World Taxonomy, World Chunks, Tool vs. Runtime Models & World Editor',
    foco: 'World Architecture',
    resumo: 'Bridges low-level engine tech and the living world: classifies every element in a game world, introduces **World Chunks**, cleanly separates tool-side from runtime object models and lays out the anatomy of a rapid-iteration World Editor.',
    secoes: [
      ['14.1.1', 'Taxonomy of game world elements', 'Splits the world into 6 clear buckets: **static background geometry** (render + static collision), **props** (instanced/destructible clutter), **dynamic game objects** (characters, vehicles, doors), **triggers/volumes** (events, reverb/weather zones), **navigation/AI data** (NavMeshes, cover nodes) and **lighting/probes**.'],
      ['14.1.2-14.1.3', 'World Chunks & high-level game flow', 'Partitions worlds larger than RAM into self-contained spatial **World Chunks** (holding geometry, spawners and local metadata) connected to top-level game flow (menus, levels, checkpoints).'],
      ['14.2', 'Tool-side vs. runtime object models', 'Authoring tools need rich, editable, human-readable schemas; runtime needs flat, binary, compact, cache-friendly memory layouts — **never force tool and runtime to share one internal structure**!'],
      ['14.3', 'Data-driven game engines', 'Moves archetypes, generation rules, placement, curves and tuning tables into schema-validated data so content scales rapidly without recompiling or bloating engine code.'],
      ['14.4', 'Game World Editor anatomy & rapid iteration', 'Essential capabilities: chunk management, visualization modes (wireframe/lit/collision), navigation, selection, **layers** (so multiple creators edit the same map in parallel without binary merge conflicts!), **Property Grids**, snap/alignment aids, integrated asset pipelines and **live hot-reload** on target hardware.'],
    ],
    arquitetura: `Authoring / Editor Data (readable, artist layers, versioned)
              │
   Asset Conditioning / Build (validate schema + strip cold metadata)
              ▼
Runtime World Chunks (binary, compact, self-contained, streaming-ready)`,
    decisoes: [
      ['Seamless chunk boundaries', 'Seed every lot or prop strictly from its stable spatial identity (never array load order) and include a narrow neighbor context strip during build so chunks match seamlessly in any load order.'],
      ['Unified schema for measured and inferred data', 'Flagging provenance (`measured` vs. `inferred`) inside one shared chunk format lets regions upgrade progressively without duplicating renderer codepaths.'],
      ['Editor layers for multi-person teams', 'Splitting one spatial chunk into independent layers (architecture, lighting, foliage, audio, gameplay) eliminates binary file locks when teams edit the same area concurrently.'],
    ],
    armadilhas: 'Keeping heavy authoring/generation metadata pinned in RAM during exploration (closures capturing whole city plans after meshes are built) or locking the entire team into one monolithic scene file.',
    busca: 'anatomy world chunks static elements props triggers navmesh sectors data driven editor layers property grid hot reload runtime',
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
    pt: 'World Streaming, Handles, Saves, Phased Updates & Scripting',
    en: 'Runtime Gameplay Foundation · Object Models, Streaming, Saves, Updates & Scripts',
    foco: 'Scale & Streaming',
    resumo: 'The 110-page production playbook for living worlds: compares runtime object models (OOP -> ECS), chunk binary formats, seamless streaming & **Saved Games**, generation **Handles**, **Phased/Bucketed Updates** (killing 1-frame lag!), events/visual scripting and runtime scripting languages.',
    secoes: [
      ['15.2', 'Runtime Object Models: Object-Centric vs. Property-Centric (ECS)', 'Traces the full evolution: monolithic OOP hierarchies (hit the *Deadly Diamond of Death* and rigidity) -> composition -> generic components -> pure components -> **Property-Centric** (every property stored in contiguous per-type arrays — the foundation of ECS and Data-Oriented Design).'],
      ['15.3', 'World Chunk data formats', 'Compares **Binary Object Images** (direct memory image with minimal pointer fix-up — near-instant load), serialized text descriptions (slow to parse) and **Spawners with Type Schemas** (compact records inheriting defaults from schemas).'],
      ['15.4.1-15.4.4', 'Loading, Air Locks, Game World Streaming & Spawning Memory', 'Progression: loading screens -> **Air Locks** (elevators/corridors masking loads) -> seamless **Game World Streaming** (**LSR — Load-and-Stay-Resident** core always in RAM + zones prioritized by distance/velocity/look, PS4 PlayGo) backed by pre-budgeted spawn pools.'],
      ['15.4.5', 'Saved Games: Checkpoints vs. Save Anywhere', '**Checkpoints** store tiny progression deltas (checkpoint ID, inventory, world flags — simple and resilient across patches!); **Save Anywhere** must serialize hundreds of live objects, remap handles/pointers and maintain **backward-compatible schema versioning** across game updates!'],
      ['15.5', 'Object References (Pointers vs. Handles) & World Queries', 'In streamed worlds, objects unload and reload at new addresses. **Handles** (`generation | tableIndex`) resolve in `O(1)` and safely reject stale references instead of targeting the wrong lot, paired with spatial, SID/name and type queries.'],
      ['15.6.1-15.6.3', 'Batched, Phased & Bucketed Updates & Eliminating 1-Frame Lag', 'Shows why `for (obj) obj.update()` breaks cache and ordering: fixes it with **Phased Updates** (Pre-Physics -> Physics -> Post-Physics -> Anim -> Post-Anim), **Bucketed Updates** (update parent vehicles BEFORE mounted passengers!), **Object State Caching** (reading frozen prior-tick state eliminates **one-frame-off lag**!) and **Time-Stamping** (lazy update once per frame on demand).'],
      ['15.6.4', 'Parallelizing Gameplay & Concurrent Subsystems', 'Distributing independent update buckets across parallel jobs and queuing commands into concurrent physics/animation/audio subsystems safely.'],
      ['15.7', 'Events, Chains of Responsibility & Visual Scripting (Data Pathways)', 'Encapsulated events with variant/key-value arguments, **Chains of Responsibility** (input flowing UI -> camera -> player), **queued vs. immediate dispatch trade-offs**, and a candid look at **visual node graphs** (Blueprints/Kismet: rapid designer prototyping, hard to diff/merge or scale to large logic).'],
      ['15.8-15.9', 'Runtime Scripting & High-Level Game Flow', 'Contrasts data-definition vs. runtime scripting (Lua, UnrealScript, QuakeC, Python, Pawn), **Native <-> Script binding**, **scripted FSMs**, **coroutines / yielding scripts** across frames without stalling the loop, and top-level game-flow state machines.'],
    ],
    arquitetura: `Seamless World Streaming:
  [LSR Layer: coarse horizon + main roads + catalog] (always resident)
  [Near Ring <=150m: full geometry & fine detail]    (streamed + fade)
  [Mid Ring  <=700m: simplified roof boxes]          (light, ~40 tris/lot)
  [Far Ring   >700m: HLOD super-blocks]              (minimal VRAM)

  Safe Handle = (generation : 16 bits) | (tableIndex : 16 bits)
  Phased + Bucketed Update: [Vehicles/Parents] ─> [Passengers/Attachments] ─> [Camera] (0 one-frame lag!)`,
    decisoes: [
      ['Why use Handles in streamed worlds?', 'When a chunk unloads and another reuses its array slot, raw indices point to the wrong house on tap. A generation-tagged handle rejects stale references in `O(1)`.'],
      ['Checkpoints vs. Save Anywhere?', 'Favor **Checkpoints** whenever design allows (few KB, immune to mid-frame state bugs); if shipping Save Anywhere, build schema versioning and migration from day one.'],
      ['How do you eliminate 1-frame-off lag between vehicles, riders and cameras?', 'Use **Bucketed Updates** (parent vehicles in bucket 0, riders/weapons in bucket 1, camera last) or **Object State Caching** for consistent reads.'],
      ['Predictive streaming priority & hysteresis', 'Project camera velocity ahead and weight chunks in the look direction (`dot(dir, look)`), adding hysteresis on eviction (load at 150 m, drop at 175 m).'],
    ],
    tabela: {
      titulo: 'Runtime Game Object Models Compared (Section 15.2)',
      colunas: ['Architecture', 'Flexibility', 'CPU Cache', 'Primary Risk'],
      linhas: [
        ['Monolithic OOP Hierarchy', 'Low (rigid)', 'Poor', 'Deadly Diamond of Death; code bubbles up to root'],
        ['Composition + Generic Components', 'High', 'Medium', 'Pointer lookup overhead if components scatter in heap'],
        ['Pure Components (no base)', 'Very high', 'Med-High', 'Needs clear cross-component communication rules'],
        ['Property-Centric (ECS / DOD)', 'Maximum', 'Excellent (SoA)', 'Learning curve; requires handle and phase discipline'],
      ],
    },
    armadilhas: 'Uploading an entire chunk to the GPU in one frame (hitch), forgetting generation checks after unload, updating the camera before the player (1-frame lag!) or breaking old save files on every patch.',
    busca: 'streaming world chunks lsr binary object image handles pointers batched phased bucketed updates one frame lag state caching saved games checkpoints save anywhere property centric ecs air lock hysteresis events chain of responsibility blueprints scripting lua coroutines',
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
    pt: 'Cameras, Mechanics, AI & Multiplayer Networking',
    en: 'You Mean There Is More? · Cameras, Traversal, AI & Netcode',
    foco: 'System Overview',
    resumo: 'Closes the book by connecting low-level engine engineering to the player’s perceived experience — **anti-clip cameras**, **low-latency multiplayer networking** (prediction, reconciliation, interpolation and lag compensation), **traversal mechanics** and **AI/navigation**.',
    secoes: [
      ['16.1.1', 'Real-time video playback & in-engine cinematics', 'Streaming decoded video directly to GPU textures without stalling audio vs. in-engine cutscenes driving the same animation, camera and audio mix-snapshot pipelines.'],
      ['16.1.2', 'Multiplayer Networking (Prediction, Reconciliation & Lag Comp)', 'The core real-time netcode triad: **Client-Side Prediction** (0 ms local feel via numbered Commands), **Server Reconciliation** (rewind to authoritative server tick and replay unacked commands) and **Entity Interpolation** (smooth remote entities ~100 ms in the past), plus **Lag Compensation** (server rewinds hitboxes to validate shots), delta snapshot bitpacking and deterministic lockstep.'],
      ['16.2.1', 'Camera Systems (Spring-Damper, Anti-Clip & Modes)', 'The camera shapes how every frame feels: **critically damped spring smoothing**, wall avoidance via **sphere/whisker casts** (**pull in fast on contact, ease out slowly** to avoid nausea!), mode FSM transitions (aerial <-> street <-> inspect <-> rail/lock-on) and smart UI framing offsets.'],
      ['16.2.2', 'Player Mechanics & Traversal Polish', 'Ledge/vault registration, downward slope ground snapping, max walk slope clamping, *coyote time* (~100 ms jump grace after leaving a ledge) and *input buffering* (~100 ms pre-landing jump memory).'],
      ['16.2.3', 'Game AI & Spatial Navigation', 'Navigable space (**NavMesh + A\* pathfinding** with funnel string-pulling), decision architectures (**Behavior Trees**, **Utility AI**, **GOAP**), tactical **Influence Maps** and frame-budgeted vision/hearing perception queries.'],
    ],
    arquitetura: `AAA Camera Pipeline:
  Target ─> Sphere-Cast (fast pull-in / slow ease-out) ─> Spring-Damper ─> UI Offset

Action Multiplayer Loop:
  Input(seq) ─> Predict Local (0ms) + Send ─> Server Authoritative Ack(seq)
             ─> Reconcile (replay seq+1..) · Remotes interpolate ~100ms behind`,
    decisoes: [
      ['Dedicated camera controller', 'Isolating camera modes (aerial orbit, first-person walk, anti-clip 3rd-person, eased flights) keeps transitions smooth and prevents modes from clobbering each other.'],
      ['Asymmetric camera anti-clip speed', 'Snapping both IN and OUT at identical speed causes nauseating jitter near doorways; pull in immediately on wall contact and ease back out over ~0.4-0.6 s.'],
      ['Server authority vs. local responsiveness', 'Never wait 120 ms for a server round-trip before moving locally, and never trust raw client positions: pair local Command prediction with server authority and reconciliation.'],
    ],
    armadilhas: 'Treating the camera as an afterthought (even at locked 60 FPS, a jittery or wall-clipping camera ruins the game), trusting client authority in multiplayer or running 50 full A* searches in one frame.',
    busca: 'camera spring damper anti clip sphere cast multiplayer networking client side prediction server reconciliation entity interpolation lag compensation hitbox rewind delta bitpacking ai navmesh a star behavior trees coyote time',
    fichas: ['quaternion', 'foco', 'aa'],
    termos: ['quaternion', 'interpolacao', 'cadencia', 'navmesh'],
    padroes: ['state', 'command', 'game-loop'],
    prompt: 'camera',
  },
];

export const ENGINE_MAP = Object.fromEntries(ENGINE.map(c => [c.id, c]));
