---
name: custom-memory-allocators
description: "Eliminate dynamic allocation stalls and memory fragmentation using Stack, Pool, Single-Frame, and Double-Buffered allocators, incremental defragmentation, and integer String IDs. Use when fixing memory fragmentation, GC churn, or mega-buffer GPU bloat."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 5: Start-Up, Memory Allocators, Containers & Strings"
  source_pages: "pp. 231-296"
  domain: "memory"
  part: "II · Low-Level Engine Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md"
---

# Lifetime Allocators, Compaction & Hashed String IDs

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 5 (pp. 231-296).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Match every allocation to its lifetime tier (Permanent LSR -> Level Stack -> Pool + incremental compaction -> Single-Frame O(1) scratch buffer) and replace hot-path strings with 32/64-bit hashed String IDs (SIDs).

## Workflow checklist

Progress:
- [ ] Step 1: Initialize engine subsystems explicitly in dependency order and shut them down in exact reverse order.
- [ ] Step 2: Allocate a reusable Single-Frame Scratch Buffer (reset cursor `offset = 0` each frame) for temporary culling, sorting, and decompression arrays.
- [ ] Step 3: Use Stack/Pool allocators for level/sector resources so unloading frees an entire block without fragmenting the heap.
- [ ] Step 4: Add incremental defragmentation/compaction (e.g. repack a GPU mega-buffer when dead space exceeds 20%, capped to <= 4 MB/frame) updating handles safely.
- [ ] Step 5: Intern or hash runtime identifiers (CRC32/FNV-1a SIDs) and keep human strings only for UI localization and debug views.

## Structural blueprint

```text
Lifetime tiers:
  LSR (boot)    -> allocated once, never freed until exit
  Sector/Chunk  -> Pool / paged buffer + incremental compaction (>20% holes)
  Per-frame     -> Single-Frame TypedArray scratch (cursor = 0 at frame start)
```

## Gotchas & LLM anti-patterns

- Even with 100 MB of free memory scattered in small holes, a single 10 MB contiguous allocation can crash the app (external fragmentation).
- Compacting an entire 150 MB GPU page in a single frame causes a huge upload spike — slice compaction moves across multiple frames.
- Using dynamic strings as hash-map keys inside tight frame loops creates massive GC pressure in JS/C#.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Measure steady-state fragmentation (< 20% dead space in paged buffers) and confirm per-frame scratch allocation count is 0.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Translates console-grade C++ allocator discipline directly into JavaScript/WebGL TypedArray slabs and Rust/C# arenas.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistemas-memoria
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)
- [Decals](https://tecnicas-visuais-jogos.vercel.app/t/decal.md)

### Interactive glossary labs
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
