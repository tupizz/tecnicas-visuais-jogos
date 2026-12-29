---
name: double-buffer-atomic-swap
description: "Eliminate mid-update tearing, order-dependent simulation bias, and multi-frame build artifacts using paired read/write buffers swapped atomically. Use for framebuffers, TAA history ping-pong, sliced shadow map redraws, cellular automata, and worker handoffs."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 8: Double Buffer"
  source_pages: "pp. 117-132"
  domain: "rendering"
  part: "III · Sequencing Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md"
---

# Double Buffering & Atomic Multi-Frame Swaps

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 8 (pp. 117-132).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep readers pointed strictly at the stable front buffer while writers populate the back buffer across 1 or N frames; flip references in O(1) only when the back buffer is 100% complete.

## Workflow checklist

Progress:
- [ ] Step 1: Identify state that is both read and written in the same tick (e.g. physics/AI neighbors, TAA history) or built incrementally across frames.
- [ ] Step 2: Allocate two matching buffer slots (`front`/`read` and `back`/`write`) upfront — never reallocate on swap.
- [ ] Step 3: Verify readers never touch `back` and writers never mutate `front`.
- [ ] Step 4: Swap pointers/handles atomically at the frame sync boundary (or on completion of the final time-slice).
- [ ] Step 5: Account for the 2x memory footprint in VRAM budgets (critical on mobile Retina render targets).

## Structural blueprint

```text
// Sliced shadow map / TAA / worker double buffer:
let readBuf = bufA, writeBuf = bufB;
function onBuildComplete() { [readBuf, writeBuf] = [writeBuf, readBuf]; } // O(1) atomic swap
```

## Gotchas & LLM anti-patterns

- Double-buffering large `HalfFloat` full-screen targets on high-DPR phones can silently add 30-50 MB of VRAM — size targets conservatively.
- Forgetting to clear or copy unchanged regions into `writeBuf` after a swap causes stale ghost frames to reappear two ticks later.
- Mutating an entity array in-place while neighbors read from the same array makes simulation outcomes depend on iteration order.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Confirm zero visual tearing/partial geometry during multi-frame rebuilds and verify total doubled buffer bytes stay inside the platform VRAM budget.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Makes multi-frame async work (workers, sliced GPU uploads, shadow cascades) completely invisible to the player.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#double-buffer
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)
- [Soft sun shadows](https://tecnicas-visuais-jogos.vercel.app/t/sombra.md)
- [Water reflection](https://tecnicas-visuais-jogos.vercel.app/t/reflexo.md)

### Interactive glossary labs
- Image memory (https://tecnicas-visuais-jogos.vercel.app/glossario#framebuffer)
- Temporal smoothing (https://tecnicas-visuais-jogos.vercel.app/glossario#taa)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
