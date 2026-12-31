---
name: rendering-pipeline-culling-pbr
description: "Optimize the full Application Stage and GPU Rasterization Pipeline: frustum and occlusion culling, front-to-back opaque sorting for Early-Z, Reversed-Z depth precision, hardware texture compression (ASTC/BC7), Cascaded Shadow Maps, PBR/IBL, shader warm-up, and TAA/ACES post-processing. Use when cutting GPU bottlenecks, draw calls, z-fighting, or mobile bandwidth."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 10: The Rendering Engine"
  source_pages: "pp. 443-542"
  domain: "rendering"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md"
---

# Rendering Pipeline: Culling, Batching, Reversed-Z, ASTC & PBR

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 10 (pp. 443-542).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Use lean Forward rendering on mobile/WebGL with float Reversed-Z, hardware-compressed KTX2/ASTC textures, front-to-back opaque submission (avoiding `discard` where possible), spatial+occlusion culling, instancing/multi-draw, and precompiled shader warm-up.

## Workflow checklist

Progress:
- [ ] Step 1: Enable float **Reversed-Z** (`near=1, far=0`) or push `near` plane out as far as possible to kill distant z-fighting.
- [ ] Step 2: Compress GPU textures to hardware block formats (ASTC 4x4 on iOS/mobile, BC7/ETC2) with mipmaps and anisotropic filtering (4x VRAM + bandwidth win).
- [ ] Step 3: Sort opaque meshes via a **64-bit render sort key** (pass/shader/material + **front-to-back** depth to maximize GPU Early-Z / TBDR HSR), isolate alpha-tested `discard` geometry into a separate late/prepass bucket, and render transparent meshes **back-to-front** with `depthWrite = false`.
- [ ] Step 4: Collapse draw calls via state sorting, Flyweight shared materials, `InstancedMesh`, `BatchedMesh`, or multi-draw indirect.
- [ ] Step 5: Apply texel snapping on Cascaded Shadow Maps (kills shadow swimming), compute all PBR/IBL lighting in linear HDR space, apply ACES tone mapping + sRGB encode once, and warm up shader variants before gameplay.

## Structural blueprint

```text
CPU Application Stage -> Spatial/Frustum/Occlusion Cull -> LOD -> Front-to-Back State Sort -> Instanced Submit
GPU Pipeline          -> Packed Vertex -> Early-Z (skip hidden!) -> Linear PBR+IBL+CSM -> TAA+Bloom+ACES -> sRGB
```

## Gotchas & LLM anti-patterns

- Submitting 80-90% occluded urban geometry behind the first wall row wastes massive vertex/fragment power without occlusion/horizon culling.
- Heavy `discard` / alpha-cutout leaves disable Hidden Surface Removal (HSR) on Apple/Mali tile-based mobile GPUs — use tighter geometry cutouts.
- Compiling shaders lazily the first time a building or effect enters view causes 40-150 ms frame hitches — precompile during splash/warm-up.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify zero z-fighting at horizon, zero post-splash shader hitches, `<= 150` draw calls (desktop) / `<= 80` (mobile), and linear->sRGB correctness.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Synthesizes Gregory Ch. 10 into a single GPU-aware checklist that keeps AI-generated 3D scenes fast on both desktop and iPhone.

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
