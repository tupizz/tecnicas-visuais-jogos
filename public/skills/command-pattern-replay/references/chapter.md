# Ch. 2: Command

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 28-39
- **Focus:** Decoupling
- **Skill:** `command-pattern-replay` (https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#command

## Core intent

Encapsulate a method call or action request as a first-class data object so you can remap controls, queue work, record replays and undo actions.

## How it works in practice

Instead of binding a key directly to `jump()`, the input handler emits a parameterized command (`execute(actor)`).

Because a command is plain data, the same stream drives player controls, AI agents, deterministic replays, networked lockstep and editor undo/redo stacks.

To support undo, each command stores the minimal prior state needed (such as previous tile coordinates) and implements `undo()`.

## Structure & flow

```text
Input / AI ──> Command { kind, target, payload, priorState }
                    │
                    ├──> execute()    (applies action to actor/scene)
                    ├──> undo()       (restores priorState)
                    └──> serialize()  (replay, network or frame queue)
```

## When to use

Remappable controls, RTS/AI order queues, level editors with undo/redo, deterministic benchmark routes and GPU/streaming command queues.

## When to avoid & pitfalls

Allocating `new Command()` every frame in garbage-collected runtimes without pooling or reusing immutable command objects.

## Design decisions in the chapter

### Polymorphic class or flat struct/record?

Flat records in a ring buffer avoid heap allocations and stay cache-friendly; classes help mainly in tools with many bespoke behaviors.

### Bind the actor inside the command or pass it at execute time?

Passing the actor to `execute(actor)` lets you share one immutable command instance (Flyweight-style) across player and AI.

## Cost & verification

- **Cost / trade-off:** Very low CPU cost; watch heap allocations if commands are created per frame without an Object Pool.
- **How to verify:** Record a short walk/camera command stream and replay it twice: path and measured frame times should match.
