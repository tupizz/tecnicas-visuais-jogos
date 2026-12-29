---
name: animation-blend-trees-ik
description: "Build natural, skate-free character locomotion and upper-body actions using normalized phase sync (`u in [0,1]`), 1D/2D Delaunay Blend Spaces, Masked vs. Additive (`D = S * R^-1`) layers, Root Motion extraction, Transition Matrices, and 2-bone IK foot locking. Use when character feet slide, walk-to-run blends look broken, or aiming overrides locomotion."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 11: Animation Systems"
  source_pages: "pp. 543-646"
  domain: "loops"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/animation-blend-trees-ik"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/animation-blend-trees-ik/SKILL.md"
---

# Blend Trees, Phase Sync, Additive Aim, Root Motion & 2-Bone IK

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 11 (pp. 543-646).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Synchronize locomotion cycles via normalized phase `u in [0, 1]`, separate full-body locomotion (Blend Space + Root Motion) from upper-body actions (Masked or Additive layers), organize transitions via an explicit Transition Matrix, and lock feet to slopes post-blend with 2-bone analytic IK.

## Workflow checklist

Progress:
- [ ] Step 1: Synchronize walk/jog/run clips in 1D/2D Delaunay Blend Spaces using normalized phase `u in [0, 1]` and sync markers (left-foot-down, right-foot-down).
- [ ] Step 2: Pick the right layering math: **Masked Partial Blending** to replace upper body (reloading) vs. **Additive Blending (`D = S * R^-1`)** to layer breathing, recoil, or aim offsets on top of base motion.
- [ ] Step 3: Use **Root Motion Extraction** (subtracting root-bone delta from the pose and feeding it into the character controller) whenever grounded foot contact matters.
- [ ] Step 4: Organize N x N clip transitions with a **Transition Matrix** specifying cross-fade duration, ease curve and sync mode (smooth vs. frozen).
- [ ] Step 5: Run 2-bone analytic IK post-blend to plant feet onto uneven stairs/slopes and register hands onto doors/weapons.

## Structural blueprint

```text
Locomotion Blend Space (phase-synced u)
  + Masked Upper-Body Layer (reload/carry)
  + Additive Layer (D = S * R^-1: aim/look-at/flinch)
  -> Root Motion Delta -> Character Capsule -> Post-Blend 2-Bone Foot IK
```

## Gotchas & LLM anti-patterns

- Blending a 1.0 s walk cycle with a 0.6 s run cycle using raw local seconds causes the legs to cross and jitter mid-blend — always normalize phase!
- Stacking two strong additive clips (e.g. heavy recoil + extreme lean) can bend joints past anatomical limits; clamp additive weights.
- Applying foot IK BEFORE blending or before character-controller ground snap puts feet floating in mid-air or sunk into stairs.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Walk, turn and sprint across stairs and slopes while aiming: verify zero foot sliding, synchronized stride transitions, clean aim layering and exact stair foot contact.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Distills 60 pages of Gregory Ch. 11 into an actionable locomotion blueprint that elevates stiff prototypes to AAA character feel.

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
