# Ch. 20: Spatial Partition

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 325-341
- **Focus:** Core Optimization
- **Skill:** `spatial-partition-indexing` (https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#spatial-partition

## Core intent

Locate objects efficiently by position using a spatially organized data structure, cutting `O(n)` or `O(n²)` queries down to `O(1)` or `O(log n)`.

## How it works in practice

Without spatial partitioning, finding neighbors, testing collisions, raycasting clicks or culling trees/houses forces scanning every object in the world.

In a **2D uniform grid**, map space is divided into fixed cells (e.g. 32 m or 62.5 m). Any `(x, z)` maps to its cell in `O(1)` via `floor(x / cellSize)` and `floor(z / cellSize)`.

When object density or sizes vary wildly across the world, hierarchical trees shine: **Quadtree (2D)**, **Octree (3D)**, **BVH (Bounding Volume Hierarchy)**, **BSP** and **k-d tree**.

## Structure & flow

```text
2D Uniform Grid (O(1)):         Quadtree / BVH Hierarchy (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Query only cells inside the frustum or crossed by the ray (2D DDA).
```

## When to use

Frustum culling, front-to-back wall occlusion culling, click/touch raycasting, collision broadphase, AI proximity queries, chunk streaming and foliage scattering.

## When to avoid & pitfalls

Tiny sets (`n < 30`) where a flat contiguous array loop is faster and simpler.

## Design decisions in the chapter

### Flat uniform grid or hierarchical tree (Quadtree/BVH)?

Uniform grids win in urban/regular worlds (`O(1)` index math, trivial front-to-back spiral and DDA ray traversal). Quadtree/BVH wins when sizes or density vary by orders of magnitude.

### How big should each cell be?

Rule of thumb: roughly 2x the typical queried object size, or aligned cleanly to streaming/LOD chunk tiers (e.g. 250 m -> 62.5 m -> 31.25 m).

### How do you handle objects crossing cell borders?

Small items live in one cell by center (queries include neighbors); large items register in every overlapping cell or stay in a higher tree level.

## Cost & verification

- **Cost / trade-off:** Cuts `O(n²)` / `O(n)` down to `O(1)` / `O(log n)`; maintenance cost is nearly zero for static scenery (buildings, streets, trees).
- **How to verify:** Double your map area (2x lots and trees) and measure street-level culling and touch raycast time: CPU cost should stay virtually constant.
