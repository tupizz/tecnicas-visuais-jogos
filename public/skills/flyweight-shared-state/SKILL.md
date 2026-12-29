---
name: flyweight-shared-state
description: "Slash VRAM usage and GPU draw calls by splitting shared immutable intrinsic assets (meshes, textures, materials) from compact per-instance extrinsic buffers. Use when rendering forests, crowds, cities, tiles, bullets, or repeated props where draw calls exceed 100 or memory spikes."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 3: Flyweight"
  source_pages: "pp. 40-49"
  domain: "memory"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md"
---

# Flyweight Shared Geometry, Materials & Instancing

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 3 (pp. 40-49).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep exactly one immutable mesh/material/atlas per visual archetype and pack per-instance transforms, tints, and seeds into a single contiguous `Float32Array` or `InstancedMesh` / `DataTexture`.

## Workflow checklist

Progress:
- [ ] Step 1: Inventory repeated scene objects and separate intrinsic data (vertices, UVs, textures, shader) from extrinsic data (position, rotation, scale, tint, seed).
- [ ] Step 2: Consolidate identical materials into a shared material registry keyed by stable material ID (never clone materials per instance).
- [ ] Step 3: Pack extrinsic per-instance attributes into a GPU instance buffer (`InstancedMesh`, `BatchedMesh`, or `DataTexture` lookup table).
- [ ] Step 4: Make intrinsic assets strictly read-only so mutating one instance can never corrupt neighbors.
- [ ] Step 5: Measure draw calls and geometry/texture memory before and after collapsing instances.

## Structural blueprint

```text
Intrinsic (stored ONCE):  TreeMesh + BarkLeafAtlas + PBRMaterial
Extrinsic (N x 64 bytes): Float32Array [ mat4(16f) ] + Uint32Array [ tintSeed ]
GPU submission:           1 InstancedMesh draw call for 10,000 trees
```

## Gotchas & LLM anti-patterns

- LLMs default to `new Mesh(geo, new MeshStandardMaterial({ color }))` inside loops — creating 2,000 duplicate materials and draw calls for a simple tint change.
- Mutating a shared material uniform (like `material.color`) changes every Flyweight instance at once; pass per-instance variation via vertex/instance attributes.
- Cloning `BufferGeometry` per object duplicates megabytes of GPU vertex buffers unnecessarily.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Assert `renderer.info.render.calls <= 150` (desktop) or `<= 80` (mobile) and verify shared geometry/material counts stay constant as instance count scales 10x.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Combine Flyweight with Type Object recipes so LLMs generate rich worlds from 2 KB parameter tables instead of bloated unique meshes.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#flyweight
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Color per piece](https://tecnicas-visuais-jogos.vercel.app/t/variacao.md)
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Leaves on cutout cards](https://tecnicas-visuais-jogos.vercel.app/t/recorte.md)

### Interactive glossary labs
- Instanced copies (https://tecnicas-visuais-jogos.vercel.app/glossario#instancing)
- Grouped draws (https://tecnicas-visuais-jogos.vercel.app/glossario#batching)
- Draw command (https://tecnicas-visuais-jogos.vercel.app/glossario#draw-call)
