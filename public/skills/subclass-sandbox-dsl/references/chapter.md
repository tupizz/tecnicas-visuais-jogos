# Ch. 12: Subclass Sandbox

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 189-201
- **Focus:** Behavior
- **Skill:** `subclass-sandbox-dsl` (https://tecnicas-visuais-jogos.vercel.app/skills/subclass-sandbox-dsl/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#subclass-sandbox

## Core intent

Define varied behaviors across many subclasses using only a controlled set of high-level operations exposed by a base class.

## How it works in practice

A base class (e.g. `Superpower`) declares an abstract `activate()` method and provides safe primitives (`move()`, `playSound()`, `spawnParticles()`).

Dozens of subclasses implement `activate()` purely via those primitives, shielding them from the rest of the engine.

When audio or particle internals change, only the base class needs updating.

## Structure & flow

```text
Base Class (primitives: move, playSound, spawnParticles, sampleGround)
   ├── Subclass A: activate() { move(); playSound(); }
   ├── Subclass B: activate() { spawnParticles(); move(); }
   └── Subclass C: activate() { sampleGround(); playSound(); }
```

## When to use

Large catalogs of similar designer/engineer behaviors needing a clean firewall from engine internals.

## When to avoid & pitfalls

When the base class bloats into a God Object importing every subsystem; in modern JS/TS, pure functions receiving a `ctx` object achieve the same safety without inheritance.

## Design decisions in the chapter

### Which operations belong in the base?

Only primitives used by many subclasses; niche helpers should live in small external helper modules.

### How does the base obtain subsystem references?

Two-stage `init()`, constructor injection or passing a context object to `activate(ctx)`.

## Cost & verification

- **Cost / trade-off:** Risk of coupling centralization in the base class if the primitive surface grows unchecked.
- **How to verify:** Count how many engine subsystems the base class imports: above 4 or 5, split into smaller composable helpers.
