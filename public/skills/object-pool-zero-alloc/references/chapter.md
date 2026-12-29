# Ch. 19: Object Pool

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 311-324
- **Focus:** Core Optimization
- **Skill:** `object-pool-zero-alloc` (https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#object-pool

## Core intent

Improve speed and memory predictability by recycling objects or buffers from a fixed preallocated pool instead of allocating and freeing individually.

## How it works in practice

Allocate a contiguous array of `N` slots upfront. Each slot tracks whether it is in use or free.

To acquire and release in `O(1)` without scanning, use an **intrusive free list**: each unused slot stores the index/pointer of the next free slot inside its own inactive memory.

Releasing pushes the slot back onto the free-list head — zero OS heap calls, zero fragmentation and zero GC pauses.

## Structure & flow

```text
Pool[64] (contiguous memory):
  [ used | free─┐ | used | free─┐ | free(end) ]
                └───────────────┘   ▲
  firstFree ────────────────────────┘  (acquire & release in O(1))
```

## When to use

Particles, projectiles, impact decals, active streaming shader uniform slots (recycling 64 fade slots across thousands of city chunks), scratch buffers for decompression/culling and sound voices.

## When to avoid & pitfalls

Long-lived rare objects or wildly varying sizes (sizing every slot to the largest object wastes RAM).

## Design decisions in the chapter

### What happens when the pool is full?

Four standard policies: (1) drop new cosmetic requests, (2) recycle the oldest or farthest/off-screen item (great for decals and distant chunks), (3) grow in fixed chunks, or (4) assert in debug to tune capacity.

### Who resets recycled state?

Always wipe every field on acquire/release (`reset()`): any stale field creates ghost bugs from the previous owner.

## Cost & verification

- **Cost / trade-off:** `O(1)` acquire/release and strong cache locality; permanently reserves max pool capacity.
- **How to verify:** Run sustained bursts or walk across 30 sectors and verify the heap graph stays flat without GC sawtooth spikes.
