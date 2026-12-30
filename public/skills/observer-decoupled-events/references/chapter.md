# Ch. 4: Observer

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 50-66
- **Focus:** Decoupling
- **Skill:** `observer-decoupled-events` (https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=506 (08:26–10:27, 2m 01s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#observer

## Core intent

Allow one subsystem to notify interested listeners when something happens without knowing who is listening.

## How it works in practice

A subject (physics, weather, quality governor) holds a list of observers and invokes `notify(event)` when state changes without importing audio, achievements or HUD code.

Nystrom debunks two myths: (1) Observer is not inherently slow — it is a tight synchronous loop of function calls with no threads or queuing; (2) however, because it is synchronous, one heavy listener immediately stalls the emitter.

To avoid dynamic heap allocations on subscribe/unsubscribe, the book shows two production patterns: an **intrusive linked list** (`next_` inside each observer — zero allocations, but 1 subject per observer) and a **fixed pool of list nodes** (supports observing many subjects with zero heap churn).

He also flags a key maintenance caveat ("What is going on?"): because wiring happens dynamically at runtime, overusing Observer breaks static code traceability — reserve it strictly for genuinely unrelated domains.

## Structure & flow

```text
Subject (e.g. QualityChanged / Collision)
  ├── intrusive list or node pool ──> [Audio] ──> [HUD] ──> [ShadowMap]
  └── notify(event) calls each listener inline on the same stack (synchronous!)
  ! Destructor / dispose() MUST unsubscribe (prevents lapsed-listener leaks)
```

## When to use

Cross-domain notifications (physics to sound/achievements, scene change to HUD, WebGL context loss to recovery).

## When to avoid & pitfalls

Inside tight per-frame/per-particle loops, within one cohesive domain (where direct calls read far clearer), or deep chains A -> B -> C.

## Design decisions in the chapter

### What happens when an observer or subject is destroyed?

The classic lapsed-listener leak: in JS/C# forgotten closures pin megabytes in RAM; in C++ they become dangling pointers. A doubly-linked intrusive list unlinks itself in `O(1)` on destroy; dying subjects can also emit a `DESTROYED` event.

### Dynamic array, intrusive linked list or node pool?

Dynamic arrays allocate and resize; intrusive lists allocate nothing but allow 1 subject per observer; a preallocated pool of `{ observer, next }` nodes supports many-to-many subscriptions with zero heap churn.

### Synchronous (Observer) or asynchronous (Event Queue)?

Observer executes inline (zero latency, risks stalling or re-entrancy); switch to Event Queue when you need frame-budgeted deferral.

## Cost & verification

- **Cost / trade-off:** Fast dispatch, but synchronous; high memory-leak risk and lower static traceability if overused.
- **How to verify:** Open and close a scene 10 times and inspect a heap snapshot to verify listener/closure counts do not climb.
