---
name: object-pool-zero-alloc
description: "Eliminate garbage-collector stutter and heap fragmentation by preallocating fixed pools of reusable objects, particles, GPU uniform slots, and scratch TypedArrays with O(1) free lists. Use in any real-time loop creating short-lived projectiles, VFX, streaming slots, or temporary math vectors."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 19: Object Pool"
  source_pages: "pp. 311-324"
  domain: "memory"
  part: "VI · Optimization Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md"
---

# Object Pool & Zero-Allocation Hot Loops

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 19 (pp. 311-324).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Preallocate fixed-capacity pools and scratch buffers outside `tick()`, recycle indices in O(1) via an intrusive free list, reset every field on release, and tag slots with a generation counter to catch stale handles.

## Workflow checklist

Progress:
- [ ] Step 1: Audit `update()` and `render()` for `new Vector3()`, `new Set()`, array literals, template strings, and `new Float32Array()`.
- [ ] Step 2: Hoist temporary math vectors and scratch arrays to module/instance-scoped reusable buffers.
- [ ] Step 3: Replace dynamic spawning of short-lived items (particles, decals, streaming slots) with a fixed pool + O(1) free-list stack.
- [ ] Step 4: Write a single explicit `resetSlot(i)` function called on every release so no stale state leaks into the next user.
- [ ] Step 5: Increment a per-slot `generation` integer on release so old references fail safely instead of corrupting a newly recycled item.

## Structural blueprint

```text
// O(1) slot pool with generation safety (unlocks unlimited streamed chunks):
class SlotPool {
  constructor(cap) { this.free = Int32Array.from({ length: cap }, (_, i) => cap - 1 - i); this.top = cap; this.gen = new Uint16Array(cap); }
  acquire() { if (!this.top) return -1; const i = this.free[--this.top]; return (this.gen[i] << 16) | i; }
  release(h) { const i = h & 0xffff; if ((h >>> 16) !== this.gen[i]) return false; this.gen[i]++; this.free[this.top++] = i; return true; }
}
```

## Gotchas & LLM anti-patterns

- Returning a slot to the pool without resetting velocity, tint, timers, or flags creates bizarre one-frame visual glitches on the next spawn.
- Ignoring pool exhaustion silently drops critical game objects; define an explicit policy (evict oldest/farthest particle or assert in dev).
- Keeping external pointers to pooled items without generation checks causes "zombie handle" bugs when a slot gets recycled.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run an AST/code audit confirming zero `new ` allocations inside hot per-frame loops, and verify Chrome/V8 heap size stays flat (`~0 B/s` allocation rate) during idle and steady play.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Directly fixes the #1 mobile WebGL killer in LLM-written games: temporary objects inside `requestAnimationFrame` triggering iOS Safari GC pauses.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#object-pool
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)
- [Decals](https://tecnicas-visuais-jogos.vercel.app/t/decal.md)
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)

### Interactive glossary labs
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
- Particle system (https://tecnicas-visuais-jogos.vercel.app/glossario#particulas)
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
