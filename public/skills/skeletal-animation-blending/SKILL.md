---
name: skeletal-animation-blending
description: "Implement efficient character and object animation: SQT poses, GPU matrix-palette skinning (`K_j = M_j * B_j^-1`), Dual Quaternion Skinning, LERP/Additive/Masked blend trees, 2-bone IK foot-locking, smallest-three quaternion compression, and distance Animation LOD. Use for animated characters, creatures, or procedural vertex motion."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 11: Animation Systems"
  source_pages: "pp. 543-646"
  domain: "loops"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md"
---

# Skeletal Animation, Skinning, Blending, IK & Compression

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 11 (pp. 543-646).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Use pure Vertex Shader procedural deformation for wind/foliage/crowds; for articulated rigs store compressed SQT clips (smallest-three 48-bit quaternions), evaluate blend trees in parallel jobs, throttle update rate by camera distance (Animation LOD), and trigger audio/VFX from clip meta-channels.

## Workflow checklist

Progress:
- [ ] Step 1: Choose the cheapest animation representation: rigid transforms or Vertex Shader masks for foliage/flags/fish; full skeletal skinning only for articulated characters.
- [ ] Step 2: Precompute inverse bind-pose matrices (`B_j^-1`) offline and compute skinning palette `K_j = M_j * B_j^-1` (use Dual Quaternion Skinning if joints suffer candy-wrapper twist).
- [ ] Step 3: Separate blend layers cleanly: 1D/2D locomotion Blend Spaces, partial-skeleton masks (upper/lower body), and additive layers (`D = S * R^-1`).
- [ ] Step 4: Compress animation clips via smallest-three quaternion quantization (48 bits vs. 128 bits) and omit static channels.
- [ ] Step 5: Apply Animation LOD: step distant/off-screen characters at 15-30 Hz or freeze skinning when culled; add hysteresis to Action State Machine transitions.

## Structural blueprint

```text
48-bit SQT Clips -> Blend Tree / ASM (hysteresis) -> Local SQT Pose
  -> Global Pose + 2-Bone IK -> Skinning Palette (K_j = M_j * B_j^-1) -> Vertex Shader (<=4 joints/vert)
```

## Gotchas & LLM anti-patterns

- Evaluating 60 Hz full skeletal hierarchies for characters behind walls or 100 m away burns huge CPU time invisibly.
- Forgetting shortest-arc hemisphere alignment (`dot(q1, q2) < 0`) during clip cross-fades causes limbs to violently snap backwards.
- Running Linear Blend Skinning on severe wrist/shoulder twists collapses mesh volume ("candy-wrapper artifact").

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify zero limb flip glitches across blend transitions, confirm animation CPU cost scales down with distance LOD, and validate compressed clip memory savings.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops LLMs from animating 500 trees with CPU skeletons when a 10-line vertex shader runs 100x faster on the GPU.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-animacao
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Wind gusts in the grass](https://tecnicas-visuais-jogos.vercel.app/t/vento.md)
- [Swimming koi](https://tecnicas-visuais-jogos.vercel.app/t/carpas.md)
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)

### Interactive glossary labs
- Moving the vertices (https://tecnicas-visuais-jogos.vercel.app/glossario#deformacao)
- Animation transition (https://tecnicas-visuais-jogos.vercel.app/glossario#transicao)
- Quaternion rotation (https://tecnicas-visuais-jogos.vercel.app/glossario#quaternion)
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
