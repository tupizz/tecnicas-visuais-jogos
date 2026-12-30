# Ch. 7: Game Loop, Time & Multiprocessor Job Systems

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 339-380
- **Focus:** Parallelism & Pacing
- **Skill:** `job-system-multicore-loop` (https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=676 (11:16–13:08, 1m 52s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#loop-multiprocessamento

## Chapter summary

Deep-dives into game loop styles, abstract timelines, 64-bit integer clocks (vs. float32 precision drift!), V-Sync, multicore scaling culminating in **Job Systems** with async design, and networked loops (Client-Server vs. Lockstep P2P).

## Section map & key mechanics

### 7.1-7.3 — Game Loop architectural styles

Engine-driven loops vs. platform callback loops (browser `requestAnimationFrame`), OS window message pumps and event-driven updating.

### 7.4 — Abstract timelines

Separates **real time** (UI, fades, streaming), **game time** (pausable, slow-motion, construction playback) and **local timelines** (individual animation clips or bullet-time characters).

### 7.5 — Measuring time, V-Sync, Breakpoints & the Float32 Clock Trap

Covers **V-Sync & screen tearing**, running-average vs. fixed step, breakpoint clamping (debugger pause will not jump 10 s) and a critical warning (**7.5.4.4**): **never store total elapsed time in `float32`** — within hours it loses sub-millisecond precision! Store clocks as **64-bit integers of hardware ticks** and convert only small frame deltas (`dt`) to float.

### 7.6.1-7.6.4 — From SIMD & Fork/Join to the "1 Thread per Subsystem" bottleneck

Examines multicore hardware and explains why dedicating 1 fixed thread to Render, 1 to Physics and 1 to Audio leaves fast threads idle waiting on the slowest bottleneck every frame.

### 7.6.5-7.6.6 — Job Systems & Asynchronous Program Design

Splits work into hundreds of tiny independent **jobs** drained by a fixed worker pool (1 per core) with *work-stealing*, atomic DAG dependency counters and 64-byte padding against **false sharing**. Under **async design**, heavy queries (AI raycasts, pathfinding) complete on the next frame without stalling callers.

### 7.7 — Networked multiplayer loops (Client-Server vs. Peer-to-Peer)

Contrasts **Client-Server** (authoritative server + client prediction, Quake II case study — standard for action/FPS) with **Peer-to-Peer Lockstep** (deterministic simulation of shared inputs — standard for RTS with thousands of units).

## Architecture & workflow

```text
Scaling parallelism:
  Weak (1/subsystem): [Render: 14ms] [Physics: 3ms (idle)] [Audio: 1ms (idle)]
  Strong (Job System):
        Job Queue: [Chunk1][Chunk2][AnimA][Leaves][Decode]
        Worker 1:  [Chunk1][Leaves]
        Worker 2:  [Chunk2][AnimA][Decode]  <── automatic work-stealing load balance
```

## Key production decisions

### Why must game clocks use 64-bit integers?

A `float32` has only 23 mantissa bits (~16M steps): in microseconds it drifts within 16 seconds; in seconds it loses millisecond accuracy after hours of play. Store 64-bit integer ticks (`int64_t`/`BigInt`).

### How many workers on mobile vs. desktop?

On mobile (especially iOS WebKit), spawning 4 workers that each clone the whole map blows up peak RAM (jetsam). Run **1 lean worker** handling 1 chunk/job at a time with zero-copy `Transferable` buffers.

### Client-Server or Peer-to-Peer Lockstep?

Action and FPS games need Client-Server (anti-cheat authority + instant prediction); 5,000-unit RTS games use Lockstep P2P sending only tiny input commands instead of 5,000 transforms.

## Multiprocessor Engine Models Compared (Section 7.6)

| Model | Core Utilization | Complexity | Production Verdict |
| --- | --- | --- | --- |
| SIMD (4/8-wide) | Within 1 core | Medium | Always valuable in math, culling and skinning SoA |
| Fork / Join | Medium (barrier wait) | Low | Good for isolated parallel loops (e.g. particles) |
| 1 Thread / Subsystem | Poor (imbalanced) | Medium | Legacy — fast threads stall waiting on slowest |
| Job System (Work-Stealing) | Excellent (scales to N cores) | High | AAA gold standard + zero-copy Web Workers |

## Common pitfalls

Storing accumulated time in `float32`, structured-cloning giant JS object graphs across workers instead of transferring `TypedArray`s, or accepting stale job replies after a scene/seed change.
