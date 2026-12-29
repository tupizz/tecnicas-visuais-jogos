# Ch. 18: Dirty Flag

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 296-310
- **Focus:** Core Optimization
- **Skill:** `dirty-flag-lazy-eval` (https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#dirty-flag

## Core intent

Avoid expensive redundant recomputation by deferring derived work until the result is actually needed — and only when inputs changed.

## How it works in practice

Primary state (local scene transforms, camera matrices, edited lot geometry) changes often, and expensive derived data (world matrices, sorted multi-draw lists, shadow maps, occlusion skylines) depends on it.

Mutations simply set a boolean `dirty = true` (or bump a version integer) in `O(1)` without recomputing immediately.

When the consumer needs the derived result (e.g. at draw time), it reuses the cached output if clean, or recomputes once and clears the flag if dirty.

## Structure & flow

```text
moveCamera() or editLot() ──> dirty = true (O(1), zero work)
                                  │
at render time: if (!dirty) reuseCachedResult()
                else        recompute(); dirty = false
```

## When to use

Scene graph world transforms, frustum culling and multi-draw sorting when the camera has not moved, distance LOD switching, occlusion skylines when only rotating in place, static shadow maps and UI layout.

## When to avoid & pitfalls

When inputs change and are read every single frame anyway, or when deferring too long triggers a giant stall when finally read.

## Design decisions in the chapter

### When should the flag be cleared?

On demand at read time (maximum savings), at fixed frame checkpoints (prevents sudden spikes) or asynchronously in background slices.

### How fine-grained should tracking be?

Too coarse (whole scene) recomputes unchanged work; too fine (per vertex) wastes memory managing flags. Track per chunk, page or camera.

## Cost & verification

- **Cost / trade-off:** 1 bit or integer version; main risk is forgetting to mark `dirty = true` on a mutation path (stale visuals).
- **How to verify:** Hold the camera still and profile CPU preparation: frustum culling, batch sorting and static map updates should drop near zero.
