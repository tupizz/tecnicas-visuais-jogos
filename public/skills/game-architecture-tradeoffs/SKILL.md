---
name: game-architecture-tradeoffs
description: "Balance clean module boundaries with real-time game performance without premature abstractions or blind micro-optimizations. Use when structuring a new game codebase, refactoring tangled systems, or deciding whether to introduce an abstraction layer versus optimizing a hot loop."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 1: Architecture, Performance, and Games"
  source_pages: "pp. 17-27"
  domain: "architecture"
  part: "I · Introduction"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md"
---

# Game Architecture & Coupling vs. Speed

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 1 (pp. 17-27).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Separate pure simulation/rules from rendering and I/O behind thin plain-data boundaries; ship the simplest readable design first and optimize only the ~10% hotspot proven by a profiler.

## Workflow checklist

Progress:
- [ ] Step 1: Map module dependencies and isolate pure domain logic (math, rules, world data) from rendering, audio, and DOM/platform APIs.
- [ ] Step 2: Audit proposed abstractions: cut any generic framework or base class that serves fewer than two real, present use cases.
- [ ] Step 3: Capture a baseline profile on target hardware (median ms, p95 ms, draw calls, memory) before touching hot paths.
- [ ] Step 4: Confine ugly data-oriented optimizations behind a clean module boundary so callers remain simple.
- [ ] Step 5: Record a short Architectural Decision Record (ADR) stating the trade-off, rejected alternative, and measured delta.

## Structural blueprint

```text
Clean boundary rule:
  src/domain/   -> pure deterministic state & math (runs headless in Node/tests)
  src/render/   -> GPU meshes, shaders, instancing (reads domain snapshots)
  src/platform/ -> input, audio, storage, worker glue
  Rule: domain NEVER imports render or platform.
```

## Gotchas & LLM anti-patterns

- LLMs routinely invent speculative "EngineManagerFactory" layers before a single gameplay loop works — adding pointer chasing and mental overhead with zero payoff.
- Micro-optimizing cold startup or menu code destroys readability while ignoring the actual frame-loop bottleneck.
- Leaky abstractions that force gameplay logic to import Three.js/WebGL/DOM objects make headless automated testing impossible.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify domain modules run in headless unit tests with zero renderer/DOM imports, and require a before/after profiler measurement for any complexity-increasing optimization.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Flat, low-coupling modules compress cleanly into small LLM context windows and prevent cross-file regressions.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#arquitetura-performance
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Graphics processor (https://tecnicas-visuais-jogos.vercel.app/glossario#gpu)
