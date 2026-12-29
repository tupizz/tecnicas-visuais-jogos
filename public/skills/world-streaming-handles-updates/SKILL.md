---
name: world-streaming-handles-updates
description: "Stream massive open worlds seamlessly with a Load-and-Stay-Resident (LSR) core, predictive concentric LOD rings with eviction hysteresis, and 32-bit generation-tagged Handles. Use when building worlds larger than RAM/VRAM where sectors load and unload dynamically as the player moves."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 15: World Streaming, Handles, Saves, Phased Updates & Scripting"
  source_pages: "pp. 869-978"
  domain: "streaming"
  part: "IV · Gameplay"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md"
---

# Seamless World Streaming, Generation Handles & LSR Rings

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 15 (pp. 869-978).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep a tiny LSR core (horizon + main roads + catalogs) always resident, stream concentric Near/Mid/Far rings prioritized by velocity lookahead + view cone with eviction hysteresis (e.g. load at 150 m, drop at 175 m), and reference dynamic entities strictly via 32-bit `(index | generation)` Handles.

## Workflow checklist

Progress:
- [ ] Step 1: Separate Load-and-Stay-Resident (LSR) base data from streamable regional chunks so the skyline is always coherent.
- [ ] Step 2: Define concentric rings with hysteresis (`loadRadius < evictRadius`) so walking near a border never thrashes load/unload.
- [ ] Step 3: Prioritize streaming queue by distance weighted by camera velocity lookahead and look direction (`dot(dir, look)`).
- [ ] Step 4: Replace raw array indices/pointers to streamable entities with 32-bit generation-tagged Handles (`(gen << 16) | slotIndex`) validated on every dereference.
- [ ] Step 5: Pair chunk streaming with a recycled slot pool (`SlotPool`) and sliced GPU upload/disposal so memory stays flat across infinite exploration.

## Structural blueprint

```text
Rings: [LSR Core] + [Near <=150m Full] + [Mid <=700m Proxy] + [Far >700m HLOD]
Handle: const h = (gen[slot] << 16) | slot;
Resolve: function get(h) { const i = h & 0xffff; return gen[i] === (h >>> 16) ? slots[i] : null; }
```

## Gotchas & LLM anti-patterns

- Using raw array indices for streamed lots/entities causes a notorious bug: after a chunk unloads and another reuses its index, tapping house A selects house B!
- Using a fixed array of uniform IDs tied to world chunk IDs caps map size (e.g. 191 chunks); always indirection-map active chunks through a recycled Slot Pool.
- Loading and unloading at the exact same radius (no hysteresis) triggers constant fetch/dispose thrashing whenever a player pauses on a seam.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Walk a 30-chunk continuous route and return to origin: verify flat VRAM/heap, 0 stale-handle mis-selections, 0 border thrashing, and p95 frame time within budget.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Unlocks city-scale and open-world games on mobile browsers without running out of RAM or hitting fixed chunk caps.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#gameplay-chunks
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Ringed terrain mesh](https://tecnicas-visuais-jogos.vercel.app/t/clipmap.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Impostor](https://tecnicas-visuais-jogos.vercel.app/t/impostor.md)

### Interactive glossary labs
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
- Texture residency (https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming)
- Return point (https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint)
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
