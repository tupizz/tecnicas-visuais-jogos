---
name: cpu-cache-memory-layout
description: "Optimize low-level data structures for real silicon: 64-byte cache lines, struct field alignment, quantized vertex packing, branch prediction, and Load-Hit-Store avoidance. Use when tuning tight CPU loops, binary file formats, or GPU vertex layouts."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 3: Data, Memory, Pipelines & CPU Caches"
  source_pages: "pp. 97-164"
  domain: "memory"
  part: "I · Foundations"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout/SKILL.md"
---

# CPU Cache Hierarchy, Struct Packing & Branchless Loops

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 3 (pp. 97-164).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Order struct fields largest-to-smallest to eliminate padding waste, pack GPU vertices into 24-28 bytes using quantized integers/half-floats, access arrays sequentially for hardware prefetch, and eliminate unpredictable branches in inner loops.

## Workflow checklist

Progress:
- [ ] Step 1: Audit hot structs and vertex formats: reorder fields by alignment and quantize positions (`Int16`), normals (`Int8`), and UVs (`Float16`) where precision allows.
- [ ] Step 2: Verify binary formats document explicit endianness (little-endian standard) and 16-byte alignment for SIMD buffers.
- [ ] Step 3: Eliminate random pointer hops inside hot loops — stream linearly through contiguous arrays so the L1/L2 prefetcher stays ahead.
- [ ] Step 4: Replace data-dependent random branches inside tight loops with branchless arithmetic/selects or pre-sorted buckets.
- [ ] Step 5: Separate development assertions (`assert` for programmer bugs) from runtime error recovery (corrupt network/file/context loss).

## Structural blueprint

```text
Vertex bandwidth cut by 55%:
  Unpacked Float32: pos(12B) + norm(12B) + uv(8B) + color(16B) = 48 B/vert
  Packed Quantized: pos(Int16x3=6B) + norm(Int8x3+pad=4B) + uv(F16x2=4B) + col(U8x4=4B) = 18-24 B/vert
```

## Gotchas & LLM anti-patterns

- Caching a cheap-to-compute value in a distant lookup table is often SLOWER than recomputing it — one RAM miss (~250 cycles) equals dozens of ALU ops.
- Mixing `KB` (1000) and `KiB` (1024) or ignoring struct tail padding breaks binary buffer offsets across languages/workers.
- Swallowing programmer bugs with silent `if (!x) return` hides format drift until production; fail loud with assertions in tests.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Inspect packed vertex stride (`<= 28 bytes`), verify binary round-trip unit tests, and measure reduced cache-miss/CPU time on target loop.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Teaches LLMs to think in cache lines and memory bandwidth instead of abstract Big-O alone.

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
