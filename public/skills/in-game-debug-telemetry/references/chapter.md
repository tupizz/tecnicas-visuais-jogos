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
