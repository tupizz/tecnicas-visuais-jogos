// Complete catalog of 60 shareable, agentskills.io-compliant Agent Skills
// distilled from 7 classic game development books:
// Game Programming Patterns (20), Game Engine Architecture (16 + 8 deep-dives),
// Video Game UX/UI (4), Game Design Theory (3), Game Narrative Toolbox (3),
// Game Writing 2nd Ed. (4), and Interactive Storytelling (2).
// Every entry strictly follows https://agentskills.io/skill-creation/best-practices:
// - Intent-driven trigger description (what + when to use)
// - Defaults over menus (calibrated control)
// - Step-by-step checklist workflow
// - Concrete gotchas that prevent real LLM game-dev mistakes
// - Measurable validation loop & acceptance gate
// - One-level-deep progressive disclosure via references/chapter.md

export const DOMINIOS_SKILLS = {
  memory: ['Memory, Cache & Allocators', 'Memória, Cache e Alocadores'],
  rendering: ['Rendering, GPU & Visuals', 'Renderização, GPU e Visuais'],
  space: ['Space, Math & Physics', 'Espaço, Matemática e Física'],
  streaming: ['World Chunks & Streaming', 'Chunks de Mundo e Streaming'],
  architecture: ['Architecture & LLM-Safe DSLs', 'Arquitetura e DSLs Seguros p/ IA'],
  loops: ['Loops, Parallelism, Feel & Profiling', 'Loops, Paralelismo, Áudio e Profiling'],
  ux: ['Game UX, HUD & Accessibility', 'UX de Jogos, HUD e Acessibilidade'],
  design: ['Game Design Theory & Balance', 'Teoria de Game Design e Balanço'],
  narrative: ['Narrative, Dialogue & Worldbuilding', 'Narrativa, Diálogo e Worldbuilding'],
  characters: ['3D Characters & Animation', 'Personagens 3D e Animação'],
};

export const SKILLS_DADOS = [
  // ═══════════════════════════════════════════════════════════════
  // BOOK 1: GAME PROGRAMMING PATTERNS (20 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'game-architecture-tradeoffs',
    book: 'padroes',
    chapterId: 'arquitetura-performance',
    domain: 'architecture',
    title: 'Game Architecture & Coupling vs. Speed',
    titlePt: 'Arquitetura de Jogos e Acoplamento vs. Velocidade',
    description: 'Balance clean module boundaries with real-time game performance without premature abstractions or blind micro-optimizations. Use when structuring a new game codebase, refactoring tangled systems, or deciding whether to introduce an abstraction layer versus optimizing a hot loop.',
    defaultRule: 'Separate pure simulation/rules from rendering and I/O behind thin plain-data boundaries; ship the simplest readable design first and optimize only the ~10% hotspot proven by a profiler.',
    checklist: [
      'Map module dependencies and isolate pure domain logic (math, rules, world data) from rendering, audio, and DOM/platform APIs.',
      'Audit proposed abstractions: cut any generic framework or base class that serves fewer than two real, present use cases.',
      'Capture a baseline profile on target hardware (median ms, p95 ms, draw calls, memory) before touching hot paths.',
      'Confine ugly data-oriented optimizations behind a clean module boundary so callers remain simple.',
      'Record a short Architectural Decision Record (ADR) stating the trade-off, rejected alternative, and measured delta.',
    ],
    blueprint: `Clean boundary rule:
  src/domain/   -> pure deterministic state & math (runs headless in Node/tests)
  src/render/   -> GPU meshes, shaders, instancing (reads domain snapshots)
  src/platform/ -> input, audio, storage, worker glue
  Rule: domain NEVER imports render or platform.`,
    gotchas: [
      'LLMs routinely invent speculative "EngineManagerFactory" layers before a single gameplay loop works — adding pointer chasing and mental overhead with zero payoff.',
      'Micro-optimizing cold startup or menu code destroys readability while ignoring the actual frame-loop bottleneck.',
      'Leaky abstractions that force gameplay logic to import Three.js/WebGL/DOM objects make headless automated testing impossible.',
    ],
    validation: 'Verify domain modules run in headless unit tests with zero renderer/DOM imports, and require a before/after profiler measurement for any complexity-increasing optimization.',
    aiEraTip: 'Flat, low-coupling modules compress cleanly into small LLM context windows and prevent cross-file regressions.',
  },
  {
    name: 'command-pattern-replay',
    book: 'padroes',
    chapterId: 'command',
    domain: 'architecture',
    title: 'Command Pattern for Input, Undo & Deterministic Replay',
    titlePt: 'Padrão Command para Entrada, Undo e Replay Determinístico',
    description: 'Encapsulate player actions, AI orders, editor edits, and GPU work as serializable Command records. Use when implementing remappable controls, undo/redo in editors, AI agent playtesting, deterministic replays, or budgeted frame command queues.',
    defaultRule: 'Store commands as flat, pooled plain-data records (`{ tick, kind, actorId, payload, priorState }`) in a ring buffer rather than allocating polymorphic `new Command()` classes every frame.',
    checklist: [
      'Define a typed Command union/struct separating input binding (key/touch/pad) from logical game actions.',
      'Pass the target `actor` at execution time (`execute(cmd, world)`) so the same commands drive players, AI bots, and replay logs.',
      'Record minimal reversible state (`priorState`) only for commands that require editor undo/redo.',
      'Pair the command stream with a fixed timestep and seeded PRNG to enable deterministic headless replay.',
      'Preallocate or reuse command slots to avoid per-frame garbage collection churn.',
    ],
    blueprint: `// Flat pooled command record (0 heap allocs per tick)
type Cmd = { tick: number; kind: number; actor: number; a: number; b: number };
// Input / AI / Replay all emit into the exact same queue:
commandQueue.push(tick, CMD_JUMP, playerId, holdMs, 0);
// Headless replay verifies bug fixes at 100x speed!`,
    gotchas: [
      'Allocating `new JumpCommand(player)` inside the input loop triggers mobile GC pauses.',
      'Reading `Math.random()` or `Date.now()` inside `execute()` silently breaks replay determinism — always inject the tick seed.',
      'Baking the actor reference inside the command prevents sharing commands between human players and AI test harnesses.',
    ],
    validation: 'Record a 10-second command log, replay it twice from the same initial seed, and assert identical final world-state checksums.',
    aiEraTip: 'Serializable Command logs let AI coding agents playtest their own game headlessly at 100x speed, reproduce bugs, and verify fixes automatically.',
  },
  {
    name: 'flyweight-shared-state',
    book: 'padroes',
    chapterId: 'flyweight',
    domain: 'memory',
    title: 'Flyweight Shared Geometry, Materials & Instancing',
    titlePt: 'Flyweight para Geometria, Materiais e Instancing',
    description: 'Slash VRAM usage and GPU draw calls by splitting shared immutable intrinsic assets (meshes, textures, materials) from compact per-instance extrinsic buffers. Use when rendering forests, crowds, cities, tiles, bullets, or repeated props where draw calls exceed 100 or memory spikes.',
    defaultRule: 'Keep exactly one immutable mesh/material/atlas per visual archetype and pack per-instance transforms, tints, and seeds into a single contiguous `Float32Array` or `InstancedMesh` / `DataTexture`.',
    checklist: [
      'Inventory repeated scene objects and separate intrinsic data (vertices, UVs, textures, shader) from extrinsic data (position, rotation, scale, tint, seed).',
      'Consolidate identical materials into a shared material registry keyed by stable material ID (never clone materials per instance).',
      'Pack extrinsic per-instance attributes into a GPU instance buffer (`InstancedMesh`, `BatchedMesh`, or `DataTexture` lookup table).',
      'Make intrinsic assets strictly read-only so mutating one instance can never corrupt neighbors.',
      'Measure draw calls and geometry/texture memory before and after collapsing instances.',
    ],
    blueprint: `Intrinsic (stored ONCE):  TreeMesh + BarkLeafAtlas + PBRMaterial
Extrinsic (N x 64 bytes): Float32Array [ mat4(16f) ] + Uint32Array [ tintSeed ]
GPU submission:           1 InstancedMesh draw call for 10,000 trees`,
    gotchas: [
      'LLMs default to `new Mesh(geo, new MeshStandardMaterial({ color }))` inside loops — creating 2,000 duplicate materials and draw calls for a simple tint change.',
      'Mutating a shared material uniform (like `material.color`) changes every Flyweight instance at once; pass per-instance variation via vertex/instance attributes.',
      'Cloning `BufferGeometry` per object duplicates megabytes of GPU vertex buffers unnecessarily.',
    ],
    validation: 'Assert `renderer.info.render.calls <= 150` (desktop) or `<= 80` (mobile) and verify shared geometry/material counts stay constant as instance count scales 10x.',
    aiEraTip: 'Combine Flyweight with Type Object recipes so LLMs generate rich worlds from 2 KB parameter tables instead of bloated unique meshes.',
  },
  {
    name: 'observer-decoupled-events',
    book: 'padroes',
    chapterId: 'observer',
    domain: 'architecture',
    title: 'Observer Pattern with Leak-Safe Subscriptions',
    titlePt: 'Padrão Observer com Assinaturas Livres de Vazamento',
    description: 'Notify decoupled systems (audio, HUD, achievements, VFX, occluder invalidation) when gameplay state changes without backwards imports. Use when physics, streaming, or combat systems need to trigger secondary reactions while keeping dependencies one-way.',
    defaultRule: 'Keep subject notifications synchronous only for lightweight listeners; return an explicit `unsubscribe()` handle for every registration and tear it down deterministically on entity/scene unload.',
    checklist: [
      'Define narrow typed event channels (e.g. `onLanded`, `onQualityChanged`, `onChunkEvicted`) instead of one untyped string bus.',
      'Ensure the emitting module imports zero UI, audio, or analytics modules.',
      'Return a disposer function from every `subscribe()` call and invoke it in `onDestroy()` / `dispose()`.',
      'Guard against re-entrant listener mutation (iterating while a listener unsubscribes or emits recursively).',
      'Switch to an Event Queue if listeners perform expensive work or fire dozens of times per frame.',
    ],
    blueprint: `const off = world.on('lotOpened', handleOccluderDirty);
// Mandatory symmetric cleanup prevents closure retention leaks:
cleanup.push(off);`,
    gotchas: [
      'Forgotten Observer closures are the #1 source of massive JS/C# scene memory leaks — holding detached level trees pinned in RAM after unload.',
      'Deep synchronous Observer chains (`A -> B -> C -> A`) cause stack overflows and impossible-to-debug frame spikes.',
      'Mutating the listener array while iterating inside `emit()` skips listeners silently unless snapshotted or deferred.',
    ],
    validation: 'Mount and unmount a scene or 20 streamed chunks in a loop and confirm active listener counts and retained heap return to baseline.',
    aiEraTip: 'Strict one-way Observer boundaries let an LLM edit UI or audio reactions without ever risking physics regressions.',
  },
  {
    name: 'prototype-data-templates',
    book: 'padroes',
    chapterId: 'prototype',
    domain: 'architecture',
    title: 'Prototype Cloning & Data-Template Delegation',
    titlePt: 'Clonagem de Protótipo e Delegação por Templates de Dados',
    description: 'Define variant game entities, building styles, species, or weapons by inheriting defaults from JSON/data prototypes with minimal overrides. Use when authoring families of related content without duplicating config blocks or building deep subclass trees.',
    defaultRule: 'Use declarative data-template delegation (`{ extends: "base_id", overrides... }`) resolved once at load/build time; never deep-clone GPU geometries or large TypedArrays at runtime.',
    checklist: [
      'Extract shared baseline attributes into immutable base prototype records.',
      'Allow child templates to declare `extends` and override only differing fields.',
      'Resolve prototype inheritance chains once during asset conditioning or startup (detect cycles loudly).',
      'Validate every resolved prototype against a strict schema before runtime spawning.',
      'Share heavy assets (meshes, textures, audio buffers) by reference ID rather than deep copying.',
    ],
    blueprint: `// Data prototype delegation resolved at load time:
base:    { id: "house_std", floors: 1, roof: "clay", wall: "stucco" }
variant: { id: "house_two", extends: "house_std", floors: 2 }
// Cycle check + schema validation run once on boot.`,
    gotchas: [
      'Shallow-cloning nested objects (like `stats.resistances`) causes mutating one spawned enemy to mutate the shared prototype for all future enemies.',
      'Allowing unbounded prototype inheritance chains (5+ levels) creates confusing overrides; cap delegation depth to 1-2 levels.',
      'Deep-cloning objects containing WebGL textures or TypedArrays silently duplicates megabytes of memory.',
    ],
    validation: 'Run a schema + cycle-detection test across all template files and verify mutating a spawned instance leaves its prototype byte-identical.',
    aiEraTip: 'Compact diff-only prototypes let LLMs author dozens of balanced variants accurately with minimal token waste.',
  },
  {
    name: 'singleton-elimination',
    book: 'padroes',
    chapterId: 'singleton',
    domain: 'architecture',
    title: 'Eliminating Global Singletons via Explicit Contexts',
    titlePt: 'Eliminação de Singletons Globais via Contextos Explícitos',
    description: 'Audit and remove hidden global Singletons and module-level mutable state that break parallel tests, Web Workers, and WebGL context recovery. Use when refactoring tangled globals, fixing flaky tests, preparing code for workers, or designing subsystem initialization.',
    defaultRule: 'Pass explicit dependencies via factory/constructor arguments (`createScene({ light, audio, clock })`) or a single scoped `EngineContext` object — never expose global `Manager.getInstance()` accessors.',
    checklist: [
      'Search the codebase for module-level mutable `Map`/`Set`/arrays, `window.*` globals, and `getInstance()` singletons.',
      'Group truly shared runtime state into an explicit `EngineContext` instantiated per session/view.',
      'Inject only the narrow interface each subsystem actually uses rather than passing the entire global context everywhere.',
      'Add a deterministic `dispose()` / `shutdown()` path on the context that resets all caches and listeners.',
      'Verify two isolated instances can run concurrently in unit tests without cross-talk.',
    ],
    blueprint: `// Bad:  const cache = new Map(); export function getMesh() { ... }
// Good: export function createMeshStore() {
//         const cache = new Map();
//         return { get, dispose: () => { for (const m of cache.values()) m.dispose(); cache.clear(); } };
//       }`,
    gotchas: [
      'Module-level `const cache = new Map()` in ES modules acts as an invisible Singleton that leaks across WebGL context-loss recovery and test runs.',
      'Lazy-initialized singletons hide initialization order bugs until a race condition hits in production.',
      'If a helper only needs `clock.now()`, pass `clock` — passing a global `App` singleton turns it into a god-object.',
    ],
    validation: 'Run two isolated simulation instances back-to-back (or in parallel) in automated tests and confirm zero shared mutable state survives `dispose()`.',
    aiEraTip: 'Explicit dependency signatures show LLMs every input a function touches right in its parameter list — no hidden global side effects.',
  },
  {
    name: 'state-machines-hfsm',
    book: 'padroes',
    chapterId: 'state',
    domain: 'architecture',
    title: 'Finite & Hierarchical State Machines (FSM / HFSM)',
    titlePt: 'Máquinas de Estado Finitas e Hierárquicas (FSM / HFSM)',
    description: 'Replace fragile boolean flag soup (`isLoading && !isFading && hasMesh`) with explicit Finite, Concurrent, or Hierarchical State Machines. Use for character locomotion, AI behaviors, chunk streaming lifecycles, camera modes, and adaptive quality governors.',
    defaultRule: 'Model mutually exclusive lifecycles as an explicit state enum + transition table with mandatory `onEnter` / `onExit` hooks; split orthogonal concerns (e.g. movement vs. weapon) into concurrent FSMs instead of multiplying states.',
    checklist: [
      'List every mutually exclusive state and draw the exact allowed transition table (reject illegal transitions loudly in dev).',
      'Split independent state axes into separate concurrent FSMs to prevent combinatorial state explosion.',
      'Centralize resource acquisition in `onEnter()` and guaranteed cleanup (timers, `AbortController`, GPU dispose) in `onExit()`.',
      'Add hysteresis thresholds on continuous triggers (e.g. enter high-LOD at 140m, exit at 165m) to stop rapid oscillation.',
      'Extract shared sub-state logic into a parent state (HFSM) or pushdown stack (e.g. temporary pause/inspect states).',
    ],
    blueprint: `Chunk Streaming Lifecycle FSM:
  UNLOADED -> QUEUED -> FETCHING -> DECODING -> UPLOADING -> RESIDENT -> EVICTING -> UNLOADED
  Invariant: leaving FETCHING always calls abortController.abort();
             entering EVICTING always calls geometry.dispose() & releases slot.`,
    gotchas: [
      'Using 4+ independent booleans (`isJumping`, `isDucking`, `isSliding`, `isClimbing`) creates 16 combinations where 10 are invalid bug states.',
      'Forgetting hysteresis on frame-rate governors or LOD boundaries causes flickering ping-pong transitions every second.',
      'Allowing transitions without running `onExit()` leaks in-flight fetches, timers, and sound loops.',
    ],
    validation: 'Unit-test every valid and invalid state transition, verifying `onExit` cleans up resources on early cancellation and hysteresis prevents boundary thrashing.',
    aiEraTip: 'An explicit transition table acts as a formal contract that prevents LLMs from inventing illegal half-states during edits.',
  },
  {
    name: 'double-buffer-atomic-swap',
    book: 'padroes',
    chapterId: 'double-buffer',
    domain: 'rendering',
    title: 'Double Buffering & Atomic Multi-Frame Swaps',
    titlePt: 'Double Buffer e Trocas Atômicas Multi-Quadro',
    description: 'Eliminate mid-update tearing, order-dependent simulation bias, and multi-frame build artifacts using paired read/write buffers swapped atomically. Use for framebuffers, TAA history ping-pong, sliced shadow map redraws, cellular automata, and worker handoffs.',
    defaultRule: 'Keep readers pointed strictly at the stable front buffer while writers populate the back buffer across 1 or N frames; flip references in O(1) only when the back buffer is 100% complete.',
    checklist: [
      'Identify state that is both read and written in the same tick (e.g. physics/AI neighbors, TAA history) or built incrementally across frames.',
      'Allocate two matching buffer slots (`front`/`read` and `back`/`write`) upfront — never reallocate on swap.',
      'Verify readers never touch `back` and writers never mutate `front`.',
      'Swap pointers/handles atomically at the frame sync boundary (or on completion of the final time-slice).',
      'Account for the 2x memory footprint in VRAM budgets (critical on mobile Retina render targets).',
    ],
    blueprint: `// Sliced shadow map / TAA / worker double buffer:
let readBuf = bufA, writeBuf = bufB;
function onBuildComplete() { [readBuf, writeBuf] = [writeBuf, readBuf]; } // O(1) atomic swap`,
    gotchas: [
      'Double-buffering large `HalfFloat` full-screen targets on high-DPR phones can silently add 30-50 MB of VRAM — size targets conservatively.',
      'Forgetting to clear or copy unchanged regions into `writeBuf` after a swap causes stale ghost frames to reappear two ticks later.',
      'Mutating an entity array in-place while neighbors read from the same array makes simulation outcomes depend on iteration order.',
    ],
    validation: 'Confirm zero visual tearing/partial geometry during multi-frame rebuilds and verify total doubled buffer bytes stay inside the platform VRAM budget.',
    aiEraTip: 'Makes multi-frame async work (workers, sliced GPU uploads, shadow cascades) completely invisible to the player.',
  },
  {
    name: 'game-loop-fixed-timestep',
    book: 'padroes',
    chapterId: 'game-loop',
    domain: 'loops',
    title: 'Fixed-Timestep Game Loop & Render Interpolation',
    titlePt: 'Game Loop de Passo Fixo e Interpolação de Renderização',
    description: 'Decouple deterministic fixed-step simulation from variable display refresh rates (30/60/120/144 Hz) using a clamped accumulator and alpha interpolation. Use whenever writing a main loop, fixing refresh-rate-dependent jump/physics bugs, or preventing tab-switch tunneling.',
    defaultRule: 'Step simulation with a constant `FIXED_DT = 1/60`, clamp incoming frame deltas to `<= 0.1s` (preventing the spiral of death), and render `lerp(prevState, currState, lag / FIXED_DT)`.',
    checklist: [
      'Measure frame delta with a monotonic high-resolution clock (`performance.now()`), never wall-clock `Date.now()`.',
      'Clamp `elapsed = Math.min(elapsed, 0.1)` so debugger pauses or background tab switches never trigger 500 physics steps.',
      'Drain `while (lag >= FIXED_DT) { stepPhysics(FIXED_DT); lag -= FIXED_DT; }` with a max sub-steps cap (e.g. `<= 5`).',
      'Interpolate rendered transforms by `alpha = lag / FIXED_DT` between previous and current simulation states for silky 120 Hz output.',
      'Add idle throttling (e.g. 20-30 Hz when camera/world is completely static) on mobile/web to save battery and prevent thermal throttling.',
    ],
    blueprint: `const FIXED_DT = 1 / 60;
let lag = 0;
function frame(now) {
  const dt = Math.min((now - prev) / 1000, 0.1);
  prev = now; lag += dt;
  for (let s = 0; lag >= FIXED_DT && s < 5; s++, lag -= FIXED_DT) {
    savePrevState(); stepSimulation(FIXED_DT);
  }
  render(lag / FIXED_DT);
}`,
    gotchas: [
      'LLMs almost always write `pos += vel * dt` directly in `requestAnimationFrame` — causing different jump arcs at 30 Hz vs. 120 Hz and wall tunneling on any lag spike.',
      'Forgetting to clamp `dt` causes a "spiral of death" when the browser tab returns from background.',
      'Sampling discrete button taps once per render frame instead of latching edges drops inputs between fixed steps.',
    ],
    validation: 'Simulate the exact same jump/movement sequence at 30 Hz, 60 Hz, and 144 Hz tick timings and assert final position error `< 1 mm`.',
    aiEraTip: 'Fixed-timestep loops are the foundation of deterministic AI playtesting and automated game-feel verification.',
  },
  {
    name: 'update-method-batched',
    book: 'padroes',
    chapterId: 'update-method',
    domain: 'loops',
    title: 'Batched Subsystem Updates vs. Per-Entity Loops',
    titlePt: 'Atualizações em Lote por Subsistema vs. Loop por Entidade',
    description: 'Structure per-frame simulation updates by coherent subsystem phases over contiguous active arrays instead of polymorphic `entity.update(dt)` loops. Use when scaling beyond a few hundred entities or resolving subtle frame-order dependency bugs.',
    defaultRule: 'Group updates into ordered subsystem phases (`Input -> Physics -> Animation -> Culling -> Render`) iterating packed active arrays; keep per-entity `update(dt)` only for small counts (< 200) of bespoke actors.',
    checklist: [
      'Define the explicit phase order for each tick so downstream systems always see consistent upstream results.',
      'Iterate only active/awake indices (`0..activeCount-1`) instead of checking `if (e.active)` across thousands of dormant objects.',
      'Defer spawning and destruction to the end of the phase (or use swap-and-pop carefully) so iteration never skips or double-updates items.',
      'Respect per-frame time budgets for non-critical background updates (AI pathing, streaming, LOD).',
      'Verify dormant or distant objects sleep completely (0 CPU cycles/frame).',
    ],
    blueprint: `// Phased batched update (cache-friendly + parallelizable):
inputPhase.sample();
physicsPhase.stepActive(FIXED_DT);   // contiguous Float32Arrays
animationPhase.evalVisible(dt);      // throttled by distance
cullingPhase.gatherVisible(camera);  // spatial grid -> draw lists`,
    gotchas: [
      'Calling virtual `obj.update(dt)` on 10,000 trees or tiles destroys CPU instruction and data caches.',
      'Inserting or removing items from the entity array mid-iteration silently skips the next entity or causes double updates.',
      'Interleaved updates cause 1-frame visual lag (e.g. camera reads player position before physics moves the player).',
    ],
    validation: 'Profile update CPU time with 5,000 entities and verify zero 1-frame attachment lag between parent/child or player/camera transforms.',
    aiEraTip: 'Phased subsystem pipelines make execution order immediately obvious to both human engineers and LLM code reviewers.',
  },
  {
    name: 'bytecode-behavior-vm',
    book: 'padroes',
    chapterId: 'bytecode',
    domain: 'architecture',
    title: 'Bytecode Stack VM for Sandboxed Data-Driven Rules',
    titlePt: 'VM de Bytecode em Pilha para Regras Isoladas em Dados',
    description: 'Encode dynamic game behaviors, spells, quests, or mod/AI-authored logic as compact, verifiable bytecode instructions executed on a tiny stack VM with strict execution limits. Use when untrusted mods, designers, or LLMs must author live behavior safely with instant hot-reload.',
    defaultRule: 'Use a tiny stack-based VM (`Uint8Array` opcodes + fixed operand stack + instruction gas limit) ONLY when data-driven behavior needs runtime loops/branching safely sandboxed; for simple tuning use Type Object JSON instead.',
    checklist: [
      'Confirm simpler JSON Type Objects are insufficient before introducing a VM.',
      'Define a minimal opcode set (stack ops, math, comparison, jump, and 8-16 whitelisted engine actions).',
      'Enforce hard safety guards: fixed stack depth (e.g. 64), bounds-checked jump offsets, and a max instruction counter ("gas cap" e.g. 256 ops/tick).',
      'Validate bytecode buffers offline/on-load before execution so invalid ops fail loudly once, not mid-frame.',
      'Keep native engine hot loops (rendering, physics, culling) outside the VM in compiled/JIT code.',
    ],
    blueprint: `// Minimal safe Bytecode VM loop with gas cap:
for (let ip = 0, ops = 0; ip < code.length && ops < 256; ops++) {
  switch (code[ip++]) {
    case OP_LIT: stack[sp++] = code[ip++]; break;
    case OP_ADD: stack[sp - 2] += stack[--sp]; break;
    case OP_HEAL: sandbox.heal(stack[--sp], stack[--sp]); break;
  }
}`,
    gotchas: [
      'Building a full custom scripting language or VM for static world generation adds huge complexity with zero speed gain over native/JIT code.',
      'Omitting an instruction cap lets a single bad loop generated by a modder or LLM freeze the entire game thread.',
      'Exposing raw pointers or arbitrary reflection opcodes defeats the entire security and stability benefit of the VM.',
    ],
    validation: 'Fuzz-test 1,000 random/LLM-generated bytecode programs and assert 0 uncaught exceptions, 0 stack overflows, and `< 0.5 ms` worst-case execution time.',
    aiEraTip: 'A Bytecode VM + gas cap is the ultimate "LLM Safety Cage" for live AI-generated spells, quests, and emergent rules.',
  },
  {
    name: 'subclass-sandbox-dsl',
    book: 'padroes',
    chapterId: 'subclass-sandbox',
    domain: 'architecture',
    title: 'Subclass Sandbox & Narrow Gameplay Primitives',
    titlePt: 'Subclass Sandbox e Primitivas Estreitas de Gameplay',
    description: 'Expose a narrow, curated set of high-level engine primitives (`spawnPooled`, `playSound`, `emitParticles`, `queryRadius`) so dozens of behaviors or LLM-authored scripts stay decoupled from engine internals. Use when many similar powers, NPCs, or quests share the same engine touchpoints.',
    defaultRule: 'Limit the sandbox surface to 12-20 well-typed, pooled, side-effect-safe primitives; compose helper controllers internally instead of letting the base class bloat into a 2,000-line God Object.',
    checklist: [
      'Audit what behaviors actually need from the engine and distill them into 12-20 atomic verbs.',
      'Inject engine dependencies into the sandbox base/context once — never expose raw renderer, audio graph, or heap allocators to behaviors.',
      'Ensure every primitive handles pooling, clamping, and error safety internally.',
      'Prevent sandbox bloat by delegating groups of primitives (audio, VFX, spatial queries) to tiny internal helper objects.',
      'Document each primitive with exact units (meters, seconds, radians) so LLMs and designers cannot mix units.',
    ],
    blueprint: `// Narrow sandbox interface (all engine coupling stops here):
interface GameplaySandbox {
  spawnPooled(archetypeId: number, x: number, y: number, z: number): Handle;
  playSound(soundId: number, x: number, y: number, z: number, gain?: number): void;
  queryRadius(x: number, z: number, meters: number, mask: number, out: Int32Array): number;
  pushEvent(kind: number, a: number, b: number): void;
}`,
    gotchas: [
      'Adding "just one more helper" until the sandbox base class becomes a 3,000-line God Object that triggers full rebuilds on every tweak.',
      'Passing raw engine handles (`WebGLRenderer`, `Scene`) through the sandbox leaks coupling back into every gameplay script.',
      'Missing unit conventions (degrees vs. radians, ms vs. seconds) causes subtle bugs in LLM-generated behaviors.',
    ],
    validation: 'Verify behavior modules import only the sandbox contract (zero direct engine/renderer imports) and run cleanly against a mock sandbox in unit tests.',
    aiEraTip: 'Restricting an LLM to 15 clean sandbox verbs dramatically boosts generation accuracy and makes hot-reloading gameplay trivial.',
  },
  {
    name: 'type-object-archetypes',
    book: 'padroes',
    chapterId: 'type-object',
    domain: 'architecture',
    title: 'Type Object Data-Driven Archetypes',
    titlePt: 'Type Object para Arquétipos Orientados a Dados',
    description: 'Replace rigid subclass explosions (`RedFastZombie`, `TallGlassTower`) with one generic runtime class backed by shared Type Object data records. Use when scaling enemy breeds, building families, plant species, vehicle classes, or item catalogs.',
    defaultRule: 'Define one runtime entity struct holding a `typeId` index into an immutable archetype table loaded from validated JSON/binary data — never create a subclass solely to change numbers or asset IDs.',
    checklist: [
      'Identify class hierarchies that differ mainly in parameters, meshes, materials, or stat tables.',
      'Replace subclasses with a single entity class/struct referencing an integer `typeId` into a loaded archetype registry.',
      'Define a strict JSON/TypeScript schema for archetypes with explicit numeric bounds and required asset IDs.',
      'Add optional single-level prototype delegation (`parentTypeId`) if archetypes share common defaults.',
      'Pair with Flyweight so all instances sharing `typeId` share one GPU mesh and material.',
    ],
    blueprint: `// 233,000 buildings or 100 enemy breeds -> 1 generic runtime struct:
const ARCHETYPES = [
  { id: 0, key: 'grid60',  floors: [4, 12], bayMeters: 4.2, facadeShader: 0 },
  { id: 1, key: 'deco30',  floors: [2, 5],  bayMeters: 3.6, facadeShader: 1 },
];
// Instance stores only: { typeId: Uint16, x, y, z, yaw, seed }`,
    gotchas: [
      'LLMs love generating 15 copy-pasted TypeScript/C++ subclasses when asked for "more enemy or building varieties" — multiplying bugs and code volume.',
      'Allowing unvalidated JSON archetypes causes silent `NaN` propagation or missing textures at runtime.',
      'Shoving complex custom behavior into 40 boolean flags on a Type Object is a smell — attach a small Component or Strategy instead.',
    ],
    validation: 'Add a new archetype purely via data (zero code edits), run schema validation, and confirm it spawns and batches with zero extra shaders or subclasses.',
    aiEraTip: 'Type Object schemas let LLMs generate hundreds of rich, validated game archetypes safely without touching engine code.',
  },
  {
    name: 'component-ecs-composition',
    book: 'padroes',
    chapterId: 'component',
    domain: 'architecture',
    title: 'Component Composition & Flat ECS Domains',
    titlePt: 'Composição por Componentes e Domínios ECS Planos',
    description: 'Break monolithic entity classes into small, orthogonal domain components (Transform, Physics, Render, Audio, AI) processed by pure systems. Use when entities span multiple unrelated subsystems or when inheritance hierarchies become painful to extend or test.',
    defaultRule: 'Decompose entities by domain into flat component stores keyed by integer entity ID (stepping toward SoA/ECS for hot components); communicate across components via shared data or queued events, not tangled direct pointers.',
    checklist: [
      'Identify orthogonal domains currently entangled in one entity class (movement, collision, rendering, sound, picking).',
      'Move each domain into its own small, self-contained component data layout and processing system (< 200 lines each).',
      'Ensure visual components can unload (e.g. distant LOD/streaming) without destroying collision or world-state identity.',
      'Keep cross-domain coupling minimal: systems read upstream component arrays in a fixed phase order.',
      'Avoid creating a complex generic ECS framework unless entity counts (> 1,000) or combinations actually demand it.',
    ],
    blueprint: `Entity ID #42 -> indexes into independent domain stores:
  transforms[42]  (always lightweight)
  colliders[42]   (active near player)
  renderables[42] (streamed in/out without breaking entity #42!)`,
    gotchas: [
      'Storing each component as a tiny separate heap object with pointer links gives you OOP cache-miss penalties with extra boilerplate.',
      'Over-engineering a generic reflection ECS for a 20-entity puzzle game slows development without helping performance.',
      'Circular communication where Physics calls Render which mutates Physics defeats the entire point of component separation.',
    ],
    validation: 'Confirm zero cyclic imports across domain modules and verify each domain system can be unit-tested with plain data arrays.',
    aiEraTip: 'Flat domain systems fit effortlessly in an LLM context window — vastly reducing hallucinated side effects compared to 5-level class trees.',
  },
  {
    name: 'event-queue-frame-budget',
    book: 'padroes',
    chapterId: 'event-queue',
    domain: 'loops',
    title: 'Ring-Buffer Event Queue & Frame-Budget Draining',
    titlePt: 'Fila de Eventos em Ring Buffer e Drenagem por Orçamento',
    description: 'Decouple when work or notifications are produced from when they are processed using a fixed-capacity ring buffer with coalescing, priority, and per-frame time/byte budgets. Use for audio triggers, streaming/GPU upload queues, shadow invalidations, and worker messaging.',
    defaultRule: 'Use a preallocated fixed-size ring buffer (zero dynamic resizing), coalesce duplicate events within the same frame, cancel obsolete requests (e.g. out-of-range chunks), and drain only until the frame budget (e.g. 2 ms or 4 MB GPU upload) is spent.',
    checklist: [
      'Preallocate a fixed ring buffer sized for realistic peak bursts plus an explicit overflow policy (drop lowest priority or coalesce).',
      'Coalesce redundant requests (e.g. 5 simultaneous footstep or shadow-dirty events merge into 1).',
      'Attach cancellation predicates or version stamps so stale jobs from previous camera positions are discarded in O(1).',
      'Drain the queue inside the main loop with an explicit time/byte budget (`elapsed < 2.0ms && bytes < 4MB`).',
      'Guard against infinite feedback loops where consuming event A synchronously enqueues another event A.',
    ],
    blueprint: `// Priority / budgeted GPU upload drain:
let spentMs = 0, spentBytes = 0;
while (queue.size && spentMs < 2.0 && spentBytes < 4_000_000) {
  const job = queue.popHighestPriority();
  if (job.isStale(camera)) { job.cancel(); continue; }
  spentBytes += uploadToGPU(job);
  spentMs = performance.now() - start;
}`,
    gotchas: [
      'Unbounded `array.shift()` queues allocate memory and cost O(N) per pop — always use head/tail ring indices or a binary heap.',
      'Draining the entire queue unconditionally in one frame turns async streaming back into a massive 200 ms stutter.',
      'Failing to coalesce duplicate sounds triggers 10 identical clips in the same millisecond, causing harsh digital clipping.',
    ],
    validation: 'Flood the queue with 500 rapid chunk/audio requests during camera flight and verify p99 frame time stays below target budget with zero stale work executed.',
    aiEraTip: 'A single budgeted queue prevents async AI/worker tasks from ever spiking frame pacing.',
  },
  {
    name: 'service-locator-testability',
    book: 'padroes',
    chapterId: 'service-locator',
    domain: 'architecture',
    title: 'Service Locator, Decorators & Null Services',
    titlePt: 'Service Locator, Decoradores e Serviços Nulos',
    description: 'Abstract cross-cutting platform services (audio, telemetry, logging, storage) behind a swappable interface with a zero-cost Null Service for headless tests and Decorator wrappers for profiling. Use only for truly ambient services when explicit constructor injection is impractical.',
    defaultRule: 'Prefer explicit dependency injection first; use a Service Locator only for ambient cross-cutting services (telemetry/audio/logger), always initialized to a safe Null Service so calls never crash with null-pointer checks.',
    checklist: [
      'Verify whether plain dependency injection works cleanly before introducing a Locator.',
      'Define a small interface and provide a no-op `NullService` as the default implementation on startup.',
      'Wrap the real service in a Decorator (e.g. `LoggedAudioService` or `TimedStorageService`) when debugging instead of polluting callers.',
      'Allow tests to register a deterministic spy/stub service and restore `NullService` in teardown.',
      'Keep hot inner loops free of repeated Locator lookups (cache the reference outside the loop).',
    ],
    blueprint: `// Default Null Service eliminates "if (telemetry)" noise everywhere:
const NULL_TELEMETRY = { mark() {}, count() {}, flush() {} };
let telemetry = NULL_TELEMETRY;
export const Telemetry = { provide: s => (telemetry = s || NULL_TELEMETRY), get: () => telemetry };`,
    gotchas: [
      'Leaving the locator defaulting to `null` forces defensive `if (audio)` checks across hundreds of call sites.',
      'Using Service Locator for core domain dependencies hides coupling just as badly as a Singleton.',
      'Forgetting to reset a test stub in teardown leaks mocks into subsequent test suites.',
    ],
    validation: 'Run the full simulation test suite with `NullService` registered and confirm zero browser/audio/DOM crashes and 0% runtime overhead when telemetry is disabled.',
    aiEraTip: 'Null Services let AI coding agents run fast headless Node/CLI verification loops on games built for browsers or consoles.',
  },
  {
    name: 'data-locality-soa-cache',
    book: 'padroes',
    chapterId: 'data-locality',
    domain: 'memory',
    title: 'Data Locality, SoA & Hot/Cold Cache Splitting',
    titlePt: 'Data Locality, SoA e Separação Quente/Frio em Cache',
    description: 'Accelerate CPU hot loops 3-10x by arranging hot per-frame fields contiguously in Structure-of-Arrays (SoA) TypedArrays aligned to 64-byte CPU cache lines, separated from cold metadata. Use whenever culling, physics, animation, particles, or instancing iterate over hundreds or thousands of items per frame.',
    defaultRule: 'Split every hot entity collection into packed parallel TypedArrays (`hotBounds = Float32Array[x,y,z,r,...]`) kept dense via swap-and-pop, storing cold metadata (strings, labels, UI refs) in a separate cold array.',
    checklist: [
      'Profile first to confirm which loop actually dominates CPU frame time (> 1 ms/frame).',
      'Separate fields read every frame ("hot": x, y, z, radius, flags) from fields read rarely ("cold": name, address, lore, mesh refs).',
      'Pack hot fields into flat `Float32Array` / `Int32Array` / `Uint16Array` buffers (4 spheres = 64 bytes = 1 L1 cache line).',
      'Keep active elements densely packed in `[0..activeCount - 1]` using O(1) swap-and-pop on removal (avoiding `if (alive)` branches and empty holes).',
      'Replace string keys in hot `Map` lookups with packed 32-bit integer hashes.',
    ],
    blueprint: `// AoS (slow): [{ x,y,z,r, name, mesh, meta }, ...] -> 1 item/cache line + GC churn
// SoA Hot/Cold (fast):
const bounds = new Float32Array(MAX * 4); // [x,y,z,r] -> 4 items per 64B cache line!
const coldMeta = new Array(MAX);          // touched ONLY on click/inspect`,
    gotchas: [
      'Creating one tiny `new Float32Array(16)` per tree/entity still causes pointer chasing and tens of thousands of JS heap objects — allocate ONE large shared slab!',
      'Using SoA for cold UI menus or 10 config objects hurts readability with zero measurable gain.',
      'Leaving dead holes in the middle of a contiguous array wastes cache bandwidth and breaks branch prediction.',
    ],
    validation: 'Benchmark the hot culling/simulation loop with 20,000+ entities and confirm p95 CPU time drops to `< 1.5 ms` with zero per-frame allocations.',
    aiEraTip: 'LLMs default to OOP arrays of objects; activating this skill consistently delivers 3-10x CPU speedups and huge mobile GC relief.',
  },
  {
    name: 'dirty-flag-lazy-eval',
    book: 'padroes',
    chapterId: 'dirty-flag',
    domain: 'rendering',
    title: 'Dirty Flag & Version-Stamped Lazy Recomputation',
    titlePt: 'Dirty Flag e Recomposição Preguiçosa por Versão',
    description: 'Avoid redundant per-frame matrix cascades, frustum sorts, occlusion horizons, and chunk mesh rebuilds by tracking dirty bits or monotonic version numbers and recomputing lazily only when consumed. Use when expensive derived state is rebuilt even while inputs are static.',
    defaultRule: 'Store a monotonic integer `version` (or `dirty` bit + movement threshold epsilon) on inputs and skip recomputation whenever `cachedVersion === inputVersion`, evaluating at most once per frame right before render.',
    checklist: [
      'Audit per-frame loops (`update`, `render`, `cull`, `sort`) for derived values recalculated identically across static or TAA-settling frames.',
      'Add a version stamp or spatial epsilon threshold (e.g. skip LOD/cull sort if camera moved `< 0.05m` and rotated `< 0.002 rad`).',
      'Propagate dirty flags down hierarchies (`parentDirty || node.dirty`) lazily during the single pre-render traversal, not eagerly on every setter.',
      'Ensure EVERY code path that mutates an input bumps the version / sets the dirty flag.',
      'Guard against huge lazy spikes by time-slicing heavy rebuilds (e.g. shadow maps or chunk meshes).',
    ],
    blueprint: `// Camera version stamp skips redundant frustum sort & multi-draw rebuild:
const camStamp = hashCameraMatrices(camera, pageVersion);
if (camStamp === lastCamStamp) return cachedDrawRanges; // 0.00 ms!
lastCamStamp = camStamp;
return rebuildVisibleRanges();`,
    gotchas: [
      'Forgetting to set `dirty = true` in just ONE mutation path causes notorious ghost bugs (stale shadows, frozen culling boxes, wrong hitboxes).',
      'Deferring too much work until one sudden frame causes a massive hitch — combine Dirty Flag with frame-budget slicing for heavy rebuilds.',
      'Using exact floating-point equality on smoothly damped cameras never triggers the fast path unless you quantize or use a tiny epsilon.',
    ],
    validation: 'Log recomputation counts over 120 static frames and verify derived sorts/matrices/horizons run `0` times after frame 1, while mutating any input updates within 1 frame.',
    aiEraTip: 'Catches one of the most common LLM mistakes: redoing expensive culling, sorting, and buffer uploads every single frame when nothing moved.',
  },
  {
    name: 'object-pool-zero-alloc',
    book: 'padroes',
    chapterId: 'object-pool',
    domain: 'memory',
    title: 'Object Pool & Zero-Allocation Hot Loops',
    titlePt: 'Object Pool e Loops Quentes com Zero Alocação',
    description: 'Eliminate garbage-collector stutter and heap fragmentation by preallocating fixed pools of reusable objects, particles, GPU uniform slots, and scratch TypedArrays with O(1) free lists. Use in any real-time loop creating short-lived projectiles, VFX, streaming slots, or temporary math vectors.',
    defaultRule: 'Preallocate fixed-capacity pools and scratch buffers outside `tick()`, recycle indices in O(1) via an intrusive free list, reset every field on release, and tag slots with a generation counter to catch stale handles.',
    checklist: [
      'Audit `update()` and `render()` for `new Vector3()`, `new Set()`, array literals, template strings, and `new Float32Array()`.',
      'Hoist temporary math vectors and scratch arrays to module/instance-scoped reusable buffers.',
      'Replace dynamic spawning of short-lived items (particles, decals, streaming slots) with a fixed pool + O(1) free-list stack.',
      'Write a single explicit `resetSlot(i)` function called on every release so no stale state leaks into the next user.',
      'Increment a per-slot `generation` integer on release so old references fail safely instead of corrupting a newly recycled item.',
    ],
    blueprint: `// O(1) slot pool with generation safety (unlocks unlimited streamed chunks):
class SlotPool {
  constructor(cap) { this.free = Int32Array.from({ length: cap }, (_, i) => cap - 1 - i); this.top = cap; this.gen = new Uint16Array(cap); }
  acquire() { if (!this.top) return -1; const i = this.free[--this.top]; return (this.gen[i] << 16) | i; }
  release(h) { const i = h & 0xffff; if ((h >>> 16) !== this.gen[i]) return false; this.gen[i]++; this.free[this.top++] = i; return true; }
}`,
    gotchas: [
      'Returning a slot to the pool without resetting velocity, tint, timers, or flags creates bizarre one-frame visual glitches on the next spawn.',
      'Ignoring pool exhaustion silently drops critical game objects; define an explicit policy (evict oldest/farthest particle or assert in dev).',
      'Keeping external pointers to pooled items without generation checks causes "zombie handle" bugs when a slot gets recycled.',
    ],
    validation: 'Run an AST/code audit confirming zero `new ` allocations inside hot per-frame loops, and verify Chrome/V8 heap size stays flat (`~0 B/s` allocation rate) during idle and steady play.',
    aiEraTip: 'Directly fixes the #1 mobile WebGL killer in LLM-written games: temporary objects inside `requestAnimationFrame` triggering iOS Safari GC pauses.',
  },
  {
    name: 'spatial-partition-indexing',
    book: 'padroes',
    chapterId: 'spatial-partition',
    domain: 'space',
    title: 'Spatial Partitioning (Grid, Quadtree, Octree & BVH)',
    titlePt: 'Partição Espacial (Grade, Quadtree, Octree e BVH)',
    description: 'Turn O(N) frustum culling, raycasting, and O(N^2) collision/proximity queries into O(1) or O(log N) lookups by indexing entities by position. Use whenever scenes grow past ~200 objects, raycast picking traverses the whole scene graph, or collision checks slow down.',
    defaultRule: 'Default to a 2D Uniform Grid (cell size ~1.5-2x average query/object radius, packed integer cell keys) for roughly uniform maps like cities and battlefields; use Quadtree/Octree for highly clustered worlds and BVH for 3D raycasting/static triangles.',
    checklist: [
      'Measure spatial distribution: choose Uniform Grid (uniform density, O(1) cell lookup), Quadtree/Octree (huge empty voids + dense clusters), or BVH (raycasts & tight 3D bounds).',
      'Tune cell size so most objects span 1-2 cells and empty cells cost near-zero memory (spatial hash or flat 2D array).',
      'Store per-cell AABBs so frustum culling rejects entire cells before touching individual items.',
      'Step raycasts/picking via 2D/3D DDA grid traversal (testing only the 2-5 intersected cells) instead of `scene.traverse()`.',
      'Track each dynamic object’s cell index and update the grid only when it crosses a cell boundary.',
    ],
    blueprint: `// Zero-allocation packed integer cell key (replaces "\${ix} \${iy}" strings!):
const cellKey = (ix, iy) => ((ix + 32768) << 16) | ((iy + 32768) & 0xffff);
// Frustum / DDA raycast tests only cells overlapping view or ray -> O(visible).`,
    gotchas: [
      'Building string cell keys like `` `${Math.floor(x/64)} ${Math.floor(z/64)}` `` every frame allocates millions of garbage strings.',
      'Testing `raycaster.intersectObjects(scene.children, true)` scales linearly with the whole world and freezes clicks in large cities.',
      'Forgetting objects that straddle cell boundaries causes missed collisions or pop-out at cell seams — either check neighbor cells or insert into all overlapped cells.',
    ],
    validation: 'Verify >= 70% of off-screen geometry is rejected in `< 0.8 ms/frame` and click/raycast latency stays `< 0.2 ms` even when total world objects grow 10x.',
    aiEraTip: 'Spatial partitioning is the single highest-leverage fix when an LLM prototype works on 1 block but collapses on an entire city.',
  },

  // ═══════════════════════════════════════════════════════════════
  // BOOK 2: GAME ENGINE ARCHITECTURE, 2ND ED. (16 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'runtime-engine-layers',
    book: 'engine',
    chapterId: 'arquitetura-runtime',
    domain: 'architecture',
    title: 'Layered Runtime Engine Stack & Offline Asset Boundary',
    titlePt: 'Pilha em Camadas do Motor e Fronteira Offline de Ativos',
    description: 'Structure a game engine into strict bottom-up runtime layers (Platform -> Core -> Resources -> Rendering/Physics/Audio -> Gameplay) and separate heavy offline Asset Conditioning from lean runtime loading. Use when designing an engine from scratch, auditing architecture, or stopping startup stalls caused by raw asset parsing.',
    defaultRule: 'Enforce strict downward-only dependencies across engine layers and move every expensive format conversion (mesh welding, normal computation, texture block compression, hashing) into an offline build step.',
    checklist: [
      'Map every module to its runtime layer: Platform -> Core (memory/math/jobs) -> Resource Manager -> Domain Engines -> Gameplay Foundation -> Game Rules.',
      'Forbid upward imports: Core and Gameplay Foundation must never depend on DOM, renderer specifics, or game-specific UI.',
      'Audit runtime startup for offline-able work (parsing raw OBJ/JSON text, welding vertices, computing smooth normals, decoding unconditioned PNG/WebP).',
      'Output compact, versioned binary artifacts with content hashes from an offline Asset Conditioning Pipeline.',
      'Verify soft real-time degradation: missing a frame deadline or asset fetch degrades gracefully without crashing.',
    ],
    blueprint: `Top -> Bottom (dependencies ONLY point downward):
  [Game Rules / UI] -> [Gameplay Foundation] -> [Render / Physics / Anim / Audio]
  -> [Resource Manager] -> [Core: Allocators, Math, Jobs] -> [Platform / OS / GPU]`,
    gotchas: [
      'Making phones parse giant text files, weld vertices, or compute normals on the main thread ruins time-to-first-interactive (TTFI).',
      'Letting a lower core math or world-generation layer import `THREE.Scene` or `window` kills Web Worker and headless Node reuse.',
      'Copying AAA general-purpose engine layers you do not need bloats simple web/indie games; keep layers thin and purpose-built.',
    ],
    validation: 'Run a dependency graph check confirming zero upward layer imports and measure startup parsing time `< 100 ms` on conditioned binary assets.',
    aiEraTip: 'Clear layer contracts stop AI coding agents from leaking UI or WebGL calls into core simulation files.',
  },
  {
    name: 'profiling-benchmarking-discipline',
    book: 'engine',
    chapterId: 'ferramentas-perfil',
    domain: 'loops',
    title: 'Scientific Profiling, Paired A/B Benchmarks & Leak Checks',
    titlePt: 'Profiling Científico, Benchmarks Pareados A/B e Vazamentos',
    description: 'Measure real CPU, GPU, and memory bottlenecks scientifically using optimized Release builds, deterministic routes, paired A/B runs, and comparative heap snapshots. Use before and after any performance optimization or when diagnosing frame hitches and memory growth.',
    defaultRule: 'Never benchmark Debug builds or trust average FPS — run paired alternating A/B tests on real target hardware along a fixed deterministic route, grading on median, p95/p99 frame time, GPU timings, and post-GC memory.',
    checklist: [
      'Confirm you are profiling an optimized Release/Production build with symbols (not Debug/dev-mode React/Three wrappers).',
      'Lock a deterministic benchmark route (fixed seed, camera path, resolution, lighting, and viewport).',
      'Use statistical sampling first to find true CPU hotspots, then add coarse instrumentation (`performance.mark`) on major phases.',
      'Alternate baseline (A) and candidate (B) runs (A-B-A-B-A-B) to cancel thermal throttling and OS noise.',
      'Run a memory-leak walk (open/close scene or traverse 20 chunks and return) and diff retained heap + WebGL resource counts.',
    ],
    blueprint: `Benchmark Report Gate:
  Metric       | Before (A) | After (B) | Delta  | Budget
  p95 frame ms |   24.8 ms  |  11.9 ms  | -52%   | <= 16.6 ms
  Draw calls   |     412    |    68     | -83%   | <= 150
  Heap after   |   310 MB   |  142 MB   | -54%   | flat on return`,
    gotchas: [
      'Average FPS (e.g. 58 FPS) completely hides 90 ms p99 hitches that feel terrible to players.',
      'Desktop Chrome DevTools CPU throttling does NOT accurately simulate mobile tile-based GPUs (Apple/Mali) or iOS Safari jetsam RAM kills.',
      'Adding heavy instrumentation inside tiny inner-loop functions distorts the very timing you are measuring.',
    ],
    validation: 'Every performance PR must attach a paired A/B table showing improved p95/p99 frame time or lower peak memory with zero leak regression.',
    aiEraTip: 'Forces AI agents out of guesswork ("I optimized your code!") into empirical, measurement-backed engineering.',
  },
  {
    name: 'cpu-cache-memory-layout',
    book: 'engine',
    chapterId: 'engenharia-cache',
    domain: 'memory',
    title: 'CPU Cache Hierarchy, Struct Packing & Branchless Loops',
    titlePt: 'Hierarquia de Cache de CPU, Empacotamento e Código Branchless',
    description: 'Optimize low-level data structures for real silicon: 64-byte cache lines, struct field alignment, quantized vertex packing, branch prediction, and Load-Hit-Store avoidance. Use when tuning tight CPU loops, binary file formats, or GPU vertex layouts.',
    defaultRule: 'Order struct fields largest-to-smallest to eliminate padding waste, pack GPU vertices into 24-28 bytes using quantized integers/half-floats, access arrays sequentially for hardware prefetch, and eliminate unpredictable branches in inner loops.',
    checklist: [
      'Audit hot structs and vertex formats: reorder fields by alignment and quantize positions (`Int16`), normals (`Int8`), and UVs (`Float16`) where precision allows.',
      'Verify binary formats document explicit endianness (little-endian standard) and 16-byte alignment for SIMD buffers.',
      'Eliminate random pointer hops inside hot loops — stream linearly through contiguous arrays so the L1/L2 prefetcher stays ahead.',
      'Replace data-dependent random branches inside tight loops with branchless arithmetic/selects or pre-sorted buckets.',
      'Separate development assertions (`assert` for programmer bugs) from runtime error recovery (corrupt network/file/context loss).',
    ],
    blueprint: `Vertex bandwidth cut by 55%:
  Unpacked Float32: pos(12B) + norm(12B) + uv(8B) + color(16B) = 48 B/vert
  Packed Quantized: pos(Int16x3=6B) + norm(Int8x3+pad=4B) + uv(F16x2=4B) + col(U8x4=4B) = 18-24 B/vert`,
    gotchas: [
      'Caching a cheap-to-compute value in a distant lookup table is often SLOWER than recomputing it — one RAM miss (~250 cycles) equals dozens of ALU ops.',
      'Mixing `KB` (1000) and `KiB` (1024) or ignoring struct tail padding breaks binary buffer offsets across languages/workers.',
      'Swallowing programmer bugs with silent `if (!x) return` hides format drift until production; fail loud with assertions in tests.',
    ],
    validation: 'Inspect packed vertex stride (`<= 28 bytes`), verify binary round-trip unit tests, and measure reduced cache-miss/CPU time on target loop.',
    aiEraTip: 'Teaches LLMs to think in cache lines and memory bandwidth instead of abstract Big-O alone.',
  },
  {
    name: '3d-math-quaternions-frusta',
    book: 'engine',
    chapterId: 'matematica-3d',
    domain: 'space',
    title: '3D Math: Matrices, Quaternions, Frusta & Seeded PRNGs',
    titlePt: 'Matemática 3D: Matrizes, Quatérnios, Frustums e PRNGs',
    description: 'Apply exact, bug-free 3D game math: coordinate space chains, inverse-transpose normal matrices, shortest-arc unit quaternions (SLERP/NLERP), Gribb-Hartmann frustum culling planes, bounding volumes, and deterministic subsystem PRNGs. Use when writing camera controllers, shaders, culling, rotation, or procedural generation.',
    defaultRule: 'Represent runtime rotations as unit quaternions (checking `dot(q1, q2) < 0` for shortest arc before SLERP/NLERP), transform normals by `(M^-1)^T`, extract 6 frustum planes directly from `P * V`, and isolate deterministic PRNGs per spatial entity ID.',
    checklist: [
      'Document coordinate handedness (+Y up, right-handed or left-handed) and matrix multiplication convention once at project root.',
      'Use unit quaternions (`SLERP` for cameras, faster `NLERP` for animation steps) instead of Euler angles to prevent gimbal lock.',
      'Always check hemisphere (`if (dot(q1, q2) < 0) q2 = -q2`) and renormalize quaternions periodically to prevent drift.',
      'Transform surface normals with the inverse-transpose upper-3x3 matrix whenever non-uniform scale can exist.',
      'Extract 6 frustum planes via Gribb-Hartmann for bounding-sphere/AABB culling, and key procedural PRNGs by stable spatial IDs (never draw order).',
    ],
    blueprint: `Space chain: Local -[M]-> World -[V]-> View -[P]-> Clip -[div w]-> NDC -> Screen
Normal fix:  normalWorld = normalize(mat3(transpose(inverse(M))) * normalLocal)
Short arc:   if (dot(q1, q2) < 0) q2 = negate(q2); // prevents 350-deg spin!`,
    gotchas: [
      'Transforming normals by the raw model matrix under non-uniform scale skews specular/diffuse lighting completely.',
      'Interpolating two quaternions without checking `dot(q1, q2) < 0` makes cameras or limbs suddenly spin the long 350-degree way around.',
      'Sharing one global `Math.random()` across procedural subsystems means adding a single rock reshuffles every tree and building in the world.',
    ],
    validation: 'Unit-test quaternion round-trip and shortest-arc interpolation, normal orthogonality under non-uniform scale `[2, 0.5, 1]`, and frustum sphere/AABB edge cases.',
    aiEraTip: 'Eliminates the three classic 3D math bugs LLMs silently introduce in shaders, cameras, and procedural worlds.',
  },
  {
    name: 'custom-memory-allocators',
    book: 'engine',
    chapterId: 'sistemas-memoria',
    domain: 'memory',
    title: 'Lifetime Allocators, Compaction & Hashed String IDs',
    titlePt: 'Alocadores por Tempo de Vida, Compactação e String IDs',
    description: 'Eliminate dynamic allocation stalls and memory fragmentation using Stack, Pool, Single-Frame, and Double-Buffered allocators, incremental defragmentation, and integer String IDs. Use when fixing memory fragmentation, GC churn, or mega-buffer GPU bloat.',
    defaultRule: 'Match every allocation to its lifetime tier (Permanent LSR -> Level Stack -> Pool + incremental compaction -> Single-Frame O(1) scratch buffer) and replace hot-path strings with 32/64-bit hashed String IDs (SIDs).',
    checklist: [
      'Initialize engine subsystems explicitly in dependency order and shut them down in exact reverse order.',
      'Allocate a reusable Single-Frame Scratch Buffer (reset cursor `offset = 0` each frame) for temporary culling, sorting, and decompression arrays.',
      'Use Stack/Pool allocators for level/sector resources so unloading frees an entire block without fragmenting the heap.',
      'Add incremental defragmentation/compaction (e.g. repack a GPU mega-buffer when dead space exceeds 20%, capped to <= 4 MB/frame) updating handles safely.',
      'Intern or hash runtime identifiers (CRC32/FNV-1a SIDs) and keep human strings only for UI localization and debug views.',
    ],
    blueprint: `Lifetime tiers:
  LSR (boot)    -> allocated once, never freed until exit
  Sector/Chunk  -> Pool / paged buffer + incremental compaction (>20% holes)
  Per-frame     -> Single-Frame TypedArray scratch (cursor = 0 at frame start)`,
    gotchas: [
      'Even with 100 MB of free memory scattered in small holes, a single 10 MB contiguous allocation can crash the app (external fragmentation).',
      'Compacting an entire 150 MB GPU page in a single frame causes a huge upload spike — slice compaction moves across multiple frames.',
      'Using dynamic strings as hash-map keys inside tight frame loops creates massive GC pressure in JS/C#.',
    ],
    validation: 'Measure steady-state fragmentation (< 20% dead space in paged buffers) and confirm per-frame scratch allocation count is 0.',
    aiEraTip: 'Translates console-grade C++ allocator discipline directly into JavaScript/WebGL TypedArray slabs and Rust/C# arenas.',
  },
  {
    name: 'resource-manager-asset-pipeline',
    book: 'engine',
    chapterId: 'recursos-streaming',
    domain: 'streaming',
    title: 'Async Resource Manager, GUID Registry & Conditioning',
    titlePt: 'Gerenciador de Recursos Assíncrono, Registry GUID e Condicionamento',
    description: 'Design a production Resource Manager with offline Asset Conditioning, prioritized async I/O with cancellation, single-copy GUID Registry, reference counting, and deterministic GPU disposal. Use when loading meshes, textures, audio, or world chunks without blocking frames or leaking VRAM.',
    defaultRule: 'Condition assets offline into compact platform-native binary packages (ASTC/BC7 textures + binary geometry + content hash), deduplicate at runtime via a GUID Registry with RefCounting, and free CPU backing buffers immediately after sliced GPU upload.',
    checklist: [
      'Build an offline conditioning step producing hashed, compressed binary bundles (KTX2/ASTC/BCn textures, indexed packed geometry).',
      'Track every runtime asset in a central GUID Registry so identical assets never load twice into RAM/VRAM.',
      'Fetch asynchronously with priority ordering and `AbortController` cancellation when the camera leaves a zone.',
      'Decode/decompress off the main thread (Worker) and transfer `ArrayBuffer`s zero-copy; release CPU buffers after GPU upload (`transfer(0)`).',
      'Enforce a hard VRAM ceiling with distance-LRU eviction calling `.dispose()` deterministically when `refCount === 0`.',
    ],
    blueprint: `Offline: Raw (PNG/OBJ/JSON) -> Condition (ASTC/Bin/SHA256) -> Chunk/PAK
Runtime: Async Fetch (abortable) -> Worker Decode -> GUID Registry (1x)
         -> Sliced GPU Upload -> Release CPU RAM -> LRU Evict (dispose())`,
    gotchas: [
      'Shipping WebP/PNG textures only shrinks download size — on the GPU they expand to raw RGBA8 (4x VRAM & bandwidth vs. ASTC/BC7).',
      'Holding CPU `TypedArray` references inside closures after uploading to WebGL doubles memory usage and triggers mobile OOM crashes.',
      'Failing to cancel in-flight fetches when the player teleports wastes bandwidth and uploads obsolete chunks.',
    ],
    validation: 'Traverse 30 chunks forward and back while logging `renderer.info.memory` (`geometries`, `textures`) and confirm counts return to baseline with zero duplicate GUIDs.',
    aiEraTip: 'Stops the classic LLM asset trap: calling `fetch()` and `TextureLoader.load()` ad-hoc inside components with zero caching or disposal.',
  },
  {
    name: 'job-system-multicore-loop',
    book: 'engine',
    chapterId: 'loop-multiprocessamento',
    domain: 'loops',
    title: 'Multiprocessor Job Systems, Timelines & Zero-Copy Workers',
    titlePt: 'Job Systems Multicore, Timelines e Workers Zero-Copy',
    description: 'Scale work across CPU cores using a work-stealing Job System, abstract timelines (real vs. game clocks), and zero-copy Transferable workers instead of unbalanced one-thread-per-subsystem designs. Use when offloading chunk generation, decompression, culling, or animation across threads.',
    defaultRule: 'Split heavy background work into small stateless jobs drained by a fixed worker pool (1 lean worker on mobile iOS to avoid RAM duplication; 2-4 workers on desktop), transferring flat `ArrayBuffer`s zero-copy and guarding against stale replies via generation tokens.',
    checklist: [
      'Separate abstract clocks: `realClock` (UI, fades, streaming) vs. `gameClock` (pausable, slow-mo simulation) vs. local entity timelines.',
      'Decompose heavy tasks (chunk decode, mesh gen, pathing) into small independent jobs with explicit DAG dependencies.',
      'Pass flat `TypedArray`s via `postMessage(msg, [buf])` Transferables — never `structuredClone` giant JS object graphs.',
      'On native threads, pad per-thread hot counters to 64-byte cache-line boundaries to eliminate false sharing.',
      'Stamp every async job with a `sessionVersion` so stale worker completions after a scene/seed change are discarded immediately.',
    ],
    blueprint: `Main Thread: enqueueJob({ id, sessionVer, buf }) --[Transfer 0-copy]--> Worker Pool
Worker Pool: stateless worker drains highest-priority chunk job
Main Thread: if (reply.sessionVer === currentVer) sliceUploadToGPU(reply.buf);`,
    gotchas: [
      'Spawning 4+ Web Workers on iOS Safari that each hold a copy of world data multiplies peak RAM and triggers instant tab termination (jetsam).',
      'Using `postMessage(giantJSObject)` without Transferables freezes both threads during structured cloning.',
      'False sharing (two threads writing adjacent integers in the same 64B cache line) destroys multicore scaling silently.',
    ],
    validation: 'Profile main-thread frame times during heavy streaming/generation and confirm worker handoff takes `< 0.3 ms` with peak mobile RAM within budget.',
    aiEraTip: 'Gives AI agents a safe, repeatable recipe for real browser/native parallelism without memory blowups or race conditions.',
  },
  {
    name: 'hid-input-contexts-gestures',
    book: 'engine',
    chapterId: 'entrada-hid',
    domain: 'loops',
    title: 'HID Abstraction: Radial Dead Zones, Smoothing & Contexts',
    titlePt: 'Abstração HID: Zonas Mortas Radiais, Suavização e Contextos',
    description: 'Translate raw keyboard, mouse, touch, and gamepad signals into crisp, framerate-independent logical actions with scaled radial dead zones, edge latching, gesture thresholds, and context stacks. Use when building responsive controls across desktop and mobile.',
    defaultRule: 'Map raw hardware through Scaled Radial Dead Zones -> framerate-independent exponential smoothing (`1 - exp(-k * dt)`) -> active Input Context Stack -> logical actions, latching edge transitions across fixed simulation ticks.',
    checklist: [
      'Replace raw axial dead zones with a **Scaled Radial Dead Zone** so diagonal movement stays smooth without snapping to cardinals.',
      'Separate tap vs. camera drag on touchscreens using combined distance (`<= 8 px`) and time (`<= 600 ms`) thresholds, resetting cleanly on `pointercancel`.',
      'Track four button states (`down`, `wasDown`, `wentDown`, `wentUp`) and latch brief taps so fixed-timestep ticks never drop fast clicks.',
      'Use framerate-independent exponential smoothing `alpha = 1 - Math.exp(-speed * dt)` instead of `lerp(a, b, 0.1)`.',
      'Organize bindings in a prioritized Input Context Stack (Modal -> Inspect -> Walk -> Aerial) and respect `prefers-reduced-motion`.',
    ],
    blueprint: `// Scaled Radial Dead Zone (smooth magnitude from 0..1 after deadzone):
const mag = Math.hypot(x, y);
const scaled = mag < dz ? 0 : Math.min(1, (mag - dz) / (1 - dz));
const outX = mag > 0 ? (x / mag) * scaled : 0;`,
    gotchas: [
      'Writing `val = lerp(val, target, 0.1)` makes camera/aim sensitivity twice as fast at 120 Hz as at 60 Hz!',
      'Using independent X/Y axial dead zones creates clunky "sticky cross" aiming on gamepads.',
      'Forgetting `pointercancel` or window `blur` leaves movement keys or touch drags permanently stuck.',
    ],
    validation: 'Test edge-press capture across 30/60/144 Hz, tap-vs-drag rejection on mobile touch, and clean state reset on `blur`/`pointercancel`.',
    aiEraTip: 'Fixes the subtle "why do controls feel sluggish or broken on mobile/120Hz?" bugs common in AI-generated prototypes.',
  },
  {
    name: 'in-game-debug-telemetry',
    book: 'engine',
    chapterId: 'depuracao-profiling',
    domain: 'loops',
    title: 'In-Game Telemetry HUD, Memory Buckets & Debug Draw',
    titlePt: 'HUD de Telemetria In-Game, Baldes de Memória e Debug Draw',
    description: 'Build zero-overhead-when-off internal observability: live on-device telemetry HUD (`?perf=1`), per-category VRAM/heap buckets, wireframe Debug Draw channels, detached debug camera, and deterministic capture modes. Use to diagnose real mobile hardware and give multimodal LLMs eyes into rendering internals.',
    defaultRule: 'Ship an opt-in `?perf=1` HUD and `?debug=bounds|chunks|overdraw` wireframe channels that cost 0 bytes/ms when off, exposing p95 ms, draw calls, triangles, active streaming slots, and memory buckets directly on physical devices.',
    checklist: [
      'Add a lightweight opt-in HUD (`?perf=1`) displaying FPS, p95 ms, CPU/GPU pass times, draw calls, triangles, and streaming slot counts.',
      'Track memory explicitly by bucket (Textures, Geometry, Render Targets, Shadows, JS Heap) so leaks are caught on physical phones.',
      'Implement a Debug Draw API (wireframe AABBs, frustum cones, collision capsules, chunk rings) with depth-test toggle and zero allocations when disabled.',
      'Add diagnostic toggles: detached free debug camera (inspect frustum culling from outside), clay/grey shading mode, and frozen clock/wind for pixel diffs.',
      'Expose a structured `window.__perfSnapshot()` JSON hook so automated scripts and AI agents can read exact metrics headlessly.',
    ],
    blueprint: `// Machine + Human readable telemetry snapshot:
{ fps: 60, p95Ms: 11.4, drawCalls: 64, triangles: 185000,
  culledPct: 78.4, vramMB: { tex: 38, geo: 24, rt: 18 }, heapMB: 62 }`,
    gotchas: [
      'Formatting debug log strings (`log("pos=" + x + "," + y)`) BEFORE checking `if (debugEnabled)` allocates garbage even in production!',
      'Using DOM updates every single frame inside a perf HUD causes layout thrash that skews the measurement — throttle HUD text refresh to 4 Hz.',
      'Testing culling only from the main camera hides bugs; a detached debug camera immediately reveals whether off-screen chunks are truly culled.',
    ],
    validation: 'Verify `?perf=1` renders on real mobile Safari/Chrome with `< 0.2 ms` overhead, and confirm `0` overhead/allocations when disabled.',
    aiEraTip: 'Structured telemetry JSON + wireframe debug screenshots give multimodal LLMs real eyes to diagnose culling, overdraw, and memory leaks scientifically.',
  },
  {
    name: 'rendering-pipeline-culling-pbr',
    book: 'engine',
    chapterId: 'motor-renderizacao',
    domain: 'rendering',
    title: 'Rendering Pipeline: Culling, Batching, Reversed-Z, ASTC & PBR',
    titlePt: 'Pipeline Gráfico: Culling, Batching, Reversed-Z, ASTC e PBR',
    description: 'Optimize the full Application Stage and GPU Rasterization Pipeline: frustum and occlusion culling, front-to-back opaque sorting for Early-Z, Reversed-Z depth precision, hardware texture compression (ASTC/BC7), Cascaded Shadow Maps, PBR/IBL, shader warm-up, and TAA/ACES post-processing. Use when cutting GPU bottlenecks, draw calls, z-fighting, or mobile bandwidth.',
    defaultRule: 'Use lean Forward rendering on mobile/WebGL with float Reversed-Z, hardware-compressed KTX2/ASTC textures, front-to-back opaque submission (avoiding `discard` where possible), spatial+occlusion culling, instancing/multi-draw, and precompiled shader warm-up.',
    checklist: [
      'Enable float **Reversed-Z** (`near=1, far=0`) or push `near` plane out as far as possible to kill distant z-fighting.',
      'Compress GPU textures to hardware block formats (ASTC 4x4 on iOS/mobile, BC7/ETC2) with mipmaps and anisotropic filtering (4x VRAM + bandwidth win).',
      'Sort opaque meshes via a **64-bit render sort key** (pass/shader/material + **front-to-back** depth to maximize GPU Early-Z / TBDR HSR), isolate alpha-tested `discard` geometry into a separate late/prepass bucket, and render transparent meshes **back-to-front** with `depthWrite = false`.',
      'Collapse draw calls via state sorting, Flyweight shared materials, `InstancedMesh`, `BatchedMesh`, or multi-draw indirect.',
      'Apply texel snapping on Cascaded Shadow Maps (kills shadow swimming), compute all PBR/IBL lighting in linear HDR space, apply ACES tone mapping + sRGB encode once, and warm up shader variants before gameplay.',
    ],
    blueprint: `CPU Application Stage -> Spatial/Frustum/Occlusion Cull -> LOD -> Front-to-Back State Sort -> Instanced Submit
GPU Pipeline          -> Packed Vertex -> Early-Z (skip hidden!) -> Linear PBR+IBL+CSM -> TAA+Bloom+ACES -> sRGB`,
    gotchas: [
      'Submitting 80-90% occluded urban geometry behind the first wall row wastes massive vertex/fragment power without occlusion/horizon culling.',
      'Heavy `discard` / alpha-cutout leaves disable Hidden Surface Removal (HSR) on Apple/Mali tile-based mobile GPUs — use tighter geometry cutouts.',
      'Compiling shaders lazily the first time a building or effect enters view causes 40-150 ms frame hitches — precompile during splash/warm-up.',
    ],
    validation: 'Verify zero z-fighting at horizon, zero post-splash shader hitches, `<= 150` draw calls (desktop) / `<= 80` (mobile), and linear->sRGB correctness.',
    aiEraTip: 'Synthesizes Gregory Ch. 10 into a single GPU-aware checklist that keeps AI-generated 3D scenes fast on both desktop and iPhone.',
  },
  {
    name: 'skeletal-animation-blending',
    book: 'engine',
    chapterId: 'sistema-animacao',
    domain: 'loops',
    title: 'Skeletal Animation, Skinning, Blending, IK & Compression',
    titlePt: 'Animação Esqueletal, Skinning, Blending, IK e Compressão',
    description: 'Implement efficient character and object animation: SQT poses, GPU matrix-palette skinning (`K_j = M_j * B_j^-1`), Dual Quaternion Skinning, LERP/Additive/Masked blend trees, 2-bone IK foot-locking, smallest-three quaternion compression, and distance Animation LOD. Use for animated characters, creatures, or procedural vertex motion.',
    defaultRule: 'Use pure Vertex Shader procedural deformation for wind/foliage/crowds; for articulated rigs store compressed SQT clips (smallest-three 48-bit quaternions), evaluate blend trees in parallel jobs, throttle update rate by camera distance (Animation LOD), and trigger audio/VFX from clip meta-channels.',
    checklist: [
      'Choose the cheapest animation representation: rigid transforms or Vertex Shader masks for foliage/flags/fish; full skeletal skinning only for articulated characters.',
      'Precompute inverse bind-pose matrices (`B_j^-1`) offline and compute skinning palette `K_j = M_j * B_j^-1` (use Dual Quaternion Skinning if joints suffer candy-wrapper twist).',
      'Separate blend layers cleanly: 1D/2D locomotion Blend Spaces, partial-skeleton masks (upper/lower body), and additive layers (`D = S * R^-1`).',
      'Compress animation clips via smallest-three quaternion quantization (48 bits vs. 128 bits) and omit static channels.',
      'Apply Animation LOD: step distant/off-screen characters at 15-30 Hz or freeze skinning when culled; add hysteresis to Action State Machine transitions.',
    ],
    blueprint: `48-bit SQT Clips -> Blend Tree / ASM (hysteresis) -> Local SQT Pose
  -> Global Pose + 2-Bone IK -> Skinning Palette (K_j = M_j * B_j^-1) -> Vertex Shader (<=4 joints/vert)`,
    gotchas: [
      'Evaluating 60 Hz full skeletal hierarchies for characters behind walls or 100 m away burns huge CPU time invisibly.',
      'Forgetting shortest-arc hemisphere alignment (`dot(q1, q2) < 0`) during clip cross-fades causes limbs to violently snap backwards.',
      'Running Linear Blend Skinning on severe wrist/shoulder twists collapses mesh volume ("candy-wrapper artifact").',
    ],
    validation: 'Verify zero limb flip glitches across blend transitions, confirm animation CPU cost scales down with distance LOD, and validate compressed clip memory savings.',
    aiEraTip: 'Stops LLMs from animating 500 trees with CPU skeletons when a 10-line vertex shader runs 100x faster on the GPU.',
  },
  {
    name: 'collision-broadphase-physics',
    book: 'engine',
    chapterId: 'colisao-fisica',
    domain: 'space',
    title: 'Collision Pipeline (Broadphase/SAT/GJK) & Stable Dynamics',
    titlePt: 'Pipeline de Colisão (Broadphase/SAT/GJK) e Dinâmica Estável',
    description: 'Build fast, tunnel-free collision detection and rigid-body physics using the 4-stage pipeline (Broadphase -> Bitmask -> Midphase -> Narrowphase), analytical primitives, Continuous Collision Detection (sweeps), and fixed-step Symplectic Euler/Verlet integration. Use for player movement, camera anti-clip, raycast picking, and physical interactions.',
    defaultRule: 'Use dedicated kinematic geometric collision (capsule + 2D/3D grid broadphase + swept shape casts) for walking/cameras rather than a full rigid-body engine; when full physics is needed, run Symplectic Euler on a fixed timestep with 32-bit `category & mask` filters and sleeping islands.',
    checklist: [
      'Decide first: kinematic geometric collision (lean, predictable for walking/cameras) vs. full rigid-body dynamics.',
      'Never collide against high-poly visual meshes — author simplified convex primitives (Capsule for characters, AABB/OBB/Convex Hull for props).',
      'Filter pairs through 4 stages: Broadphase (Uniform Grid / SAP / Dynamic BVH) -> 32-bit `categoryBits & maskBits` -> Midphase triangle BVH -> Narrowphase (Capsule / SAT / GJK+EPA).',
      'Use swept shape casts / Continuous Collision Detection (CCD) for fast projectiles and wall-avoiding cameras to prevent tunneling.',
      'Step dynamics with Symplectic Euler (update velocity first, then position) on a fixed timestep, sleeping motionless islands.',
    ],
    blueprint: `// 4-stage funnel rejects 99% of checks before narrowphase:
1. Broadphase (Grid/SAP/BVH) -> candidate pairs
2. Bitmask filter            -> (a.cat & b.mask) && (b.cat & a.mask)
3. Midphase (local BVH)      -> 2-8 triangles
4. Narrowphase (SAT/GJK/Ray) -> exact contact point, normal, penetration`,
    gotchas: [
      'Testing raycasts or character capsules directly against visual high-poly meshes is both slow and causes players to snag on tiny bevel seams.',
      'Explicit Euler (`pos += vel*dt; vel += acc*dt`) injects phantom energy into springs and constraints; use Symplectic Euler (`vel` first, then `pos`).',
      'Skipping bitmask collision layers causes raycasts to hit foliage, triggers, and fog volumes instead of solid walls.',
    ],
    validation: 'Test high-speed movement against thin walls (0 tunneling), verify picking raycast takes `< 0.2 ms`, and confirm resting bodies enter sleep with 0 CPU cost.',
    aiEraTip: 'Guides AI agents away from importing heavy WASM physics engines when 80 lines of capsule + grid math solves walking cleanly.',
  },
  {
    name: '3d-audio-dsp-mixer',
    book: 'engine',
    chapterId: 'sistema-audio',
    domain: 'loops',
    title: '3D Spatial Audio, Voice Pooling & Submix Bus Architecture',
    titlePt: 'Áudio Espacial 3D, Pool de Vozes e Arquitetura de Buses',
    description: 'Design a clean, distortion-free 3D game audio system with virtual-to-physical voice pooling, distance attenuation, occlusion low-pass filters, submix buses, ducking, and subtle pitch/gain variation. Use when adding spatial sound, footsteps, ambience, or interactive music without clipping or mobile autoplay bugs.',
    defaultRule: 'Keep short latency-sensitive clips decoded in RAM, stream long ambience/music, route all sounds through `Voice Pool (polyphony cap) -> Submix Buses (SFX/Ambience/Dialog/Music) -> Master Limiter`, and randomize pitch +/-3-5% to kill repetition.',
    checklist: [
      'Handle browser/iOS user-gesture audio unlock cleanly on the first pointer/key event without throwing errors.',
      'Separate RAM-resident short clips (footsteps, UI, doors) from streamed/procedural long ambience and music.',
      'Enforce a physical voice polyphony cap (e.g. 16-32 voices) with virtual voice stealing (steal quietest/farthest/oldest) and same-frame cooldown coalescing.',
      'Route voices into dedicated Submix Buses (SFX, Ambience, Dialog, Music) with per-bus volume, sidechain ducking, and a Master brickwall limiter.',
      'Apply distance rolloff, stereo/HRTF panning, subtle pitch/gain variation (+/-4%), floor-material selection, and low-pass filtering for wall occlusion.',
    ],
    blueprint: `3D Sources -> Coalesce & Voice Pool (max 24) -> Submix Buses (SFX / Ambience / Music)
  -> Occlusion LPF / Reverb Zone -> Master Limiter -> WebAudio / Hardware`,
    gotchas: [
      'Triggering 15 simultaneous collision clips in the same millisecond causes harsh clipping/distortion without coalescing and a master limiter.',
      'Playing one identical footstep WAV repeatedly produces the robotic "machine-gun effect" — vary pitch (+/-4%) and alternate 3-4 takes.',
      'Creating a new `AudioContext` per sound hits browser context limits (~6) and crashes audio silently.',
    ],
    validation: 'Fire 50 rapid simultaneous audio triggers and confirm active physical voices stay `<= cap`, output never clips (`<= 0 dBFS`), and iOS Safari unlocks cleanly on first tap.',
    aiEraTip: 'Turns flat, annoying AI-generated sound effects into polished spatial soundscapes in under 150 lines of WebAudio.',
  },
  {
    name: 'world-chunks-data-driven',
    book: 'engine',
    chapterId: 'anatomia-mundo',
    domain: 'streaming',
    title: 'World Chunk Anatomy & Tool-vs-Runtime Data Schemas',
    titlePt: 'Anatomia de World Chunks e Modelos Autoria vs. Runtime',
    description: 'Partition large worlds into self-contained, order-independent spatial World Chunks while separating rich authoring/tool schemas from compact runtime binary layouts. Use when scaling maps beyond single-file RAM limits or merging measured and procedural world data.',
    defaultRule: 'Never share one object model between authoring tools and runtime — condition rich versioned source schemas offline into compact self-contained spatial chunks whose deterministic seeds depend strictly on spatial identity, never array load order.',
    checklist: [
      'Classify world elements clearly: static background geometry, instanced props, dynamic actors, triggers, and navigation/collision data.',
      'Choose a hierarchical chunk size aligned with streaming rings and spatial culling (e.g. 250 m macro sectors -> 62.5 m sub-chunks).',
      'Seed every procedural lot, tree, or prop from its stable spatial coordinate/lot ID so chunks generate identically regardless of load order.',
      'Include a narrow neighbor context strip during offline conditioning so chunk borders match seamlessly with zero cracks or missing fences.',
      'Drop all heavy authoring/generation metadata once runtime buffers are built (keep zero back-references in closures).',
    ],
    blueprint: `Rich Authoring Schema (JSON/Geo/Measured + provenance flags)
  --[Offline Conditioning]--> Compact Binary Chunk (10-50 KB/sector)
  Invariant: loadChunk(A) then loadChunk(B) === loadChunk(B) then loadChunk(A)`,
    gotchas: [
      'Seeding random props by array iteration order causes buildings/trees to pop into different shapes whenever chunk load order changes.',
      'Pinning raw source JSON/plans inside runtime event closures keeps hundreds of megabytes trapped in RAM forever.',
      'Mixing measured ground-truth data and procedural fallback into separate codepaths doubles bugs; unify them under one chunk schema with a provenance flag.',
    ],
    validation: 'Load two adjacent chunks in both orders (`A->B` and `B->A`), verify identical seam geometry/seeds, and confirm raw authoring objects are GC-eligible after build.',
    aiEraTip: 'Clean tool-vs-runtime schemas let AI agents inspect readable JSON during authoring while shipping ultra-compact binary chunks to players.',
  },
  {
    name: 'world-streaming-handles-updates',
    book: 'engine',
    chapterId: 'gameplay-chunks',
    domain: 'streaming',
    title: 'Seamless World Streaming, Generation Handles & LSR Rings',
    titlePt: 'Streaming Contínuo de Mundos, Handles de Geração e Anéis LSR',
    description: 'Stream massive open worlds seamlessly with a Load-and-Stay-Resident (LSR) core, predictive concentric LOD rings with eviction hysteresis, and 32-bit generation-tagged Handles. Use when building worlds larger than RAM/VRAM where sectors load and unload dynamically as the player moves.',
    defaultRule: 'Keep a tiny LSR core (horizon + main roads + catalogs) always resident, stream concentric Near/Mid/Far rings prioritized by velocity lookahead + view cone with eviction hysteresis (e.g. load at 150 m, drop at 175 m), and reference dynamic entities strictly via 32-bit `(index | generation)` Handles.',
    checklist: [
      'Separate Load-and-Stay-Resident (LSR) base data from streamable regional chunks so the skyline is always coherent.',
      'Define concentric rings with hysteresis (`loadRadius < evictRadius`) so walking near a border never thrashes load/unload.',
      'Prioritize streaming queue by distance weighted by camera velocity lookahead and look direction (`dot(dir, look)`).',
      'Replace raw array indices/pointers to streamable entities with 32-bit generation-tagged Handles (`(gen << 16) | slotIndex`) validated on every dereference.',
      'Pair chunk streaming with a recycled slot pool (`SlotPool`) and sliced GPU upload/disposal so memory stays flat across infinite exploration.',
    ],
    blueprint: `Rings: [LSR Core] + [Near <=150m Full] + [Mid <=700m Proxy] + [Far >700m HLOD]
Handle: const h = (gen[slot] << 16) | slot;
Resolve: function get(h) { const i = h & 0xffff; return gen[i] === (h >>> 16) ? slots[i] : null; }`,
    gotchas: [
      'Using raw array indices for streamed lots/entities causes a notorious bug: after a chunk unloads and another reuses its index, tapping house A selects house B!',
      'Using a fixed array of uniform IDs tied to world chunk IDs caps map size (e.g. 191 chunks); always indirection-map active chunks through a recycled Slot Pool.',
      'Loading and unloading at the exact same radius (no hysteresis) triggers constant fetch/dispose thrashing whenever a player pauses on a seam.',
    ],
    validation: 'Walk a 30-chunk continuous route and return to origin: verify flat VRAM/heap, 0 stale-handle mis-selections, 0 border thrashing, and p95 frame time within budget.',
    aiEraTip: 'Unlocks city-scale and open-world games on mobile browsers without running out of RAM or hitting fixed chunk caps.',
  },
  {
    name: 'camera-feel-multiplayer-loop',
    book: 'engine',
    chapterId: 'alem-do-motor',
    domain: 'loops',
    title: 'Camera Controllers, Anti-Clip Sweeps & Multiplayer Sync',
    titlePt: 'Controladores de Câmera, Anti-Clip e Sincronização Multiplayer',
    description: 'Engineer smooth, motion-sickness-free camera controllers (spring-damper follow, sphere-cast wall avoidance, mode FSM, UI framing) and responsive multiplayer loops (Client-Side Prediction, Server Reconciliation, Entity Interpolation, delta bitpacking). Use when polishing player feel, fixing camera wall clipping, or adding low-latency networking.',
    defaultRule: 'Isolate camera modes inside a dedicated controller with critically damped spring smoothing (`1 - exp(-k*dt)`) and sphere-cast wall avoidance; for real-time multiplayer, run Client-Side Prediction locally, reconcile against authoritative server ticks via Command replay, and interpolate remote entities ~100 ms behind.',
    checklist: [
      'Encapsulate camera modes (Orbit, First-Person Walk, Eased Flight, Inspect) in a dedicated controller with clean mode handoff.',
      'Prevent camera wall clipping using a **sphere-cast / whisker sweep** from target to desired camera position (pulling in fast, easing back out slowly).',
      'Use framerate-independent exponential/spring-damper smoothing and honor `prefers-reduced-motion` (instant/gentle cuts).',
      'Account for HUD/panel framing offsets so focal targets stay centered in the visible unobstructed viewport.',
      'For multiplayer: send timestamped Command inputs, predict locally for 0 ms feel, replay unacked commands on server reconciliation, and delta-compress remote snapshots.',
    ],
    blueprint: `Camera pipeline: DesiredPos -> SphereCast(target -> desired) -> FastPullIn / SlowEaseOut -> UI Offset
Multiplayer loop: Local Input -> Predict (0ms) + Send(seq) -> Server Ack(seq, state) -> Reconcile & Replay(seq+1..)`,
    gotchas: [
      'Snapping the camera both IN and OUT at identical speed causes nauseating jitter near doorways and narrow alleys — pull in fast, ease out slowly.',
      'Trusting the client as authority in multiplayer invites trivial cheating, while waiting for server round-trip before moving makes controls feel unbearably laggy.',
      'Re-running LOD switches immediately on rapid camera swings causes visible popping — add slight temporal/distance hysteresis.',
    ],
    validation: 'Sweep camera through tight corners (0 wall clipping), test transitions across 30/60/120 Hz, and in networked games simulate 120 ms RTT + 3% packet loss to confirm smooth reconciliation.',
    aiEraTip: 'Even a 60 FPS engine feels amateur without proper camera damping and anti-clip; this skill bakes AAA camera polish in from day one.',
  },

  // ═══════════════════════════════════════════════════════════════
  // DEEP-DIVE SPECIALTY SKILLS FROM GEA 100-PAGE CHAPTERS (8 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'large-world-floating-origin',
    book: 'engine',
    chapterId: 'engenharia-cache',
    specialty: true,
    diagramId: 'large-world-floating-origin',
    domain: 'space',
    title: 'Large-World Floating Origin & 64-Bit Clocks',
    titlePt: 'Origem Flutuante em Mundos Grandes e Relógios 64-Bit',
    description: 'Eliminate distant IEEE-754 float32 vertex/shadow jitter in large worlds (> 4-8 km) and sub-millisecond float32 clock drift in long sessions. Use when building cities, open worlds, flight/space sims, or long-running servers where distant meshes wobble or animations stutter after hours.',
    defaultRule: 'Store authoritative world coordinates in `float64` (or integer sector ID + local `float32` offset), render camera-relative (`posWorld - cameraWorld`) before casting to `float32` for GPU shaders, and store game clocks as 64-bit integer hardware ticks.',
    checklist: [
      'Audit all world-space positions: any world spanning > 4 km from `(0, 0, 0)` loses sub-millimeter precision in `float32` (23-bit mantissa).',
      'Represent authoritative positions as `float64` or `(sectorX: Int32, sectorZ: Int32, localX: Float32, localZ: Float32)`.',
      'Shift the rendering origin to the camera (camera-relative rendering: `modelViewPos = float32(objWorld64 - camWorld64)`) on the CPU before uploading matrices to the GPU.',
      'Re-center physics/streaming/particles/audio origin atomically whenever the player travels > 2 km from the current local origin ("floating origin shift") and pair with **Reversed-Z** (`fp32`) for multi-kilometer sightlines.',
      'Verify with an automated **25–50 km far-coordinate teleport soak test** asserting sub-millimeter vertex stability and clean physics contacts.',
      'Store all accumulated simulation/real-time clocks as 64-bit integer ticks (microseconds or BigInt), converting only small per-frame `dt` deltas to `float32`.',
    ],
    blueprint: `// Camera-relative rendering kills 10 km vertex & shadow wobble:
const relX = objWorld64.x - camWorld64.x; // computed in Float64 on CPU!
const relZ = objWorld64.z - camWorld64.z; // near 0 -> full 23-bit Float32 precision on GPU!
// Clock safety: int64_t ticks += deltaTicks; float dt = deltaTicks * tickPeriod;`,
    gotchas: [
      'Sending `x = 120000.0` directly into a `Float32` vertex shader leaves ~1 cm quantization steps, making walls, shadows and UI markers violently jitter as the camera rotates.',
      'Accumulating `elapsedSeconds += dt` inside a `float32` shader uniform or C++ `float` degrades animation/wave shaders into choppy steps after just a few hours.',
      'Shifting the floating origin without also shifting active particle systems, shadow cascade bounds and physics islands tears visuals for one frame.',
    ],
    validation: 'Place the camera at `(50000, 2, 50000)` and `(0, 2, 0)`, compare fine bevel/shadow stability pixel-by-pixel, and simulate a 24-hour clock offset to verify smooth `dt` and shader waves.',
    aiEraTip: 'LLMs default to raw single-precision world coordinates and float elapsed timers — this skill prevents invisible bugs that only explode when a map grows past one block.',
  },
  {
    name: 'occlusion-visibility-culling',
    book: 'engine',
    chapterId: 'motor-renderizacao',
    specialty: true,
    diagramId: 'occlusion-visibility-culling',
    domain: 'rendering',
    title: 'Occlusion Culling, PVS/Portals & 64-Bit Render Sort Keys',
    titlePt: 'Occlusion Culling, Portais/PVS e Chaves de Ordenação 64-Bit',
    description: 'Cut GPU overdraw and draw-state switches by layering Frustum Culling, Portal/PVS/Horizon/Hi-Z Occlusion Culling, packed 64-bit state+depth sort keys, and front-to-back opaque submission. Use when dense streets, interiors, or forests submit > 50% hidden triangles to the GPU.',
    defaultRule: 'Pair spatial frustum culling with environment-matched occlusion culling (Portals/PVS indoors, 2D Horizon/Antiportals in cities, Hi-Z on GPU), sort draw commands via a single 64-bit key (`layer | shader | material | depth`), and keep visibility trees separate from gameplay hierarchies.',
    checklist: [
      'Measure real overdraw first: capture visible triangles vs. submitted triangles from a street/corridor view (urban views routinely waste 80-90% behind the first wall!).',
      'Pick the right occlusion method: Portals/Cells for interiors, Precomputed PVS for static maps, CPU FOV-scoped Horizon/Antiportals for cities, or GPU Hi-Z depth pyramid for dynamic worlds.',
      'Build a packed 64-bit sort key per draw item (`[pass:4][translucency:2][shader:12][material:16][depth:30]`) — front-to-back for opaques (Early-Z win), back-to-front for transparents.',
      'Separate visibility structures (Grid/BVH/Octree) from your gameplay/transform Scene Graph (GEA Section 10.2.8.5).',
      'Verify occlusion culling with a detached free debug camera to prove zero popping on fast camera turns.',
    ],
    blueprint: `64-bit Sort Key (single radix/int sort handles passes, state & Early-Z!):
  Opaque:      [ pass | 0 | shaderId | materialId | depthFrontToBack ]
  Transparent: [ pass | 1 | depthBackToFront      | shaderId | matId ]`,
    gotchas: [
      'Rebuilding a full 360-degree CPU occlusion horizon every frame burns 3+ ms when you only need the camera FOV and can skip rebuilds while rotating in place (Dirty Flag).',
      'Using GPU Hardware Occlusion Queries naively without predication causes 1-frame pop-in when turning quickly around corners.',
      'Sorting transparents by object pivot alone still glitches on overlapping large meshes; split or use Order-Independent Transparency / dithering where needed.',
    ],
    validation: 'Audit street/corridor camera views and confirm occluded triangle submission drops >= 50%, state switches drop via 64-bit sort keys, and detached debug camera shows zero false culling.',
    aiEraTip: 'Gives AI agents the exact AAA visibility toolkit from Gregory Section 10.2.8 instead of relying on frustum culling alone.',
  },
  {
    name: 'pbr-linear-shadows-lighting',
    book: 'engine',
    chapterId: 'motor-renderizacao',
    specialty: true,
    diagramId: 'pbr-linear-shadows-lighting',
    domain: 'rendering',
    title: 'Linear PBR Workflow, TBN Normals & Texel-Snapped CSM Shadows',
    titlePt: 'Fluxo Linear PBR, Normais TBN e Sombras CSM sem Tremor',
    description: 'Implement physically consistent lighting and artifact-free shadows: strict linear-space shading with single final sRGB encode, Tangent-Space TBN normal mapping, Cook-Torrance PBR + IBL, and Cascaded Shadow Maps with texel snapping and balanced acne/peter-panning bias. Use when lighting looks muddy, shiny metals look plastic, or shadows swim and flicker.',
    defaultRule: 'Decode sRGB color textures to linear on sample, keep normal/roughness/metallic/AO maps strictly linear (never sRGB!), shade Cook-Torrance PBR + IBL in HDR linear space, snap Cascaded Shadow Map projections to whole texel increments, and apply ACES tone mapping + sRGB encode once at the final pass.',
    checklist: [
      'Verify texture color spaces: Albedo/Emissive = `sRGB` decoded to linear; Normal/Roughness/Metallic/AO/Height = `Linear` (never gamma-decoded!).',
      'Validate Tangent-Space TBN normal maps (orthogonal tangent/bitangent/normal, consistent OpenGL `+Y` vs. DirectX `-Y` green channel convention).',
      'Compute energy-conserving PBR (GGX NDF, Smith Geometry, Schlick Fresnel) plus split-sum IBL (irradiance + roughness-mip specular cubemap + BRDF LUT) in HDR linear buffers so metals (`F0` from albedo, zero diffuse) reflect sky/environment instead of turning black.',
      'Eliminate CSM artifacts: apply slope-scaled + normal-offset bias (stops shadow acne without peter-panning), snap each cascade center to integer texel steps in light space (stops shadow swimming!), and soften edges with **PCF / PCSS** filtering.',
      'Apply filmic tone mapping (ACES) and encode linear -> sRGB exactly once at output.',
    ],
    blueprint: `Texture Space Gate:
  Albedo / Emissive -> sRGB -> decode to Linear -> HDR PBR + IBL + CSM -> ACES -> sRGB (1x!)
  Normal / Roughness / Metal / AO -> RAW Linear (0 gamma conversion!)
CSM Texel Snap:
  lightOrigin.xy = floor(lightOrigin.xy / texelSizeWorld) * texelSizeWorld;`,
    gotchas: [
      'Marking a Normal or Roughness map as `SRGBColorSpace` shifts normals off-axis and ruins material roughness across the entire scene.',
      'Double gamma-encoding (converting to sRGB in both lighting shader and post-processing) washes out every shadow into milky grey.',
      'Moving a directional shadow camera smoothly in world space without texel snapping makes every shadow edge shimmer continuously as the player walks.',
    ],
    validation: 'Inspect a reference Macbeth/clay + chrome/rough sphere calibration scene under walking camera motion: verify zero shadow swimming, zero acne/peter-panning and accurate mid-grey linear reflectance.',
    aiEraTip: 'Fixes the #1 reason AI-generated 3D scenes look "plastic" or flicker on shadows — wrong color-space tags and unsnapped shadow frustums.',
  },
  {
    name: 'animation-blend-trees-ik',
    book: 'engine',
    chapterId: 'sistema-animacao',
    specialty: true,
    diagramId: 'animation-blend-trees-ik',
    domain: 'loops',
    title: 'Blend Trees, Phase Sync, Additive Aim, Root Motion & 2-Bone IK',
    titlePt: 'Blend Trees, Sincronização de Fase, Aditivo, Root Motion e IK',
    description: 'Build natural, skate-free character locomotion and upper-body actions using normalized phase sync (`u in [0,1]`), 1D/2D Delaunay Blend Spaces, Masked vs. Additive (`D = S * R^-1`) layers, Root Motion extraction, Transition Matrices, and 2-bone IK foot locking. Use when character feet slide, walk-to-run blends look broken, or aiming overrides locomotion.',
    defaultRule: 'Synchronize locomotion cycles via normalized phase `u in [0, 1]`, separate full-body locomotion (Blend Space + Root Motion) from upper-body actions (Masked or Additive layers), organize transitions via an explicit Transition Matrix, and lock feet to slopes post-blend with 2-bone analytic IK.',
    checklist: [
      'Synchronize walk/jog/run clips in 1D/2D Delaunay Blend Spaces using normalized phase `u in [0, 1]` and sync markers (left-foot-down, right-foot-down).',
      'Pick the right layering math: **Masked Partial Blending** to replace upper body (reloading) vs. **Additive Blending (`D = S * R^-1`)** to layer breathing, recoil, or aim offsets on top of base motion.',
      'Use **Root Motion Extraction** (subtracting root-bone delta from the pose and feeding it into the character controller) whenever grounded foot contact matters.',
      'Organize N x N clip transitions with a **Transition Matrix** specifying cross-fade duration, ease curve and sync mode (smooth vs. frozen).',
      'Run 2-bone analytic IK post-blend to plant feet onto uneven stairs/slopes and register hands onto doors/weapons.',
    ],
    blueprint: `Locomotion Blend Space (phase-synced u)
  + Masked Upper-Body Layer (reload/carry)
  + Additive Layer (D = S * R^-1: aim/look-at/flinch)
  -> Root Motion Delta -> Character Capsule -> Post-Blend 2-Bone Foot IK`,
    gotchas: [
      'Blending a 1.0 s walk cycle with a 0.6 s run cycle using raw local seconds causes the legs to cross and jitter mid-blend — always normalize phase!',
      'Stacking two strong additive clips (e.g. heavy recoil + extreme lean) can bend joints past anatomical limits; clamp additive weights.',
      'Applying foot IK BEFORE blending or before character-controller ground snap puts feet floating in mid-air or sunk into stairs.',
    ],
    validation: 'Walk, turn and sprint across stairs and slopes while aiming: verify zero foot sliding, synchronized stride transitions, clean aim layering and exact stair foot contact.',
    aiEraTip: 'Distills 60 pages of Gregory Ch. 11 into an actionable locomotion blueprint that elevates stiff prototypes to AAA character feel.',
  },
  {
    name: 'rigid-body-integrators-constraints',
    book: 'engine',
    chapterId: 'colisao-fisica',
    specialty: true,
    diagramId: 'rigid-body-integrators-constraints',
    domain: 'space',
    title: 'Physics Integrators, Inertia Tensor, PGS Solvers & Edge Welding',
    titlePt: 'Integradores Físicos, Tensor de Inércia, Solvers PGS e Welding',
    description: 'Build or tune stable rigid-body physics and crisp kinematic character controllers: Symplectic Euler vs. Verlet vs. RK4, 3D Inertia Tensor rotation (`I_world = R * I_body * R^T`), Sequential Impulse/PGS + Baumgarte stabilization, Edge Welding, and collide-and-slide capsules. Use when physics stacks explode, crates snag on flat floors, or characters feel floaty.',
    defaultRule: 'Step rigid bodies with fixed-timestep **Symplectic Euler** (`v` before `p`), resolve contacts via Sequential Impulse / PGS + Baumgarte stabilization + Edge Welding + sleeping islands, and drive player characters with a **Kinematic Capsule Sweep** (never a raw rigid body).',
    checklist: [
      'Verify integration order: update velocities first (`v += a * dt`), THEN positions (`p += v * dt`) — never Explicit Euler.',
      'Transform the 3x3 body-space Inertia Tensor into world space every step (`I_world = R * I_body * R^T`) before solving angular impulses.',
      'Use impulse/constraint solvers (Sequential Impulse / PGS) with clamped Baumgarte penetration bias (`beta ~ 0.1-0.2`, slop `~0.01 m`) instead of stiff spring penalty forces.',
      'Enable **Edge Welding** on static triangle meshes so sliding objects never catch invisible internal triangle edges on flat floors.',
      'Implement player walking with a dedicated **Kinematic Capsule** (collide-and-slide sweeps, slope limit, step-up height and ground snapping) rather than fighting raw rigid-body torque/friction.',
    ],
    blueprint: `// Fixed-step Symplectic Euler + World Inertia Tensor:
vel += (force * invMass) * FIXED_DT;
omega += (R * invInertiaBody * R^T * torque) * FIXED_DT;
pos += vel * FIXED_DT;
quat = normalize(quat + 0.5 * FIXED_DT * quat(omega, 0) * quat);`,
    gotchas: [
      'Explicit Euler (`pos += vel*dt` first) continuously injects artificial energy into springs and stacked boxes until the entire pile explodes.',
      'Sliding a box across a flat floor made of two triangles hits the internal shared diagonal edge and flips randomly without Edge Welding.',
      'Putting the player in a raw dynamic rigid body causes sliding down gentle slopes, bouncing off stairs and unpredictable physics launch bugs.',
    ],
    validation: 'Stack 10 boxes for 60 seconds (must settle and enter sleep with 0 jitter), slide a crate across a multi-triangle floor (0 snags), and walk a capsule up/down 35-deg slopes and stairs cleanly.',
    aiEraTip: 'Stops AI agents from writing unstable Explicit Euler physics or broken raw-rigid-body player controllers.',
  },
  {
    name: 'acoustic-portals-dialog-music',
    book: 'engine',
    chapterId: 'sistema-audio',
    specialty: true,
    diagramId: 'acoustic-portals-dialog-music',
    domain: 'loops',
    title: 'Constant-Power Pan, Acoustic Portals, Dialog & Interactive Music',
    titlePt: 'Pan de Potência Constante, Portais Acústicos, Diálogo e Música',
    description: 'Upgrade basic 3D audio to studio-grade interactive acoustics: Constant-Power Pan Law (-3 dB center), Obstruction vs. Occlusion vs. Exclusion with Sound Portals, Mix Snapshots, context-sensitive Dialog Priority/Exclusivity, and vertical/horizontal Interactive Music. Use when soundscapes feel flat, dialog overlaps awkwardly, or music cuts abruptly.',
    defaultRule: 'Pan stereo sources with Constant-Power (-3 dB center), distinguish Obstruction (dry LPF) from Occlusion (dry+wet LPF) via line-of-sight/Sound Portals, enforce per-character dialog exclusivity with priority rules, and transition music on beat boundaries or vertical stem layers.',
    checklist: [
      'Use the **Constant-Power Pan Law** (`gainL = cos(theta)`, `gainR = sin(theta)`, `-3 dB` center) so panning across center never drops perceived loudness.',
      'Differentiate acoustic states: **Obstruction** (muffle direct dry path only, reverb stays), **Occlusion** (muffle dry + reverb across closed rooms) and **Sound Portals** (route indirect sound through open doorways).',
      'Define **Mix Snapshots** (normal, pause, underwater, low-health, cinematic) that smoothly interpolate bus gains and low-pass filters over 150-500 ms.',
      'Build a **Dialog Queue** enforcing per-speaker exclusivity (one actor never speaks two lines simultaneously), priority interruption (story > combat bark) and cooldown deduplication.',
      'Structure **Interactive Music** with vertical stems (fade percussion/brass layers by tension) and horizontal bar-quantized transitions (switch segments strictly on musical beats/bars).',
    ],
    blueprint: `Acoustic State:  LOS clear -> Dry+Wet | Pillar -> Obstruction (Dry LPF) | Closed Room -> Occlusion (Dry+Wet LPF)
Constant-Power:  angle = (pan + 1) * PI / 4;  gainL = cos(angle);  gainR = sin(angle); // -3 dB at pan=0!`,
    gotchas: [
      'Linear panning (`gainL = 1-t; gainR = t`) drops perceived volume by 3 dB at dead center, making orbiting sources audibly dip as they cross in front of the player.',
      'Triggering combat barks without per-character exclusivity makes an NPC shout two overlapping lines out of the same mouth.',
      'Hard-cutting music tracks immediately on combat state change sounds jarring — quantize horizontal transitions to the next bar or cross-fade vertical stems.',
    ],
    validation: 'Pan a test tone across -1..+1 (steady perceived loudness), walk through a doorway into a closed room (audible Obstruction -> Occlusion LPF shift), and fire 5 simultaneous dialog triggers verifying clean priority and 0 overlap.',
    aiEraTip: 'Brings Naughty Dog’s acoustic craft from Gregory Ch. 13 directly into WebAudio, FMOD, Wwise and indie engines.',
  },
  {
    name: 'save-games-phased-updates',
    book: 'engine',
    chapterId: 'gameplay-chunks',
    specialty: true,
    diagramId: 'save-games-phased-updates',
    domain: 'streaming',
    title: 'Versioned Save Games & Phased/Bucketed Updates (0-Frame Lag)',
    titlePt: 'Saves Versionados e Updates em Fases/Baldes (Zero Lag de 1 Quadro)',
    description: 'Design patch-proof Save Game systems (Checkpoints vs. Save Anywhere with schema versioning & handle remapping) and eliminate subtle one-frame-off attachment/camera lag via Phased Updates, Bucketed Updates, and Object State Caching. Use when implementing save/load or fixing cameras/weapons trailing 1 frame behind moving characters.',
    defaultRule: 'Default to versioned **Checkpoints** (compact world deltas/flags); if shipping Save Anywhere, tag every save with a `schemaVersion` + migration chain and remap Handles cleanly. Eliminate 1-frame lag via **Phased + Bucketed Updates** (update parent vehicles/platforms in Bucket 0, riders/weapons in Bucket 1, Camera last).',
    checklist: [
      'Choose save granularity deliberately: **Checkpoints** (few KB, immune to mid-air/mid-script corrupt states) vs. **Save Anywhere** (full dynamic entity serialization + persistent GUID mapping).',
      'Embed `schemaVersion` in every save header and write additive forward migration steps (`v1 -> v2 -> v3`) so game patches never corrupt player saves; write atomically (write temp -> checksum -> rename).',
      'Order frame execution into explicit **Phases** (Pre-Physics -> Physics -> Post-Physics -> Animation -> Post-Anim -> Camera -> Render).',
      'Split dependent gameplay objects into **Update Buckets** (Bucket 0: vehicles/moving platforms -> Bucket 1: passengers/attached weapons -> Bucket 2: camera) so children read current-frame parent transforms.',
      'Where circular reads exist (AI querying neighbors), expose **Object State Caching** (frozen prior-tick snapshot) so results never depend on array iteration order.',
    ],
    blueprint: `Update Buckets (eliminates 1-frame camera & attachment jitter!):
  Bucket 0: Moving Platforms & Vehicles
  Bucket 1: Characters, Riders & Attached Weapons (reads Bucket 0!)
  Bucket 2: Camera Controller (reads Bucket 1!)
Save File: { magic, schemaVersion, checksum, checkpointId, worldFlags, remappedHandles }`,
    gotchas: [
      'Updating the camera or weapon BEFORE the player/vehicle moves makes held objects and cameras visibly jitter 1 frame behind at 60/120 Hz.',
      'Serializing raw runtime array indices or memory pointers in a save file breaks immediately when chunks load in a different order or a patch adds a new archetype.',
      'Overwriting a save file directly in-place without atomic swap + checksum risks permanently corrupting the player’s save on a crash or power loss.',
    ],
    validation: 'Test save/load round-trip across a simulated schema bump (`v1 -> v2`) with checksum corruption recovery, and attach a rider + camera to a high-speed platform verifying 0.0 mm single-frame lag.',
    aiEraTip: 'Prevents the two hardest late-stage production bugs in AI-built games: broken saves after patches and mysterious 1-frame camera/attachment stutter.',
  },
  {
    name: 'multiplayer-prediction-lag-comp',
    book: 'engine',
    chapterId: 'alem-do-motor',
    specialty: true,
    diagramId: 'multiplayer-prediction-lag-comp',
    domain: 'loops',
    title: 'Multiplayer Netcode: Prediction, Reconciliation & Lag Comp',
    titlePt: 'Netcode Multiplayer: Predição, Reconciliação e Compensação de Lag',
    description: 'Engineer responsive, cheat-resistant real-time multiplayer loops combining Client-Side Prediction, Server Reconciliation via numbered Command replay, Entity Interpolation for remote players, Server Lag Compensation (hitbox rewind), and delta-compressed snapshots (or deterministic Lockstep for RTS). Use when adding online multiplayer or fixing rubber-banding and laggy controls.',
    defaultRule: 'Keep the server authoritative for action games: stamp every local Command with a monotonic `seq`, predict locally for 0 ms feel, replay unacked commands on server ack (Reconciliation), render remote players smoothly ~100 ms behind (Entity Interpolation), and rewind hitboxes server-side for hitscan validation.',
    checklist: [
      'Pick the right topology from GEA Ch. 7.7 / 16.1: **Authoritative Client-Server** for action/FPS/MMO vs. **Deterministic Lockstep** for high-unit-count RTS (1,000+ units).',
      'Assign every local input Command a monotonic sequence number (`seq`), apply it immediately on the client (**Client-Side Prediction**) and buffer it in a pending history ring.',
      'When an authoritative server snapshot arrives with `lastProcessedSeq`, discard acked commands, snap/blend to authoritative state and replay all buffered commands `> lastProcessedSeq` (**Server Reconciliation**).',
      'Buffer remote player snapshots and render them ~2 snapshot intervals (~100 ms) in the past via smooth interpolation (**Entity Interpolation**) — avoid naive extrapolation jitter.',
      'Quantize and delta-compress snapshots at the bit level (send only changed fields vs. last acked baseline) and keep a ~250 ms server hitbox history ring for fair **Lag Compensation**.',
    ],
    blueprint: `Client (0 ms local feel): Input(seq) -> Predict Local + Send(seq) -> Ack(seq_s, pos_s) -> Replay(seq_s+1..now)
Remote Entities:          Snapshot Ring -> Render smoothly at (now - 100ms) [Entity Interpolation]
Server Hit Validation:    Rewind target hitboxes to (shotTime - clientRTT/2) [Lag Compensation]`,
    gotchas: [
      'Waiting for server confirmation before moving the local player makes even 80 ms RTT feel unbearably sluggish.',
      'Trusting client-reported positions or hit confirmations invites trivial speed/teleport hacks.',
      'Sending full unquantized JSON world snapshots at 60 Hz blows past bandwidth budgets — quantize angles/positions, run 20-30 Hz snapshots and delta-compress against the last acked tick.',
    ],
    validation: 'Test under simulated `120 ms RTT + 30 ms jitter + 3% packet loss`: local movement feels 0 ms responsive, reconciliation causes zero visible rubber-banding on normal motion, and remote players move smoothly.',
    aiEraTip: 'Stops LLMs from shipping naive "emit player.x over WebSocket" multiplayer that rubber-bands and breaks under real internet latency.',
  },

  // ═══════════════════════════════════════════════════════════════
  // BOOK 3: VIDEO GAME UX & UI — SIMON BREWER (4 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'game-ux-psychology-gestalt',
    book: 'ux-ui',
    chapterId: 'psicologia-ux-leis',
    diagramId: 'game-ux-psychology-gestalt',
    domain: 'ux',
    title: 'Game UX Psychology, Cognitive Load & Gestalt Perception',
    titlePt: 'Psicologia UX de Jogos, Carga Cognitiva e Gestalt',
    description: 'Design instantly readable HUDs, inventories, and menus grounded in Hick’s Law, Fitts’s Law, Miller’s chunking, Doherty’s <400ms threshold, Jakob’s mental models, and Gestalt visual grouping. Use when players feel overwhelmed by menus, miss HUD cues in combat, or hesitate over too many options.',
    defaultRule: 'Chunk HUD/menu readouts into 3-5 Gestalt proximity clusters, cap real-time radial choices at 4-8 items (Hick), size frequent touch/gamepad targets generously (Fitts), confirm every input in <100-400 ms (Doherty), and reveal advanced controls via Progressive Disclosure.',
    checklist: [
      'Audit working-memory load (Miller’s Law): group HUD stats into <= 4 clean clusters using **Proximity** spacing before adding decorative borders.',
      'Cap active combat menus/wheels to 4-8 slices (Hick’s Law) and highlight only ONE primary CTA or critical alert per screen (Von Restorff Effect).',
      'Guarantee multi-sensory feedback within `< 100-400 ms` on every press, hover, purchase, or loading state (Doherty Threshold).',
      'Honor player mental models (Jakob’s Law: standard icons, rarity scales, Back/Confirm buttons) and favor visual recognition over hotkey memorization.',
      'Enforce crisp Figure-Ground separation (subtle dark scrim, outline, or blur) so HUD text stays legible over bright skies, snow, and dark caves alike.',
    ],
    blueprint: `Gestalt + Cognitive Budget:
  [HP + Shield] (Proximity = survival)   [Ammo + Ability] (Proximity = offense)
  Response < 400ms (Doherty) · Options <= 7 chunks (Miller/Hick) · 1 primary CTA (Von Restorff)`,
    gotchas: [
      'Dumping 15 HUD counters and every subsystem in minute one triggers cognitive overload and tutorial abandonment.',
      'Equally spacing every HUD label destroys Proximity grouping — players cannot tell which number belongs to which meter.',
      'Floating white text with zero backdrop scrim vanishes completely whenever the camera turns toward bright sky or snow.',
    ],
    validation: 'Run a 5-second squint/blink test with 3 fresh testers: they must locate HP, current objective, and primary action in `< 2 seconds` without coaching.',
    aiEraTip: 'Stops AI-generated game UIs from turning into cluttered web dashboards packed with equal-weight buttons and tiny text.',
  },
  {
    name: 'game-ui-diegetic-hud-layout',
    book: 'ux-ui',
    chapterId: 'representacao-ui-atencao',
    diagramId: 'game-ui-diegetic-hud-layout',
    domain: 'ux',
    title: 'Diegetic/Spatial HUD Matrix, UFOV & Gamepad Focus Systems',
    titlePt: 'Matriz de HUD Diegético/Espacial, UFOV e Sistema de Foco',
    description: 'Select the right UI representation (Non-Diegetic, Diegetic, Spatial, or Meta), position urgent combat cues inside the player’s Useful Field of View (UFOV), respect TV/mobile safe zones, and build resilient gamepad Menu & Focus Systems. Use when designing HUDs, console menus, or responsive mobile game interfaces.',
    defaultRule: 'Keep urgent combat warnings inside the focal UFOV (Spatial/Meta near reticle + audio cue), enforce 5-10% edge safe areas and >= 44 px mobile thumb targets, and manage gamepad/keyboard UI navigation via an explicit Focus Stack that never strands focus.',
    checklist: [
      'Assign every UI indicator consciously to one quadrant: **Non-Diegetic** (fast precision HUD), **Diegetic** (in-world immersion), **Spatial** (in-3D world reticles/bars), or **Meta** (screen-edge damage/frost).',
      'Defeat **Inattentional Blindness**: bring critical low-HP, reload, or parry cues inside the player’s narrow combat UFOV rather than tucking them in far corners.',
      'Adapt to platform ergonomics: 10-ft TV safe zones + 100% gamepad focus (no sluggish virtual analog cursor!), PC hotkeys, or mobile thumb zones (`>= 44x44 px` hitboxes + notch padding).',
      'Build a strict **Menu Stack + Focus System**: every control has 5 clear states (`Idle`, `Focus`, `Pressed`, `Active`, `Disabled`), closing a modal restores prior focus, and glyphs swap live between Mouse/Keyboard/Gamepad.',
      'Keep UI transitions snappy and interruptible (`120-240 ms`) — never lock player input waiting for an animation to finish.',
    ],
    blueprint: `4-Quadrant UI Matrix:
  Non-Diegetic (2D HUD) | Spatial (3D world bars) | Meta (visor fx) | Diegetic (in-world rig)
Focus Stack Invariant:
  popModal() -> always restores valid focus handle (fallback to first focusable item if deleted!)`,
    gotchas: [
      'Placing critical boss warnings in the top-left corner while the player’s eyes are locked on center screen guarantees Inattentional Blindness.',
      'Deleting a list item on console without moving the focus pointer strands gamepad players permanently.',
      'Blocking menu clicks during a 700 ms slide-in animation makes the entire game feel sluggish and unresponsive.',
    ],
    validation: 'Navigate every screen end-to-end using gamepad-only, keyboard-only, and 390px touch viewports: 0 stranded focus states, 0 clipped notch/safe-area edges, and `< 250 ms` interruptible transitions.',
    aiEraTip: 'Gives LLMs a concrete console/mobile game-UI architecture instead of mouse-only web CSS.',
  },
  {
    name: 'game-ui-accessibility-contrast',
    book: 'ux-ui',
    chapterId: 'cor-tipografia-icones-movimento',
    diagramId: 'game-ui-accessibility-contrast',
    domain: 'ux',
    title: 'Game Accessibility: CVD Colorblind Safety, Subtitles & +40% Loc',
    titlePt: 'Acessibilidade em Jogos: Daltonismo (CVD), Legendas e +40% Loc',
    description: 'Bake universal accessibility and localization safety into game UI from day one: never rely on color alone (CVD shapes/icons), WCAG contrast, speaker-tagged subtitles with audio visualizers, motor remapping/toggles, and +40% text layout headroom. Use whenever styling HUDs, palettes, fonts, icons, or settings screens.',
    defaultRule: 'Limit functional HUD palettes to 2-4 high-contrast colors ALWAYS paired with distinct shapes/icons (zero color-only encoding), reserve +40% text width for localization, ship scalable speaker-tagged subtitles, and provide hold-to-toggle + full input remapping.',
    checklist: [
      'Eliminate color-only encoding (Color Vision Deficiency / CVD): pair every team, rarity, health, or alert state with a distinct **shape, icon, pattern, or label** plus customizable CVD palettes.',
      'Composite 2D HUD & overlays in a dedicated pass **AFTER HDR tone mapping, bloom, and motion blur** (GEA § 10.4.4), verifying text contrast `>= 4.5:1` over live 3D backgrounds (with scrims/outlines), legible font sizes on TV & mobile, and dyslexia-friendly spacing (avoid long ALL-CAPS blocks).',
      'Expose independent user toggles for **motion blur, camera shake, bloom intensity, and flashing effects** (reduced-motion & photosensitivity safety).',
      'Reserve a **+40% character buffer** in every button, badge, and tooltip so German, Portuguese, and Russian translations never clip or wrap awkwardly.',
      'Include auditory & visual redundancy: speaker-tagged scalable subtitles, visual directional indicators for critical off-screen sounds, and respect `prefers-reduced-motion` (screen shake/flash toggles).',
      'Provide motor & cognitive options: full key/button remapping, hold-vs-toggle accessibility switches, and clear objective reminders.',
    ],
    blueprint: `Accessibility 4-Pillar Gate:
  Visual:    Contrast >= 4.5:1 · Shape+Icon (CVD) · Text scale · +40% loc buffer
  Auditory:  Speaker-tagged subtitles · Visual cues for critical SFX
  Motor:     Full remapping · Hold-to-toggle · Aim/QTE assist
  Cognitive: Reduced-motion toggle · Objective log · Granular difficulty`,
    gotchas: [
      'Coloring enemies red and allies green with identical circles makes combat unreadable for ~8% of male players with red-green CVD.',
      'Sizing buttons tightly around short English labels ("Play", "Bag") breaks layouts immediately in Portuguese/German.',
      'Treating accessibility as a post-launch patch almost always causes it to get cut due to hardcoded HUD layouts and fixed keybindings.',
    ],
    validation: 'Simulate Protanopia, Deuteranopia, Tritanopia, grayscale, +40% pseudo-localized strings, and mute audio: every gameplay state must remain 100% readable and playable.',
    aiEraTip: 'Embeds inclusive AA/AAA accessibility standards automatically into every screen an AI agent builds.',
  },
  {
    name: 'game-ux-wireframing-playtesting',
    book: 'ux-ui',
    chapterId: 'pesquisa-acessibilidade-testes',
    diagramId: 'game-ux-wireframing-playtesting',
    domain: 'ux',
    title: 'Game UX Wireflows, Greybox Prototypes & Unbiased Playtesting',
    titlePt: 'Wireflows de UX, Protótipos Cinza e Playtesting sem Viés',
    description: 'Validate game menus, onboarding, and HUD flows cheaply before investing in final art or code using User Flows, greybox wireframes, complete edge-state specs, and silent think-aloud playtests. Use when designing new screens, fixing player confusion, or running usability tests.',
    defaultRule: 'Map User Flows -> greybox clickable wireframes -> test 3-5 fresh players silently on concrete tasks (never coaching!) -> document all 6 edge states (Idle, Focus, Active, Disabled, Empty, Error) before building polished UI Art.',
    checklist: [
      'Define the player’s exact task and platform context before drawing any screen ("equip a stronger item during a 2-minute session").',
      'Draw a screen-to-screen **User Flow** minimizing clicks/button presses to the core gameplay loop.',
      'Build low-fidelity **greybox wireframes** covering ugly edge states: empty inventory, 40-char usernames, slow network, controller disconnect, and error recovery.',
      'Run unguided think-aloud playtests with fresh testers: give realistic goals, stay silent while they hunt, and log every hesitation or misclick.',
      'Distinguish **accidental UX friction** (fix ruthlessly!) from **intentional gameplay challenge** (protect!).',
    ],
    blueprint: `UX Iteration Loop:
  Task & Persona -> User Flow -> Greybox Wireframe (with Empty/Error states!)
  -> Silent Think-Aloud Playtest (3-5 users) -> Fix accidental friction -> UI Art`,
    gotchas: [
      'Designing only the "happy path" (1 short English item, zero errors) guarantees broken layouts in production.',
      'Hinting during a playtest ("try pressing Y") or asking "do you like this menu?" invalidates the entire test.',
      'Spending weeks on glossy UI art before testing the underlying flow makes teams emotionally unwilling to fix broken layouts.',
    ],
    validation: 'Confirm >= 4 of 5 first-time testers complete core menu/HUD tasks unassisted within target step counts, and verify every screen renders Empty, Error, and +40% string states cleanly.',
    aiEraTip: 'Stops LLMs from jumping straight to polished HTML/Canvas UI before validating screen flows and edge states.',
  },

  // ═══════════════════════════════════════════════════════════════
  // BOOK 4: GAME DESIGN THEORY — KEITH BURGUN (3 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'game-systems-taxonomy-elegance',
    book: 'teoria',
    chapterId: 'mecanismo-central-elegancia',
    diagramId: 'game-systems-taxonomy-elegance',
    domain: 'design',
    title: 'Interactive Taxonomy, Core Mechanism & Rule Elegance',
    titlePt: 'Taxonomia Interativa, Mecanismo Central e Elegância de Regras',
    description: 'Classify what you are building accurately (Toy/Sandbox vs. Puzzle vs. Contest vs. Ambiguous Strategy Game), anchor every rule around one Core Mechanism, and maximize Elegance (Emergent Depth / Inherent Complexity). Use when scoping a game concept, cutting feature bloat, or diagnosing why a complex game still feels shallow.',
    defaultRule: 'Declare your exact interactive form (Toy, Puzzle, Contest, or Strategy Game), center everything on ONE strong Core Mechanism, and cut any rule or QoL feature that adds inherent complexity or erases the central risk dilemma ("Death of Tetris").',
    checklist: [
      'Classify the core experience honestly: **Toy/Sandbox** (open play), **Puzzle** (solvable answer), **Contest** (execution skill), or **Strategy Game** (ambiguous decision-making).',
      'Name your **single Core Mechanism** in one sentence (e.g. jump arc, tile placement, territory encirclement) and audit every secondary feature against it.',
      'Compute the **Elegance trade-off** (`Emergent Depth / Inherent Complexity`): cut subsystems that double rule count for tiny tactical payoff ("hiding behind complexity").',
      'Audit convenience/QoL features against the **"Death of Tetris"** test: make sure previews, hold slots, or undo buttons do not delete the core risk-management dilemma.',
      'Choose discrete (grid/turn) vs. continuous (real-time/physics) space and time deliberately based on whether tactical clarity or motor execution is the star.',
    ],
    blueprint: `Taxonomy: Interactive Form (Toy) > Puzzle > Contest > Strategy Game (Ambiguous Decisions)
Elegance = Emergent Depth / Inherent Complexity
Pruning Gate: Does feature X multiply dilemmas with the Core Mechanism? If NO -> Cut it!`,
    gotchas: [
      'LLMs love padding game designs with crafting, skill trees, 8 armor slots, and crafting minigames that bloat Inherent Complexity while adding zero Emergent Depth.',
      'Adding "friendly" conveniences (like 6 Next-Boxes + Hold Box in modern Tetris) can accidentally destroy the uncertainty that made the game timeless.',
      'Treating a sandbox toy like a competitive strategy game (or vice versa) creates conflicting success criteria.',
    ],
    validation: 'Explain all core rules in under 60 seconds and verify playtesters face genuinely ambiguous tactical trade-offs within the first 3 minutes of play.',
    aiEraTip: 'Curbs the #1 LLM game-design vice: feature bloat ("let’s add 12 systems!") instead of deep, elegant core rules.',
  },
  {
    name: 'meaningful-decisions-randomness',
    book: 'teoria',
    chapterId: 'aleatoriedade-simetria-balanco',
    diagramId: 'meaningful-decisions-randomness',
    domain: 'design',
    title: 'Meaningful Decisions, Input vs. Output RNG & Matchup Balance',
    titlePt: 'Decisões Reais, Aleatoriedade Input vs. Output e Balanço',
    description: 'Eliminate false choices, dominant strategies, grinding, and toxic output randomness while keeping single-player games fresh via Input Randomness and controlling asymmetrical balance complexity. Use when designing combat math, loot, roguelikes, card games, or multiplayer rosters.',
    defaultRule: 'Put randomness BEFORE player decisions (**Input Randomness**: map/draw/spawn) and keep action resolution reliable (minimize harsh **Output Randomness**); audit out dominant moves, grinding, and save-scumming, and budget asymmetrical rosters for `N*(N+1)/2` matchups.',
    checklist: [
      'Separate **Input Randomness** (generates fresh tactical situations BEFORE the player decides — essential in single-player!) from **Output Randomness** (random whiff/crit AFTER a smart move — keep tight or remove!).',
      'Audit every option for **False Choices / Dominant Strategies**: if choice A beats choice B in >90% of states, delete B or give B a distinct situational niche.',
      'Eliminate **Grinding** and **Save-Scumming** incentives: reward smarter tactical adaptation rather than repeating trivial chores or reloading until a dice roll succeeds.',
      'Budget asymmetrical balance realistically: `N` characters/factions require `N * (N + 1) / 2` matchups (10 = 55; 30 = 465) — prefer tight modular symmetry over bloated casts.',
      'In co-op games, defeat the **Alpha Player (Quarterbacking)** problem via hidden personal info, real-time pacing, or asymmetrical constraints.',
    ],
    blueprint: `Input RNG (good):  [Procedural problem] -> [Player chooses] -> [Reliable outcome]
Output RNG (risk): [Player plans well]  -> [Random miss!]   -> [Frustration]
Choice Audit:      Dominant move? Cut. +1% stat clone? Cut. Grinding loophole? Cut.`,
    gotchas: [
      'Generating 50 near-identical weapons (`+2% dmg`, `+3% dmg`) creates tedious choice bloat with zero genuine strategic difference.',
      'Adding 20 asymmetrical factions without realizing balance effort scales quadratically (`O(N^2)`) leads to broken dominant builds.',
      'Designing open-information turn-based co-op lets one expert dictate every teammate’s move.',
    ],
    validation: 'Run simulated playouts / telemetry confirming no single option exceeds 65% pick-rate across scenarios, zero profitable grinding loops exist, and skilled players consistently outscore random bots.',
    aiEraTip: 'Equips AI agents with formal game-balance math instead of arbitrary stat spreadsheets.',
  },
  {
    name: 'invisible-onboarding-teaching',
    book: 'teoria',
    chapterId: 'falsas-escolhas-ensino-teoria-jogos',
    diagramId: 'invisible-onboarding-teaching',
    domain: 'design',
    title: 'Invisible Onboarding & Teaching Rules Through Play',
    titlePt: 'Onboarding Invisível e Ensino de Regras Jogando',
    description: 'Replace front-loaded tutorial text walls with safe, isolated level encounters, crisp feedback, and gradual complexity ramps (plus 3D spatial depth cues like contact drop shadows). Use when onboarding new players or fixing high minute-1 drop-off.',
    defaultRule: 'Teach ONE mechanic at a time inside a zero-penalty interactive setup where trying the verb gives immediate unmistakable feedback — cut modal tutorial popups by >= 80%.',
    checklist: [
      'List the minimum verbs needed in minute 1 and strip every advanced system from the opening screen (Progressive Disclosure).',
      'Design a safe, isolated obstacle for each core mechanic that can only be solved by performing that verb — zero text wall required.',
      'Escalate in the classic 4-step beat: **Introduce safely -> Practice with mild stakes -> Twist/Combine -> Test mastery**.',
      'In 3D platforming/action, guarantee unmistakable spatial readability (vertical contact drop shadow straight under the character, clear silhouettes, coyote time).',
      'Playtest minute 1-5 silently with fresh players and fix every confusion point through level signifiers/feedback rather than adding another popup box.',
    ],
    blueprint: `4-Beat Invisible Teaching Loop:
  1. Safe Sandbox (zero death) -> 2. Mild Challenge -> 3. Combine w/ Prior Verb -> 4. Mastery Test`,
    gotchas: [
      'Opening with 8 sequential modal tutorial popups causes players to spam-click "Skip" and immediately forget every rule.',
      'Teaching 4 unrelated controls before the player gets 10 seconds of actual fun spikes early churn.',
      '3D jumps without a vertical ground-contact shadow make landing depth guesswork.',
    ],
    validation: 'Watch 5 first-time players play the opening 5 minutes with zero hints: >= 4 of 5 must execute every core verb smoothly without reading a manual.',
    aiEraTip: 'Stops AI prototypes from starting with a giant wall of "Press WASD to move, E to interact..." overlay text.',
  },

  // ═══════════════════════════════════════════════════════════════
  // BOOKS 5–7: NARRATIVE, GAME WRITING & INTERACTIVE STORYTELLING (9 SKILLS)
  // ═══════════════════════════════════════════════════════════════
  {
    name: 'narrative-design-pillars-bible',
    book: 'narrativa',
    chapterId: 'worldbuilding-iceberg',
    diagramId: 'narrative-design-pillars-bible',
    domain: 'narrative',
    title: 'Narrative Design Pillars, Play-Don’t-Tell & Worldbuilding Iceberg',
    titlePt: 'Pilares de Narrative Design, Jogue-Não-Conte e Iceberg de Mundo',
    description: 'Architect coherent interactive stories from pre-production using "Play, Do Not Tell", a 1-sentence High Concept tied to the core gameplay verb, the 10/90 Worldbuilding Iceberg, and scannable Story Bibles. Use when kicking off a game’s narrative, writing world lore, or fixing ludonarrative dissonance.',
    defaultRule: 'Anchor the High Concept in what the player DOES minute-to-minute, align scoring/XP rewards with the story’s moral theme, keep 90% of deep world logic submerged in a concise 1-2 page team Bible, and show only the sharpest 10% tip in-game.',
    checklist: [
      'Write a 1-sentence **High Concept** uniting protagonist fantasy + core gameplay verb + conflict + twist (fail it if it reads like a movie!).',
      'Apply **"Play, Do Not Tell"**: convert passive opening exposition into an interactive playable beat that reveals stakes through action.',
      'Build the **Worldbuilding Iceberg**: define consistent rules, economy, and limits in the 90% submerged Story Bible, but expose only the vivid 10% tip through streets, slang, props, and short lines.',
      'Audit **Mechanic <-> Theme Alignment**: confirm XP, loot, and win conditions reward the exact behavior the story celebrates (zero ludonarrative dissonance!).',
      'Keep documentation lean (1-2 page scannable briefs) so engineers, artists, and level designers actually read and use it.',
    ],
    blueprint: `Iceberg Rule:  10% in-game (props, slang, short lines) / 90% Story Bible (rules, economy, history)
High Concept:  [Fantasy] + [Core Play Verb] + [World/Conflict] + [Stakes]`,
    gotchas: [
      'Opening a game with 5 paragraphs of ancient empire lore ("infodump") makes players skip straight past your story.',
      'Writing a compassionate story inside a game that only awards XP for violent combat creates jarring ludonarrative dissonance.',
      'Writing a 150-page prose lore book that no engineer or artist has time to read creates team misalignment.',
    ],
    validation: 'Verify a fresh developer can read your Story Overview in `< 3 minutes` and accurately explain the core gameplay verb, world rules, and opening playable hook.',
    aiEraTip: 'Prevents LLMs from dumping verbose fantasy prose and keeps AI-assisted narrative tightly welded to gameplay mechanics.',
  },
  {
    name: 'nonlinear-story-structures',
    book: 'storytelling',
    chapterId: 'estruturas-fusao-ramificacao-hipertexto',
    diagramId: 'nonlinear-story-structures',
    domain: 'narrative',
    title: 'Nonlinear Story Structures: Foldback, Pearls, Golden Path & Storylets',
    titlePt: 'Estruturas Não Lineares: Foldback, Pérolas, Golden Path e Storylets',
    description: 'Choose and architect sustainable interactive story topologies — String of Pearls, Foldback/Braided branching, Modular Layers, Golden Path with Breadcrumbing, or Storylets — avoiding 2^N combinatorial explosion. Use when structuring quests, RPG campaigns, or open-world narratives.',
    defaultRule: 'Avoid exponential pure branching trees (`2^N` explosion); default to **Foldback Branching** (choices set persistent state flags that reshape dialogue/allies across shared anchor beats) or **Storylets** with a clearly signposted **Golden Path**.',
    checklist: [
      'Select the budget-matched topology: **String of Pearls** (tight cinematic pacing), **Foldback / Braided** (choice-driven RPG with shared anchors), **Modular Nonlinear** (order-independent beats), or **Storylets** (precondition-unlocked nodes).',
      'Map the **Spine / Golden Path** (minimum critical path to finish) and verify no optional branch can soft-lock progression.',
      'Make convergence feel honest: track key player choices as **state flags** referenced later in NPC reactions, available allies, and epilogues.',
      'Layer details cleanly (DeMarle): 1 brief mandatory spine layer + rich optional side layers for explorers.',
      'Guide players with subtle physical and verbal **Breadcrumbing** (lighting, landmarks, ambient lines) so freedom never turns into aimless wandering.',
    ],
    blueprint: `Foldback Pattern (high agency, linear O(N) cost!):
  Beat 1 -> [Choice A sets flag_ally=1 / Choice B sets flag_ally=0]
         -> Converge on Beat 2 (dialogue, combat backup & ending check flag_ally!)`,
    gotchas: [
      '10 unconstrained binary branches require `2^10 = 1,024` endings — blowing past any studio budget while hiding 99% of writing.',
      'Converging branches without ever acknowledging the player’s earlier choice exposes the "illusion of choice" and erodes trust.',
      'Assuming in nonlinear module B that optional module A was already played causes broken continuity lines.',
    ],
    validation: 'Graph-check the quest/story DAG: confirm 0 unreachable dead-end states, 0 broken flag dependencies across all valid play orders, and every major choice triggers >= 2 visible callbacks.',
    aiEraTip: 'Gives AI agents concrete state-flag graph structures (Foldback/Storylets) instead of runaway dead-end trees.',
  },
  {
    name: 'interactive-dialogue-trees-barks',
    book: 'narrativa',
    chapterId: 'dialogo-ambiente-interativo',
    diagramId: 'interactive-dialogue-trees-barks',
    domain: 'narrative',
    title: 'Interactive Dialogue Trees (Hub-and-Spoke) & Concise Barks',
    titlePt: 'Árvores de Diálogo (Hub-and-Spoke) e Barks Concisos',
    description: 'Write punchy, playable game dialogue using Hub-and-Spoke conversation graphs, tone-honest choice labels, 15-25 word spoken turn caps, and varied combat/ambient barks. Use when authoring NPC conversations, RPG choices, or ambient voice lines.',
    defaultRule: 'Structure interactive talks as **Hub-and-Spoke** graphs (optional lore questions loop cleanly back; one clear exit advances), cap spoken turns to ~15-25 words (3-8 words for combat barks), cut filler greetings, and make choice labels match spoken tone honestly.',
    checklist: [
      'Enter every conversation late and leave early: delete empty "Hello, how are you?" small-talk nodes.',
      'Use **Hub-and-Spoke** for optional lore/investigation questions (marking asked spokes visited/dimmed) with an unmistakable forward/exit choice.',
      'Cap spoken turns at **~15-25 words** (1-2 crisp sentences) and ambient/combat barks at **3-8 words**; read every line aloud for natural breath.',
      'Audit choice paraphrase labels: the button summary MUST honestly signal the tone and consequence of what the character actually says.',
      'Author 3-5 variants per frequent bark (and flag comic punchlines as *play-once* so jokes never repeat awkwardly).',
    ],
    blueprint: `Hub-and-Spoke Node:
  [Opening 12 words] -> HUB: (Optional Q1 -> back) | (Optional Q2 -> back) | [Action/Leave -> next]`,
    gotchas: [
      'LLMs naturally write 90-word literary paragraphs that overflow dialogue boxes and feel tedious to click through.',
      'Misleading paraphrase choices (clicking "Calmly disagree" and hearing the hero scream insults) infuriate players.',
      'Triggering exposition-heavy dialogue during intense combat ensures players miss both the story and the fight.',
    ],
    validation: 'Run an automated lint over dialogue JSON/CSV asserting spoken turns `<= 28 words`, combat barks `<= 10 words`, 0 dead-end hub nodes, and every frequent bark has `>= 3` variants.',
    aiEraTip: 'Directly fixes the #1 flaw of LLM-written game dialogue: bloated, robotic walls of text.',
  },
  {
    name: 'dialogue-engines-interchangeable',
    book: 'escrita',
    chapterId: 'dialogo-intercambiavel-motores',
    diagramId: 'dialogue-engines-interchangeable',
    domain: 'narrative',
    title: 'Criteria-Driven Dialogue Engines & Interruptible Bark Systems',
    titlePt: 'Motores de Diálogo por Critérios e Sistemas de Barks',
    description: 'Engineer reactive, event- and criteria-driven Dialogue Engines (Adams & Bateman) that select the most context-specific unused line while enforcing speaker exclusivity, cooldowns, TTL expiry, and clean combat interruptions. Use when building dynamic NPC chatter, reactive companions, or sports/action commentary.',
    defaultRule: 'Model dynamic barks as a **Criteria-Scoring Engine** (`event + worldFacts -> highest specificity unused line`) guarded by per-speaker exclusivity, group/line cooldowns, short queue TTL (`<= 1.5 s`), and explicit interruption priorities.',
    checklist: [
      'Map the game’s **Speech Space**: list every discrete event (`onLowHP`, `onReload`, `onEnterRain`, `onKillBoss`) and its priority tier (Story > Combat Alert > Companion Banter > Idle).',
      'Score candidate lines by **criteria specificity** (lines matching 3 facts beat generic 1-fact lines) and track `playedCount`/`lastPlayedTime` to avoid repeats.',
      'Enforce **per-speaker exclusivity** (one character never talks over themselves) and **TTL expiry** (drop queued barks older than ~1.5 s so stale alerts never play late!).',
      'Support graceful **interrupt & resume** for walk-and-talk lines ("Wait, enemies!" -> combat ends -> "As I was saying...").',
      'If stitching interchangeable audio (sports/racing commentary), record declarative/imperative/interrogative inflections in the exact same mic/session.',
    ],
    blueprint: `Criteria Rule Entry:
  { id: "BARK_RAIN_BOSS", event: "combat_start",
    when: { weather: "rain", enemyType: "boss", hpPct: "<40" }, // score = 3 (beats generic!)
    priority: 80, cooldownSec: 45, playOnce: false, ttlMs: 1200 }`,
    gotchas: [
      'Firing a queued "Watch out, grenade!" bark 6 seconds after the explosion makes AI companions sound broken.',
      'Selecting barks purely at random without specificity scoring wastes handcrafted reactive context lines.',
      'Concatenating recorded voice clips across different mic setups or vocal inflections creates robotic "Frankenstein" speech.',
    ],
    validation: 'Simulate 100 rapid mixed game events and assert: 0 overlapping lines per speaker, 0 expired stale barks (`age > ttlMs`), highest-specificity line always wins, and no line repeats within cooldown.',
    aiEraTip: 'Gives games Left 4 Dead / Hades-level reactive dialogue using tiny deterministic data tables — zero runtime LLM latency needed.',
  },
  {
    name: 'environmental-storytelling-cities',
    book: 'escrita',
    chapterId: 'mmo-storytelling-cidades',
    diagramId: 'environmental-storytelling-cities',
    domain: 'narrative',
    title: 'Environmental Storytelling & "The Tales Cities Tell"',
    titlePt: 'Narrativa Ambiental e "As Histórias que as Cidades Contam"',
    description: 'Tell rich stories purely through architecture, urban districts, landmarks, props, wear, and sightlines without exposition dumps (Dimopoulos & Heussner). Use when designing open-world neighborhoods, cities, dungeons, or visual Golden Paths.',
    defaultRule: 'Answer the 3 urban anchors (Where? When? What scale?), pick Recreation / Inspiration / Invention, give every district unmistakable landmarks, materials, and wear history, and plant physical **Breadcrumbs** (light, props, sightlines) guiding the Golden Path.',
    checklist: [
      'Lock the 3 urban anchors upfront: **Where is it? When do events happen? What is its scale?** and pick **Recreation, Inspiration, or Invention**.',
      'Establish **Urban Legibility**: 1-2 tall skyline landmarks visible across districts, distinct neighborhood material/foliage palettes, and clear avenues + transition seams.',
      'Embed micro-stories via **environmental vignettes** (abandoned tools, graffiti, weather stains, road repairs, window lights) answering "who lives here and what just happened?".',
      'Use **lighting, color contrast, and spatial sightlines** as silent physical breadcrumbs guiding players along the Golden Path without giant floating arrows.',
      'Verify every city block passes the "no-UI screenshot test": can a player tell which district they are in from 1 frame with the minimap hidden?',
    ],
    blueprint: `City Storytelling Layers:
  Macro: Skyline Landmarks + District Silhouette + Transport Spine
  Meso:  Facade Eras + Street Width + Foliage Density + Lighting Mood
  Micro: Decals, Signage, Worn Thresholds, Abandoned Props (0 words needed!)`,
    gotchas: [
      'Copy-pasting uniform city blocks with identical height, color, and wear causes instant spatial disorientation.',
      'Designing fantasy cities without basic urban logic (where do water, food, trash, and foot traffic go?) breaks subconscious believability.',
      'Hiding all world history inside text codex pages while leaving 3D rooms sterile wastes the visual medium.',
    ],
    validation: 'Hide the HUD/minimap and drop 3 testers into 4 different districts: they must orient toward the central landmark and distinguish each district’s identity/story within 5 seconds.',
    aiEraTip: 'Directly bridges procedural/measured 3D city generation with human-scale visual storytelling.',
  },
  {
    name: 'game-characters-player-mask',
    book: 'escrita',
    chapterId: 'avatar-mascara-contratos-jogo',
    diagramId: 'game-characters-player-mask',
    domain: 'narrative',
    title: 'Game Characters, Distinct Voices & The Player’s Mask Contract',
    titlePt: 'Personagens de Jogos, Voz Distinta e o Contrato da Máscara',
    description: 'Design compelling protagonists and NPCs anchored in Bateman’s Play Contracts (Avatar as Mask), Glassner’s 3-layer character tension (Mask/Flaw/Goal), distinct voice rhythms, and player-ego respect. Use when creating player characters, companions, or antagonists.',
    defaultRule: 'Declare ONE explicit **Play Contract** (Mask, Take Turns, Curated Choices, or Our World Your Story) and keep it unbroken; build every lead around a Mask vs. Hidden Flaw tension and verify NPCs support — never steal — the player’s agency.',
    checklist: [
      'Pick and document the exact **Play Contract** upfront (e.g. *Solely a Mask* silent avatar vs. *Curated Choices* hybrid vs. *Take Turns* defined hero) and never violate it in cutscenes.',
      'Define each major character in 4 lines: **Public Mask**, **Hidden Flaw/Fear**, **Concrete Goal**, and **Gameplay Role** (how they change play!).',
      'Pass the **Hidden-Name Voice Test**: cover speaker names on 10 sample lines — every cast member must remain recognizable by rhythm, vocabulary, and priorities.',
      'Protect the **Player’s Ego**: companions assist, react, and banter, but NEVER solve puzzles first or steal the decisive climax.',
      'Deepen tropes into human specifics (goals, contradictions) instead of flat stereotypes.',
    ],
    blueprint: `Character Contract Card:
  Play Contract: [Curated Choices / Defined Hero / Pure Mask]
  Mask vs. Flaw: Confident leader (mask) <-> Terrified of repeating past failure (flaw)
  Gameplay Role: Calls flanks & boosts stamina (NEVER steals boss kill or puzzle answer!)`,
    gotchas: [
      'Letting an NPC companion bark the puzzle solution 4 seconds after entering a room destroys player satisfaction.',
      'Giving players free moral choices for 8 hours and then violating the Play Contract with a forced out-of-character cutscene ruins trust.',
      'Writing every character with the same quirky quippy tone makes the whole cast blur together.',
    ],
    validation: 'Run the Hidden-Name Voice Test across 12 dialogue lines (team identifies >= 90% of speakers accurately) and audit all major beats against the declared Play Contract.',
    aiEraTip: 'Forces LLMs out of generic "snarky sidekick / chosen one" cliches into distinct, contract-respecting characters.',
  },
  {
    name: 'narrative-localization-vo-pipeline',
    book: 'escrita',
    chapterId: 'localizacao-armadilhas',
    diagramId: 'narrative-localization-vo-pipeline',
    domain: 'narrative',
    title: 'Localization-Safe Script Sheets, VO Booth Prep & String Lock',
    titlePt: 'Planilhas de Localização, Preparo de VO e String Lock',
    description: 'Eliminate catastrophic localization and voice-over bugs using structured String-ID spreadsheets/Ink/Yarn, zero string concatenation, mandatory translator context, +40% UI headroom, and vocal-cord-safe VO session scheduling (Langdell, Seifert, Despain). Use when preparing scripts, localization tables, or VO recording.',
    defaultRule: 'Store every line in structured CSV/JSON/Ink keyed by stable `StringID` + `Speaker` + `Context` + `MaxChars`, **NEVER concatenate translated fragments in code**, drive timing from localized audio length, and schedule screams/efforts at the END of VO sessions.',
    checklist: [
      'Ban string concatenation (`"Found " + adj + " " + noun`) completely — author whole sentences with ICU plural/gender parameters.',
      'Author dialogue in engine-importable formats (**CSV/JSON/Ink/Yarn**, never raw `.docx`) containing `StringID`, `Speaker`, `Listener`, `Tone/Context`, `Pronunciation`, and `MaxChars`.',
      'Enforce **String Lock** after greybox pacing tests and BEFORE paying for VO recording or translation.',
      'In VO booth scripts, specify physical distance and emotion per line, record 3 takes (ABC) for key lines, and schedule combat screams/efforts LAST to protect vocal health.',
      'Run **pseudo-localization (+40% length + accented glyphs)** in CI and execute live **in-game LQA** (never spreadsheet-only!).',
    ],
    blueprint: `Localization-Safe Row:
  { id: "Q04_GATE_01", speaker: "GUARD", listener: "PLAYER (5m)", maxChars: 64,
    context: "Opening city gate, warm relief", pron: "Rio Preto = HEE-oh PREH-toh",
    en: "Gate is open. Welcome back, {name}." }`,
    gotchas: [
      'Concatenating adjectives and nouns breaks grammatical gender, cases, and word order in Portuguese, Spanish, German, French, and Slavic languages.',
      'Translating `"Fire!"` without a context column turns a combat order into a building-fire warning.',
      'Hardcoding English subtitle/cutscene timers (`2.2 s`) cuts off German/Portuguese voice clips mid-sentence.',
    ],
    validation: 'Run an automated pseudo-localization build (+40% width + diacritics) checking 0 clipped UI strings, 0 concatenated translation keys, and 100% populated `Context` columns before String Lock.',
    aiEraTip: 'Saves indie and AI-assisted teams thousands of dollars in broken translations and wasted VO re-recordings.',
  },
  {
    name: 'cutscenes-pacing-troubleshooting',
    book: 'storytelling',
    chapterId: 'armadilhas-comuns-ficcao-interativa',
    diagramId: 'cutscenes-pacing-troubleshooting',
    domain: 'narrative',
    title: 'Cutscene Discipline, Participation Intensity & Narrative Troubleshooting',
    titlePt: 'Disciplina de Cutscenes, Intensidade de Participação e Revisão',
    description: 'Preserve Flow and player agency by avoiding climactic agency-stealing cutscenes, smoothing Participation Intensity shifts, guaranteeing painless boss retries, and revising cleanly around scope cuts (Glassner Ch. 10 & Heussner Ch. 8-9). Use when pacing drags, players hate retries, or production cuts hit story beats.',
    defaultRule: 'Play every dramatic beat you possibly can (scripted in-world events > skippable `< 90 s` cutscenes), **NEVER resolve the climax inside a passive cutscene**, keep checkpoints AFTER pre-boss dialogue (*Repeat Painlessly*), and keep load-bearing reveals portable across scope cuts.',
    checklist: [
      'Apply the **Playable-First Gate**: convert passive cutscenes into in-world scripted events or *walk-and-talk* beats whenever facial close-ups are not essential.',
      'Smooth **Participation Intensity** (Glassner): avoid jarring 100%-combat-to-0%-movie cliffs — keep light movement, look, or choice engagement during story transitions.',
      'Enforce **Repeat Painlessly**: put retry checkpoints strictly AFTER pre-boss speeches/cutscenes and make every cutscene skippable with subtitles.',
      'Protect the **Climax**: the decisive blow, escape, or moral choice MUST happen on the player’s controller — never in a passive movie.',
      'Troubleshoot late cuts by relocating critical reveals into portable camp dialogues/environmental props, trimming 20-30% excess prose on a table read, and testing every conditional flag.',
    ],
    blueprint: `Flow-Safe Pacing Check:
  [Playable Beat] -> [Gentle Valley / Walk-and-Talk (40% active)] -> [Checkpoint] -> [Playable Climax!]
  Blacklist: x Unskippable pre-boss speech  x Climactic cutscene stealing win  x Moon-logic puzzles`,
    gotchas: [
      'Forcing players to watch a 45-second speech every time they retry a tough boss makes them despise the story.',
      'Winning a hard boss fight only to watch your hero lose in the immediate cutscene creates intense player resentment.',
      'Welding an essential plot reveal to an optional or cuttable mid-game level leaves gaping continuity holes.',
    ],
    validation: 'Audit every boss/challenge retry loop (`<= 3 s` from death to retry, 0 repeated speeches), verify 100% of cutscenes are skippable, and confirm the climax is player-executed.',
    aiEraTip: 'Stops AI-designed quests from falling into classic movie-envy traps (long unskippable cutscenes and painful retry loops).',
  },
  {
    name: 'participatory-story-environments',
    book: 'storytelling',
    chapterId: 'story-environments-intensidade-participacao',
    diagramId: 'participatory-story-environments',
    domain: 'narrative',
    title: 'Adaptive Story Environments, Reputation & Emergent AI Drama',
    titlePt: 'Story Environments Adaptativos, Reputação e Drama Emergente c/ IA',
    description: 'Architect reactive Story Environments (Glassner Ch. 12-14) where goal-driven NPCs, visible reputation systems, and a living Environment-as-Character create coherent emergent stories — ideal for systemic games and safe LLM-powered NPCs. Use when designing living towns, faction reputation, or AI-driven narrative agents.',
    defaultRule: 'Give every key NPC an explicit Goal + Mood + Reputation Memory + bounded action primitives (Subclass Sandbox), treat the environment itself as an active dramatic actor, and make every reputation shift visibly alter NPC behavior and world state.',
    checklist: [
      'Give autonomous NPCs lightweight **Goals, Needs, and Mood states** so the world feels alive even when the player is not triggering a script box.',
      'Track **visible public Reputation / World Flags** (faction trust, rumor tags, recent player deeds) that directly change NPC greetings, prices, routes, and alliances.',
      'Design **Environment as Character**: shift weather, lighting, crowd density, signage, and ambient audio in response to dramatic tension or player impact.',
      'Build a **Story Director / Storylet Selector** that observes pacing valleys and triggers high-specificity dramatic beats without breaking player Flow.',
      'If integrating live LLMs for NPCs, cage them inside a **deterministic Sandbox** (read-only world facts + whitelisted state-change verbs + character guardrails — never raw unrestricted state mutation!).',
    ],
    blueprint: `Reactive Story Environment Loop:
  Player Deed -> Updates World Facts & Faction Reputation
  -> NPC Goals + Story Director pick reactive beats/barks + Environment shifts mood
  -> Player sees visible social & physical consequence in the world!`,
    gotchas: [
      'Tracking hidden numerical karma/reputation scores that never visibly change NPC behavior or world mood feels completely dead.',
      'Letting an unconstrained LLM improvise free-form lore or invent nonexistent items breaks game-world consistency immediately.',
      'Over-simulating off-screen NPCs without clear dramatic surfacing wastes CPU on stories the player never notices.',
    ],
    validation: 'Trigger 3 contrasting public player behaviors (helpful, reckless, stealthy) in a test town and verify NPC greetings, barks, available interactions, and environmental cues visibly diverge.',
    aiEraTip: 'Unites Glassner’s 2004 Story Environment theory with modern AI agents — the blueprint for believable, guardrail-safe LLM NPCs.',
  },
];

export const SKILLS_MAP = Object.fromEntries(SKILLS_DADOS.map(s => [s.name, s]));
export const SKILL_BY_CHAPTER = Object.fromEntries(
  SKILLS_DADOS.filter(s => !s.specialty).map(s => [`${s.book}:${s.chapterId}`, s])
);
export const SKILLS_BY_CHAPTER = SKILLS_DADOS.reduce((acc, s) => {
  const k = `${s.book}:${s.chapterId}`;
  (acc[k] ||= []).push(s);
  return acc;
}, {});
