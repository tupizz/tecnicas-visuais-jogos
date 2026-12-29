---
name: job-system-multicore-loop
description: "Scale work across CPU cores using a work-stealing Job System, abstract timelines (real vs. game clocks), and zero-copy Transferable workers instead of unbalanced one-thread-per-subsystem designs. Use when offloading chunk generation, decompression, culling, or animation across threads."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 7: Game Loop, Time & Multiprocessor Job Systems"
  source_pages: "pp. 339-380"
  domain: "loops"
  part: "II · Low-Level Engine Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md"
---

# Multiprocessor Job Systems, Timelines & Zero-Copy Workers

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 7 (pp. 339-380).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Split heavy background work into small stateless jobs drained by a fixed worker pool (1 lean worker on mobile iOS to avoid RAM duplication; 2-4 workers on desktop), transferring flat `ArrayBuffer`s zero-copy and guarding against stale replies via generation tokens.

## Workflow checklist

Progress:
- [ ] Step 1: Separate abstract clocks: `realClock` (UI, fades, streaming) vs. `gameClock` (pausable, slow-mo simulation) vs. local entity timelines.
- [ ] Step 2: Decompose heavy tasks (chunk decode, mesh gen, pathing) into small independent jobs with explicit DAG dependencies.
- [ ] Step 3: Pass flat `TypedArray`s via `postMessage(msg, [buf])` Transferables — never `structuredClone` giant JS object graphs.
- [ ] Step 4: On native threads, pad per-thread hot counters to 64-byte cache-line boundaries to eliminate false sharing.
- [ ] Step 5: Stamp every async job with a `sessionVersion` so stale worker completions after a scene/seed change are discarded immediately.

## Structural blueprint

```text
Main Thread: enqueueJob({ id, sessionVer, buf }) --[Transfer 0-copy]--> Worker Pool
Worker Pool: stateless worker drains highest-priority chunk job
Main Thread: if (reply.sessionVer === currentVer) sliceUploadToGPU(reply.buf);
```

## Gotchas & LLM anti-patterns

- Spawning 4+ Web Workers on iOS Safari that each hold a copy of world data multiplies peak RAM and triggers instant tab termination (jetsam).
- Using `postMessage(giantJSObject)` without Transferables freezes both threads during structured cloning.
- False sharing (two threads writing adjacent integers in the same 64B cache line) destroys multicore scaling silently.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Profile main-thread frame times during heavy streaming/generation and confirm worker handoff takes `< 0.3 ms` with peak mobile RAM within budget.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Gives AI agents a safe, repeatable recipe for real browser/native parallelism without memory blowups or race conditions.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#loop-multiprocessamento
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Wind gusts in the grass](https://tecnicas-visuais-jogos.vercel.app/t/vento.md)
- [Wave function collapse](https://tecnicas-visuais-jogos.vercel.app/t/wfc.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
