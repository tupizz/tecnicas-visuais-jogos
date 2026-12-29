---
name: component-ecs-composition
description: "Break monolithic entity classes into small, orthogonal domain components (Transform, Physics, Render, Audio, AI) processed by pure systems. Use when entities span multiple unrelated subsystems or when inheritance hierarchies become painful to extend or test."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 14: Component"
  source_pages: "pp. 219-239"
  domain: "architecture"
  part: "V · Decoupling Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition/SKILL.md"
---

# Component Composition & Flat ECS Domains

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 14 (pp. 219-239).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Decompose entities by domain into flat component stores keyed by integer entity ID (stepping toward SoA/ECS for hot components); communicate across components via shared data or queued events, not tangled direct pointers.

## Workflow checklist

Progress:
- [ ] Step 1: Identify orthogonal domains currently entangled in one entity class (movement, collision, rendering, sound, picking).
- [ ] Step 2: Move each domain into its own small, self-contained component data layout and processing system (< 200 lines each).
- [ ] Step 3: Ensure visual components can unload (e.g. distant LOD/streaming) without destroying collision or world-state identity.
- [ ] Step 4: Keep cross-domain coupling minimal: systems read upstream component arrays in a fixed phase order.
- [ ] Step 5: Avoid creating a complex generic ECS framework unless entity counts (> 1,000) or combinations actually demand it.

## Structural blueprint

```text
Entity ID #42 -> indexes into independent domain stores:
  transforms[42]  (always lightweight)
  colliders[42]   (active near player)
  renderables[42] (streamed in/out without breaking entity #42!)
```

## Gotchas & LLM anti-patterns

- Storing each component as a tiny separate heap object with pointer links gives you OOP cache-miss penalties with extra boilerplate.
- Over-engineering a generic reflection ECS for a 20-entity puzzle game slows development without helping performance.
- Circular communication where Physics calls Render which mutates Physics defeats the entire point of component separation.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Confirm zero cyclic imports across domain modules and verify each domain system can be unit-tested with plain data arrays.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Flat domain systems fit effortlessly in an LLM context window — vastly reducing hallucinated side effects compared to 5-level class trees.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#component
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)

### Interactive glossary labs
- Collision layers (https://tecnicas-visuais-jogos.vercel.app/glossario#colisao)
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
