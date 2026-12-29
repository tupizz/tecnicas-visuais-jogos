# Ch. 10: The Rendering Engine

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 443-542
- **Focus:** Graphics & Performance
- **Skill:** `rendering-pipeline-culling-pbr` (https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#motor-renderizacao

## Chapter summary

The centerpiece graphics chapter: depth-buffered rasterization, hardware texture compression, GPU pipeline (Early-Z, shaders, AA), application stage (frustum/occlusion culling, PVS, portals, state sorting, batching, instancing, LOD), PBR/IBL/HDR/GI/Deferred and post-processing.

## Section map & key mechanics

### 10.1 — Foundations of depth-buffered rasterization

Indexed meshes, CCW winding, post-transform vertex cache optimization, **hardware-compressed texture formats** (BC1-BC7, ETC2, ASTC 4x4-8x8 — 4x less VRAM & bandwidth!), mipmap chains (+33% memory), anisotropic filtering, Cook-Torrance PBR basics and **Z-buffer precision** (float **Reversed-Z** `near=1, far=0` eliminates distant z-fighting).

### 10.2.1-10.2.7 — GPU pipeline, programmable shaders & antialiasing

Vertex Shader -> Rasterizer -> **Early-Z / Hi-Z** (rejects hidden fragments before pixel shading — disabled by excessive `discard`/alpha-test!) -> Fragment Shader -> ROP/Blending. Covers shader compilation/warm-up and AA (FSAA, MSAA, FXAA, MLAA, **TAA** with jitter + velocity + neighborhood clamping).

### 10.2.8 — The Application Stage (performance centerpiece)

**Frustum Culling**, **Occlusion Culling** (PVS, Portals, Antiportals/Occlusion Volumes, Horizon), **State Sorting** (minimize shader/texture switches), **Batching / Multi-Draw / Instancing**, **front-to-back opaque sorting** (maximizes Early-Z) and back-to-front transparents, **Scene Graphs**, **Quadtrees/Octrees** and **LOD/HLOD**.

### 10.3 — Advanced lighting & Global Illumination

**IBL** (diffuse irradiance, roughness-prefiltered specular cubemaps + BRDF LUT), **HDR** linear lighting (> 1.0), **GI** (baked lightmaps vs. real-time), **Deferred Rendering** (G-Buffer) vs. **Forward+ / Clustered Forward** and **PBR** (GGX normal distribution, Smith geometry, Schlick Fresnel, energy conservation).

### 10.4 — Visual effects, shadows & post-processing

Particles, decals, sky/haze/water, **Cascaded Shadow Maps** (with texel snapping to stop shadow swimming, PCF/PCSS), gamma correction (compute in linear space, encode sRGB once on output) and full-screen post passes (bloom, ACES filmic tone mapping, SSAO/GTAO, DOF).

## Architecture & data flow

```text
Application Stage (CPU)                    GPU Pipeline
  Spatial Partition ─> Frustum Culling     Vertex Shader (compact 27B)
       ─> Occlusion Culling (walls)             ─> Clipping / Raster
       ─> LOD + State/Front-to-Back Sort        ─> Early-Z (near opaque first!)
       ─> Multi-Draw / Instancing               ─> Fragment (PBR/IBL/Shadows)
       ─> GPU Command List                      ─> HDR Post (TAA, Bloom, ACES)
```

## Key engineering decisions

### Forward vs. Deferred on mobile/WebGL

Tile-based mobile GPUs (Apple/Mali) penalize fat G-Buffers in Deferred; lean Forward with 1 sun + cascades + IBL + baked AO + TAA delivers crisp visuals at far lower bandwidth.

### GPU texture compression (ASTC/BC7)

JPEG/PNG/WebP shrink downloads only; on the GPU they expand to RGBA8 (4 B/px). Block formats like ASTC 4x4 (1 B/px) save 75% of VRAM and live texture fetch bandwidth.

### Opaque submission order

Sorting opaques front-to-back lets hardware Early-Z/HSR skip expensive fragment shaders on everything hidden behind the first row of walls.

## Common pitfalls

Submitting 80-90% hidden street geometry without occlusion culling, creating 1 mesh per streamed chunk without batching, overusing `discard` on mobile foliage (breaks TBDR HSR) and stacking unnecessary `HalfFloat` targets on Retina displays.
