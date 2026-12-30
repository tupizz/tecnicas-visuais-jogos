# Ch. 6: File System & Resource Manager

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 297-338
- **Focus:** Loading & Streaming
- **Skill:** `resource-manager-asset-pipeline` (https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=564 (09:24–11:16, 1m 52s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#recursos-streaming

## Chapter summary

Details virtual paths and `.pak` archives, prioritized async I/O, offline Asset Conditioning, Resource GUIDs/Registries, reference counting, composite resources and post-load pointer swizzling/fix-up.

## Section map & key mechanics

### 6.1.1-6.1.2 — Virtual paths, Search Paths & `.pak` archives

Normalizes OS separators, supports layered **Search Paths** (patches/mods override base assets without copying) and packs thousands of loose files into contiguous archives (`.pak`/`.zip`) to eliminate disk seeks and HTTP round-trips.

### 6.1.3 — Prioritized Asynchronous File I/O

Dedicated I/O worker queue with priority tiers (audio/dialog and forward chunks first), completion callbacks and instant **cancellation** so the main thread never stalls on disk or network.

### 6.2.1 — Offline Resource DB & Conditioning Pipeline

Binary asset version control, dependency-tracked metadata database (reconditioning only dirty outputs), platform-native GPU compression (ASTC/BC7/ETC2) and content hashing.

### 6.2.2.1-6.2.2.7 — Runtime Resource Manager: GUIDs, Registry & Lifetime

Stable **Resource GUIDs** (survive folder renames), **Resource Registry** (hash table guaranteeing 1 copy in RAM/VRAM) and **reference counting** or level-stack lifetime for deterministic eviction under a hard VRAM ceiling.

### 6.2.2.8-6.2.2.10 — Composite resources, Cross-References & Post-Load Fix-Up

Resolves multi-asset graphs (model -> material -> texture) via **GUID lookups** or **pointer swizzling/fix-up** (turning stored binary file offsets into live memory pointers/handles right after load) followed by sliced GPU upload.

## Architecture & workflow

```text
Resource Pipeline:
  Offline (Build):  Source (WebP/JSON/OBJ) ─> Condition (ASTC / Binary / Hash) ─> .pak/.chunk
  Runtime (Game):   Async I/O (priority + cancel) ─> Worker Decode ─> GUID Registry (1x)
                    ─> Post-Load Fix-Up ─> Sliced GPU Upload ─> Free CPU RAM ─> Dispose (ref=0)
```

## Key production decisions

### One monolith or per-sector files?

Ship a tiny initial core (LSR + coarse horizon) for fast first paint; stream small per-sector bundles (~10-50 KB) on demand as the camera moves.

### When to evict resident resources?

Enforce a hard VRAM ceiling (distance-based LRU with hysteresis so borders never thrash), freeing both GPU objects (`dispose()`) and CPU backing stores (`ArrayBuffer.transfer(0)`).

### How do binary bundles avoid broken pointers?

Store relative byte offsets or GUIDs inside the bundle and run one post-load fix-up pass — never serialize raw memory addresses.

## Common pitfalls

Loading duplicate copies for lack of a registry, holding CPU TypedArrays alive after GPU upload, or forgetting to cancel in-flight fetches when the camera leaves a zone.
