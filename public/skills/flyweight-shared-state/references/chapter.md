# Ch. 3: Flyweight

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 40-49
- **Focus:** Memory & GPU
- **Skill:** `flyweight-shared-state` (https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=381 (06:21–08:26, 2m 05s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#flyweight

## Core intent

Slash memory and draw calls by separating intrinsic state (shared and immutable) from extrinsic state (unique per instance).

## How it works in practice

A forest of 10,000 trees never stores 10,000 copies of mesh vertices, bark and leaf textures: every tree shares one intrinsic model stored once in RAM and VRAM.

Each instance stores only what differs — position, scale, rotation, tint and seed (extrinsic state) — packed into a compact instance buffer or data texture for GPU instancing.

In Nystrom’s terrain grid example, duplicating `movementCost`, `isWater` and `texture` inside every tile of a 1,000x1,000 map burns tens of megabytes; storing just a pointer (or `Uint8` index) to 4 immutable `Terrain` objects shrinks the entire grid to ~1 MB.

Replacing scattered `switch (terrainEnum)` blocks with methods on the Flyweight (`tile.getMovementCost()`) also yields cleaner object-oriented code at nearly the same memory footprint.

## Structure & flow

```text
Intrinsic (1x in RAM / VRAM):
  TreeModel { mesh, leafAtlas, shader }
  TerrainTable[4] { movementCost, isWater, texture }

Extrinsic (Nx compact in TypedArray / InstanceBuffer):
  Grid[1000x1000] = Uint8Array (1 MB for 1 million tiles!)
  Instance[i]     = { x, y, z, yaw, scale, finishId }
```

## When to use

Foliage, crowds, bricks, modular facades, terrain tiles, shared material lookup tables and GPU instancing.

## When to avoid & pitfalls

When every instance must mutate its own geometry or texture at runtime, or when only a handful of copies exist.

## Design decisions in the chapter

### Create flyweights eagerly or lazily?

Eager creation removes runtime checks when the catalog is finite (e.g. terrain/material tables); lazy caching saves memory when combinations are sparse.

### Pointer or small integer index?

8-bit or 16-bit indices (`Uint8Array`/`Uint16Array`) use 4x-8x less memory than 64-bit pointers, stay compact in cache and can be fetched directly inside shaders via `texelFetch`.

### What about the extra indirection cost in cache?

Because there are very few intrinsic descriptors (e.g. 4 terrain kinds), they remain permanently hot inside the CPU L1 cache.

## Cost & verification

- **Cost / trade-off:** Massive reduction in RAM, VRAM and draw calls; requires strict immutability of shared data.
- **How to verify:** Count unique meshes, materials and textures needed to draw 1,000 copies of a prop and verify draw calls stay flat.
