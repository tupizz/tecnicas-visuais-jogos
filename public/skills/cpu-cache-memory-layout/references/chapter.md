# Ch. 3: Data, Memory, Pipelines & CPU Caches

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 97-164
- **Focus:** Core Optimization
- **Skill:** `cpu-cache-memory-layout` (https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#engenharia-cache

## Chapter summary

Goes down to silicon reality: numeric formats, struct alignment, L1/L2/L3 cache hierarchies, superscalar instruction pipelines and why memory layout dominates modern performance.

## Section map & key mechanics

### 3.1-3.2 — Numeric representations and memory layout

IEEE-754 float/half-float, signed/unsigned integers, big vs. little endianness, virtual memory & paging, struct padding and alignment (reordering fields shrinks structs for free; 16-byte SIMD alignment), Load-Hit-Store (LHS) hazards, text/data/BSS/stack/heap segments, and KB (10³) vs. KiB (2¹⁰).

### 3.3 — Catching and handling errors

Separates programming bugs (caught loudly via assertions during development/testing) from runtime environment failures (corrupt files, dropped networks, WebGL context loss) requiring graceful recovery.

### 3.4.1 — The parallelism paradigm shift

Single-core clock scaling stalled; modern gains come from multicore parallelism, SIMD vectorization and reducing memory bandwidth bottlenecks.

### 3.4.2 — Memory caches (I-Cache & D-Cache)

An L1 hit takes ~3-4 cycles while RAM takes 150-300 cycles. Hardware fetches 64-byte cache lines and prefetches automatically when access is linear and predictable.

### 3.4.3 — Instruction pipelining & superscalar CPUs

Unpredictable data-dependent branches cause *branch misprediction* pipeline flushes; branchless math or sorted streams eliminate pipeline stalls.

## Architecture & data flow

```text
Relative CPU memory access latency:
  Register   ~   1 cycle   ▓
  L1 Cache   ~   4 cycles  ▓▓
  L2 Cache   ~  12 cycles  ▓▓▓▓
  L3 Cache   ~  40 cycles  ▓▓▓▓▓▓▓▓
  Main RAM   ~ 250 cycles  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
```

## Key engineering decisions

### Vertex attribute packing

Replacing `Float32` with normalized `Int16`, `Int8` normals and `Float16` UVs shrinks vertices from ~48-64 B to ~24-28 B, halving GPU memory bandwidth and doubling vertex cache utilization.

### Assertions vs. fallbacks

Fail loud in tests when data formats or shader anchors drift; ship clean fallbacks at runtime (e.g. keep plain shells if a chunk download fails).

## Common pitfalls

Assuming fewer ALU instructions always run faster: recomputing a cheap value often beats suffering a single RAM cache miss to load it.
