# Ch. 6: Singleton (and Why to Avoid It)

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 82-96
- **Focus:** Anti-Pattern
- **Skill:** `singleton-elimination` (https://tecnicas-visuais-jogos.vercel.app/skills/singleton-elimination/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=746 (12:26–14:24, 1m 58s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#singleton

## Core intent

Ensure a class has only one global instance — a chapter dedicated to showing why Singletons usually cause more harm than good in games and the 5 concrete alternatives to use instead.

## How it works in practice

Singleton fuses two unrelated problems: enforcing a single instance and providing global access. Most code only wanted global convenience yet pays the price of hidden coupling.

Because it is global mutable state in disguise, it hides dependencies, breaks parallelism (Web Workers / threads), ruins isolated unit tests, creates initialization-order bugs and leaks stale state across scene reloads or WebGL context loss.

Nystrom notes one narrow historic justification: **compile-time platform subclassing** (`FileSystem::instance()` returning `PS3FileSystem` or `SwitchFileSystem` via `#if`). Even there, explicit context wiring is cleaner.

He lists 5 concrete alternatives: (1) delete pointless "Manager" classes altogether, (2) enforce single instantiation with a private `static bool instantiated` assertion and NO global getter, (3) pass dependencies as arguments, (4) expose from a base class, or (5) read from an existing root context (`Game`/`EngineContext`) or Service Locator.

## Structure & flow

```text
Avoid:  Renderer.instance().draw()        (hidden dependency, breaks workers/tests)

Nystrom's 5 Alternatives:
  1. Delete redundant "Manager" classes (put methods on the actual objects)
  2. Enforce 1 instance via assert(!instantiated) with NO global getter
  3. Pass dependencies explicitly by parameter: draw(renderer, light)
  4. Obtain from a protected base class or explicit EngineContext root
  5. Service Locator (backed by a Null Service for headless tests)
```

## When to use

Almost never. At most, a private debug assertion preventing duplicate initialization of one physical device, without exposing global access.

## When to avoid & pitfalls

Scene managers, material caches, camera state, workers, audio engines or anything that must reset cleanly after reload or context loss.

## Design decisions in the chapter

### Do you actually need global access?

Passing a context object into factory functions (`createDrawing(view)`) is cleaner, testable headless and concurrency-safe.

### How do you enforce a single instance without global access?

Use a private static boolean `instantiated_` checked via `assert` in the constructor — enforces uniqueness without creating a global variable.

### What about module-level caches in ES Modules / JS?

Top-level `const cache = new Map()` acts as an invisible Singleton: after WebGL context loss or seed changes, it retains dead GPU resources unless owned by a disposable factory.

## Cost & verification

- **Cost / trade-off:** High hidden maintenance cost, initialization/shutdown order bugs and blocked concurrency.
- **How to verify:** Instantiate two independent scenes or trigger WebGL context loss and reload: any state leaking between sessions exposes a hidden Singleton.
