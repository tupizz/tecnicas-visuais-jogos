---
name: 3d-math-quaternions-frusta
description: "Apply exact, bug-free 3D game math: coordinate space chains, inverse-transpose normal matrices, shortest-arc unit quaternions (SLERP/NLERP), Gribb-Hartmann frustum culling planes, bounding volumes, and deterministic subsystem PRNGs. Use when writing camera controllers, shaders, culling, rotation, or procedural generation."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 4: 3D Math, Bounding Volumes & SIMD"
  source_pages: "pp. 165-228"
  domain: "space"
  part: "I · Foundations"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md"
---

# 3D Math: Matrices, Quaternions, Frusta & Seeded PRNGs

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 4 (pp. 165-228).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Represent runtime rotations as unit quaternions (checking `dot(q1, q2) < 0` for shortest arc before SLERP/NLERP), transform normals by `(M^-1)^T`, extract 6 frustum planes directly from `P * V`, and isolate deterministic PRNGs per spatial entity ID.

## Workflow checklist

Progress:
- [ ] Step 1: Document coordinate handedness (+Y up, right-handed or left-handed) and matrix multiplication convention once at project root.
- [ ] Step 2: Use unit quaternions (`SLERP` for cameras, faster `NLERP` for animation steps) instead of Euler angles to prevent gimbal lock.
- [ ] Step 3: Always check hemisphere (`if (dot(q1, q2) < 0) q2 = -q2`) and renormalize quaternions periodically to prevent drift.
- [ ] Step 4: Transform surface normals with the inverse-transpose upper-3x3 matrix whenever non-uniform scale can exist.
- [ ] Step 5: Extract 6 frustum planes via Gribb-Hartmann for bounding-sphere/AABB culling, and key procedural PRNGs by stable spatial IDs (never draw order).

## Structural blueprint

```text
Space chain: Local -[M]-> World -[V]-> View -[P]-> Clip -[div w]-> NDC -> Screen
Normal fix:  normalWorld = normalize(mat3(transpose(inverse(M))) * normalLocal)
Short arc:   if (dot(q1, q2) < 0) q2 = negate(q2); // prevents 350-deg spin!
```

## Gotchas & LLM anti-patterns

- Transforming normals by the raw model matrix under non-uniform scale skews specular/diffuse lighting completely.
- Interpolating two quaternions without checking `dot(q1, q2) < 0` makes cameras or limbs suddenly spin the long 350-degree way around.
- Sharing one global `Math.random()` across procedural subsystems means adding a single rock reshuffles every tree and building in the world.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Unit-test quaternion round-trip and shortest-arc interpolation, normal orthogonality under non-uniform scale `[2, 0.5, 1]`, and frustum sphere/AABB edge cases.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Eliminates the three classic 3D math bugs LLMs silently introduce in shaders, cameras, and procedural worlds.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#matematica-3d
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Procedural noise](https://tecnicas-visuais-jogos.vercel.app/t/ruido.md)

### Interactive glossary labs
- Quaternion rotation (https://tecnicas-visuais-jogos.vercel.app/glossario#quaternion)
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
- Ray query (https://tecnicas-visuais-jogos.vercel.app/glossario#raio)
- Visibility culling (https://tecnicas-visuais-jogos.vercel.app/glossario#culling)
