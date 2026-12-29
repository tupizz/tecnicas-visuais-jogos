# Ch. 7: Game Loop, Time & Multiprocessor Job Systems

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 339-380
- **Focus:** Parallelism & Pacing
- **Skill:** `job-system-multicore-loop` (https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#loop-multiprocessamento

## Chapter summary

Deep-dives into abstract timelines (real time, game time, pausable local clocks), high-resolution timers and multicore architectures — culminating in modern Job Systems.

## Section map & key mechanics

### 7.1-7.3 — Rendering loop & Game Loop styles

Engine-driven loops vs. platform callback loops (browser `requestAnimationFrame`) and window message pumps.

### 7.4-7.5 — Abstract timelines & measuring time

Separates **real time** (UI, fades, streaming) from **game time** (pausable, slow-motion, construction timeline) and **local timelines**; uses monotonic high-res timers (`performance.now()`), breakpoint clamping and clean rate-to-speed conversion.

### 7.6.1-7.6.4 — From Fork/Join & One-Thread-per-Subsystem to real scaling

Explains why dedicating one thread per subsystem leaves fast threads idle waiting on the slowest bottleneck.

### 7.6.5-7.6.6 — Job Systems & asynchronous design

Splits work into small independent **jobs** drained by a fixed worker pool (1 per free core) with work-stealing queues, atomic counters/DAG dependencies and 64-byte padding to avoid **false sharing** between cores; pairs on the Web with zero-copy `Transferable` `ArrayBuffer`s.

### 7.7 — Networked multiplayer loops

Overview of client-server vs. peer-to-peer synchronization (Quake II case study).

## Architecture & data flow

```text
Scaling parallelism:
  Weak: [Thread A: 14ms] [Thread B: 3ms (idle)] [Thread C: 2ms (idle)]
  Strong (Job System):
        Job Queue: [Chunk1][Chunk2][MeshA][Leaves][Decode]
        Worker 1:  [Chunk1][Leaves]
        Worker 2:  [Chunk2][Decode]   <── automatic load balance
```

## Key engineering decisions

### How many workers on mobile vs. desktop?

On mobile (especially iOS WebKit), spawning 4 workers that each clone the whole map blows up peak RAM. Run **1 lean worker** handling 1 chunk/job at a time with zero-copy transfers.

### Multiple abstract timelines

Keep UI, camera damping and streaming on real time while letting gameplay or construction playback pause and scrub freely.

## Common pitfalls

Structured-cloning giant JS object graphs across workers (RAM spikes + serialization pauses) instead of transferring flat `TypedArray`s, or accepting stale job replies after a seed/scene change.
