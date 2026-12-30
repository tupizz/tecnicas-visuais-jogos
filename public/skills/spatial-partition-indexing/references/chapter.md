# Ch. 20: Spatial Partition

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 325-341
- **Focus:** Core Optimization
- **Skill:** `spatial-partition-indexing` (https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=2463 (41:03–43:08, 2m 05s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#spatial-partition

## Core intent

Locate objects efficiently by position using a spatially organized data structure, cutting `O(n)` or `O(n²)` queries down to `O(1)` or `O(log n)`.

## How it works in practice

Without spatial partitioning, finding neighbors, testing all-pairs collision (`O(n²)`), raycasting clicks or culling trees/houses forces scanning every object in the world.

In a **2D uniform grid**, map space divides into fixed cells (e.g. 32 m or 62.5 m). Any `(x, z)` maps to its cell in `O(1)` via `floor(x / cellSize)` and `floor(z / cellSize)`. When a unit moves (`move(unit, x, y)`), lists update only when it crosses a cell boundary.

To prevent testing duplicate neighbor pairs across borders (A vs B and B vs A), test each cell internally and against only **half of its neighbors** (East, South, SE, SW) — covering every pair once.

When density varies wildly (empty desert + dense downtown) or object sizes span orders of magnitude, switch to hierarchical or object-adaptive trees: **Quadtree (2D)**, **Octree (3D)**, **BVH**, **k-d tree** or **BSP**.

## Structure & flow

```text
2D Uniform Grid (O(1)):         Hierarchical Quadtree / BVH (O(log n)):
  ┌───┬───┬───┬───┐               ┌───────────┬─────┬─────┐
  │ · │   │▪▪ │   │               │           │ ▪▪  │     │
  ├───┼───┼───┼───┤               │     ·     ├─────┼─────┤
  │   │ ▪ │ · │   │               │           │  ▪  │  ·  │
  └───┴───┴───┴───┘               └───────────┴─────┴─────┘
  Test only cells in frustum / DDA ray + half of neighbors (0 duplicates).
```

## When to use

Frustum culling, occlusion culling (walking walls front-to-back), click/tap raycasting, collision broadphase, proximity AI, chunk streaming and vegetation scattering.

## When to avoid & pitfalls

When `n` is tiny (< 30 objects), where a flat contiguous linear scan wins on simplicity and CPU cache.

## Design decisions in the chapter

### Flat (Grid) or hierarchical (Quadtree/Octree/BVH)?

Flat grids win on fairly uniform maps (`O(1)` math, zero tree hops, trivial DDA/spiral traversal); hierarchies win when huge empty regions coexist with dense clusters.

### Fixed spatial splits or object-dependent splits?

Grids, Quadtrees and Octrees split space at fixed boundaries (cheap for moving objects); **BSP**, **k-d trees** and **BVHs** fit splits to actual object positions (great for static geometry and raycasts, pricier to rebalance).

### Are objects stored only in the partition or also elsewhere?

Storing only in the partition (e.g. doubly-linked cell lists) saves memory; keeping a contiguous master array plus integer indices in the partition gives fast non-spatial sweeps too.

## Choosing the Right Spatial Partition Structure

| Structure | Split Rule | Typical Query | Best Scenario |
| --- | --- | --- | --- |
| Uniform Grid 2D/3D | Flat, fixed | O(1) per cell | Cities, uniform maps, dynamic broadphase |
| Quadtree / Octree | Hierarchical, fixed | O(log n) | Open worlds with vast voids and dense hubs |
| BVH (Bounding Volume) | Hierarchical, object-fit | O(log n) | Raycasting, triangle meshes, tight frustums |
| k-d Tree / BSP | Hierarchical, object-fit | O(log n) | Nearest neighbor, static indoor visibility |

## Cost & verification

- **Cost / trade-off:** Cuts queries from `O(n²)` / `O(n)` to `O(1)` / `O(log n)`; near-zero maintenance cost for static worlds (buildings, streets, trees).
- **How to verify:** Double city area (2x lots and trees) and benchmark frustum culling and tap raycast: with spatial partitioning, street-level CPU cost stays nearly flat.
