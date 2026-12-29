---
name: dirty-flag-lazy-eval
description: "Avoid redundant per-frame matrix cascades, frustum sorts, occlusion horizons, and chunk mesh rebuilds by tracking dirty bits or monotonic version numbers and recomputing lazily only when consumed. Use when expensive derived state is rebuilt even while inputs are static."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 18: Dirty Flag"
  source_pages: "pp. 296-310"
  domain: "rendering"
  part: "VI · Optimization Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md"
---

# Dirty Flag & Version-Stamped Lazy Recomputation

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 18 (pp. 296-310).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Store a monotonic integer `version` (or `dirty` bit + movement threshold epsilon) on inputs and skip recomputation whenever `cachedVersion === inputVersion`, evaluating at most once per frame right before render.

## Workflow checklist

Progress:
- [ ] Step 1: Audit per-frame loops (`update`, `render`, `cull`, `sort`) for derived values recalculated identically across static or TAA-settling frames.
- [ ] Step 2: Add a version stamp or spatial epsilon threshold (e.g. skip LOD/cull sort if camera moved `< 0.05m` and rotated `< 0.002 rad`).
- [ ] Step 3: Propagate dirty flags down hierarchies (`parentDirty || node.dirty`) lazily during the single pre-render traversal, not eagerly on every setter.
- [ ] Step 4: Ensure EVERY code path that mutates an input bumps the version / sets the dirty flag.
- [ ] Step 5: Guard against huge lazy spikes by time-slicing heavy rebuilds (e.g. shadow maps or chunk meshes).

## Structural blueprint

```text
// Camera version stamp skips redundant frustum sort & multi-draw rebuild:
const camStamp = hashCameraMatrices(camera, pageVersion);
if (camStamp === lastCamStamp) return cachedDrawRanges; // 0.00 ms!
lastCamStamp = camStamp;
return rebuildVisibleRanges();
```

## Gotchas & LLM anti-patterns

- Forgetting to set `dirty = true` in just ONE mutation path causes notorious ghost bugs (stale shadows, frozen culling boxes, wrong hitboxes).
- Deferring too much work until one sudden frame causes a massive hitch — combine Dirty Flag with frame-budget slicing for heavy rebuilds.
- Using exact floating-point equality on smoothly damped cameras never triggers the fast path unless you quantize or use a tiny epsilon.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Log recomputation counts over 120 static frames and verify derived sorts/matrices/horizons run `0` times after frame 1, while mutating any input updates within 1 frame.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Catches one of the most common LLM mistakes: redoing expensive culling, sorting, and buffer uploads every single frame when nothing moved.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#dirty-flag
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Soft sun shadows](https://tecnicas-visuais-jogos.vercel.app/t/sombra.md)

### Interactive glossary labs
- Processor (https://tecnicas-visuais-jogos.vercel.app/glossario#cpu)
- Visibility culling (https://tecnicas-visuais-jogos.vercel.app/glossario#culling)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
