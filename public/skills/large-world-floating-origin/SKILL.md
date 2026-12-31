---
name: large-world-floating-origin
description: "Eliminate distant IEEE-754 float32 vertex/shadow jitter in large worlds (> 4-8 km) and sub-millisecond float32 clock drift in long sessions. Use when building cities, open worlds, flight/space sims, or long-running servers where distant meshes wobble or animations stutter after hours."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 3: Data, Memory, Pipelines & CPU Caches"
  source_pages: "pp. 97-164"
  domain: "space"
  part: "I · Foundations"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/large-world-floating-origin"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/large-world-floating-origin/SKILL.md"
---

# Large-World Floating Origin & 64-Bit Clocks

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 3 (pp. 97-164).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Store authoritative world coordinates in `float64` (or integer sector ID + local `float32` offset), render camera-relative (`posWorld - cameraWorld`) before casting to `float32` for GPU shaders, and store game clocks as 64-bit integer hardware ticks.

## Workflow checklist

Progress:
- [ ] Step 1: Audit all world-space positions: any world spanning > 4 km from `(0, 0, 0)` loses sub-millimeter precision in `float32` (23-bit mantissa).
- [ ] Step 2: Represent authoritative positions as `float64` or `(sectorX: Int32, sectorZ: Int32, localX: Float32, localZ: Float32)`.
- [ ] Step 3: Shift the rendering origin to the camera (camera-relative rendering: `modelViewPos = float32(objWorld64 - camWorld64)`) on the CPU before uploading matrices to the GPU.
- [ ] Step 4: Re-center physics/streaming/particles/audio origin atomically whenever the player travels > 2 km from the current local origin ("floating origin shift") and pair with **Reversed-Z** (`fp32`) for multi-kilometer sightlines.
- [ ] Step 5: Verify with an automated **25–50 km far-coordinate teleport soak test** asserting sub-millimeter vertex stability and clean physics contacts.
- [ ] Step 6: Store all accumulated simulation/real-time clocks as 64-bit integer ticks (microseconds or BigInt), converting only small per-frame `dt` deltas to `float32`.

## Structural blueprint

```text
// Camera-relative rendering kills 10 km vertex & shadow wobble:
const relX = objWorld64.x - camWorld64.x; // computed in Float64 on CPU!
const relZ = objWorld64.z - camWorld64.z; // near 0 -> full 23-bit Float32 precision on GPU!
// Clock safety: int64_t ticks += deltaTicks; float dt = deltaTicks * tickPeriod;
```

## Gotchas & LLM anti-patterns

- Sending `x = 120000.0` directly into a `Float32` vertex shader leaves ~1 cm quantization steps, making walls, shadows and UI markers violently jitter as the camera rotates.
- Accumulating `elapsedSeconds += dt` inside a `float32` shader uniform or C++ `float` degrades animation/wave shaders into choppy steps after just a few hours.
- Shifting the floating origin without also shifting active particle systems, shadow cascade bounds and physics islands tears visuals for one frame.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Place the camera at `(50000, 2, 50000)` and `(0, 2, 0)`, compare fine bevel/shadow stability pixel-by-pixel, and simulate a 24-hour clock offset to verify smooth `dt` and shader waves.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

LLMs default to raw single-precision world coordinates and float elapsed timers — this skill prevents invisible bugs that only explode when a map grows past one block.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#engenharia-cache
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)

### Interactive glossary labs
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Vertex program (https://tecnicas-visuais-jogos.vercel.app/glossario#vertices)
