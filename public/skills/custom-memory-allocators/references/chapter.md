# Ch. 5: Start-Up, Memory Allocators & Containers

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 231-296
- **Focus:** Core Optimization
- **Skill:** `custom-memory-allocators` (https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistemas-memoria

## Chapter summary

Shows how commercial engines eliminate allocation stalls and memory fragmentation using specialized allocators (Stack, Pool, Single-Frame, Double-Buffered), cache-friendly containers and hashed integer IDs instead of strings.

## Section map & key mechanics

### 5.1 — Deterministic start-up and shut-down

Never rely on implicit static initialization order; start subsystems explicitly in dependency order and tear them down in exact reverse order.

### 5.2.1 — High-performance custom allocators

Golden rule: never hit the general heap inside the frame loop. Use **Stack Allocators** (push level data, pop all at once), **Double-Ended Stacks**, **Pool Allocators** (fixed blocks `O(1)`), **Single-Frame Allocators** (reset pointer to zero every frame — zero `free`!) and **Double-Buffered Allocators** (data lives across frame N and N+1).

### 5.2.2 — Memory fragmentation & incremental defragmentation

Even with 100 MB free in total, tiny holes block a 10 MB contiguous request. Fight fragmentation with pools, lifetime grouping and **incremental relocation/compaction** (move a few live blocks per frame and update handles).

### 5.3 — Containers and real-world complexity

Big-O alone misleads: contiguous arrays crush linked lists in cache; open-addressing hash tables avoid pointer chasing; pre-reserve capacity to avoid silent vector reallocations.

### 5.4-5.5 — Strings, Hashed String IDs (SIDs) & config

Dynamic strings compare slowly and fragment heaps. Use **String Interning** and **Hashed String IDs** (CRC32 / FNV-1a 32/64-bit integers) at runtime, UTF-8 vs. UTF-16 localization tables for UI text, and layered config/CVar overrides.

## Architecture & data flow

```text
Allocators matched to lifetime:
  [ Permanent (LSR) ] ──> Allocated once at startup
  [ Level / Sector  ] ──> Stack / Pool + incremental compaction
  [ Per-Frame Temp  ] ──> Single-Frame Scratch Buffer (reset to 0 in O(1))
```

## Key engineering decisions

### Single-Frame scratch buffers in JS/WebGL

Preallocate reusable TypedArrays (for frustum lists, sorting, decompression) and reset `length = 0` each frame — eliminates hundreds of MB of GC churn.

### String keys in hot loops

Replacing string keys like `"12 -5"` in a `Map` with a packed integer `((ix & 0xffff) << 16) | (iy & 0xffff)` eliminates thousands of short-lived allocations per second.

## Common pitfalls

Letting fragmented GPU mega-buffers retain 40%+ dead vertices after meshes leave until incremental compaction repacks live ranges.
