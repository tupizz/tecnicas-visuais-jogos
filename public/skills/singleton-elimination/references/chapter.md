# Ch. 6: Singleton (and Why to Avoid It)

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 82-96
- **Focus:** Anti-Pattern
- **Skill:** `singleton-elimination` (https://tecnicas-visuais-jogos.vercel.app/skills/singleton-elimination/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#singleton

## Core intent

Ensure a class has only one global instance — a chapter dedicated to showing why Singletons usually cause more harm than good in games.

## How it works in practice

Singleton fuses two unrelated problems: enforcing a single instance and providing global access. Most code only wanted global convenience yet pays the cost of hidden coupling.

Because it is global mutable state in disguise, it hides dependencies, breaks parallelism (Web Workers / threads), ruins isolated unit tests and leaks stale state across scene reloads or graphics context loss.

Better alternatives: pass dependencies explicitly via factory arguments, grab services from an owning context object, use a private assertion to guard hardware uniqueness without global access, or use a scoped Service Locator.

## Structure & flow

```text
Avoid:  Renderer.instance().draw()        (hidden dependency, breaks workers/tests)
Prefer: createDrawing({ renderer, light }) (explicit injection, multi-instance safe)
```

## When to use

Almost never. At most, a private debug guard preventing duplicate initialization of a single physical device.

## When to avoid & pitfalls

Scene managers, material caches, camera state, workers, audio engines or anything that must reset cleanly after reload or context loss.

## Design decisions in the chapter

### Do you actually need global access?

Passing a context object into factory functions (`createDrawing(view)`) is cleaner, testable headless and concurrency-safe.

### What about module-level caches in JavaScript?

Top-level `const cache = new Map()` acts as a hidden Singleton: after WebGL context loss or seed changes, it can retain dead GPU resources.

## Cost & verification

- **Cost / trade-off:** High hidden maintenance cost, initialization/shutdown order bugs and blocked concurrency.
- **How to verify:** Instantiate two independent scenes or trigger WebGL context loss and reload: any state leaking between sessions exposes a hidden Singleton.
