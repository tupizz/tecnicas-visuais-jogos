---
name: collision-broadphase-physics
description: "Build fast, tunnel-free collision detection and rigid-body physics using the 4-stage pipeline (Broadphase -> Bitmask -> Midphase -> Narrowphase), analytical primitives, Continuous Collision Detection (sweeps), and fixed-step Symplectic Euler/Verlet integration. Use for player movement, camera anti-clip, raycast picking, and physical interactions."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 12: Collision & Rigid Body Dynamics"
  source_pages: "pp. 647-742"
  domain: "space"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics/SKILL.md"
---

# Collision Pipeline (Broadphase/SAT/GJK) & Stable Dynamics

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 12 (pp. 647-742).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Use dedicated kinematic geometric collision (capsule + 2D/3D grid broadphase + swept shape casts) for walking/cameras rather than a full rigid-body engine; when full physics is needed, run Symplectic Euler on a fixed timestep with 32-bit `category & mask` filters and sleeping islands.

## Workflow checklist

Progress:
- [ ] Step 1: Decide first: kinematic geometric collision (lean, predictable for walking/cameras) vs. full rigid-body dynamics.
- [ ] Step 2: Never collide against high-poly visual meshes — author simplified convex primitives (Capsule for characters, AABB/OBB/Convex Hull for props).
- [ ] Step 3: Filter pairs through 4 stages: Broadphase (Uniform Grid / SAP / Dynamic BVH) -> 32-bit `categoryBits & maskBits` -> Midphase triangle BVH -> Narrowphase (Capsule / SAT / GJK+EPA).
- [ ] Step 4: Use swept shape casts / Continuous Collision Detection (CCD) for fast projectiles and wall-avoiding cameras to prevent tunneling.
- [ ] Step 5: Step dynamics with Symplectic Euler (update velocity first, then position) on a fixed timestep, sleeping motionless islands.

## Structural blueprint

```text
// 4-stage funnel rejects 99% of checks before narrowphase:
1. Broadphase (Grid/SAP/BVH) -> candidate pairs
2. Bitmask filter            -> (a.cat & b.mask) && (b.cat & a.mask)
3. Midphase (local BVH)      -> 2-8 triangles
4. Narrowphase (SAT/GJK/Ray) -> exact contact point, normal, penetration
```

## Gotchas & LLM anti-patterns

- Testing raycasts or character capsules directly against visual high-poly meshes is both slow and causes players to snag on tiny bevel seams.
- Explicit Euler (`pos += vel*dt; vel += acc*dt`) injects phantom energy into springs and constraints; use Symplectic Euler (`vel` first, then `pos`).
- Skipping bitmask collision layers causes raycasts to hit foliage, triggers, and fog volumes instead of solid walls.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Test high-speed movement against thin walls (0 tunneling), verify picking raycast takes `< 0.2 ms`, and confirm resting bodies enter sleep with 0 CPU cost.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Guides AI agents away from importing heavy WASM physics engines when 80 lines of capsule + grid math solves walking cleanly.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#colisao-fisica
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Surface displacement](https://tecnicas-visuais-jogos.vercel.app/t/deslocamento.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Decals](https://tecnicas-visuais-jogos.vercel.app/t/decal.md)

### Interactive glossary labs
- Collision layers (https://tecnicas-visuais-jogos.vercel.app/glossario#colisao)
- Ray query (https://tecnicas-visuais-jogos.vercel.app/glossario#raio)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
- Motion between steps (https://tecnicas-visuais-jogos.vercel.app/glossario#interpolacao)
