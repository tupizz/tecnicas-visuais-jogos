---
name: profiling-benchmarking-discipline
description: "Measure real CPU, GPU, and memory bottlenecks scientifically using optimized Release builds, deterministic routes, paired A/B runs, and comparative heap snapshots. Use before and after any performance optimization or when diagnosing frame hitches and memory growth."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 2: Tools of the Trade & Profiling"
  source_pages: "pp. 63-96"
  domain: "loops"
  part: "I · Foundations"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md"
---

# Scientific Profiling, Paired A/B Benchmarks & Leak Checks

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 2 (pp. 63-96).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Never benchmark Debug builds or trust average FPS — run paired alternating A/B tests on real target hardware along a fixed deterministic route, grading on median, p95/p99 frame time, GPU timings, and post-GC memory.

## Workflow checklist

Progress:
- [ ] Step 1: Confirm you are profiling an optimized Release/Production build with symbols (not Debug/dev-mode React/Three wrappers).
- [ ] Step 2: Lock a deterministic benchmark route (fixed seed, camera path, resolution, lighting, and viewport).
- [ ] Step 3: Use statistical sampling first to find true CPU hotspots, then add coarse instrumentation (`performance.mark`) on major phases.
- [ ] Step 4: Alternate baseline (A) and candidate (B) runs (A-B-A-B-A-B) to cancel thermal throttling and OS noise.
- [ ] Step 5: Run a memory-leak walk (open/close scene or traverse 20 chunks and return) and diff retained heap + WebGL resource counts.

## Structural blueprint

```text
Benchmark Report Gate:
  Metric       | Before (A) | After (B) | Delta  | Budget
  p95 frame ms |   24.8 ms  |  11.9 ms  | -52%   | <= 16.6 ms
  Draw calls   |     412    |    68     | -83%   | <= 150
  Heap after   |   310 MB   |  142 MB   | -54%   | flat on return
```

## Gotchas & LLM anti-patterns

- Average FPS (e.g. 58 FPS) completely hides 90 ms p99 hitches that feel terrible to players.
- Desktop Chrome DevTools CPU throttling does NOT accurately simulate mobile tile-based GPUs (Apple/Mali) or iOS Safari jetsam RAM kills.
- Adding heavy instrumentation inside tiny inner-loop functions distorts the very timing you are measuring.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Every performance PR must attach a paired A/B table showing improved p95/p99 frame time or lower peak memory with zero leak regression.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Forces AI agents out of guesswork ("I optimized your code!") into empirical, measurement-backed engineering.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#ferramentas-perfil
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
