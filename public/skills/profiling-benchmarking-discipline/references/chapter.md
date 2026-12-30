# Ch. 2: Tools of the Trade & Profiling

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** I · Foundations
- **Pages:** pp. 63-96
- **Focus:** Engineering
- **Skill:** `profiling-benchmarking-discipline` (https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=103 (01:43–03:31, 1m 48s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#ferramentas-perfil

## Chapter summary

Covers the engineering toolchain required for production engines: version control for source and large binaries, translation units and build configs, debugging optimized code with hardware data breakpoints, CPU/GPU profilers and leak/corruption detectors.

## Section map & key mechanics

### 2.1 — Version control for code and binary assets

Separates mergeable source files from large binary assets (models, textures, audio needing locking / LFS / Perforce), alongside safe branching and merging habits.

### 2.2.1-2.2.4 — Translation units, libraries and build configurations

Explains headers vs. translation units, static (`.lib`/`.a`) vs. dynamic libraries (`.dll`/`.so`) and the three essential build targets: **Debug** (unoptimized, full symbols), **Profile/Development** (optimized with symbols + telemetry — the right build to benchmark!) and **Release/Shipping** (max optimization, debug stripped).

### 2.2.5 — Advanced debugging & debugging optimized builds

Covers call stacks, conditional breakpoints, **Data Breakpoints (Hardware Watchpoints)** — the CPU halts on the exact instruction that overwrites a memory address (the ultimate weapon against silent memory corruption!) — and navigating **optimized builds** (inlined calls, dead-code elimination, register-only locals).

### 2.3 — Profiling tools (CPU & GPU)

Contrasts **instrumented profilers** (exact scope timing, distorts tiny frequent functions) with **statistical sampling profilers** (low overhead, reveals real CPU hotspots), plus GPU profilers (RenderDoc, PIX, Metal/Xcode, timer queries) to separate vertex, fragment and bandwidth limits.

### 2.4-2.5 — Memory leak and corruption detection

Tracks unmatched allocations without `free`/`dispose`, comparative heap snapshots (opening/closing a scene N times), *guard bytes* (catch buffer overruns immediately), sanitizers (ASan/UBSan) and use-after-free checks.

## Architecture & workflow

```text
Reliable benchmarking discipline:
  1. Optimized Profile/Release build on real target hardware (NEVER benchmark Debug!)
  2. Deterministic route (same camera path, seed, lighting and viewport)
  3. Paired alternating A/B runs (A-B-A-B cancels thermal and OS noise)
  4. Track median, p95/p99, CPU/GPU peaks and post-GC memory
```

## Key production decisions

### Sampling vs. Instrumentation

Use sampling first to uncover real hotspots without distorting execution; add instrumentation (`performance.mark` / RAII scopes) on coarse phases like startup, streaming and render passes.

### How do you hunt silent memory corruption?

Set a hardware **Data Breakpoint (Watchpoint)** on the corrupted address or enable AddressSanitizer / guard bytes instead of guessing which module overran an array.

### What proves a win or regression?

A single noisy run proves nothing: alternate before/after builds on the same machine and require consistent paired intervals that do not cross zero.

## Common pitfalls

Benchmarking Debug builds, judging performance by average FPS (which hides p95/p99 stutters) or trusting desktop emulation to represent phone VRAM limits and tile-based GPUs.
