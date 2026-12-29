# Ch. 2: Tools of the Trade & Profiling

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 63-96
- **Focus:** Engineering
- **Skill:** `profiling-benchmarking-discipline` (https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#ferramentas-perfil

## Chapter summary

Covers the engineering toolchain needed for production engines: version control (including large binary assets), build configurations, CPU/GPU profilers and memory leak/corruption detectors.

## Section map & key mechanics

### 2.1-2.2 — Version control and build configurations

Separates source code from heavy binary assets, reviews safe branching/merging and contrasts Debug vs. optimized Profile/Release builds (never benchmark Debug builds!).

### 2.3 — Profiling tools

Contrasts instrumented profilers (exact scope timing, overhead on tiny functions) with statistical sampling profilers (low overhead, reveals true CPU hotspots), plus GPU profilers (RenderDoc, PIX, Metal/Xcode, timer queries).

### 2.4-2.5 — Memory leak and corruption detection

Tracks unmatched allocations without `free`/`dispose`, comparative heap snapshots (opening/closing a scene N times), guard bytes and use-after-free checks.

## Architecture & data flow

```text
Reliable benchmarking discipline:
  1. Optimized production build on real target hardware
  2. Deterministic route (same camera path, seed and lighting)
  3. Paired alternating A/B runs (before vs. after)
  4. Track median, p95, CPU/GPU peaks and post-GC memory
```

## Key engineering decisions

### Sampling vs. Instrumentation

Use sampling first to uncover real hotspots without distorting execution; add instrumentation (`performance.mark`) on coarse phases like startup, streaming and render passes.

### What proves a win or regression?

A single noisy run proves nothing: alternate before/after builds on the same machine and require paired intervals that do not cross zero.

## Common pitfalls

Judging performance by average FPS (which hides p95/p99 stutters) or trusting desktop emulation to represent phone VRAM limits and tile-based GPUs.
