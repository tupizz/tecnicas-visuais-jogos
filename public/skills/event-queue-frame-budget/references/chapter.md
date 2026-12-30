# Ch. 15: Event Queue

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 240-258
- **Focus:** Async & Budgets
- **Skill:** `event-queue-frame-budget` (https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1863 (31:03–33:02, 1m 59s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#event-queue

## Core intent

Decouple **when** a message or job is sent from **when** it is processed, using a FIFO queue (often a fixed ring buffer).

## How it works in practice

Producers push compact records to the tail of the queue and return immediately, with zero dynamic allocations when backed by a fixed **ring buffer** (`tail = (tail + 1) % MAX`).

Consumers drain the queue at the right point in the frame under a strict time or byte budget (time-slicing), prioritizing, **coalescing** duplicates and canceling stale entries.

In Nystrom’s classic audio example, 5 simultaneous collisions in one frame merge in the queue into **1 sound** at the loudest volume instead of distorting channels.

The chapter warns against global queues: feedback loops where handling A enqueues B and B enqueues A surface late and are hard to trace; keep queues narrow and directed.

## Structure & flow

```text
Fixed Ring Buffer: [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Producer: enqueue(ev) in O(1) (or coalesce duplicate already queued)
Consumer: drain N items within the frame budget (e.g. <= 2 ms / <= 4 MB)
```

## When to use

Audio mixing, GPU upload queues, chunk streaming, Web Worker job dispatch, shadow-map invalidation and buffered input events.

## When to avoid & pitfalls

As a blanket replacement for simple direct calls: queues hide control flow, add 1+ frame latency and can create subtle feedback loops.

## Design decisions in the chapter

### Events (past fact) or messages/jobs (request)?

Events broadcast "something happened" to many listeners; messages/jobs tell one target subsystem "do this" (audio, GPU upload).

### Who can read from the queue?

Three topologies: **Single-cast** (1 reader — simplest), **Broadcast** (all listeners receive — watch copies) or **Work Queue** (multiple workers pull 1 job each — needs synchronization).

### Who can write to the queue?

A single producer needs no locks; multiple producers across threads/workers need thread safety (mutex or lock-free MPSC ring buffer).

### What is the lifetime / ownership of queued objects?

Copy small structs by value directly inside the ring buffer (best cache, zero heap!); for large payloads, transfer ownership (`move`/`Transferable`) or refcount.

## Async Queue Topologies vs. Synchronous Observer

| Topology | Readers | Latency | Best fit |
| --- | --- | --- | --- |
| Observer (sync) | Many | 0 frames (inline call) | Lightweight immediate reactions (HUD, flags) |
| Single-Cast Queue | 1 consumer | 1+ frames (budgeted) | Audio mixer, GPU upload queue |
| Broadcast Queue | All subscribers | 1+ frames | Global gameplay/achievement events |
| Work Queue | Worker pool | Async parallel | Chunk decode, pathfinding, generation |

## Cost & verification

- **Cost / trade-off:** Ring buffer is `O(1)` with zero allocation; introduces controlled latency of one or more frames.
- **How to verify:** Fire 50 sound or chunk requests in one frame: the queue should coalesce/prioritize and keep frame time under budget without spikes.
