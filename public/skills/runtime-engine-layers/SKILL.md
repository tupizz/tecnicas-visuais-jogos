---
name: runtime-engine-layers
description: "Structure a game engine into strict bottom-up runtime layers (Platform -> Core -> Resources -> Rendering/Physics/Audio -> Gameplay) and separate heavy offline Asset Conditioning from lean runtime loading. Use when designing an engine from scratch, auditing architecture, or stopping startup stalls caused by raw asset parsing."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 1: Introduction & Runtime Engine Architecture"
  source_pages: "pp. 3-62"
  domain: "architecture"
  part: "I · Foundations"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md"
---

# Layered Runtime Engine Stack & Offline Asset Boundary

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 1 (pp. 3-62).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Enforce strict downward-only dependencies across engine layers and move every expensive format conversion (mesh welding, normal computation, texture block compression, hashing) into an offline build step.

## Workflow checklist

Progress:
- [ ] Step 1: Map every module to its runtime layer: Platform -> Core (memory/math/jobs) -> Resource Manager -> Domain Engines -> Gameplay Foundation -> Game Rules.
- [ ] Step 2: Forbid upward imports: Core and Gameplay Foundation must never depend on DOM, renderer specifics, or game-specific UI.
- [ ] Step 3: Audit runtime startup for offline-able work (parsing raw OBJ/JSON text, welding vertices, computing smooth normals, decoding unconditioned PNG/WebP).
- [ ] Step 4: Output compact, versioned binary artifacts with content hashes from an offline Asset Conditioning Pipeline.
- [ ] Step 5: Verify soft real-time degradation: missing a frame deadline or asset fetch degrades gracefully without crashing.

## Structural blueprint

```text
Top -> Bottom (dependencies ONLY point downward):
  [Game Rules / UI] -> [Gameplay Foundation] -> [Render / Physics / Anim / Audio]
  -> [Resource Manager] -> [Core: Allocators, Math, Jobs] -> [Platform / OS / GPU]
```

## Gotchas & LLM anti-patterns

- Making phones parse giant text files, weld vertices, or compute normals on the main thread ruins time-to-first-interactive (TTFI).
- Letting a lower core math or world-generation layer import `THREE.Scene` or `window` kills Web Worker and headless Node reuse.
- Copying AAA general-purpose engine layers you do not need bloats simple web/indie games; keep layers thin and purpose-built.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run a dependency graph check confirming zero upward layer imports and measure startup parsing time `< 100 ms` on conditioned binary assets.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Clear layer contracts stop AI coding agents from leaking UI or WebGL calls into core simulation files.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#arquitetura-runtime
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)

### Interactive glossary labs
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Graphics processor (https://tecnicas-visuais-jogos.vercel.app/glossario#gpu)
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
