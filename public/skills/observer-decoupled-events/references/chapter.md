# Ch. 4: Observer

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 50-66
- **Focus:** Decoupling
- **Skill:** `observer-decoupled-events` (https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#observer

## Core intent

Allow one subsystem to notify interested listeners when something happens without knowing who is listening.

## How it works in practice

A subject (physics, weather, quality governor) holds a list of observers and invokes `notify(event)` when state changes.

Unrelated domains such as audio, achievements, HUD or shadow-map invalidation subscribe without polluting the subject with cross-dependencies.

For high-performance engines, Nystrom highlights intrusive linked lists of observers (zero heap allocation on subscribe/unsubscribe) or a fixed pool of listener nodes.

## Structure & flow

```text
Subject (e.g. QualityChanged / Collision)
  ├── listeners ──> [Audio] ──> [HUD] ──> [ShadowMap]
  └── notify(event) calls each listener synchronously
```

## When to use

Cross-domain notifications (physics to sound/achievements, scene change to HUD, WebGL context loss to recovery).

## When to avoid & pitfalls

Inside tight per-frame/per-particle loops, or deep chains where A notifies B which notifies C and execution order becomes untraceable.

## Design decisions in the chapter

### What happens when an observer is destroyed?

The classic lapsed-listener leak: in JS/C# forgotten closures pin megabytes in memory; in C++ they become dangling pointers. Always unsubscribe in `dispose()`.

### Dynamic array or intrusive linked list?

Intrusive lists eliminate heap allocations, though each observer can only watch one subject per next-pointer unless backed by a node pool.

### Synchronous (Observer) or asynchronous (Event Queue)?

Observer runs inline on the caller stack (can stall the emitter); switch to Event Queue when you need frame-budgeted deferral.

## Cost & verification

- **Cost / trade-off:** Fast dispatch, but synchronous; high memory-leak risk if subscriptions are not cleaned up.
- **How to verify:** Open and close a scene 10 times and inspect a heap snapshot to verify listener/closure counts do not climb.
