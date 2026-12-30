# Ch. 9: Debugging, Profiling & Memory Stats

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 411-440
- **Focus:** Observability
- **Skill:** `in-game-debug-telemetry` (https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=901 (15:01–16:52, 1m 51s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#depuracao-profiling

## Chapter summary

Covers the built-in diagnostic tools serious engines ship internally: channeled logging and crash dumps, Debug Drawing API, detached debug camera with freeze/single-step, RAII hierarchical profiling and per-subsystem memory buckets.

## Section map & key mechanics

### 9.1 — Channeled logging, verbosity & Crash Reports

Bitmask-filterable channels (Physics, Streaming, Audio, AI) plus verbosity levels to keep output readable, mirrored to disk/TTY, alongside automatic **crash dumps / minidumps** capturing stack and world state.

### 9.2 — Debug Drawing API

Ephemeral primitives with optional lifetime and `depthTest = false` toggle (see through walls!): lines, spheres, capsules, AABBs, frustum cones, coordinate axes, normals and 3D text — vital to visually audit culling, collision and LOD.

### 9.3-9.7 — Debug menus, Console, Free Camera, Single-Step & Captures

Runtime toggles per effect (`?off=mirror,shadow`), **detached free debug camera** (fly outside the main frustum to verify off-screen culling really works!), **pause + single-frame step**, test cheats and deterministic screenshot/movie capture.

### 9.8 — In-Game Hierarchical Profiling

Automatic RAII scope timers (`PROFILE_SCOPE`), live on-screen frame breakdown (CPU per subsystem, GPU timer queries, p95, draw calls, triangles) and CSV/Excel export — indispensable on real phones without DevTools attached.

### 9.9 — In-Game Memory Stats & High-Water Marks

Tagged allocation buckets (Textures, Geometry, Render Targets, Shadow Maps, JS Heap) with live **high-water marks** to prove flat memory across long walks.

## Architecture & workflow

```text
In-Game Telemetry HUD (?perf=1 · zero cost when off):
  FPS / p95 ms | CPU ms / GPU ms | Calls / Triangles | Passes
  VRAM buckets: [Textures] [Geometry] [Targets] [Shadows] [Streaming]
  JS Heap + Active Slots / High-Water Mark + Debug Draw (?debug=bounds)
```

## Key production decisions

### Zero cost when disabled

Gate with `if (debugEnabled)` BEFORE formatting strings or allocating debug arrays — keeps production completely free of GC noise.

### Detached debug camera & visual modes

Separating the debug camera from the culling camera and offering clay/grey modes (`?grey`), overdraw heatmaps and LOD wireframes replaces guesswork with proof.

### Throttled HUD updates

Refresh telemetry DOM/text overlays at ~4 Hz (not 60 Hz) so the overlay itself does not trigger layout thrash or skew timings.

## Common pitfalls

Formatting debug log strings even when logging is disabled, refreshing DOM overlays every frame or trusting measurements taken only on a fast workstation.
