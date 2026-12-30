# Ch. 12: Subclass Sandbox

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 189-201
- **Focus:** Behavior
- **Skill:** `subclass-sandbox-dsl` (https://tecnicas-visuais-jogos.vercel.app/skills/subclass-sandbox-dsl/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1492 (24:52–26:56, 2m 04s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#subclass-sandbox

## Core intent

Define varied behaviors across many subclasses using only a controlled set of high-level operations exposed by a base class.

## How it works in practice

A base class (e.g. `Superpower`) declares an abstract `activate()` method and provides safe primitives (`move()`, `playSound()`, `spawnParticles()`).

Dozens of subclasses implement `activate()` purely via those primitives, shielding them from the rest of the engine.

To keep the base class from bloating into an 80-method God Object, Nystrom recommends **extracting helper classes**: instead of dumping 10 audio methods on the base, expose `getSoundPlayer()` (or `ctx.audio`) to group domain helpers.

In modern JS/TS and composition-first engines, pure functions accepting a narrow `ctx` operations object deliver the same firewall without rigid inheritance.

## Structure & flow

```text
Base Class (coupling firewall — only IT touches engine subsystems):
  primitives: move(), spawnParticles(), ctx.audio.play(), sampleGround()
   ├── Subclass A: activate() { move(); ctx.audio.play(); }
   ├── Subclass B: activate() { spawnParticles(); move(); }
   └── Subclass C: activate() { sampleGround(); ctx.audio.play(); }
```

## When to use

Large catalogs of similar designer, engineer or AI-authored behaviors needing a clean firewall from engine internals.

## When to avoid & pitfalls

When the base class bloats into a God Object importing every subsystem and forcing wide rebuilds on every tweak.

## Design decisions in the chapter

### Which operations belong directly in the base?

Only primitives used by many subclasses; niche helpers (1-2 subclasses) or large families (audio, VFX) belong in focused helper objects exposed by the base.

### How does the base obtain subsystem references?

Nystrom compares 4 options: (1) constructor pass-through (painful in subclasses), (2) two-stage `init()`, (3) static shared state (single instance) or (4) Service Locator / passing a `ctx` object into `activate(ctx)`.

## Cost & verification

- **Cost / trade-off:** Risk of coupling centralization in the base class if the primitive surface grows unchecked.
- **How to verify:** Count how many engine subsystems the base class imports: above 4 or 5, split into smaller helper objects or context injection.
