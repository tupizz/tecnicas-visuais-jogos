# Ch. 18: Dirty Flag

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 296-310
- **Focus:** Core Optimization
- **Skill:** `dirty-flag-lazy-eval` (https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=2224 (37:04–39:04, 2m 00s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#dirty-flag

## Core intent

Avoid expensive redundant recomputation by deferring derived work until the result is actually needed — and only when inputs changed.

## How it works in practice

In Nystrom’s classic scene-graph example (pirate ship -> mast -> crow’s nest -> pirate -> parrot), updating local transforms during physics would trigger redundant matrix multiplications before a single pixel is drawn.

With Dirty Flag, every local mutation merely sets `dirty = true` (or increments a version stamp) in `O(1)` without multiplying any matrix immediately.

During the single top-down render traversal, the engine propagates `dirty |= node.dirty`: clean subtrees reuse cached world matrices in `O(1)`; dirty branches multiply `parentWorld * local` once and clear the flag.

The exact same rule skips redundant frustum culling, batch sorting, occlusion skylines and static shadow maps whenever camera or world inputs have not changed.

## Structure & flow

```text
Physics (many edits): moveShip(); movePirate(); ──> dirty = true (0 matrices!)
                                                             │
Render (1 top-down pass):
  render(parentWorld, parentDirty):
    dirty = parentDirty || this.dirty
    if (dirty) { this.world = parentWorld * this.local; this.dirty = false; }
```

## When to use

Scene graph world transforms, frustum culling and multi-draw sorting when the camera has not moved, distance LOD switching, occlusion skylines when only rotating in place, static shadow maps and UI layout.

## When to avoid & pitfalls

When inputs change and are read every single frame anyway, or when deferring too long triggers a giant stall when finally read.

## Design decisions in the chapter

### When should the flag be cleared?

Three options: (1) lazily on demand (maximum savings, watch for spikes on heavy work), (2) at fixed frame checkpoints (predictable pre-render pass) or (3) asynchronously in background slices.

### How fine-grained should tracking be?

Too coarse (whole scene) recomputes unchanged work; too fine (per vertex) wastes memory managing flags. Track per hierarchy node, chunk, page or camera.

### Boolean flag or monotonic version stamp?

An integer `version++` shines when multiple independent readers (e.g. main camera and shadow cascade) must each know whether data changed since their own last read.

## Cost & verification

- **Cost / trade-off:** 1 bit or integer version; main risk is forgetting to mark `dirty = true` on a mutation path (stale visuals).
- **How to verify:** Hold the camera still and profile CPU preparation: frustum culling, batch sorting and static map updates should drop near zero.
