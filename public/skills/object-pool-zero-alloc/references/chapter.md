# Ch. 19: Object Pool

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 311-324
- **Focus:** Core Optimization
- **Skill:** `object-pool-zero-alloc` (https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=2344 (39:04–41:03, 1m 59s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#object-pool

## Core intent

Improve speed and memory predictability by recycling objects or buffers from a fixed preallocated pool instead of allocating and freeing individually.

## How it works in practice

Allocate a contiguous array of `N` slots upfront to eliminate heap fragmentation, OS allocator calls and GC stutters.

To acquire and release in `O(1)` without an `O(n)` linear scan, Nystrom presents the **intrusive `union` free list**: while alive, a slot holds `liveState`; while dead, the **exact same bytes** store the `nextFree` pointer/index — **0 extra bytes** of overhead!

Releasing pushes the slot back onto the free-list head in `O(1)`; acquiring pops the head and resets every field cleanly.

When capacity is reached, you make an intentional product decision (drop new cosmetic particle, recycle oldest/farthest slot, or grow in fixed chunks) instead of suffering random allocation failures.

## Structure & flow

```text
Zero-overhead Intrusive Free List (union trick):
  struct Particle {
    int framesLeft;        // 0 = free
    union {
      struct { double x, y, vx, vy; } live;   // used while active
      Particle* nextFree;                     // used while free!
    } state;
  };
  firstFree ──> slot[1] ──> slot[3] ──> null  (O(1) acquire & release)
```

## When to use

Particles, projectiles, impact decals, active streaming shader uniform slots (recycling 64 fade slots across thousands of city chunks), scratch buffers for decompression/culling and sound voices.

## When to avoid & pitfalls

Long-lived rare objects or wildly varying sizes (sizing every slot to the largest object wastes RAM).

## Design decisions in the chapter

### What happens when the pool is full?

Four standard policies: (1) drop new cosmetic requests, (2) recycle the oldest or farthest/off-screen item (great for decals, audio and distant chunks), (3) grow in fixed chunks, or (4) assert in debug to tune capacity.

### Are objects coupled to the pool or generic (`Pool<T>`)?

Coupled objects (`Particle` owns its free flag) eliminate wrappers and prevent bypassing the pool; a generic `Pool<T>` lets you pool existing classes untouched.

### Who initializes and resets recycled objects?

Inside `pool.create(x, y)` guarantees full cleanup but couples the pool to constructor parameters; external `init()` decouples the pool but requires strict discipline to wipe every stale field.

## Cost & verification

- **Cost / trade-off:** `O(1)` acquire/release and strong cache locality; permanently reserves max pool capacity.
- **How to verify:** Run sustained bursts or walk across 30 sectors and verify the heap graph stays flat without GC sawtooth spikes.
