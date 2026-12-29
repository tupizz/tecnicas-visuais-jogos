---
name: world-chunks-data-driven
description: "Partition large worlds into self-contained, order-independent spatial World Chunks while separating rich authoring/tool schemas from compact runtime binary layouts. Use when scaling maps beyond single-file RAM limits or merging measured and procedural world data."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 14: Anatomy of a Game World, Editors & Data-Driven Engines"
  source_pages: "pp. 847-868"
  domain: "streaming"
  part: "IV · Gameplay"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md"
---

# World Chunk Anatomy & Tool-vs-Runtime Data Schemas

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 14 (pp. 847-868).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Never share one object model between authoring tools and runtime — condition rich versioned source schemas offline into compact self-contained spatial chunks whose deterministic seeds depend strictly on spatial identity, never array load order.

## Workflow checklist

Progress:
- [ ] Step 1: Classify world elements clearly: static background geometry, instanced props, dynamic actors, triggers, and navigation/collision data.
- [ ] Step 2: Choose a hierarchical chunk size aligned with streaming rings and spatial culling (e.g. 250 m macro sectors -> 62.5 m sub-chunks).
- [ ] Step 3: Seed every procedural lot, tree, or prop from its stable spatial coordinate/lot ID so chunks generate identically regardless of load order.
- [ ] Step 4: Include a narrow neighbor context strip during offline conditioning so chunk borders match seamlessly with zero cracks or missing fences.
- [ ] Step 5: Drop all heavy authoring/generation metadata once runtime buffers are built (keep zero back-references in closures).

## Structural blueprint

```text
Rich Authoring Schema (JSON/Geo/Measured + provenance flags)
  --[Offline Conditioning]--> Compact Binary Chunk (10-50 KB/sector)
  Invariant: loadChunk(A) then loadChunk(B) === loadChunk(B) then loadChunk(A)
```

## Gotchas & LLM anti-patterns

- Seeding random props by array iteration order causes buildings/trees to pop into different shapes whenever chunk load order changes.
- Pinning raw source JSON/plans inside runtime event closures keeps hundreds of megabytes trapped in RAM forever.
- Mixing measured ground-truth data and procedural fallback into separate codepaths doubles bugs; unify them under one chunk schema with a provenance flag.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Load two adjacent chunks in both orders (`A->B` and `B->A`), verify identical seam geometry/seeds, and confirm raw authoring objects are GC-eligible after build.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Clean tool-vs-runtime schemas let AI agents inspect readable JSON during authoring while shipping ultra-compact binary chunks to players.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#anatomia-mundo
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Wave function collapse](https://tecnicas-visuais-jogos.vercel.app/t/wfc.md)
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Ringed terrain mesh](https://tecnicas-visuais-jogos.vercel.app/t/clipmap.md)

### Interactive glossary labs
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
- Return point (https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint)
