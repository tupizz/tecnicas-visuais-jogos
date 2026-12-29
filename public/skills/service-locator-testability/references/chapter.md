# Ch. 16: Service Locator

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 259-273
- **Focus:** Decoupling
- **Skill:** `service-locator-testability` (https://tecnicas-visuais-jogos.vercel.app/skills/service-locator-testability/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#service-locator

## Core intent

Provide a central lookup point for an abstract service without coupling callers to the concrete implementation.

## How it works in practice

A `Locator` stores a reference to a service interface (`Audio`, `Profiler`, `Logger`) registered during startup.

Implementations can be swapped at runtime — wrapping a service in a logging/profiling **Decorator**, or binding a silent **Null Service** when hardware is unavailable or during headless tests.

Unlike Singleton, the concrete class never enforces global uniqueness and can be replaced freely.

## Structure & flow

```text
Caller ──> Locator.audio() ──> Audio Interface
                                  ├── RealAudio (production)
                                  ├── LoggedAudio (decorator)
                                  └── NullAudio (fallback / headless test)
```

## When to use

Optional cross-cutting services like in-game telemetry/profiling, logging or audio with silent fallback.

## When to avoid & pitfalls

As an excuse to hide core domain dependencies; explicit parameter injection is clearer and safer.

## Design decisions in the chapter

### What if no service is registered?

Initialize the locator with a **Null Service** so callers never scatter `if (audio != null)` checks everywhere.

### Global scope or restricted scope?

Restricting lookup to a subsystem base class reduces global coupling.

## Cost & verification

- **Cost / trade-off:** One indirect call; defers dependency wiring until runtime.
- **How to verify:** Swap the real service for a Null Service or timing Decorator in automated tests without changing caller code.
