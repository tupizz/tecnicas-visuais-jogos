---
name: resource-manager-asset-pipeline
description: "Design a production Resource Manager with offline Asset Conditioning, prioritized async I/O with cancellation, single-copy GUID Registry, reference counting, and deterministic GPU disposal. Use when loading meshes, textures, audio, or world chunks without blocking frames or leaking VRAM."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 6: File System & Resource Manager"
  source_pages: "pp. 297-338"
  domain: "streaming"
  part: "II · Low-Level Engine Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md"
---

# Async Resource Manager, GUID Registry & Conditioning

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 6 (pp. 297-338).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Condition assets offline into compact platform-native binary packages (ASTC/BC7 textures + binary geometry + content hash), deduplicate at runtime via a GUID Registry with RefCounting, and free CPU backing buffers immediately after sliced GPU upload.

## Workflow checklist

Progress:
- [ ] Step 1: Build an offline conditioning step producing hashed, compressed binary bundles (KTX2/ASTC/BCn textures, indexed packed geometry).
- [ ] Step 2: Track every runtime asset in a central GUID Registry so identical assets never load twice into RAM/VRAM.
- [ ] Step 3: Fetch asynchronously with priority ordering and `AbortController` cancellation when the camera leaves a zone.
- [ ] Step 4: Decode/decompress off the main thread (Worker) and transfer `ArrayBuffer`s zero-copy; release CPU buffers after GPU upload (`transfer(0)`).
- [ ] Step 5: Enforce a hard VRAM ceiling with distance-LRU eviction calling `.dispose()` deterministically when `refCount === 0`.

## Structural blueprint

```text
Offline: Raw (PNG/OBJ/JSON) -> Condition (ASTC/Bin/SHA256) -> Chunk/PAK
Runtime: Async Fetch (abortable) -> Worker Decode -> GUID Registry (1x)
         -> Sliced GPU Upload -> Release CPU RAM -> LRU Evict (dispose())
```

## Gotchas & LLM anti-patterns

- Shipping WebP/PNG textures only shrinks download size — on the GPU they expand to raw RGBA8 (4x VRAM & bandwidth vs. ASTC/BC7).
- Holding CPU `TypedArray` references inside closures after uploading to WebGL doubles memory usage and triggers mobile OOM crashes.
- Failing to cancel in-flight fetches when the player teleports wastes bandwidth and uploads obsolete chunks.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Traverse 30 chunks forward and back while logging `renderer.info.memory` (`geometries`, `textures`) and confirm counts return to baseline with zero duplicate GUIDs.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops the classic LLM asset trap: calling `fetch()` and `TextureLoader.load()` ad-hoc inside components with zero caching or disposal.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#recursos-streaming
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Ringed terrain mesh](https://tecnicas-visuais-jogos.vercel.app/t/clipmap.md)
- [Blended ground textures](https://tecnicas-visuais-jogos.vercel.app/t/splat.md)

### Interactive glossary labs
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
- Texture residency (https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming)
