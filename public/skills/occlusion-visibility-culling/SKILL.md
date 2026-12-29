---
name: occlusion-visibility-culling
description: "Cut GPU overdraw and draw-state switches by layering Frustum Culling, Portal/PVS/Horizon/Hi-Z Occlusion Culling, packed 64-bit state+depth sort keys, and front-to-back opaque submission. Use when dense streets, interiors, or forests submit > 50% hidden triangles to the GPU."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 10: The Rendering Engine"
  source_pages: "pp. 443-542"
  domain: "rendering"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md"
---

# Occlusion Culling, PVS/Portals & 64-Bit Render Sort Keys

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 10 (pp. 443-542).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Pair spatial frustum culling with environment-matched occlusion culling (Portals/PVS indoors, 2D Horizon/Antiportals in cities, Hi-Z on GPU), sort draw commands via a single 64-bit key (`layer | shader | material | depth`), and keep visibility trees separate from gameplay hierarchies.

## Workflow checklist

Progress:
- [ ] Step 1: Measure real overdraw first: capture visible triangles vs. submitted triangles from a street/corridor view (urban views routinely waste 80-90% behind the first wall!).
- [ ] Step 2: Pick the right occlusion method: Portals/Cells for interiors, Precomputed PVS for static maps, CPU FOV-scoped Horizon/Antiportals for cities, or GPU Hi-Z depth pyramid for dynamic worlds.
- [ ] Step 3: Build a packed 64-bit sort key per draw item (`[pass:4][translucency:2][shader:12][material:16][depth:30]`) — front-to-back for opaques (Early-Z win), back-to-front for transparents.
- [ ] Step 4: Separate visibility structures (Grid/BVH/Octree) from your gameplay/transform Scene Graph (GEA Section 10.2.8.5).
- [ ] Step 5: Verify occlusion culling with a detached free debug camera to prove zero popping on fast camera turns.

## Structural blueprint

```text
64-bit Sort Key (single radix/int sort handles passes, state & Early-Z!):
  Opaque:      [ pass | 0 | shaderId | materialId | depthFrontToBack ]
  Transparent: [ pass | 1 | depthBackToFront      | shaderId | matId ]
```

## Gotchas & LLM anti-patterns

- Rebuilding a full 360-degree CPU occlusion horizon every frame burns 3+ ms when you only need the camera FOV and can skip rebuilds while rotating in place (Dirty Flag).
- Using GPU Hardware Occlusion Queries naively without predication causes 1-frame pop-in when turning quickly around corners.
- Sorting transparents by object pivot alone still glitches on overlapping large meshes; split or use Order-Independent Transparency / dithering where needed.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Audit street/corridor camera views and confirm occluded triangle submission drops >= 50%, state switches drop via 64-bit sort keys, and detached debug camera shows zero false culling.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Gives AI agents the exact AAA visibility toolkit from Gregory Section 10.2.8 instead of relying on frustum culling alone.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#motor-renderizacao
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Instanced copies](https://tecnicas-visuais-jogos.vercel.app/t/instancia.md)
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Roughness and metal](https://tecnicas-visuais-jogos.vercel.app/t/pbr.md)
- [Light from the surroundings](https://tecnicas-visuais-jogos.vercel.app/t/ibl.md)
- [Soft sun shadows](https://tecnicas-visuais-jogos.vercel.app/t/sombra.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)
- [Tone curve](https://tecnicas-visuais-jogos.vercel.app/t/aces.md)
- [Crevice shadows](https://tecnicas-visuais-jogos.vercel.app/t/ao.md)
- [Glow that spills over](https://tecnicas-visuais-jogos.vercel.app/t/bloom.md)
- [Leaves on cutout cards](https://tecnicas-visuais-jogos.vercel.app/t/recorte.md)
- [Decals](https://tecnicas-visuais-jogos.vercel.app/t/decal.md)

### Interactive glossary labs
- Graphics processor (https://tecnicas-visuais-jogos.vercel.app/glossario#gpu)
- Draw command (https://tecnicas-visuais-jogos.vercel.app/glossario#draw-call)
- Grouped draws (https://tecnicas-visuais-jogos.vercel.app/glossario#batching)
- Instanced copies (https://tecnicas-visuais-jogos.vercel.app/glossario#instancing)
- Visibility culling (https://tecnicas-visuais-jogos.vercel.app/glossario#culling)
- Level of detail (https://tecnicas-visuais-jogos.vercel.app/glossario#lod)
- The same pixel drawn again (https://tecnicas-visuais-jogos.vercel.app/glossario#overdraw)
- Pixel throughput (https://tecnicas-visuais-jogos.vercel.app/glossario#fill-rate)
- Depth map (https://tecnicas-visuais-jogos.vercel.app/glossario#profundidade)
- Competing surfaces (https://tecnicas-visuais-jogos.vercel.app/glossario#z-fighting)
- Physically based materials (https://tecnicas-visuais-jogos.vercel.app/glossario#pbr)
- Light captured from the surroundings (https://tecnicas-visuais-jogos.vercel.app/glossario#ibl)
- Wide brightness range (https://tecnicas-visuais-jogos.vercel.app/glossario#hdr)
- Tone conversion (https://tecnicas-visuais-jogos.vercel.app/glossario#tom)
- Temporal smoothing (https://tecnicas-visuais-jogos.vercel.app/glossario#taa)
- Multisample smoothing (https://tecnicas-visuais-jogos.vercel.app/glossario#msaa)
- Texture residency (https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming)
