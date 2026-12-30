# Ch. 8: Double Buffer

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 117-132
- **Focus:** Sequencing & Render
- **Skill:** `double-buffer-atomic-swap` (https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=992 (16:32–18:40, 2m 08s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#double-buffer

## Core intent

Make a sequence of slow incremental writes appear instantaneous and atomic to readers.

## How it works in practice

Maintain two identical buffers: a **current** buffer (read-only for display or queries) and a **next** buffer (write-only for the producer).

In classic graphics, while rendering writes pixels to the backbuffer, the display scans out the intact frontbuffer — eliminating tearing. `swap()` flips only the two pointers in `O(1)`.

In Nystrom’s famous AI slapstick example (three actors slapping each other on stage), mutating actors in-place causes **order bias**: Actor 0 slapping Actor 1 cascades across the entire room in a single tick depending purely on array order! Double-buffering `currentSlapped` / `nextSlapped` lets every actor read the prior tick and write the next tick simultaneously.

The exact same pattern hides multi-frame work: draw a shadow cascade across 4 frames or compact a vertex page into a spare buffer, then swap atomically on completion.

## Structure & flow

```text
Frame N:   [Buffer A: reading/displaying]   [Buffer B: writing in slices...]
                                  │
                     swap() (flip pointers in O(1))
                                  ▼
Frame N+1: [Buffer B: reading/displaying]   [Buffer A: ready for next write]

Order-independent AI / Cellular Automata:
  read(currentState[neighbor]) ──> write(nextState[self]) ──> swap() at tick end
```

## When to use

Swap chains, TAA history ping-pong targets, multi-frame spread shadow maps, incremental vertex-page compaction, AI/cellular automata and worker handoffs.

## When to avoid & pitfalls

When doubling a huge mobile VRAM target pushes total GPU memory past the device budget (prefer sliced partial updates instead).

## Design decisions in the chapter

### Swap pointers or copy buffer contents?

Swapping pointers is `O(1)` and instant, but requires overwriting or clearing the entire next buffer (or ping-ponging history).

### What granularity should be buffered?

Either one monolithic buffer (framebuffer, shadow map) or per-entity `current`/`next` fields swapped together at tick end.

### What if 2x memory hurts mobile VRAM?

On high-DPR phones, size auxiliary ping-pong targets at half resolution or update only dirty sub-regions.

## Cost & verification

- **Cost / trade-off:** `O(1)` swap; main cost is **2x memory** for the buffered resource.
- **How to verify:** Spread a shadow-map rebuild over 4 frames and confirm the player never sees half-drawn shadows or flicker during the swap.
