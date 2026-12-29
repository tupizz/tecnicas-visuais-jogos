# Ch. 8: Double Buffer

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 117-132
- **Focus:** Sequencing & Render
- **Skill:** `double-buffer-atomic-swap` (https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#double-buffer

## Core intent

Make a sequence of slow incremental writes appear instantaneous and atomic to readers.

## How it works in practice

Maintain two identical buffers: a **current** buffer (read-only for display or queries) and a **next** buffer (write-only for the producer).

While the producer writes pixels, updates cellular agents or renders a shadow cascade across several frames, readers keep seeing the intact current buffer with zero tearing or half-baked state.

When writing completes, `swap()` flips only the two references in `O(1)` time without copying data.

## Structure & flow

```text
Frame N:   [Buffer A: reading/displaying]   [Buffer B: writing in slices...]
                                  │
                     swap() (flip pointers in O(1))
                                  ▼
Frame N+1: [Buffer B: reading/displaying]   [Buffer A: ready for next write]
```

## When to use

Swap chains, TAA history ping-pong targets, multi-frame spread shadow maps, incremental vertex-page compaction, simulation step isolation and worker handoffs.

## When to avoid & pitfalls

When doubling a huge mobile VRAM target pushes total GPU memory past the device budget (prefer sliced partial updates instead).

## Design decisions in the chapter

### Swap pointers or copy buffer contents?

Swapping pointers is `O(1)` and instant, but requires overwriting or clearing the entire next buffer (or ping-ponging with history).

### What granularity should be buffered?

Either one monolithic buffer (framebuffer, shadow map) or per-entity `current`/`next` fields.

## Cost & verification

- **Cost / trade-off:** `O(1)` swap; main cost is **2x memory** for the buffered resource.
- **How to verify:** Spread a shadow-map rebuild over 4 frames and confirm the player never sees half-drawn shadows or flicker during the swap.
