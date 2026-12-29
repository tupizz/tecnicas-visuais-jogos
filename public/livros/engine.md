# Game Engine Architecture — Jason Gregory (Lead Programmer, Naughty Dog)
---


---

> 2nd Edition (CRC Press, 2015 · ISBN 978-1-4665-6006-2 · 5 parts · 16 chapters · 1,018 pages)
---

> Interactive page: https://tecnicas-visuais-jogos.vercel.app/livros/engine
---


---

# Ch. 1: Introduction & Runtime Engine Architecture

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 3-62
- **Focus:** System Overview
- **Skill:** `runtime-engine-layers` (https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#arquitetura-runtime

## Chapter summary

Frames a game engine as a soft real-time interactive simulation, maps the full layered runtime stack from hardware to gameplay, and draws a sharp line between offline content tools and the runtime engine.

## Section map & key mechanics

### 1.1-1.3 — Game teams, games and engines

Clarifies team roles (engineers, artists, designers) and defines video games as soft real-time 3D simulations where missing a frame deadline degrades fluidity without crashing.

### 1.4-1.5 — Engine differences across genres & survey

Explains why FPS (tight interiors, PVS/portals), racing (high-speed streaming, distant LOD) and open worlds demand different trade-offs, surveying Quake, Unreal, Source, Frostbite, CryENGINE, Unity and proprietary engines.

### 1.6 — Runtime engine architecture layers

Maps the canonical bottom-up stack: Target Hardware -> Drivers -> OS -> SDKs/Middleware -> Platform Independence Layer -> Core Systems (memory, containers, math) -> Resource Manager -> Rendering, Collision/Physics, Animation, HID, Audio -> Gameplay Foundation -> Game-Specific Subsystems.

### 1.7 — Tools & the Asset Conditioning Pipeline

DCC tools (Blender, Maya, Photoshop) output raw, heavy, human-friendly formats. The offline Asset Conditioning Pipeline transforms them into compact binary data ready for direct GPU/CPU consumption.

## Architecture & data flow

```text
┌──────────────────────────────────────────────────────────┐
│  Game-Specific Subsystems (rules, camera, UI, AI)        │
├──────────────────────────────────────────────────────────┤
│  Gameplay Foundation (objects, chunks, streaming, events)│
├──────────────┬──────────────┬──────────────┬─────────────┤
│  Rendering   │ Physics/Col. │  Animation   │  Audio/HID  │
├──────────────┴──────────────┴──────────────┴─────────────┤
│  Resource Manager  ·  Core Systems (Memory, Math, Jobs)  │
├──────────────────────────────────────────────────────────┤
│  Platform Layer  ·  OS / Browser  ·  Drivers / GPU       │
└──────────────────────────────────────────────────────────┘
```

## Key engineering decisions

### Raw vs. conditioned assets

Never make end-user hardware (especially phones) parse text, recompute smooth normals or decode raw RGBA images that could be conditioned offline at build time.

### Strict layer boundaries

Lower layers never depend on upper layers: pure geometry and world rules must not import the DOM or renderer, enabling headless Node tests and worker execution.

## Common pitfalls

Mixing gameplay logic into rendering code and letting expensive asset conversion happen during player startup.

---

# Ch. 2: Tools of the Trade & Profiling

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 63-96
- **Focus:** Engineering
- **Skill:** `profiling-benchmarking-discipline` (https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#ferramentas-perfil

## Chapter summary

Covers the engineering toolchain needed for production engines: version control (including large binary assets), build configurations, CPU/GPU profilers and memory leak/corruption detectors.

## Section map & key mechanics

### 2.1-2.2 — Version control and build configurations

Separates source code from heavy binary assets, reviews safe branching/merging and contrasts Debug vs. optimized Profile/Release builds (never benchmark Debug builds!).

### 2.3 — Profiling tools

Contrasts instrumented profilers (exact scope timing, overhead on tiny functions) with statistical sampling profilers (low overhead, reveals true CPU hotspots), plus GPU profilers (RenderDoc, PIX, Metal/Xcode, timer queries).

### 2.4-2.5 — Memory leak and corruption detection

Tracks unmatched allocations without `free`/`dispose`, comparative heap snapshots (opening/closing a scene N times), guard bytes and use-after-free checks.

## Architecture & data flow

```text
Reliable benchmarking discipline:
  1. Optimized production build on real target hardware
  2. Deterministic route (same camera path, seed and lighting)
  3. Paired alternating A/B runs (before vs. after)
  4. Track median, p95, CPU/GPU peaks and post-GC memory
```

## Key engineering decisions

### Sampling vs. Instrumentation

Use sampling first to uncover real hotspots without distorting execution; add instrumentation (`performance.mark`) on coarse phases like startup, streaming and render passes.

### What proves a win or regression?

A single noisy run proves nothing: alternate before/after builds on the same machine and require paired intervals that do not cross zero.

## Common pitfalls

Judging performance by average FPS (which hides p95/p99 stutters) or trusting desktop emulation to represent phone VRAM limits and tile-based GPUs.

---

# Ch. 3: Data, Memory, Pipelines & CPU Caches

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 97-164
- **Focus:** Core Optimization
- **Skill:** `cpu-cache-memory-layout` (https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#engenharia-cache

## Chapter summary

Goes down to silicon reality: numeric formats, struct alignment, L1/L2/L3 cache hierarchies, superscalar instruction pipelines and why memory layout dominates modern performance.

## Section map & key mechanics

### 3.1-3.2 — Numeric representations and memory layout

IEEE-754 float/half-float, signed/unsigned integers, big vs. little endianness, virtual memory & paging, struct padding and alignment (reordering fields shrinks structs for free; 16-byte SIMD alignment), Load-Hit-Store (LHS) hazards, text/data/BSS/stack/heap segments, and KB (10³) vs. KiB (2¹⁰).

### 3.3 — Catching and handling errors

Separates programming bugs (caught loudly via assertions during development/testing) from runtime environment failures (corrupt files, dropped networks, WebGL context loss) requiring graceful recovery.

### 3.4.1 — The parallelism paradigm shift

Single-core clock scaling stalled; modern gains come from multicore parallelism, SIMD vectorization and reducing memory bandwidth bottlenecks.

### 3.4.2 — Memory caches (I-Cache & D-Cache)

An L1 hit takes ~3-4 cycles while RAM takes 150-300 cycles. Hardware fetches 64-byte cache lines and prefetches automatically when access is linear and predictable.

### 3.4.3 — Instruction pipelining & superscalar CPUs

Unpredictable data-dependent branches cause *branch misprediction* pipeline flushes; branchless math or sorted streams eliminate pipeline stalls.

## Architecture & data flow

```text
Relative CPU memory access latency:
  Register   ~   1 cycle   ▓
  L1 Cache   ~   4 cycles  ▓▓
  L2 Cache   ~  12 cycles  ▓▓▓▓
  L3 Cache   ~  40 cycles  ▓▓▓▓▓▓▓▓
  Main RAM   ~ 250 cycles  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
```

## Key engineering decisions

### Vertex attribute packing

Replacing `Float32` with normalized `Int16`, `Int8` normals and `Float16` UVs shrinks vertices from ~48-64 B to ~24-28 B, halving GPU memory bandwidth and doubling vertex cache utilization.

### Assertions vs. fallbacks

Fail loud in tests when data formats or shader anchors drift; ship clean fallbacks at runtime (e.g. keep plain shells if a chunk download fails).

## Common pitfalls

Assuming fewer ALU instructions always run faster: recomputing a cheap value often beats suffering a single RAM cache miss to load it.

---

# Ch. 4: 3D Math, Bounding Volumes & SIMD

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 165-228
- **Focus:** Math
- **Skill:** `3d-math-quaternions-frusta` (https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#matematica-3d

## Chapter summary

Unifies practical 3D math for games: coordinate spaces, dot/cross products, transformation and normal matrices, quaternions and SQT, bounding volumes (AABB, OBB, spheres, frusta), SIMD intrinsics and deterministic PRNGs.

## Section map & key mechanics

### 4.1-4.2 — Points, vectors and coordinate systems

Points vs. vectors, dot product (angles, projections, lighting), cross product (surface normals), linear interpolation (`lerp`) and left-handed vs. right-handed systems.

### 4.3 — Matrices and coordinate spaces

Homogeneous 4x4 matrices (`w=1` points vs. `w=0` directions), Model -> World -> View -> Clip transforms, fast orthonormal inverses (`M^T`), Gram-Schmidt re-orthogonalization, transforming normals via the **inverse transpose `(M^-1)^T`** (critical under non-uniform scale!) and row-major vs. column-major storage.

### 4.4-4.5 — Quaternions, Euler, SQT & Dual Quaternions

Why Euler pitch/yaw/roll suffers *gimbal lock*, unit quaternions for 4-float rotations (`v' = q·v·q^-1`), shortest-arc hemisphere check (`if dot(q1,q2) < 0` negate one!) before `SLERP`/`NLERP`, Dual Quaternions for rigid transforms, and compact **SQT** (Scale + Quaternion + Translation) animation transforms.

### 4.6 — Useful geometric primitives

Rays/segments (Moller-Trumbore ray-triangle), planes (`n·p + d = 0`), bounding spheres, AABBs (fast overlap), OBBs (tighter under rotation) and frusta (6 planes extracted directly via Gribb-Hartmann from View-Projection for culling).

### 4.7-4.8 — SIMD math and pseudo-random number generators

SSE/NEON processing 4 floats per instruction; fast deterministic PRNGs (LCG, Mersenne Twister, Xorshift) keyed by stable seeds.

## Architecture & data flow

```text
3D space pipeline:
  Local (Model) ─[M]─> World ─[V]─> View ─[P]─> Clip ─[÷w]─> NDC ─> Screen
  Extract 6 Frustum planes directly from P×V for fast visibility culling.
```

## Key engineering decisions

### SLERP vs. NLERP

SLERP keeps constant angular speed (ideal for cameras); NLERP is much cheaper, commutative and indistinguishable over short animation steps.

### Sphere vs. AABB vs. OBB for culling

Spheres are rotation-invariant and cost 6 dot products against the frustum (great broad filter); AABBs fit buildings and city blocks much tighter.

## Common pitfalls

Transforming normals with a non-uniformly scaled model matrix (skews lighting) or sharing one global PRNG stream across subsystems (adding one rock reshuffles every tree).

---

# Ch. 5: Start-Up, Memory Allocators & Containers

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 231-296
- **Focus:** Core Optimization
- **Skill:** `custom-memory-allocators` (https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistemas-memoria

## Chapter summary

Shows how commercial engines eliminate allocation stalls and memory fragmentation using specialized allocators (Stack, Pool, Single-Frame, Double-Buffered), cache-friendly containers and hashed integer IDs instead of strings.

## Section map & key mechanics

### 5.1 — Deterministic start-up and shut-down

Never rely on implicit static initialization order; start subsystems explicitly in dependency order and tear them down in exact reverse order.

### 5.2.1 — High-performance custom allocators

Golden rule: never hit the general heap inside the frame loop. Use **Stack Allocators** (push level data, pop all at once), **Double-Ended Stacks**, **Pool Allocators** (fixed blocks `O(1)`), **Single-Frame Allocators** (reset pointer to zero every frame — zero `free`!) and **Double-Buffered Allocators** (data lives across frame N and N+1).

### 5.2.2 — Memory fragmentation & incremental defragmentation

Even with 100 MB free in total, tiny holes block a 10 MB contiguous request. Fight fragmentation with pools, lifetime grouping and **incremental relocation/compaction** (move a few live blocks per frame and update handles).

### 5.3 — Containers and real-world complexity

Big-O alone misleads: contiguous arrays crush linked lists in cache; open-addressing hash tables avoid pointer chasing; pre-reserve capacity to avoid silent vector reallocations.

### 5.4-5.5 — Strings, Hashed String IDs (SIDs) & config

Dynamic strings compare slowly and fragment heaps. Use **String Interning** and **Hashed String IDs** (CRC32 / FNV-1a 32/64-bit integers) at runtime, UTF-8 vs. UTF-16 localization tables for UI text, and layered config/CVar overrides.

## Architecture & data flow

```text
Allocators matched to lifetime:
  [ Permanent (LSR) ] ──> Allocated once at startup
  [ Level / Sector  ] ──> Stack / Pool + incremental compaction
  [ Per-Frame Temp  ] ──> Single-Frame Scratch Buffer (reset to 0 in O(1))
```

## Key engineering decisions

### Single-Frame scratch buffers in JS/WebGL

Preallocate reusable TypedArrays (for frustum lists, sorting, decompression) and reset `length = 0` each frame — eliminates hundreds of MB of GC churn.

### String keys in hot loops

Replacing string keys like `"12 -5"` in a `Map` with a packed integer `((ix & 0xffff) << 16) | (iy & 0xffff)` eliminates thousands of short-lived allocations per second.

## Common pitfalls

Letting fragmented GPU mega-buffers retain 40%+ dead vertices after meshes leave until incremental compaction repacks live ranges.

---

# Ch. 6: File System & Resource Manager

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 297-338
- **Focus:** Loading & Streaming
- **Skill:** `resource-manager-asset-pipeline` (https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#recursos-streaming

## Chapter summary

Details how to organize, condition, identify, asynchronously stream, cache and deterministically release every asset in a game (meshes, textures, audio and world chunks).

## Section map & key mechanics

### 6.1 — File system & Asynchronous File I/O

Virtual vs. physical paths, contiguous archive packing (fewer seeks/HTTP round-trips) and **prioritized asynchronous I/O with cancellation** so the main thread never blocks waiting on disk or network.

### 6.2.1 — Offline resource management & tool chain

Asset Conditioning Pipeline, dependency tracking (rebuilding only affected outputs), platform-native texture compression (ASTC/BC7/ETC2) and content hashes for cache validation.

### 6.2.2 — Runtime Resource Manager

**Resource GUIDs** (stable unique IDs), **Resource Registry** (ensures each asset lives in RAM/VRAM only once), **reference counting** for deterministic lifetime and eviction, **priority streaming** and **post-load initialization** (pointer/handle fix-up and sliced GPU upload).

## Architecture & data flow

```text
Resource Pipeline:
  Offline (Build):  Source (WebP/JSON/OBJ) ─> Condition (ASTC / Binary / Hash) ─> Bundle
  Runtime (Game):   Async Fetch (priority) ─> Worker Decode ─> Registry (1x) ─> Sliced GPU Upload ─> Dispose (ref=0)
```

## Key engineering decisions

### One monolith or per-sector files?

Ship a tiny initial core (LSR + coarse horizon) for fast first paint; stream small per-sector files (~10-50 KB) on demand as the camera moves.

### When to evict resident resources?

Enforce a hard VRAM ceiling (distance-based LRU with hysteresis so borders do not thrash), freeing both GPU objects (`dispose()`) and CPU backing stores (`ArrayBuffer.transfer(0)`).

## Common pitfalls

Loading duplicate copies for lack of a registry, holding CPU TypedArrays alive after GPU upload, or forgetting to cancel in-flight fetches when the camera leaves a zone.

---

# Ch. 7: Game Loop, Time & Multiprocessor Job Systems

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 339-380
- **Focus:** Parallelism & Pacing
- **Skill:** `job-system-multicore-loop` (https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#loop-multiprocessamento

## Chapter summary

Deep-dives into abstract timelines (real time, game time, pausable local clocks), high-resolution timers and multicore architectures — culminating in modern Job Systems.

## Section map & key mechanics

### 7.1-7.3 — Rendering loop & Game Loop styles

Engine-driven loops vs. platform callback loops (browser `requestAnimationFrame`) and window message pumps.

### 7.4-7.5 — Abstract timelines & measuring time

Separates **real time** (UI, fades, streaming) from **game time** (pausable, slow-motion, construction timeline) and **local timelines**; uses monotonic high-res timers (`performance.now()`), breakpoint clamping and clean rate-to-speed conversion.

### 7.6.1-7.6.4 — From Fork/Join & One-Thread-per-Subsystem to real scaling

Explains why dedicating one thread per subsystem leaves fast threads idle waiting on the slowest bottleneck.

### 7.6.5-7.6.6 — Job Systems & asynchronous design

Splits work into small independent **jobs** drained by a fixed worker pool (1 per free core) with work-stealing queues, atomic counters/DAG dependencies and 64-byte padding to avoid **false sharing** between cores; pairs on the Web with zero-copy `Transferable` `ArrayBuffer`s.

### 7.7 — Networked multiplayer loops

Overview of client-server vs. peer-to-peer synchronization (Quake II case study).

## Architecture & data flow

```text
Scaling parallelism:
  Weak: [Thread A: 14ms] [Thread B: 3ms (idle)] [Thread C: 2ms (idle)]
  Strong (Job System):
        Job Queue: [Chunk1][Chunk2][MeshA][Leaves][Decode]
        Worker 1:  [Chunk1][Leaves]
        Worker 2:  [Chunk2][Decode]   <── automatic load balance
```

## Key engineering decisions

### How many workers on mobile vs. desktop?

On mobile (especially iOS WebKit), spawning 4 workers that each clone the whole map blows up peak RAM. Run **1 lean worker** handling 1 chunk/job at a time with zero-copy transfers.

### Multiple abstract timelines

Keep UI, camera damping and streaming on real time while letting gameplay or construction playback pause and scrub freely.

## Common pitfalls

Structured-cloning giant JS object graphs across workers (RAM spikes + serialization pauses) instead of transferring flat `TypedArray`s, or accepting stale job replies after a seed/scene change.

---

# Ch. 8: Human Interface Devices (HID)

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 381-410
- **Focus:** Interaction
- **Skill:** `hid-input-contexts-gestures` (https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#entrada-hid

## Chapter summary

Explains how to abstract keyboards, mice, touchscreens and gamepads into logical actions with dead zones, smoothing, gesture/sequence detection and input contexts.

## Section map & key mechanics

### 8.1-8.4 — Device kinds, polling vs. events & outputs

Digital buttons, analog axes, pointers/touch and haptic feedback.

### 8.5 — Game engine HID architecture

**Scaled radial dead zones** (beating naive axial dead zones on analog sticks and eliminating micro-jitter on touch taps), framerate-independent exponential smoothing (`1 - exp(-k*dt)`), edge detection (`down`/`wasDown`/`wentDown`/`wentUp`), **chords and sequences**, **physical-to-logical action mapping** and **input context stacks** (menu vs. walking vs. inspection).

### 8.6 — HID in practice

Selectively disabling input during transitions, framerate-independent look sensitivity and honoring `prefers-reduced-motion`.

## Architecture & data flow

```text
Hardware (Keyboard / Mouse / Touch / Gamepad)
   ─> Normalization & Dead Zone (e.g. drag > 8px != tap)
   ─> Active Context (Walk / Orbit / Inspect)
   ─> Logical Action (Move, Look, Pick, Back)
```

## Key engineering decisions

### Tap vs. drag on touchscreens

Combine a distance threshold (<= 8 px) and duration cap (<= 600 ms) to separate selection taps from camera drags, clearing state on `pointercancel`.

### Input contexts

Scope key/gesture bindings to the active mode so `Escape`, arrows or taps never trigger conflicting actions across layers.

## Common pitfalls

Hardcoding raw key codes inside camera/character logic, or dropping brief button presses that occur between two fixed physics steps.

---

# Ch. 9: Debugging, Profiling & Memory Stats

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 411-440
- **Focus:** Observability
- **Skill:** `in-game-debug-telemetry` (https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#depuracao-profiling

## Chapter summary

Covers the built-in diagnostic tools serious engines ship internally: debug drawing (boxes, rays, vectors), free debug cameras, deterministic captures, hierarchical in-game profiling and per-subsystem memory budgets.

## Section map & key mechanics

### 9.1-9.2 — Channeled logging & Debug Drawing API

Filterable log channels and lightweight debug drawing (lines, spheres, AABBs, frusta, normals, rays) to visually audit culling, collision and LOD.

### 9.3-9.7 — Debug menus, console, free camera & captures

Runtime toggles per effect (`?off=mirror,shadow`), detached debug camera to inspect culling from outside, frozen clock/wind for pixel-exact comparisons and automated screenshots.

### 9.8 — In-Game Profiling

Live hierarchical frame timings on screen (CPU per subsystem, GPU timer queries, p95, draw calls, triangles) — indispensable on real phones where DevTools cannot easily attach.

### 9.9 — In-Game Memory Stats & Leak Detection

Explicit memory budgets per bucket (Textures, Geometry, Render Targets, Shadow Maps, JS Heap) displayed live to verify flat memory over long walks.

## Architecture & data flow

```text
In-Game Telemetry HUD (?perf=1):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triangles | Passes
  VRAM buckets: [Textures] [Geometry] [Targets] [Shadows] [Streaming]
  JS Heap + Active / Freed Streaming Slots
```

## Key engineering decisions

### On-device telemetry for real phones

Desktop emulators hide tile-based GPU costs and iOS jetsam kills. An optional lightweight `?perf=1` HUD exposes real behavior on physical devices.

### Visual diagnostic modes

Clay/grey modes (`?grey`), mask views, culling boxes and paired side-by-side captures replace guesswork with visual proof.

## Common pitfalls

Leaving debug instrumentation allocating strings even when disabled, or trusting measurements taken only on a fast workstation.

---

# Ch. 10: The Rendering Engine

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 443-542
- **Focus:** Graphics & Performance
- **Skill:** `rendering-pipeline-culling-pbr` (https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#motor-renderizacao

## Chapter summary

The centerpiece graphics chapter: depth-buffered rasterization, hardware texture compression, GPU pipeline (Early-Z, shaders, AA), application stage (frustum/occlusion culling, PVS, portals, state sorting, batching, instancing, LOD), PBR/IBL/HDR/GI/Deferred and post-processing.

## Section map & key mechanics

### 10.1 — Foundations of depth-buffered rasterization

Indexed meshes, CCW winding, post-transform vertex cache optimization, **hardware-compressed texture formats** (BC1-BC7, ETC2, ASTC 4x4-8x8 — 4x less VRAM & bandwidth!), mipmap chains (+33% memory), anisotropic filtering, Cook-Torrance PBR basics and **Z-buffer precision** (float **Reversed-Z** `near=1, far=0` eliminates distant z-fighting).

### 10.2.1-10.2.7 — GPU pipeline, programmable shaders & antialiasing

Vertex Shader -> Rasterizer -> **Early-Z / Hi-Z** (rejects hidden fragments before pixel shading — disabled by excessive `discard`/alpha-test!) -> Fragment Shader -> ROP/Blending. Covers shader compilation/warm-up and AA (FSAA, MSAA, FXAA, MLAA, **TAA** with jitter + velocity + neighborhood clamping).

### 10.2.8 — The Application Stage (performance centerpiece)

**Frustum Culling**, **Occlusion Culling** (PVS, Portals, Antiportals/Occlusion Volumes, Horizon), **State Sorting** (minimize shader/texture switches), **Batching / Multi-Draw / Instancing**, **front-to-back opaque sorting** (maximizes Early-Z) and back-to-front transparents, **Scene Graphs**, **Quadtrees/Octrees** and **LOD/HLOD**.

### 10.3 — Advanced lighting & Global Illumination

**IBL** (diffuse irradiance, roughness-prefiltered specular cubemaps + BRDF LUT), **HDR** linear lighting (> 1.0), **GI** (baked lightmaps vs. real-time), **Deferred Rendering** (G-Buffer) vs. **Forward+ / Clustered Forward** and **PBR** (GGX normal distribution, Smith geometry, Schlick Fresnel, energy conservation).

### 10.4 — Visual effects, shadows & post-processing

Particles, decals, sky/haze/water, **Cascaded Shadow Maps** (with texel snapping to stop shadow swimming, PCF/PCSS), gamma correction (compute in linear space, encode sRGB once on output) and full-screen post passes (bloom, ACES filmic tone mapping, SSAO/GTAO, DOF).

## Architecture & data flow

```text
Application Stage (CPU)                    GPU Pipeline
  Spatial Partition ─> Frustum Culling     Vertex Shader (compact 27B)
       ─> Occlusion Culling (walls)             ─> Clipping / Raster
       ─> LOD + State/Front-to-Back Sort        ─> Early-Z (near opaque first!)
       ─> Multi-Draw / Instancing               ─> Fragment (PBR/IBL/Shadows)
       ─> GPU Command List                      ─> HDR Post (TAA, Bloom, ACES)
```

## Key engineering decisions

### Forward vs. Deferred on mobile/WebGL

Tile-based mobile GPUs (Apple/Mali) penalize fat G-Buffers in Deferred; lean Forward with 1 sun + cascades + IBL + baked AO + TAA delivers crisp visuals at far lower bandwidth.

### GPU texture compression (ASTC/BC7)

JPEG/PNG/WebP shrink downloads only; on the GPU they expand to RGBA8 (4 B/px). Block formats like ASTC 4x4 (1 B/px) save 75% of VRAM and live texture fetch bandwidth.

### Opaque submission order

Sorting opaques front-to-back lets hardware Early-Z/HSR skip expensive fragment shaders on everything hidden behind the first row of walls.

## Common pitfalls

Submitting 80-90% hidden street geometry without occlusion culling, creating 1 mesh per streamed chunk without batching, overusing `discard` on mobile foliage (breaks TBDR HSR) and stacking unnecessary `HalfFloat` targets on Retina displays.

---

# Ch. 11: Animation Systems

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 543-646
- **Focus:** Motion
- **Skill:** `skeletal-animation-blending` (https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-animacao

## Chapter summary

Covers articulated character and object animation: hierarchical skeletons, SQT poses, clips, GPU matrix-palette skinning, linear/additive/partial blending, IK, curve compression and Action State Machines (ASM).

## Section map & key mechanics

### 11.1-11.4 — Animation kinds, skeletons, poses & clips

Rigid-body animation, morph targets, skeletal hierarchies, local vs. model space, SQT poses and looping clips with meta-channels (footstep sound triggers).

### 11.5 — Skinning & matrix palette generation

Precomputed inverse bind-pose (`B_j^-1`) times current model pose (`M_j`) yields skinning matrix `K_j = M_j · B_j^-1`; weighted vertex blending across up to 4 joints in the Vertex Shader (Linear Blend Skinning or **Dual Quaternion Skinning** to prevent candy-wrapper twist collapse).

### 11.6-11.7 — Blending & post-processing

Smooth cross-fades, 1D/2D Blend Spaces (speed x direction), partial-skeleton masked layers (upper vs. lower body), **additive blending** (`D = S · R^-1`), 2-bone analytic IK / FABRIK foot locking for uneven terrain and ragdoll physics handoff.

### 11.8-11.12 — Compression, parallel pipelines & Action State Machines

**Smallest-three quaternion quantization** (packs a 128-bit quaternion into 48 bits!), channel omission, curve keyframe reduction, parallel job pose evaluation and Action State Machines (ASM) with hysteresis and meta-channel triggers.

## Architecture & data flow

```text
Compressed Clips ─> Blend Tree / ASM ─> Local Pose (SQT)
  ─> Global Pose + IK ─> Matrix Palette ─> Vertex Shader Skinning
```

## Key engineering decisions

### Vertex animation vs. skeletal skinning

For wind-blown foliage, water, banners or swimming fish, procedural Vertex Shader deformation (with vertex weights) is orders of magnitude cheaper than full skeletons.

### Transition hysteresis

Use slightly different enter/exit thresholds (e.g. start running at 3.2 m/s, drop to walk at 2.8 m/s) to stop jitter at the boundary.

## Common pitfalls

Evaluating full 60 Hz skeletal poses on off-screen or distant characters (use distance-based animation LOD or pose throttling).

---

# Ch. 12: Collision & Rigid Body Dynamics

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 647-742
- **Focus:** Physics & Space
- **Skill:** `collision-broadphase-physics` (https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#colisao-fisica

## Chapter summary

Explains how to build or integrate fast collision detection (Broadphase -> Midphase -> Narrowphase, analytical primitives, SAT/GJK, raycasts/sweeps) and stable rigid-body dynamics (integrators, impulses and constraints).

## Section map & key mechanics

### 12.1-12.2 — Do you want physics & middleware survey

Evaluates whether you need full dynamics or dedicated geometric/kinematic collision (far cheaper and more predictable for walking and cameras), surveying Bullet, PhysX, Havok and ODE.

### 12.3.1-12.3.5 — Collision primitives & analytical narrowphase

Spheres, capsules (gold standard for walking characters!), AABBs, OBBs, k-DOPs, convex hulls and triangle meshes; Minkowski difference + exact tests via Separating Axis Theorem (**SAT**) and **GJK + EPA** (for penetration depth and contact normal).

### 12.3.6 — Performance optimizations (Broadphase & Coherence)

Cuts `O(n²)` to near `O(n)` using **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grids**, **Dynamic BVH**, **temporal coherence** and **sleeping islands** for resting bodies.

### 12.3.7-12.3.8 — Collision queries & filtering

**Raycasts**, **shape casts / Continuous Collision Detection (CCD)** (preventing bullet tunneling or camera wall clipping) and 32-bit `categoryBits & maskBits` filtering.

### 12.4-12.6 — Rigid body dynamics & integration

Explicit vs. semi-implicit integrators (**Symplectic Euler** / **Velocity Verlet**), fixed timesteps, impulse contact resolution + **Baumgarte stabilization**, friction cones, Sequential Impulse / PGS constraint solvers and ragdoll syncing.

## Architecture & data flow

```text
Collision / Picking Pipeline:
  1. Broadphase (2D Grid / SAP / BVH)   ──> rejects 99% of candidates
  2. Layer & Mask (bitmask filter)      ──> skips foliage, fog, triggers
  3. Midphase (local triangle BVH)      ──> isolates a few triangles
  4. Narrowphase (Capsule / SAT / Ray)  ──> exact hit point & normal
```

## Key engineering decisions

### Kinematic collision vs. full rigid-body engine

For walking exploration, camera clipping and touch picking, dedicated geometric collision (capsule vs. ground height + walls + grid broadphase) is far leaner and more controllable.

### Click/touch raycasting in large worlds

Never traverse the whole scene graph testing every mesh; step a 2D DDA through the sector grid and test only the 2-5 intersected cells.

## Common pitfalls

Using high-detail visual meshes as collision geometry (slow and snags players on tiny ledges), or stepping physics with variable `dt` (tunneling through walls on lag spikes).

---

# Ch. 13: Audio Technology & Architecture

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 743-844
- **Focus:** Audio
- **Skill:** `3d-audio-dsp-mixer` (https://tecnicas-visuais-jogos.vercel.app/skills/3d-audio-dsp-mixer/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-audio

## Chapter summary

Added in the 2nd edition: covers sound physics and perception (decibels, binaural cues), signal math/DSP (convolution, filters, Fourier), 3D sound rendering (attenuation, pan, reverb, Doppler) and bus-based audio engine architecture.

## Section map & key mechanics

### 13.1-13.3 — Sound physics, signal math & digital audio

Frequency, logarithmic loudness (dB), PCM sampling (Nyquist theorem), compression (OGG/AAC/Opus) and LTI systems/filters.

### 13.4 — Rendering audio in 3D

Distance attenuation curves, stereo panning / HRTF, wall occlusion and obstruction, reverb zones (indoors vs. open street) and Doppler shift.

### 13.5-13.6 — Audio engine architecture & game features

Virtual vs. physical voices (polyphony limits + voice stealing: quietest/oldest/farthest), **Voice Bus -> Submix Buses (SFX, Ambience, Dialog, Music) -> Master Mixer** with limiter, streaming long tracks vs. RAM-resident short clips, sidechain ducking and interactive music (**vertical remixing** & **horizontal re-sequencing**).

## Architecture & data flow

```text
3D Sources (footsteps, doors, street) ─> Priority / Polyphony
  ─> Submix Buses (Steps / Ambience / UI) + Filters/Reverb
  ─> Master Mixer (Limiter) ─> WebAudio / Hardware Output
```

## Key engineering decisions

### RAM-resident clips vs. streaming

Keep short footsteps, clicks and doors decoded in RAM for zero latency; stream long ambiences/music or use light procedural synthesis.

### Subtle variation without asset bloat

Tiny pitch (±3-5%) and gain variation paired with floor-material selection (asphalt, tile, wood, grass) kills mechanical "machine-gun" repetition.

## Common pitfalls

Firing dozens of identical voices in the same millisecond (clipping/distortion) or forgetting user-gesture audio unlock policies on browsers and iOS.

---

# Ch. 14: Anatomy of a Game World & Data-Driven Engines

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** IV · Gameplay
- **Pages:** pp. 847-868
- **Focus:** World Architecture
- **Skill:** `world-chunks-data-driven` (https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#anatomia-mundo

## Chapter summary

Bridges low-level engine tech and the living world: classifies static and dynamic elements, introduces spatial **World Chunks** and establishes data-driven engine design.

## Section map & key mechanics

### 14.1 — Anatomy of a game world & World Chunks

Separates static background geometry, props, dynamic actors, triggers and navigation data; shows how worlds larger than RAM split into self-contained spatial **chunks**.

### 14.2 — Tool-side vs. runtime object models

Authoring tools need rich, editable, human-readable schemas; runtime needs flat, compact, cache-friendly memory layouts — never force both sides to share one structure!

### 14.3-14.4 — Data-driven engines & the world editor

Moving rules, catalogs, placement and tuning into versioned data lets teams iterate quickly and scale content without rewriting engine code.

## Architecture & data flow

```text
Authoring / Measured Data (readable, rich, versioned)
              │
   Asset Conditioning / Build
              ▼
Runtime World Chunks (binary, compact, self-contained, streaming-ready)
```

## Key engineering decisions

### Seamless chunk boundaries

Seed every lot or prop from its stable spatial identity (never its array order) and include a narrow neighbor context strip so chunks generate identically regardless of load order.

### Unified schema for measured and inferred data

Flagging provenance (`measured` vs. `inferred`) inside one shared chunk format lets regions upgrade progressively without touching renderer code.

## Common pitfalls

Keeping heavy authoring/generation metadata pinned in RAM during exploration (e.g. closures capturing entire city plans after meshes are built).

---

# Ch. 15: World Streaming, Handles, Batched Updates & Events

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** IV · Gameplay
- **Pages:** pp. 869-978
- **Focus:** Scale & Streaming
- **Skill:** `world-streaming-handles-updates` (https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#gameplay-chunks

## Chapter summary

The production playbook for huge worlds: compares runtime object models, binary chunk formats, seamless **Game World Streaming**, safe **Handles**, parallelizable **Batched Updates**, messaging and scripting.

## Section map & key mechanics

### 15.2 — Object-Centric vs. Property-Centric architectures

Object-Centric groups fields per object (intuitive, poor cache); Property-Centric stores each property in contiguous per-type arrays (foundation of ECS and Data-Oriented Design).

### 15.3 — World Chunk data formats

Compares **Binary Object Images** (direct memory image, near-instant load with minimal fix-up), serialized descriptions and **Spawners with Type Schemas** (compact data spawning known types).

### 15.4 — Loading & Streaming Game Worlds

Progression from simple level loads -> **Air Locks** (corridors/doors masking loads) -> seamless **Game World Streaming** (**LSR — Load-and-Stay-Resident** core always in RAM + zones streamed in/out by distance, velocity and look direction, with flat memory on return visits).

### 15.5 — Object references: Pointers vs. Handles

In streamed worlds, objects unload and reload at new addresses. **Handles** (table index + generation/salt counter) resolve in `O(1)` and safely detect unloaded targets instead of pointing at the wrong lot!

### 15.6 — Updating in real time: Batched Updates & parallelism

Shows why naive `for (obj) obj.update()` breaks cache and interdependencies; solves it with **phased batched subsystem updates** (Physics -> Animation -> Culling -> Render) built for multicore execution.

### 15.7-15.9 — Events, Scripting & high-level game flow

Event encapsulation, queued vs. immediate dispatch, scripting architectures (embedded VM, hot reload) and save/load flow.

## Architecture & data flow

```text
Seamless World Streaming:
  [LSR Layer: coarse horizon + main roads + catalog] (always resident)
  [Near Ring <=150m: full geometry & fine detail]    (streamed + fade)
  [Mid Ring  <=700m: simplified roof boxes]          (light, ~40 tris/lot)
  [Far Ring   >700m: HLOD super-blocks]              (minimal VRAM)

  Safe Handle = (tableIndex : 16 bits) | (generation : 16 bits)
```

## Key engineering decisions

### Why use Handles in streamed worlds?

When a square unloads and another reuses its array slot, raw indices point to the wrong house on tap. A generation-tagged handle catches stale references instantly.

### Predictive streaming priority

Project camera velocity a few seconds ahead and weight chunks in the look direction (`dot(dir, look)`), adding hysteresis on eviction (load at 150 m, drop at 175 m).

### Phased batched updates

Running updates per domain (`roads.update`, `pages.gather`, `cars.update`, `plants.show`) fits cleanly inside a frame budget and avoids circular object dependencies.

## Common pitfalls

Uploading an entire chunk to the GPU in one frame (visible hitch), forgetting generation checks after unload, or letting VRAM climb on every new street visited due to asymmetric cleanup.

---

# Ch. 16: Additional Systems & Gameplay Layers

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** V · Conclusion
- **Pages:** pp. 981-986
- **Focus:** System Overview
- **Skill:** `camera-feel-multiplayer-loop` (https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#alem-do-motor

## Chapter summary

Closes the book by linking low-level engine engineering back to perceived player experience — cameras, movement mechanics, AI, video and networking — emphasizing that architecture exists to serve fluidity and feel.

## Section map & key mechanics

### 16.1 — Additional engine subsystems

Real-time movie playback and multiplayer networking architecture (**Client-Side Prediction**, **Server Reconciliation**, **Entity Interpolation**, lag compensation and delta-compressed snapshot bitpacking).

### 16.2 — Gameplay systems: Mechanics & Cameras

Camera control is one of the most delicate subsystems: spring-damper follow smoothing, collision avoidance (sphere/whisker shape casts), mode transitions (aerial <-> street <-> inspect) and smart framing around UI overlays.

## Architecture & data flow

```text
Perceived player experience:
  Camera stability + Immediate input response
  + Even frame pacing + Invisible LOD and streaming transitions
```

## Key engineering decisions

### Dedicated camera controller

Isolating camera modes (aerial orbit, first-person walk, eased flights, UI framing lift) keeps transitions smooth and prevents modes from clobbering each other.

## Common pitfalls

Treating the camera as an afterthought: even at locked 60 FPS, a camera without proper damping, LOD hysteresis or wall collision makes the whole game feel rough.
