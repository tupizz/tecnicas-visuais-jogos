# Ch. 3: Flyweight

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 40-49
- **Focus:** Memory & GPU
- **Skill:** `flyweight-shared-state` (https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#flyweight

## Core intent

Slash memory and draw calls by separating intrinsic state (shared and immutable) from extrinsic state (unique per instance).

## How it works in practice

A forest of 10,000 trees never stores 10,000 copies of mesh vertices, bark and leaf textures: every tree shares one intrinsic model.

Each instance stores only what differs — position, scale, rotation, tint and seed (extrinsic state) — packed into a compact instance buffer or data texture.

The same pattern governs terrain grids: instead of duplicating grass, road or water properties per cell, each tile holds a small 1-byte index into a shared finish table.

## Structure & flow

```text
Intrinsic (1x in RAM / VRAM):
  TreeModel { mesh, leafAtlas, shader }
  FinishTable[256] { baseColor, roughness, relief }

Extrinsic (Nx compact in TypedArray / InstanceBuffer):
  Instance[i] = { x, y, z, yaw, scale, finishId }
```

## When to use

Foliage, crowds, bricks, modular facades, terrain tiles, shared material lookup tables and GPU instancing.

## When to avoid & pitfalls

When every instance must mutate its own geometry or texture at runtime, or when only a handful of copies exist.

## Design decisions in the chapter

### Create flyweights eagerly or lazily?

Eager creation removes runtime checks when the catalog is finite (e.g. material table); lazy caching saves memory when combinations are sparse.

### Pointer or small integer index?

8-bit or 16-bit indices (`Uint8Array`/`Uint16Array`) use 4x-8x less memory than 64-bit pointers and can be fetched directly inside shaders via `texelFetch`.

## Cost & verification

- **Cost / trade-off:** Massive reduction in RAM, VRAM and draw calls; requires strict immutability of shared data.
- **How to verify:** Count unique meshes, materials and textures needed to draw 1,000 copies of a prop and verify draw calls stay flat.
