---
name: subclass-sandbox-dsl
description: "Expose a narrow, curated set of high-level engine primitives (`spawnPooled`, `playSound`, `emitParticles`, `queryRadius`) so dozens of behaviors or LLM-authored scripts stay decoupled from engine internals. Use when many similar powers, NPCs, or quests share the same engine touchpoints."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 12: Subclass Sandbox"
  source_pages: "pp. 189-201"
  domain: "architecture"
  part: "IV · Behavioral Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/subclass-sandbox-dsl"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/subclass-sandbox-dsl/SKILL.md"
---

# Subclass Sandbox & Narrow Gameplay Primitives

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 12 (pp. 189-201).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Limit the sandbox surface to 12-20 well-typed, pooled, side-effect-safe primitives; compose helper controllers internally instead of letting the base class bloat into a 2,000-line God Object.

## Workflow checklist

Progress:
- [ ] Step 1: Audit what behaviors actually need from the engine and distill them into 12-20 atomic verbs.
- [ ] Step 2: Inject engine dependencies into the sandbox base/context once — never expose raw renderer, audio graph, or heap allocators to behaviors.
- [ ] Step 3: Ensure every primitive handles pooling, clamping, and error safety internally.
- [ ] Step 4: Prevent sandbox bloat by delegating groups of primitives (audio, VFX, spatial queries) to tiny internal helper objects.
- [ ] Step 5: Document each primitive with exact units (meters, seconds, radians) so LLMs and designers cannot mix units.

## Structural blueprint

```text
// Narrow sandbox interface (all engine coupling stops here):
interface GameplaySandbox {
  spawnPooled(archetypeId: number, x: number, y: number, z: number): Handle;
  playSound(soundId: number, x: number, y: number, z: number, gain?: number): void;
  queryRadius(x: number, z: number, meters: number, mask: number, out: Int32Array): number;
  pushEvent(kind: number, a: number, b: number): void;
}
```

## Gotchas & LLM anti-patterns

- Adding "just one more helper" until the sandbox base class becomes a 3,000-line God Object that triggers full rebuilds on every tweak.
- Passing raw engine handles (`WebGLRenderer`, `Scene`) through the sandbox leaks coupling back into every gameplay script.
- Missing unit conventions (degrees vs. radians, ms vs. seconds) causes subtle bugs in LLM-generated behaviors.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify behavior modules import only the sandbox contract (zero direct engine/renderer imports) and run cleanly against a mock sandbox in unit tests.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Restricting an LLM to 15 clean sandbox verbs dramatically boosts generation accuracy and makes hot-reloading gameplay trivial.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#subclass-sandbox
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)

### Interactive glossary labs
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
- Particle system (https://tecnicas-visuais-jogos.vercel.app/glossario#particulas)
