# Ch. 7: State & Finite State Machines

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 97-116
- **Focus:** Control Flow
- **Skill:** `state-machines-hfsm` (https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#state

## Core intent

Let an object change behavior cleanly based on internal state using FSMs, concurrent machines, hierarchical states (HFSM) or pushdown stacks.

## How it works in practice

Instead of tangled booleans (`isJumping`, `isDucking`, `isLoading`) that permit impossible combinations, an FSM enforces exactly one valid state at a time.

Each state owns `onEnter()`, `update()` and `onExit()` hooks, guaranteeing deterministic cleanup (such as aborting fetches and calling `geometry.dispose()` when leaving `LOADING`).

Beyond basic FSMs, the chapter introduces: (1) **Concurrent FSMs** (movement independent from equipment), (2) **HFSM** (substates inherit shared transitions from a superstate like `OnGround`) and (3) **Pushdown Automata** (push `Paused` or `Firing` and pop right back to the previous state).

## Structure & flow

```text
Streaming chunk lifecycle (FSM):
  UNLOADED ─> QUEUED ─> FETCHING ─> DECODING ─> UPLOADING ─> RESIDENT
      ▲         │          │           │            │           │
      └─────────┴──────────┴───────────┴────────────┴──(leave)──┘
            onExit() guarantees AbortController + deterministic dispose()
```

## When to use

Character/AI behavior, streaming chunk lifecycles, adaptive quality governors, UI screens and game flow.

## When to avoid & pitfalls

Purely continuous mathematical behavior (interpolation/physics) or deep tactical AI better served by Behavior Trees.

## Design decisions in the chapter

### Static Flyweight states or allocated per transition?

Stateless states can be shared statically (0 allocation). Stateful ones should store timers on the owner or allocate from a pool.

### Where do enter/exit side effects belong?

Always inside `onEnter()` / `onExit()` on the state itself so no transition can forget to clean up timers, sounds or GPU handles.

## Cost & verification

- **Cost / trade-off:** Minimal CPU (one branch or switch); prevents inconsistent state bugs and resource leaks on cancellation.
- **How to verify:** Log current state and transition cause; interrupt operations mid-flight (turn away while a chunk loads) to verify `onExit()` leaves zero leaks.
