---
name: event-queue-frame-budget
description: "Decouple when work or notifications are produced from when they are processed using a fixed-capacity ring buffer with coalescing, priority, and per-frame time/byte budgets. Use for audio triggers, streaming/GPU upload queues, shadow invalidations, and worker messaging."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 15: Event Queue"
  source_pages: "pp. 240-258"
  domain: "loops"
  part: "V · Decoupling Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md"
---

# Ring-Buffer Event Queue & Frame-Budget Draining

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 15 (pp. 240-258).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Use a preallocated fixed-size ring buffer (zero dynamic resizing), coalesce duplicate events within the same frame, cancel obsolete requests (e.g. out-of-range chunks), and drain only until the frame budget (e.g. 2 ms or 4 MB GPU upload) is spent.

## Workflow checklist

Progress:
- [ ] Step 1: Preallocate a fixed ring buffer sized for realistic peak bursts plus an explicit overflow policy (drop lowest priority or coalesce).
- [ ] Step 2: Coalesce redundant requests (e.g. 5 simultaneous footstep or shadow-dirty events merge into 1).
- [ ] Step 3: Attach cancellation predicates or version stamps so stale jobs from previous camera positions are discarded in O(1).
- [ ] Step 4: Drain the queue inside the main loop with an explicit time/byte budget (`elapsed < 2.0ms && bytes < 4MB`).
- [ ] Step 5: Guard against infinite feedback loops where consuming event A synchronously enqueues another event A.

## Structural blueprint

```text
// Priority / budgeted GPU upload drain:
let spentMs = 0, spentBytes = 0;
while (queue.size && spentMs < 2.0 && spentBytes < 4_000_000) {
  const job = queue.popHighestPriority();
  if (job.isStale(camera)) { job.cancel(); continue; }
  spentBytes += uploadToGPU(job);
  spentMs = performance.now() - start;
}
```

## Gotchas & LLM anti-patterns

- Unbounded `array.shift()` queues allocate memory and cost O(N) per pop — always use head/tail ring indices or a binary heap.
- Draining the entire queue unconditionally in one frame turns async streaming back into a massive 200 ms stutter.
- Failing to coalesce duplicate sounds triggers 10 identical clips in the same millisecond, causing harsh digital clipping.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Flood the queue with 500 rapid chunk/audio requests during camera flight and verify p99 frame time stays below target budget with zero stale work executed.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

A single budgeted queue prevents async AI/worker tasks from ever spiking frame pacing.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#event-queue
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Soft sun shadows](https://tecnicas-visuais-jogos.vercel.app/t/sombra.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)

### Interactive glossary labs
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
