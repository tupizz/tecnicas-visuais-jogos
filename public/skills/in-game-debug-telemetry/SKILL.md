---
name: in-game-debug-telemetry
description: "Build zero-overhead-when-off internal observability: live on-device telemetry HUD (`?perf=1`), per-category VRAM/heap buckets, wireframe Debug Draw channels, detached debug camera, and deterministic capture modes. Use to diagnose real mobile hardware and give multimodal LLMs eyes into rendering internals."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 9: Debugging, Profiling & Memory Stats"
  source_pages: "pp. 411-440"
  domain: "loops"
  part: "II · Low-Level Engine Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md"
---

# In-Game Telemetry HUD, Memory Buckets & Debug Draw

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 9 (pp. 411-440).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Ship an opt-in `?perf=1` HUD and `?debug=bounds|chunks|overdraw` wireframe channels that cost 0 bytes/ms when off, exposing p95 ms, draw calls, triangles, active streaming slots, and memory buckets directly on physical devices.

## Workflow checklist

Progress:
- [ ] Step 1: Add a lightweight opt-in HUD (`?perf=1`) displaying FPS, p95 ms, CPU/GPU pass times, draw calls, triangles, and streaming slot counts.
- [ ] Step 2: Track memory explicitly by bucket (Textures, Geometry, Render Targets, Shadows, JS Heap) so leaks are caught on physical phones.
- [ ] Step 3: Implement a Debug Draw API (wireframe AABBs, frustum cones, collision capsules, chunk rings) with depth-test toggle and zero allocations when disabled.
- [ ] Step 4: Add diagnostic toggles: detached free debug camera (inspect frustum culling from outside), clay/grey shading mode, and frozen clock/wind for pixel diffs.
- [ ] Step 5: Expose a structured `window.__perfSnapshot()` JSON hook so automated scripts and AI agents can read exact metrics headlessly.

## Structural blueprint

```text
// Machine + Human readable telemetry snapshot:
{ fps: 60, p95Ms: 11.4, drawCalls: 64, triangles: 185000,
  culledPct: 78.4, vramMB: { tex: 38, geo: 24, rt: 18 }, heapMB: 62 }
```

## Gotchas & LLM anti-patterns

- Formatting debug log strings (`log("pos=" + x + "," + y)`) BEFORE checking `if (debugEnabled)` allocates garbage even in production!
- Using DOM updates every single frame inside a perf HUD causes layout thrash that skews the measurement — throttle HUD text refresh to 4 Hz.
- Testing culling only from the main camera hides bugs; a detached debug camera immediately reveals whether off-screen chunks are truly culled.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify `?perf=1` renders on real mobile Safari/Chrome with `< 0.2 ms` overhead, and confirm `0` overhead/allocations when disabled.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Structured telemetry JSON + wireframe debug screenshots give multimodal LLMs real eyes to diagnose culling, overdraw, and memory leaks scientifically.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#depuracao-profiling
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Crevice shadows](https://tecnicas-visuais-jogos.vercel.app/t/ao.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Graphics processor (https://tecnicas-visuais-jogos.vercel.app/glossario#gpu)
