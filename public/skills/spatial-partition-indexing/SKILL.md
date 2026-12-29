---
name: spatial-partition-indexing
description: "Turn O(N) frustum culling, raycasting, and O(N^2) collision/proximity queries into O(1) or O(log N) lookups by indexing entities by position. Use whenever scenes grow past ~200 objects, raycast picking traverses the whole scene graph, or collision checks slow down."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 20: Spatial Partition"
  source_pages: "pp. 325-341"
  domain: "space"
  part: "VI · Optimization Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md"
---

# Spatial Partitioning (Grid, Quadtree, Octree & BVH)

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 20 (pp. 325-341).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Default to a 2D Uniform Grid (cell size ~1.5-2x average query/object radius, packed integer cell keys) for roughly uniform maps like cities and battlefields; use Quadtree/Octree for highly clustered worlds and BVH for 3D raycasting/static triangles.

## Workflow checklist

Progress:
- [ ] Step 1: Measure spatial distribution: choose Uniform Grid (uniform density, O(1) cell lookup), Quadtree/Octree (huge empty voids + dense clusters), or BVH (raycasts & tight 3D bounds).
- [ ] Step 2: Tune cell size so most objects span 1-2 cells and empty cells cost near-zero memory (spatial hash or flat 2D array).
- [ ] Step 3: Store per-cell AABBs so frustum culling rejects entire cells before touching individual items.
- [ ] Step 4: Step raycasts/picking via 2D/3D DDA grid traversal (testing only the 2-5 intersected cells) instead of `scene.traverse()`.
- [ ] Step 5: Track each dynamic object’s cell index and update the grid only when it crosses a cell boundary.

## Structural blueprint

```text
// Zero-allocation packed integer cell key (replaces "${ix} ${iy}" strings!):
const cellKey = (ix, iy) => ((ix + 32768) << 16) | ((iy + 32768) & 0xffff);
// Frustum / DDA raycast tests only cells overlapping view or ray -> O(visible).
```

## Gotchas & LLM anti-patterns

- Building string cell keys like `` `${Math.floor(x/64)} ${Math.floor(z/64)}` `` every frame allocates millions of garbage strings.
- Testing `raycaster.intersectObjects(scene.children, true)` scales linearly with the whole world and freezes clicks in large cities.
- Forgetting objects that straddle cell boundaries causes missed collisions or pop-out at cell seams — either check neighbor cells or insert into all overlapped cells.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify >= 70% of off-screen geometry is rejected in `< 0.8 ms/frame` and click/raycast latency stays `< 0.2 ms` even when total world objects grow 10x.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Spatial partitioning is the single highest-leverage fix when an LLM prototype works on 1 block but collapses on an entire city.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#spatial-partition
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Plant scattering](https://tecnicas-visuais-jogos.vercel.app/t/dispersao.md)
- [Ringed terrain mesh](https://tecnicas-visuais-jogos.vercel.app/t/clipmap.md)

### Interactive glossary labs
- Visibility culling (https://tecnicas-visuais-jogos.vercel.app/glossario#culling)
- Ray query (https://tecnicas-visuais-jogos.vercel.app/glossario#raio)
- Collision layers (https://tecnicas-visuais-jogos.vercel.app/glossario#colisao)
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
