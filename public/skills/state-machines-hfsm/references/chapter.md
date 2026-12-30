# Ch. 7: State & Finite State Machines

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 97-116
- **Focus:** Control Flow
- **Skill:** `state-machines-hfsm` (https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=864 (14:24–16:32, 2m 08s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#state

## Core intent

Let an object change behavior cleanly based on internal state using FSMs, concurrent machines, hierarchical states (HFSM) or pushdown stacks.

## How it works in practice

Nystrom opens with 4 real bug hunts: boolean flags (`isJumping`, `isDucking`) invite impossible bugs like air-jumping or releasing duck mid-dive to stand up in mid-air. An FSM replaces flag soup with exactly one valid state at a time.

Each state owns `onEnter()`, `update()` and `onExit()` hooks, guaranteeing deterministic cleanup (such as aborting fetches and calling `geometry.dispose()` when leaving `LOADING`).

To scale past flat FSM limits, the chapter adds 3 extensions: (1) **Concurrent FSMs** (movement independent from weapon state, preventing M x N state explosion), (2) **HFSM** (substates `Standing`/`Ducking` delegate shared inputs to superstate `OnGround`) and (3) **Pushdown Automata** (push `Firing` or `Paused` and pop right back to the exact prior state).

He also states the honest boundary of FSMs: when tactical AI needs dynamic planning or dozens of interacting conditions, graduate to Behavior Trees or planning systems (GOAP).

## Structure & flow

```text
Streaming chunk lifecycle (FSM):
  UNLOADED ─> QUEUED ─> FETCHING ─> DECODING ─> UPLOADING ─> RESIDENT
      ▲         │          │           │            │           │
      └─────────┴──────────┴───────────┴────────────┴──(leave)──┘
            onExit() guarantees AbortController + deterministic dispose()

HFSM:  Superstate [OnGround] ──(Jump)──> [Jumping]
         ├── Substate [Standing]
         └── Substate [Ducking]   (both inherit OnGround transitions)
```

## When to use

Character/AI behavior, streaming chunk lifecycles, adaptive quality governors, camera modes, UI screens and game flow.

## When to avoid & pitfalls

Purely continuous mathematical behavior (interpolation/physics) or deep tactical AI better served by Behavior Trees.

## Design decisions in the chapter

### Enum + `switch` or State objects?

Enum + `switch` is tiny and zero-alloc for 3-6 simple states without internal fields; State objects win when states hold timers, sub-behaviors or rich `onEnter`/`onExit` hooks.

### Static Flyweight states or allocated per transition?

Stateless states can be shared statically (0 allocation). Stateful ones should store timers on the owner or allocate from a pool.

### Where do enter/exit side effects belong?

Always inside `onEnter()` / `onExit()` on the state itself so no transition can forget to swap sprites, stop loops or abort fetches.

## State Machine Variants Compared

| Variant | Solves which limit? | Memory / Cost | Best fit |
| --- | --- | --- | --- |
| Enum + switch | Kills boolean flag soup | Minimal (1 integer) | 3-6 simple states with no internal data |
| Static State FSM | Encapsulates enter/exit hooks | 0 alloc (Flyweight) | Stateless states with distinct behaviors |
| Concurrent FSM | Prevents M x N state explosion | 2+ state pointers | Orthogonal axes (locomotion x weapon) |
| HFSM (Hierarchical) | Eliminates duplicated transitions | Delegation chain | Substates sharing parent rules (OnGround) |
| Pushdown Stack | Remembers exact prior state | Small fixed stack | Pause, temporary firing, nested menus |

## Cost & verification

- **Cost / trade-off:** Minimal CPU (one branch or switch); prevents inconsistent state bugs and resource leaks on cancellation.
- **How to verify:** Log current state and transition cause; interrupt operations mid-flight (turn away while a chunk loads) to verify `onExit()` leaves zero leaks.
