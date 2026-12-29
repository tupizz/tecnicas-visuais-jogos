---
name: prototype-data-templates
description: "Define variant game entities, building styles, species, or weapons by inheriting defaults from JSON/data prototypes with minimal overrides. Use when authoring families of related content without duplicating config blocks or building deep subclass trees."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 5: Prototype"
  source_pages: "pp. 67-81"
  domain: "architecture"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates/SKILL.md"
---

# Prototype Cloning & Data-Template Delegation

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 5 (pp. 67-81).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Use declarative data-template delegation (`{ extends: "base_id", overrides... }`) resolved once at load/build time; never deep-clone GPU geometries or large TypedArrays at runtime.

## Workflow checklist

Progress:
- [ ] Step 1: Extract shared baseline attributes into immutable base prototype records.
- [ ] Step 2: Allow child templates to declare `extends` and override only differing fields.
- [ ] Step 3: Resolve prototype inheritance chains once during asset conditioning or startup (detect cycles loudly).
- [ ] Step 4: Validate every resolved prototype against a strict schema before runtime spawning.
- [ ] Step 5: Share heavy assets (meshes, textures, audio buffers) by reference ID rather than deep copying.

## Structural blueprint

```text
// Data prototype delegation resolved at load time:
base:    { id: "house_std", floors: 1, roof: "clay", wall: "stucco" }
variant: { id: "house_two", extends: "house_std", floors: 2 }
// Cycle check + schema validation run once on boot.
```

## Gotchas & LLM anti-patterns

- Shallow-cloning nested objects (like `stats.resistances`) causes mutating one spawned enemy to mutate the shared prototype for all future enemies.
- Allowing unbounded prototype inheritance chains (5+ levels) creates confusing overrides; cap delegation depth to 1-2 levels.
- Deep-cloning objects containing WebGL textures or TypedArrays silently duplicates megabytes of memory.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run a schema + cycle-detection test across all template files and verify mutating a spawned instance leaves its prototype byte-identical.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Compact diff-only prototypes let LLMs author dozens of balanced variants accurately with minimal token waste.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#prototype
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Color per piece](https://tecnicas-visuais-jogos.vercel.app/t/variacao.md)
- [Branching tree](https://tecnicas-visuais-jogos.vercel.app/t/fractal.md)

### Interactive glossary labs
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
