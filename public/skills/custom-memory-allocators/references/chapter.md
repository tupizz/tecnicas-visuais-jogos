# Ch. 5: Start-Up, Memory Allocators, Containers & Strings

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 231-296
- **Focus:** Core Optimization
- **Skill:** `custom-memory-allocators` (https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=446 (07:26–09:24, 1m 58s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistemas-memoria

## Chapter summary

Shows how commercial engines eliminate allocation stalls and memory fragmentation with 6 tailored allocators (Stack, Double-Ended, Pool, Aligned, Single-Frame, Double-Buffered), cache-friendly containers, Hashed String IDs, Unicode localization and CVars.

## Section map & key mechanics

### 5.1 — Deterministic start-up and shut-down

Fixes the *C++ Static Initialization Order Fiasco* (unspecified global constructor order): keep constructors empty and invoke explicit `startUp()` in dependency order and `shutDown()` in exact reverse order (as in OGRE and Naughty Dog’s *Uncharted* / *The Last of Us*).

### 5.2.1 — Custom allocators & the aligned-allocation shift trick

Golden rule: never call `malloc`/`new` inside the frame loop. Covers **Stack Allocator** (markers + `freeToMarker`), **Double-Ended Stack** (level grows upward; temp/streaming grows downward!), **Pool Allocator** (`O(1)`), **Aligned Allocation** (allocate `N + align`, round up and store the byte shift directly before the returned pointer!), **Single-Frame** (reset pointer to 0 every frame in `O(1)`) and **Double-Buffered** (valid across N and N+1).

### 5.2.2 — Memory fragmentation & incremental relocation/compaction

Even with 100 MB free in small holes, a 10 MB contiguous allocation fails (external fragmentation). Fight it with pools, lifetime grouping and **incremental defragmentation** (relocate a few live blocks per frame updating handles/smart pointers).

### 5.3 — Production containers vs. STL cache traps

Big-O alone misleads: contiguous arrays crush `std::list`/`std::map` (scattered heap nodes); **intrusive linked lists** avoid per-node allocations; **open-addressing hash tables** kill pointer chasing; prefer `++it` over `it++` on complex iterators and understand why studios adopt EASTL/custom-allocator containers.

### 5.4 — Strings, Hashed String IDs (SIDs) & Unicode localization

Dynamic strings compare slowly and fragment heaps: use **String Interning** and **Hashed String IDs** (CRC32 / FNV-1a 32/64-bit integers with a debug reverse-lookup map). For **Localization**, covers **UTF-8 vs. UTF-16 vs. UTF-32** (surrogate pairs), 30-50% text expansion (German/Romance languages), RTL scripts, CJK font atlases and Naughty Dog’s localization pipeline.

### 5.5 — Layered engine configuration (CVars)

Layered overrides (engine defaults -> project config -> per-user preferences -> command line -> live console), exemplified by Quake’s **CVars**, OGRE and *Uncharted*.

## Architecture & workflow

```text
Allocators matched to lifetime:
  [ Permanent (LSR)  ] ──> Allocated once in startUp()
  [ Level / Sector   ] ──> Stack / Double-Ended Stack / Pool + incremental compaction
  [ Frame N -> N+1   ] ──> Double-Buffered Allocator (async data bridging 2 frames)
  [ Per-Frame Temp   ] ──> Single-Frame Scratch Buffer (reset cursor = 0 in O(1))
```

## Key production decisions

### Single-Frame scratch buffers in JS/WebGL

Preallocate reusable TypedArrays (for frustum lists, sorting, decompression) and reset `length = 0` each frame — eliminates hundreds of MB of GC churn.

### String keys in hot loops

Replacing string keys like `"12 -5"` in a `Map` with a packed integer or Hashed String ID removes thousands of short-lived allocations per second.

### Custom containers vs. standard library?

Build custom containers only when you need custom allocators, intrusive lists or guaranteed zero-alloc pools; always call `reserve()` on dynamic arrays to stop silent reallocations.

## Quick Reference: The 6 Game Memory Allocators (Section 5.2)

| Allocator | Alloc / Free Cost | Fragmentation | Ideal Use Case |
| --- | --- | --- | --- |
| Stack Allocator | O(1) bump pointer | Zero (LIFO) | Whole level loaded and freed together |
| Double-Ended Stack | O(1) both ends | Zero | Base level at bottom + transient/streaming at top |
| Pool Allocator | O(1) free list | Zero external | Fixed-size items (particles, nodes, entities) |
| Aligned Allocator | O(1) + 1-byte shift | Minimal | 16B SIMD buffers, 64B cache lines, GPU DMA |
| Single-Frame | O(1), free = 0! | Zero | Scratch buffers valid only for the current frame |
| Double-Buffered | O(1) flip 2 buffers | Zero | Data produced on frame N and read on frame N+1 |

## Common pitfalls

Letting fragmented GPU mega-buffers retain 40%+ dead space without incremental compaction, using string map keys in hot loops or forgetting 40% UI text expansion during localization.
