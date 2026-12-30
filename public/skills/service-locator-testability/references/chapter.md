# Ch. 16: Service Locator

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 259-273
- **Focus:** Decoupling
- **Skill:** `service-locator-testability` (https://tecnicas-visuais-jogos.vercel.app/skills/service-locator-testability/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1982 (33:02–35:00, 1m 58s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#service-locator

## Core intent

Provide a central lookup point for an abstract service without coupling callers to the concrete implementation.

## How it works in practice

A `Locator` stores a reference to a service interface (`Audio`, `Profiler`, `Logger`) registered during startup without exposing the concrete class.

It shines with two classic pairings: (1) always defaulting to a silent **Null Service** (eliminates `if (audio != null)` checks everywhere and enables headless tests), and (2) wrapping the real service in a **Decorator** (`LoggedAudio`) at runtime for profiling or debugging without editing any caller.

Unlike Singleton, the concrete class never enforces global uniqueness and can be swapped freely for mocks, stubs or platform backends.

Nystrom notes the trade-off: concrete wiring is deferred to runtime, hiding dependencies — prefer explicit parameter injection for core domain collaborators.

## Structure & flow

```text
Caller ──> Locator.audio() ──> Audio Interface
                                  ├── RealAudio (production)
                                  ├── LoggedAudio (runtime Decorator)
                                  └── NullAudio (default / headless test)
```

## When to use

Optional cross-cutting services like in-game telemetry/profiling, logging or audio with silent fallback.

## When to avoid & pitfalls

As an excuse to hide core domain dependencies; explicit parameter injection is clearer and safer.

## Design decisions in the chapter

### How is the service located?

Three options: (1) runtime registration via `provide()` (best for tests/decorators), (2) compile-time binding via `#if` (zero virtual call, rigid) or (3) config-file loading at startup.

### What if no service is registered?

Initialize the locator with a **Null Service** so callers never scatter null checks; optionally assert in debug builds to catch missing registration.

### Global scope or restricted scope?

Global access is convenient but widens coupling; restricting lookup to a subsystem base class keeps the blast radius small.

## Cost & verification

- **Cost / trade-off:** One indirect call; defers dependency wiring until runtime.
- **How to verify:** Swap the real service for a Null Service or timing Decorator in automated tests without changing caller code.
