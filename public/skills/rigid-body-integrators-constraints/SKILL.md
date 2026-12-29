---
name: rigid-body-integrators-constraints
description: "Build or tune stable rigid-body physics and crisp kinematic character controllers: Symplectic Euler vs. Verlet vs. RK4, 3D Inertia Tensor rotation (`I_world = R * I_body * R^T`), Sequential Impulse/PGS + Baumgarte stabilization, Edge Welding, and collide-and-slide capsules. Use when physics stacks explode, crates snag on flat floors, or characters feel floaty."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 12: Collision & Rigid Body Dynamics"
  source_pages: "pp. 647-742"
  domain: "space"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/rigid-body-integrators-constraints"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/rigid-body-integrators-constraints/SKILL.md"
---

# Physics Integrators, Inertia Tensor, PGS Solvers & Edge Welding

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 12 (pp. 647-742).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Step rigid bodies with fixed-timestep **Symplectic Euler** (`v` before `p`), resolve contacts via Sequential Impulse / PGS + Baumgarte stabilization + Edge Welding + sleeping islands, and drive player characters with a **Kinematic Capsule Sweep** (never a raw rigid body).

## Workflow checklist

Progress:
- [ ] Step 1: Verify integration order: update velocities first (`v += a * dt`), THEN positions (`p += v * dt`) — never Explicit Euler.
- [ ] Step 2: Transform the 3x3 body-space Inertia Tensor into world space every step (`I_world = R * I_body * R^T`) before solving angular impulses.
- [ ] Step 3: Use impulse/constraint solvers (Sequential Impulse / PGS) with clamped Baumgarte penetration bias (`beta ~ 0.1-0.2`, slop `~0.01 m`) instead of stiff spring penalty forces.
- [ ] Step 4: Enable **Edge Welding** on static triangle meshes so sliding objects never catch invisible internal triangle edges on flat floors.
- [ ] Step 5: Implement player walking with a dedicated **Kinematic Capsule** (collide-and-slide sweeps, slope limit, step-up height and ground snapping) rather than fighting raw rigid-body torque/friction.

## Structural blueprint

```text
// Fixed-step Symplectic Euler + World Inertia Tensor:
vel += (force * invMass) * FIXED_DT;
omega += (R * invInertiaBody * R^T * torque) * FIXED_DT;
pos += vel * FIXED_DT;
quat = normalize(quat + 0.5 * FIXED_DT * quat(omega, 0) * quat);
```

## Gotchas & LLM anti-patterns

- Explicit Euler (`pos += vel*dt` first) continuously injects artificial energy into springs and stacked boxes until the entire pile explodes.
- Sliding a box across a flat floor made of two triangles hits the internal shared diagonal edge and flips randomly without Edge Welding.
- Putting the player in a raw dynamic rigid body causes sliding down gentle slopes, bouncing off stairs and unpredictable physics launch bugs.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Stack 10 boxes for 60 seconds (must settle and enter sleep with 0 jitter), slide a crate across a multi-triangle floor (0 snags), and walk a capsule up/down 35-deg slopes and stairs cleanly.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops AI agents from writing unstable Explicit Euler physics or broken raw-rigid-body player controllers.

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
