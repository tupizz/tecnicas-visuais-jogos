# Ch. 10: The Rendering Engine

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 443-542
- **Focus:** Graphics & Performance
- **Skill:** `rendering-pipeline-culling-pbr` (https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=1012 (16:52–18:59, 2m 07s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#motor-renderizacao

## Chapter summary

The centerpiece 100-page graphics chapter: depth-buffered rasterization, perspective-correct interpolation, block texture compression (ASTC/BC7), non-linear Z-buffer & Reversed-Z, GPU pipeline (Early-Z, shaders, AA), visibility determination (Frustum, Portals, PVS, Antiportals, Hi-Z), sort keys, PBR/IBL/HDR/Deferred/CSM and post-processing.

## Section map & key mechanics

### 10.1.1 — Meshes, Winding, Vertex Cache & Perspective Interpolation

Indexed triangle meshes, CCW winding + backface culling, index ordering for the GPU **post-transform vertex cache** and **perspective-correct attribute interpolation** (`u/w, v/w, 1/w` — without it, sloped textures warp).

### 10.1.2 — Surfaces, Linear/Gamma Workflow, Mipmaps & Block Compression

Hardware-compressed texture formats (**BC1-BC7**, **ETC2**, **ASTC 4x4-8x8** — 4x less VRAM & bandwidth than RGBA8!), mipmap chains (+33% memory, kills distant shimmer), bilinear/trilinear/anisotropic filtering and **linear vs. sRGB workflow** (shading in sRGB crushes and muddies midtones!).

### 10.1.4 — Virtual Camera, Non-Linear Depth & Reversed-Z

Because perspective divides by `z`, **90% of standard depth-buffer precision packs into the first 10% of distance** near the `near` plane, causing distant z-fighting. Pushing `near` out and using float **Reversed-Z** (`near=1, far=0`) spreads precision evenly all the way to the horizon!

### 10.2.5-10.2.7 — GPU Pipeline, Early-Z, Shaders & Antialiasing

Vertex -> Tessellation/Geometry -> Clipping -> Screen Mapping -> Triangle Setup -> **Early-Z / Hi-Z** (skips pixel shaders for hidden fragments — broken by excessive `discard`/alpha-test!) -> Fragment -> ROP/Blending. Covers shader warm-up and AA (FSAA, MSAA, CSAA, MLAA/FXAA and temporal **TAA** with jitter + velocity + clamping).

### 10.2.8.1 — Visibility Determination (Frustum, Portals, PVS, Antiportals & Hi-Z)

In dense streets, frustum culling alone leaves 80-90% hidden geometry behind the first wall row reaching the GPU. Gregory covers **Frustum Culling**, **Portals** (rooms linked by doors/windows), **PVS (precomputed Potentially Visible Sets)**, **Antiportals / Occlusion Volumes**, **Hardware Occlusion Queries** and **Hi-Z / Horizon Culling**.

### 10.2.8.2-5 — 64-Bit Sort Keys, Batching, Instancing, LOD & Scene Graph Warning

State sorting via packed **64-bit sort keys** (`layer | shader | material | depth`), **front-to-back** opaque submission (maximizes Early-Z) and back-to-front transparents, **Instancing / Multi-Draw**, **LOD / HLOD** and Gregory’s classic warning (**10.2.8.5**): **never abuse the rendering Scene Graph as your gameplay hierarchy** (use dedicated spatial trees for visibility).

### 10.3.1-10.3.5 — Advanced Lighting: TBN, Parallax, PBR, IBL, HDR, GI & Deferred

**Tangent-space Normal Mapping (TBN matrix)**, Parallax/Relief/Displacement Mapping, **IBL** (diffuse irradiance + roughness-prefiltered specular cubemaps + BRDF LUT), **HDR** linear lighting (> 1.0), **PBR Cook-Torrance** (GGX, Smith, Schlick Fresnel), **Subsurface Scattering (SSS)**, caustics, **PRT (Precomputed Radiance Transfer)** and **Deferred (G-Buffer) vs. Forward+ / Clustered**.

### 10.3.3.1 — Cascaded Shadow Maps (CSM), AO & Reflections

**Cascaded Shadow Maps (CSM)** solving **shadow acne** (slope-scale bias), **peter-panning** (excessive bias) and **shadow swimming** (**texel snapping** the shadow frustum to whole texel increments!), PCF/VSM/PCSS, AO (baked, SSAO, GTAO) and reflections (planar, cubemaps, SSR).

### 10.4 — Visual Effects, Terrain, SDF Fonts & Full-Screen Post

Particles, **projected vs. geometry decals**, skies/atmosphere, terrain (heightmaps/clipmaps/splatting), water, **overlays & SDF fonts** (razor-sharp at any scale), single final gamma encode and full-screen post passes (bloom, ACES filmic tone mapping, DOF, motion blur, color LUTs).

## Architecture & workflow

```text
Application Stage (CPU)                    GPU Pipeline
  Spatial Tree ─> Frustum Culling          Vertex Shader (compact 24-28B)
       ─> Occlusion (Portals/PVS/Hi-Z)         ─> Clipping / Perspective Interp
       ─> LOD + 64-bit Sort Key (front->back)  ─> Early-Z / Hi-Z (near opaque first!)
       ─> Multi-Draw / Instancing              ─> Fragment (Linear PBR+IBL+CSM)
       ─> GPU Command List                     ─> HDR Post (TAA, Bloom, ACES -> sRGB)
```

## Key production decisions

### Forward vs. Deferred on mobile/WebGL

Tile-based mobile GPUs (Apple/Mali) penalize fat G-Buffers in Deferred; lean Forward with 1 sun + cascades + IBL + baked AO + TAA delivers crisp visuals at far lower memory bandwidth.

### GPU texture compression (ASTC/BC7)

JPEG/PNG/WebP shrink downloads only; on the GPU they expand to RGBA8 (4 B/px). Block formats like ASTC 4x4 (1 B/px) save 75% of VRAM and live texture fetch bandwidth.

### How do you stop Cascaded Shadow Map artifacts?

Combine slope-scaled + normal-offset bias to prevent shadow acne without peter-panning, and snap each cascade orthographic center to whole texel multiples (*texel snapping*) to kill shadow swimming.

### Why not use the Scene Graph for everything?

A transform hierarchy does not mirror spatial proximity: keep transforms flat and delegate visibility culling to grids, Quadtrees/Octrees, BVH or PVS.

## Visibility Culling Techniques Compared (Section 10.2.8.1)

| Technique | CPU / GPU Cost | Best Environment | Key Limitation |
| --- | --- | --- | --- |
| Frustum Culling | Very low (CPU) | Every 3D game | Does not reject objects hidden behind walls |
| Portals & Cells | Low (CPU) | Interiors, buildings, caves | Requires authoring rooms and portal openings |
| PVS (Precomputed) | O(1) at runtime | Static enclosed maps | Slow offline bake; breaks on destructible walls |
| Antiportals / Horizon | Low-med (CPU) | Cities, streets, mountains | Best with large simple occluders (walls/ridges) |
| Hi-Z / Occlusion Queries | GPU (1-frame lag) | Dense dynamic worlds | Needs depth prepass; risk of 1-frame pop-in |

## Common pitfalls

Submitting 80-90% hidden street geometry without occlusion culling, creating 1 mesh per streamed chunk without batching, overusing `discard` on mobile foliage (breaks TBDR HSR), lighting in sRGB space or setting `near = 0.001` without Reversed-Z.
