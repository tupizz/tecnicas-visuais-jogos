---
name: command-pattern-replay
description: "Encapsulate player actions, AI orders, editor edits, and GPU work as serializable Command records. Use when implementing remappable controls, undo/redo in editors, AI agent playtesting, deterministic replays, or budgeted frame command queues."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 2: Command"
  source_pages: "pp. 28-39"
  domain: "architecture"
  part: "II · Design Patterns Revisited"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay/SKILL.md"
---

# Command Pattern for Input, Undo & Deterministic Replay

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 2 (pp. 28-39).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Store commands as flat, pooled plain-data records (`{ tick, kind, actorId, payload, priorState }`) in a ring buffer rather than allocating polymorphic `new Command()` classes every frame.

## Workflow checklist

Progress:
- [ ] Step 1: Define a typed Command union/struct separating input binding (key/touch/pad) from logical game actions.
- [ ] Step 2: Pass the target `actor` at execution time (`execute(cmd, world)`) so the same commands drive players, AI bots, and replay logs.
- [ ] Step 3: Record minimal reversible state (`priorState`) only for commands that require editor undo/redo.
- [ ] Step 4: Pair the command stream with a fixed timestep and seeded PRNG to enable deterministic headless replay.
- [ ] Step 5: Preallocate or reuse command slots to avoid per-frame garbage collection churn.

## Structural blueprint

```text
// Flat pooled command record (0 heap allocs per tick)
type Cmd = { tick: number; kind: number; actor: number; a: number; b: number };
// Input / AI / Replay all emit into the exact same queue:
commandQueue.push(tick, CMD_JUMP, playerId, holdMs, 0);
// Headless replay verifies bug fixes at 100x speed!
```

## Gotchas & LLM anti-patterns

- Allocating `new JumpCommand(player)` inside the input loop triggers mobile GC pauses.
- Reading `Math.random()` or `Date.now()` inside `execute()` silently breaks replay determinism — always inject the tick seed.
- Baking the actor reference inside the command prevents sharing commands between human players and AI test harnesses.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Record a 10-second command log, replay it twice from the same initial seed, and assert identical final world-state checksums.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Serializable Command logs let AI coding agents playtest their own game headlessly at 100x speed, reproduce bugs, and verify fixes automatically.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#command
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
