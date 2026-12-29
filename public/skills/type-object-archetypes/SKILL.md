---
name: type-object-archetypes
description: "Replace rigid subclass explosions (`RedFastZombie`, `TallGlassTower`) with one generic runtime class backed by shared Type Object data records. Use when scaling enemy breeds, building families, plant species, vehicle classes, or item catalogs."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 13: Type Object"
  source_pages: "pp. 202-218"
  domain: "architecture"
  part: "IV · Behavioral Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md"
---

# Type Object Data-Driven Archetypes

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 13 (pp. 202-218).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Define one runtime entity struct holding a `typeId` index into an immutable archetype table loaded from validated JSON/binary data — never create a subclass solely to change numbers or asset IDs.

## Workflow checklist

Progress:
- [ ] Step 1: Identify class hierarchies that differ mainly in parameters, meshes, materials, or stat tables.
- [ ] Step 2: Replace subclasses with a single entity class/struct referencing an integer `typeId` into a loaded archetype registry.
- [ ] Step 3: Define a strict JSON/TypeScript schema for archetypes with explicit numeric bounds and required asset IDs.
- [ ] Step 4: Add optional single-level prototype delegation (`parentTypeId`) if archetypes share common defaults.
- [ ] Step 5: Pair with Flyweight so all instances sharing `typeId` share one GPU mesh and material.

## Structural blueprint

```text
// 233,000 buildings or 100 enemy breeds -> 1 generic runtime struct:
const ARCHETYPES = [
  { id: 0, key: 'grid60',  floors: [4, 12], bayMeters: 4.2, facadeShader: 0 },
  { id: 1, key: 'deco30',  floors: [2, 5],  bayMeters: 3.6, facadeShader: 1 },
];
// Instance stores only: { typeId: Uint16, x, y, z, yaw, seed }
```

## Gotchas & LLM anti-patterns

- LLMs love generating 15 copy-pasted TypeScript/C++ subclasses when asked for "more enemy or building varieties" — multiplying bugs and code volume.
- Allowing unvalidated JSON archetypes causes silent `NaN` propagation or missing textures at runtime.
- Shoving complex custom behavior into 40 boolean flags on a Type Object is a smell — attach a small Component or Strategy instead.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Add a new archetype purely via data (zero code edits), run schema validation, and confirm it spawns and batches with zero extra shaders or subclasses.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Type Object schemas let LLMs generate hundreds of rich, validated game archetypes safely without touching engine code.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#type-object
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Color per piece](https://tecnicas-visuais-jogos.vercel.app/t/variacao.md)
- [Branching tree](https://tecnicas-visuais-jogos.vercel.app/t/fractal.md)
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)

### Interactive glossary labs
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
