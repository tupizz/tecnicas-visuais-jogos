---
name: pbr-linear-shadows-lighting
description: "Implement physically consistent lighting and artifact-free shadows: strict linear-space shading with single final sRGB encode, Tangent-Space TBN normal mapping, Cook-Torrance PBR + IBL, and Cascaded Shadow Maps with texel snapping and balanced acne/peter-panning bias. Use when lighting looks muddy, shiny metals look plastic, or shadows swim and flicker."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 10: The Rendering Engine"
  source_pages: "pp. 443-542"
  domain: "rendering"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md"
---

# Linear PBR Workflow, TBN Normals & Texel-Snapped CSM Shadows

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 10 (pp. 443-542).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Decode sRGB color textures to linear on sample, keep normal/roughness/metallic/AO maps strictly linear (never sRGB!), shade Cook-Torrance PBR + IBL in HDR linear space, snap Cascaded Shadow Map projections to whole texel increments, and apply ACES tone mapping + sRGB encode once at the final pass.

## Workflow checklist

Progress:
- [ ] Step 1: Verify texture color spaces: Albedo/Emissive = `sRGB` decoded to linear; Normal/Roughness/Metallic/AO/Height = `Linear` (never gamma-decoded!).
- [ ] Step 2: Validate Tangent-Space TBN normal maps (orthogonal tangent/bitangent/normal, consistent OpenGL `+Y` vs. DirectX `-Y` green channel convention).
- [ ] Step 3: Compute energy-conserving PBR (GGX NDF, Smith Geometry, Schlick Fresnel) plus split-sum IBL (irradiance + roughness-mip specular cubemap + BRDF LUT) in HDR linear buffers so metals (`F0` from albedo, zero diffuse) reflect sky/environment instead of turning black.
- [ ] Step 4: Eliminate CSM artifacts: apply slope-scaled + normal-offset bias (stops shadow acne without peter-panning), snap each cascade center to integer texel steps in light space (stops shadow swimming!), and soften edges with **PCF / PCSS** filtering.
- [ ] Step 5: Apply filmic tone mapping (ACES) and encode linear -> sRGB exactly once at output.

## Structural blueprint

```text
Texture Space Gate:
  Albedo / Emissive -> sRGB -> decode to Linear -> HDR PBR + IBL + CSM -> ACES -> sRGB (1x!)
  Normal / Roughness / Metal / AO -> RAW Linear (0 gamma conversion!)
CSM Texel Snap:
  lightOrigin.xy = floor(lightOrigin.xy / texelSizeWorld) * texelSizeWorld;
```

## Gotchas & LLM anti-patterns

- Marking a Normal or Roughness map as `SRGBColorSpace` shifts normals off-axis and ruins material roughness across the entire scene.
- Double gamma-encoding (converting to sRGB in both lighting shader and post-processing) washes out every shadow into milky grey.
- Moving a directional shadow camera smoothly in world space without texel snapping makes every shadow edge shimmer continuously as the player walks.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Inspect a reference Macbeth/clay + chrome/rough sphere calibration scene under walking camera motion: verify zero shadow swimming, zero acne/peter-panning and accurate mid-grey linear reflectance.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Fixes the #1 reason AI-generated 3D scenes look "plastic" or flicker on shadows — wrong color-space tags and unsnapped shadow frustums.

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
