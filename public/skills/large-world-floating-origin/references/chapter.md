# Ch. 3: Data, Memory, Pipelines & CPU Caches

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** I · Foundations
- **Pages:** pp. 97-164
- **Focus:** Core Optimization
- **Skill:** `large-world-floating-origin` (https://tecnicas-visuais-jogos.vercel.app/skills/large-world-floating-origin/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=211 (03:31–05:26, 1m 55s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#engenharia-cache

## Chapter summary

Goes down to silicon reality: numeric formats (including IEEE-754 precision loss far from origin), memory layout and vtables, error philosophy, CPU cache microarchitecture (associativity, MESI/MOESI, false sharing) and superscalar pipelines.

## Section map & key mechanics

### 3.1 — Software engineering, OOP & modern C++

Balances encapsulation, composition over inheritance, clean coding standards, move semantics, smart pointers and the hidden runtime cost of virtual calls (`vptr` + `vtable` indirection blocking inlining and causing I-cache/D-cache misses in hot loops).

### 3.2.1 — Numeric representations, Fixed-Point, IEEE-754 Float & Endianness

Two’s complement signed/unsigned overflow traps, **fixed-point math** for deterministic cross-platform physics, **IEEE-754 float32** anatomy (1 sign, 8 exponent, 23 mantissa bits — loses millimeter precision kilometers from the origin, requiring **Floating Origin / camera-relative rendering** in large worlds!), `NaN`/`Inf` propagation and Big vs. Little Endianness in binary formats.

### 3.2.3-3.2.6 — Memory layout, Alignment, Packing & KB vs. KiB

Executable segments (`text`, `rodata`, `data`, `BSS`, stack and heap), natural struct alignment (ordering fields largest-to-smallest removes wasted padding for free; 16-byte alignment for SIMD), tail padding in arrays and KB (10³) vs. KiB (2¹⁰).

### 3.3 — Error handling philosophy

Separates three classes: **player errors** (clean UX), **developer/asset errors** (loud visual fallback + log) and **programmer bugs** (caught loudly via `assert` in dev). Explains why many AAA C++ engines disable exceptions (binary bloat, unpredictable unwind cost) in favor of return codes + assertions.

### 3.4.1-3.4.2 — Memory caches: Lines, Associativity, Write Policy & MESI

L1 (~4 cycles) vs. L2 (~12) vs. L3 (~40) vs. RAM (~250 cycles). Explains **64-byte cache lines**, **set-associativity** and LRU replacement, **Write-Through vs. Write-Back**, multicore coherency (**MESI / MOESI**) and the silent multicore killer: **False Sharing** (two cores writing distinct variables on the same 64 B line ping-pong invalidations continuously!).

### 3.4.3 — Instruction pipelining, Branch Prediction & Load-Hit-Store

Deep superscalar pipelines stall ~15-20 cycles on unpredictable *branch mispredictions*; **Load-Hit-Store (LHS)** stalls when reading a memory address immediately after writing it — fix by keeping values in locals/registers and using branchless math.

## Architecture & workflow

```text
Relative CPU memory access latency (and silicon hazards):
  Register   ~   1 cycle   ▓
  L1 Cache   ~   4 cycles  ▓▓
  L2 Cache   ~  12 cycles  ▓▓▓▓
  L3 Cache   ~  40 cycles  ▓▓▓▓▓▓▓▓
  Main RAM   ~ 250 cycles  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

Silent hazards:
  Float32 far from origin (> 8 km)  -> visual jitter -> use Floating Origin!
  2 threads on same 64B cache line  -> False Sharing -> pad/align to 64 B!
```

## Key production decisions

### Vertex attribute packing

Replacing `Float32` with normalized `Int16`, `Int8` normals and `Float16` UVs shrinks vertices from ~48-64 B to ~20-28 B, halving GPU memory bandwidth and doubling vertex cache utilization.

### Large-world precision (Floating Origin)

At 10 km from the world origin, `float32` steps degrade past ~1 mm causing vertex and shadow jitter; keep world positions in `float64` (or integer sector + local offset) and subtract the camera position on CPU before uploading `float32` to shaders.

### Assertions vs. fallbacks

Fail loud in tests when data formats or shader anchors drift; ship clean fallbacks at runtime (e.g. keep plain shells if a chunk download fails).

## Common pitfalls

Assuming fewer ALU ops always run faster (cheap recomputation beats a RAM miss), ignoring `float32` jitter far from origin, or triggering False Sharing across worker threads.
