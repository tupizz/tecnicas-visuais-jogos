# Ch. 15: Event Queue

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 240-258
- **Focus:** Async & Budgets
- **Skill:** `event-queue-frame-budget` (https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#event-queue

## Core intent

Decouple **when** a message or job is sent from **when** it is processed, using a FIFO queue (often a fixed ring buffer).

## How it works in practice

Producers push compact records to the tail of the queue and return immediately, with zero dynamic allocations when backed by a fixed ring buffer.

Consumers drain the queue at the right point in the frame under a strict time or byte budget (time-slicing), prioritizing, **coalescing** duplicates and canceling stale entries.

Classic example from the book: an audio queue merges 5 simultaneous collisions in one frame into 1 sound at the loudest volume instead of clipping channels.

## Structure & flow

```text
Fixed Ring Buffer: [ ev3 | ev4 | ev5 |  -  |  -  | ev1 | ev2 ]
                                 ▲                 ▲
                               tail              head
Producer: enqueue(ev) in O(1) (or coalesce duplicate)
Consumer: drain N items within the frame ms / MB budget
```

## When to use

Audio mixing, GPU upload queues, chunk streaming, Web Worker job dispatch, shadow-map invalidation and buffered input events.

## When to avoid & pitfalls

As a blanket replacement for simple direct calls: queues hide control flow, add 1+ frame latency and can create subtle feedback loops.

## Design decisions in the chapter

### Events (broadcast) or messages/jobs (single consumer)?

Events allow multiple listeners; directed job queues simplify worker and GPU upload pipelines.

### How do you handle bursts and staleness?

Use **coalescing** (upgrade priority instead of duplicating a pending request) and **cancellation** (drop chunks that left view before finishing).

## Cost & verification

- **Cost / trade-off:** Ring buffer is `O(1)` with zero allocation; introduces controlled latency of one or more frames.
- **How to verify:** Fire 50 sound or chunk requests in one frame: the queue should coalesce/prioritize and keep frame time under budget without spikes.
