# Ch. 17: Data Locality

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** VI · Optimization Patterns
- **Pages:** pp. 274-295
- **Focus:** Core Optimization
- **Skill:** `data-locality-soa-cache` (https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#data-locality

## Core intent

Accelerate memory access dramatically by laying out data contiguously to ride CPU L1/L2 cache lines.

## How it works in practice

Modern CPUs are hundreds of times faster than RAM. On every *cache miss*, the CPU stalls waiting for a full 64-byte cache line to arrive from main memory.

Classic object-oriented layouts scatter instances across the heap and force *pointer chasing*, wasting almost every fetched cache line.

Three core remedies: (1) **Contiguous arrays** of homogeneous components, (2) **Packed active arrays** (compacting active elements at the front with *swap-and-pop* on removal) and (3) **Hot/Cold Splitting** & **SoA (Structure of Arrays)**, separating the few hot floats read every frame (`x, y, z, radius`) from cold metadata.

## Structure & flow

```text
AoS (slow culling — drags cold metadata into cache):
  [{ x,y,z,r, name, text, color, walls, ... }, { ... }]

SoA + Hot/Cold (fast — 4 bounds per 64B cache line):
  hotBounds  = Float32Array [ x0,y0,z0,r0, x1,y1,z1,r1, ... ]  // read every frame
  coldDetail = [ ... ]                                         // read only if visible
```

## When to use

Any hot loop over hundreds or thousands of items: frustum/occlusion culling, particles, plants, collision, physics, animation and instance buffer packing.

## When to avoid & pitfalls

Cold UI, menus or one-off loaders where readable plain objects matter far more than microseconds.

## Design decisions in the chapter

### How do you keep arrays dense on removal?

Swap the removed element with the last active element (`swap-and-pop`) and decrement `activeCount`: `O(1)` removal with zero holes or `if (active)` branches.

### How do you handle polymorphism without losing cache?

Store homogeneous collections per concrete type (trees in one array, herbs in another) instead of mixed arrays of virtual pointers.

### What about JavaScript / WebGL?

Replacing thousands of small JS objects and tiny `Float32Array`s with a few flat `TypedArray`s cuts heap overhead and GC pauses by 5x-10x alongside CPU cache gains.

## Cost & verification

- **Cost / trade-off:** Often yields **3x-50x** speedups in hot CPU loops; requires integer-indexed code and careful add/remove bookkeeping.
- **How to verify:** Benchmark a culling or update loop over 10,000 items before (scattered objects) and after (`Float32Array` SoA), tracking both CPU ms and GC pauses.
