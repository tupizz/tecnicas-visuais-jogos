---
name: observer-decoupled-events
description: "Notify decoupled systems (audio, HUD, achievements, VFX, occluder invalidation) when gameplay state changes without backwards imports. Use when physics, streaming, or combat systems need to trigger secondary reactions while keeping dependencies one-way."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 4: Observer"
  source_pages: "pp. 50-66"
  domain: "architecture"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events/SKILL.md"
---

# Observer Pattern with Leak-Safe Subscriptions

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 4 (pp. 50-66).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep subject notifications synchronous only for lightweight listeners; return an explicit `unsubscribe()` handle for every registration and tear it down deterministically on entity/scene unload.

## Workflow checklist

Progress:
- [ ] Step 1: Define narrow typed event channels (e.g. `onLanded`, `onQualityChanged`, `onChunkEvicted`) instead of one untyped string bus.
- [ ] Step 2: Ensure the emitting module imports zero UI, audio, or analytics modules.
- [ ] Step 3: Return a disposer function from every `subscribe()` call and invoke it in `onDestroy()` / `dispose()`.
- [ ] Step 4: Guard against re-entrant listener mutation (iterating while a listener unsubscribes or emits recursively).
- [ ] Step 5: Switch to an Event Queue if listeners perform expensive work or fire dozens of times per frame.

## Structural blueprint

```text
const off = world.on('lotOpened', handleOccluderDirty);
// Mandatory symmetric cleanup prevents closure retention leaks:
cleanup.push(off);
```

## Gotchas & LLM anti-patterns

- Forgotten Observer closures are the #1 source of massive JS/C# scene memory leaks — holding detached level trees pinned in RAM after unload.
- Deep synchronous Observer chains (`A -> B -> C -> A`) cause stack overflows and impossible-to-debug frame spikes.
- Mutating the listener array while iterating inside `emit()` skips listeners silently unless snapshotted or deferred.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Mount and unmount a scene or 20 streamed chunks in a loop and confirm active listener counts and retained heap return to baseline.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Strict one-way Observer boundaries let an LLM edit UI or audio reactions without ever risking physics regressions.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#observer
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Soft sun shadows](https://tecnicas-visuais-jogos.vercel.app/t/sombra.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
