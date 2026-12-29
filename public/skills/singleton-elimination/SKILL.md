---
name: singleton-elimination
description: "Audit and remove hidden global Singletons and module-level mutable state that break parallel tests, Web Workers, and WebGL context recovery. Use when refactoring tangled globals, fixing flaky tests, preparing code for workers, or designing subsystem initialization."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 6: Singleton (and Why to Avoid It)"
  source_pages: "pp. 82-96"
  domain: "architecture"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/singleton-elimination"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/singleton-elimination/SKILL.md"
---

# Eliminating Global Singletons via Explicit Contexts

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 6 (pp. 82-96).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Pass explicit dependencies via factory/constructor arguments (`createScene({ light, audio, clock })`) or a single scoped `EngineContext` object — never expose global `Manager.getInstance()` accessors.

## Workflow checklist

Progress:
- [ ] Step 1: Search the codebase for module-level mutable `Map`/`Set`/arrays, `window.*` globals, and `getInstance()` singletons.
- [ ] Step 2: Group truly shared runtime state into an explicit `EngineContext` instantiated per session/view.
- [ ] Step 3: Inject only the narrow interface each subsystem actually uses rather than passing the entire global context everywhere.
- [ ] Step 4: Add a deterministic `dispose()` / `shutdown()` path on the context that resets all caches and listeners.
- [ ] Step 5: Verify two isolated instances can run concurrently in unit tests without cross-talk.

## Structural blueprint

```text
// Bad:  const cache = new Map(); export function getMesh() { ... }
// Good: export function createMeshStore() {
//         const cache = new Map();
//         return { get, dispose: () => { for (const m of cache.values()) m.dispose(); cache.clear(); } };
//       }
```

## Gotchas & LLM anti-patterns

- Module-level `const cache = new Map()` in ES modules acts as an invisible Singleton that leaks across WebGL context-loss recovery and test runs.
- Lazy-initialized singletons hide initialization order bugs until a race condition hits in production.
- If a helper only needs `clock.now()`, pass `clock` — passing a global `App` singleton turns it into a god-object.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run two isolated simulation instances back-to-back (or in parallel) in automated tests and confirm zero shared mutable state survives `dispose()`.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Explicit dependency signatures show LLMs every input a function touches right in its parameter list — no hidden global side effects.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#singleton
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)

### Interactive glossary labs
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
