# Ch. 2: Command

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 28-39
- **Focus:** Decoupling
- **Skill:** `command-pattern-replay` (https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=241 (04:01–06:21, 2m 20s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#command

## Core intent

Encapsulate a method call or action request as a first-class data object so you can remap controls, queue work, record replays and undo/redo actions.

## How it works in practice

Instead of binding a key directly to `jump()`, the input handler emits a parameterized command (`execute(actor)`). Control remapping becomes swapping entries in a binding table.

Because a command is plain data decoupled from its source, the exact same pipeline drives player controls, AI agents, deterministic replays, networked lockstep and GPU/streaming command queues.

For full `undo`/`redo`, store executed commands in a list with a `current` cursor: undo invokes `cmd.undo()` and steps back; redo steps forward and re-executes; executing a fresh command mid-history truncates the stale redo branch.

In languages with first-class functions and closures (JS/TS, C++11 lambdas), Nystrom notes that a lightweight command can be a plain closure or flat record `{ kind, actor, payload }` instead of a class hierarchy.

## Structure & flow

```text
Input / AI ──> Command { kind, target, payload, priorState }
                    │
                    ├──> execute(actor) (applies action to actor/scene)
                    ├──> undo()         (restores priorState)
                    └──> serialize()    (replay, network or frame queue)

Undo/Redo Stack: [ cmd0 | cmd1 | cmd2 | cmd3 ]  (new cmd truncates after current)
                                  ▲ current
```

## When to use

Remappable controls, RTS/AI order queues, level editors with undo/redo, deterministic benchmark routes and GPU/streaming command queues.

## When to avoid & pitfalls

Allocating `new Command()` every frame in garbage-collected runtimes without pooling or reusing immutable command objects.

## Design decisions in the chapter

### Polymorphic class, closure or flat struct/record?

Flat records in a ring buffer avoid heap allocations and stay cache-friendly; closures or classes help mainly in tools with rich undo logic.

### Bind the actor inside the command or pass it at execute time?

Passing the actor to `execute(actor)` lets you share one immutable command instance (Flyweight-style) across player and AI; undoable commands still capture the actor and prior state per edit.

### How do you prevent history memory churn?

Cap undo history in a fixed ring buffer (e.g. last 128 commands) or recycle command records from an Object Pool.

## Cost & verification

- **Cost / trade-off:** Very low CPU cost; watch heap allocations if commands are created per frame without an Object Pool.
- **How to verify:** Record a short walk/camera command stream and replay it twice: path and measured frame times should match.
