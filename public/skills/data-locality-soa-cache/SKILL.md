---
name: data-locality-soa-cache
description: "Accelerate CPU hot loops 3-10x by arranging hot per-frame fields contiguously in Structure-of-Arrays (SoA) TypedArrays aligned to 64-byte CPU cache lines, separated from cold metadata. Use whenever culling, physics, animation, particles, or instancing iterate over hundreds or thousands of items per frame."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 17: Data Locality"
  source_pages: "pp. 274-295"
  domain: "memory"
  part: "VI · Optimization Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md"
---

# Data Locality, SoA & Hot/Cold Cache Splitting

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 17 (pp. 274-295).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Split every hot entity collection into packed parallel TypedArrays (`hotBounds = Float32Array[x,y,z,r,...]`) kept dense via swap-and-pop, storing cold metadata (strings, labels, UI refs) in a separate cold array.

## Workflow checklist

Progress:
- [ ] Step 1: Profile first to confirm which loop actually dominates CPU frame time (> 1 ms/frame).
- [ ] Step 2: Separate fields read every frame ("hot": x, y, z, radius, flags) from fields read rarely ("cold": name, address, lore, mesh refs).
- [ ] Step 3: Pack hot fields into flat `Float32Array` / `Int32Array` / `Uint16Array` buffers (4 spheres = 64 bytes = 1 L1 cache line).
- [ ] Step 4: Keep active elements densely packed in `[0..activeCount - 1]` using O(1) swap-and-pop on removal (avoiding `if (alive)` branches and empty holes).
- [ ] Step 5: Replace string keys in hot `Map` lookups with packed 32-bit integer hashes.

## Structural blueprint

```text
// AoS (slow): [{ x,y,z,r, name, mesh, meta }, ...] -> 1 item/cache line + GC churn
// SoA Hot/Cold (fast):
const bounds = new Float32Array(MAX * 4); // [x,y,z,r] -> 4 items per 64B cache line!
const coldMeta = new Array(MAX);          // touched ONLY on click/inspect
```

## Gotchas & LLM anti-patterns

- Creating one tiny `new Float32Array(16)` per tree/entity still causes pointer chasing and tens of thousands of JS heap objects — allocate ONE large shared slab!
- Using SoA for cold UI menus or 10 config objects hurts readability with zero measurable gain.
- Leaving dead holes in the middle of a contiguous array wastes cache bandwidth and breaks branch prediction.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Benchmark the hot culling/simulation loop with 20,000+ entities and confirm p95 CPU time drops to `< 1.5 ms` with zero per-frame allocations.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

LLMs default to OOP arrays of objects; activating this skill consistently delivers 3-10x CPU speedups and huge mobile GC relief.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#data-locality
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)
- [Plant scattering](https://tecnicas-visuais-jogos.vercel.app/t/dispersao.md)

### Interactive glossary labs
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Instanced copies (https://tecnicas-visuais-jogos.vercel.app/glossario#instancing)
- Visibility culling (https://tecnicas-visuais-jogos.vercel.app/glossario#culling)
