---
name: state-machines-hfsm
description: "Replace fragile boolean flag soup (`isLoading && !isFading && hasMesh`) with explicit Finite, Concurrent, or Hierarchical State Machines. Use for character locomotion, AI behaviors, chunk streaming lifecycles, camera modes, and adaptive quality governors."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 7: State & Finite State Machines"
  source_pages: "pp. 97-116"
  domain: "architecture"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md"
---

# Finite & Hierarchical State Machines (FSM / HFSM)

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 7 (pp. 97-116).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Model mutually exclusive lifecycles as an explicit state enum + transition table with mandatory `onEnter` / `onExit` hooks; split orthogonal concerns (e.g. movement vs. weapon) into concurrent FSMs instead of multiplying states.

## Workflow checklist

Progress:
- [ ] Step 1: List every mutually exclusive state and draw the exact allowed transition table (reject illegal transitions loudly in dev).
- [ ] Step 2: Split independent state axes into separate concurrent FSMs to prevent combinatorial state explosion.
- [ ] Step 3: Centralize resource acquisition in `onEnter()` and guaranteed cleanup (timers, `AbortController`, GPU dispose) in `onExit()`.
- [ ] Step 4: Add hysteresis thresholds on continuous triggers (e.g. enter high-LOD at 140m, exit at 165m) to stop rapid oscillation.
- [ ] Step 5: Extract shared sub-state logic into a parent state (HFSM) or pushdown stack (e.g. temporary pause/inspect states).

## Structural blueprint

```text
Chunk Streaming Lifecycle FSM:
  UNLOADED -> QUEUED -> FETCHING -> DECODING -> UPLOADING -> RESIDENT -> EVICTING -> UNLOADED
  Invariant: leaving FETCHING always calls abortController.abort();
             entering EVICTING always calls geometry.dispose() & releases slot.
```

## Gotchas & LLM anti-patterns

- Using 4+ independent booleans (`isJumping`, `isDucking`, `isSliding`, `isClimbing`) creates 16 combinations where 10 are invalid bug states.
- Forgetting hysteresis on frame-rate governors or LOD boundaries causes flickering ping-pong transitions every second.
- Allowing transitions without running `onExit()` leaks in-flight fetches, timers, and sound loops.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Unit-test every valid and invalid state transition, verifying `onExit` cleans up resources on early cancellation and hysteresis prevents boundary thrashing.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

An explicit transition table acts as a formal contract that prevents LLMs from inventing illegal half-states during edits.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#state
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Swimming koi](https://tecnicas-visuais-jogos.vercel.app/t/carpas.md)
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)

### Interactive glossary labs
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
- Animation transition (https://tecnicas-visuais-jogos.vercel.app/glossario#transicao)
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
