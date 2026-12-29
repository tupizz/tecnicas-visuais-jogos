# Ch. 6: File System & Resource Manager

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 297-338
- **Focus:** Loading & Streaming
- **Skill:** `resource-manager-asset-pipeline` (https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#recursos-streaming

## Chapter summary

Details how to organize, condition, identify, asynchronously stream, cache and deterministically release every asset in a game (meshes, textures, audio and world chunks).

## Section map & key mechanics

### 6.1 — File system & Asynchronous File I/O

Virtual vs. physical paths, contiguous archive packing (fewer seeks/HTTP round-trips) and **prioritized asynchronous I/O with cancellation** so the main thread never blocks waiting on disk or network.

### 6.2.1 — Offline resource management & tool chain

Asset Conditioning Pipeline, dependency tracking (rebuilding only affected outputs), platform-native texture compression (ASTC/BC7/ETC2) and content hashes for cache validation.

### 6.2.2 — Runtime Resource Manager

**Resource GUIDs** (stable unique IDs), **Resource Registry** (ensures each asset lives in RAM/VRAM only once), **reference counting** for deterministic lifetime and eviction, **priority streaming** and **post-load initialization** (pointer/handle fix-up and sliced GPU upload).

## Architecture & data flow

```text
Resource Pipeline:
  Offline (Build):  Source (WebP/JSON/OBJ) ─> Condition (ASTC / Binary / Hash) ─> Bundle
  Runtime (Game):   Async Fetch (priority) ─> Worker Decode ─> Registry (1x) ─> Sliced GPU Upload ─> Dispose (ref=0)
```

## Key engineering decisions

### One monolith or per-sector files?

Ship a tiny initial core (LSR + coarse horizon) for fast first paint; stream small per-sector files (~10-50 KB) on demand as the camera moves.

### When to evict resident resources?

Enforce a hard VRAM ceiling (distance-based LRU with hysteresis so borders do not thrash), freeing both GPU objects (`dispose()`) and CPU backing stores (`ArrayBuffer.transfer(0)`).

## Common pitfalls

Loading duplicate copies for lack of a registry, holding CPU TypedArrays alive after GPU upload, or forgetting to cancel in-flight fetches when the camera leaves a zone.
