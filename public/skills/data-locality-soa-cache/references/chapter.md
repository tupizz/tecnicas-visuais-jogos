# Ch. 17: Data Locality

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 274-295
- **Focus:** Core Optimization
- **Skill:** `data-locality-soa-cache` (https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=2100 (35:00–37:04, 2m 04s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#data-locality

## Core intent

Accelerate memory access dramatically by laying out data contiguously to ride CPU L1/L2 cache lines.

## How it works in practice

The memory wall: CPUs scaled hundreds of times faster than RAM. On every *cache miss*, the CPU stalls ~150-300 cycles waiting for a full 64-byte cache line from main memory — even if it only needed 4 bytes.

Classic OOP layouts scatter instances across the heap and force *pointer chasing*, defeating the hardware prefetcher and wasting almost every fetched cache line.

The chapter provides three concrete remedies: (1) **Contiguous arrays** of homogeneous components (no pointer hops), (2) **Packed active arrays** (`numActive_` kept dense at the front via `O(1)` *swap-and-pop*, removing `if (active)` branches) and (3) **Hot/Cold Splitting** & **SoA (Structure of Arrays)** separating hot per-frame floats (`x, y, z, radius`) from cold metadata.

When polymorphism or inheritance breaks contiguity via virtual pointers, the data-oriented fix is storing each concrete type in its own contiguous collection or using Type Object + homogeneous component arrays.

## Structure & flow

```text
AoS (slow culling — drags cold metadata into cache):
  [{ x,y,z,r, name, text, color, walls, ... }, { ... }]

SoA + Hot/Cold (fast — 4 spheres per 64B cache line):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // read every frame
  coldDetail = [ ... ]                                         // read only if visible

Swap-and-Pop (keeps array dense in O(1)):
  remove(i): hot[i] = hot[--activeCount];   // zero holes, zero if(active)!
```

## When to use

Any hot loop over hundreds or thousands of items: frustum/occlusion culling, particles, plants, collision, physics, animation and instance buffer packing.

## When to avoid & pitfalls

Cold UI, menus or one-off loaders where readable plain objects matter far more than microseconds.

## Design decisions in the chapter

### How do you keep arrays dense on removal?

Swap the removed element with the last active element (`swap-and-pop`) and decrement `activeCount`: `O(1)` removal with zero holes or `if (active)` branches.

### How do you handle polymorphism without losing cache?

Store homogeneous collections per concrete type (trees in one array, herbs in another) or use Type Object + data flags instead of mixed arrays of virtual pointers.

### How are game entities defined in this layout?

Each entity becomes a lightweight integer ID indexing parallel slots across contiguous subsystem arrays — the root of modern ECS.

### What about JavaScript / WebGL?

Replacing thousands of small JS objects and tiny `Float32Array`s with a few flat `TypedArray`s cuts heap overhead and GC pauses by 5x-10x alongside CPU cache gains.

## Cost & verification

- **Cost / trade-off:** Often yields **3x-50x** speedups in hot CPU loops; requires integer-indexed code and careful add/remove bookkeeping.
- **How to verify:** Benchmark a culling or update loop over 10,000 items before (scattered objects) and after (`Float32Array` SoA), tracking both CPU ms and GC pauses.
