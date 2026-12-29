---
name: service-locator-testability
description: "Abstract cross-cutting platform services (audio, telemetry, logging, storage) behind a swappable interface with a zero-cost Null Service for headless tests and Decorator wrappers for profiling. Use only for truly ambient services when explicit constructor injection is impractical."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 16: Service Locator"
  source_pages: "pp. 259-273"
  domain: "architecture"
  part: "V · Decoupling Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/service-locator-testability"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/service-locator-testability/SKILL.md"
---

# Service Locator, Decorators & Null Services

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 16 (pp. 259-273).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Prefer explicit dependency injection first; use a Service Locator only for ambient cross-cutting services (telemetry/audio/logger), always initialized to a safe Null Service so calls never crash with null-pointer checks.

## Workflow checklist

Progress:
- [ ] Step 1: Verify whether plain dependency injection works cleanly before introducing a Locator.
- [ ] Step 2: Define a small interface and provide a no-op `NullService` as the default implementation on startup.
- [ ] Step 3: Wrap the real service in a Decorator (e.g. `LoggedAudioService` or `TimedStorageService`) when debugging instead of polluting callers.
- [ ] Step 4: Allow tests to register a deterministic spy/stub service and restore `NullService` in teardown.
- [ ] Step 5: Keep hot inner loops free of repeated Locator lookups (cache the reference outside the loop).

## Structural blueprint

```text
// Default Null Service eliminates "if (telemetry)" noise everywhere:
const NULL_TELEMETRY = { mark() {}, count() {}, flush() {} };
let telemetry = NULL_TELEMETRY;
export const Telemetry = { provide: s => (telemetry = s || NULL_TELEMETRY), get: () => telemetry };
```

## Gotchas & LLM anti-patterns

- Leaving the locator defaulting to `null` forces defensive `if (audio)` checks across hundreds of call sites.
- Using Service Locator for core domain dependencies hides coupling just as badly as a Singleton.
- Forgetting to reset a test stub in teardown leaks mocks into subsequent test suites.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run the full simulation test suite with `NullService` registered and confirm zero browser/audio/DOM crashes and 0% runtime overhead when telemetry is disabled.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Null Services let AI coding agents run fast headless Node/CLI verification loops on games built for browsers or consoles.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#service-locator
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
