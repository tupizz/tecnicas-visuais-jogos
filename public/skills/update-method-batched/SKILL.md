---
name: update-method-batched
description: "Structure per-frame simulation updates by coherent subsystem phases over contiguous active arrays instead of polymorphic `entity.update(dt)` loops. Use when scaling beyond a few hundred entities or resolving subtle frame-order dependency bugs."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 10: Update Method"
  source_pages: "pp. 148-163"
  domain: "loops"
  part: "III · Sequencing Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched/SKILL.md"
---

# Batched Subsystem Updates vs. Per-Entity Loops

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 10 (pp. 148-163).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Group updates into ordered subsystem phases (`Input -> Physics -> Animation -> Culling -> Render`) iterating packed active arrays; keep per-entity `update(dt)` only for small counts (< 200) of bespoke actors.

## Workflow checklist

Progress:
- [ ] Step 1: Define the explicit phase order for each tick so downstream systems always see consistent upstream results.
- [ ] Step 2: Iterate only active/awake indices (`0..activeCount-1`) instead of checking `if (e.active)` across thousands of dormant objects.
- [ ] Step 3: Defer spawning and destruction to the end of the phase (or use swap-and-pop carefully) so iteration never skips or double-updates items.
- [ ] Step 4: Respect per-frame time budgets for non-critical background updates (AI pathing, streaming, LOD).
- [ ] Step 5: Verify dormant or distant objects sleep completely (0 CPU cycles/frame).

## Structural blueprint

```text
// Phased batched update (cache-friendly + parallelizable):
inputPhase.sample();
physicsPhase.stepActive(FIXED_DT);   // contiguous Float32Arrays
animationPhase.evalVisible(dt);      // throttled by distance
cullingPhase.gatherVisible(camera);  // spatial grid -> draw lists
```

## Gotchas & LLM anti-patterns

- Calling virtual `obj.update(dt)` on 10,000 trees or tiles destroys CPU instruction and data caches.
- Inserting or removing items from the entity array mid-iteration silently skips the next entity or causes double updates.
- Interleaved updates cause 1-frame visual lag (e.g. camera reads player position before physics moves the player).

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Profile update CPU time with 5,000 entities and verify zero 1-frame attachment lag between parent/child or player/camera transforms.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Phased subsystem pipelines make execution order immediately obvious to both human engineers and LLM code reviewers.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#update-method
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Swimming koi](https://tecnicas-visuais-jogos.vercel.app/t/carpas.md)
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
