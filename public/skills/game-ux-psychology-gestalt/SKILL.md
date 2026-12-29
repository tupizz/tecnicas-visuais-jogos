---
name: game-ux-psychology-gestalt
description: "Design instantly readable HUDs, inventories, and menus grounded in Hick’s Law, Fitts’s Law, Miller’s chunking, Doherty’s <400ms threshold, Jakob’s mental models, and Gestalt visual grouping. Use when players feel overwhelmed by menus, miss HUD cues in combat, or hesitate over too many options."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Pocket Mentor for Video Game UX UI (Simon Brewer)"
  source_chapter: "Ch. 2: UX Psychology & Core Cognitive Laws in Games"
  source_pages: "Ch. 4 · pp. 28-46"
  domain: "ux"
  part: "I · UX Foundations & Player Psychology"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-psychology-gestalt"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-psychology-gestalt/SKILL.md"
---

# Game UX Psychology, Cognitive Load & Gestalt Perception

> Source: **The Pocket Mentor for Video Game UX UI (Simon Brewer)** — Ch. 2 (Ch. 4 · pp. 28-46).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Chunk HUD/menu readouts into 3-5 Gestalt proximity clusters, cap real-time radial choices at 4-8 items (Hick), size frequent touch/gamepad targets generously (Fitts), confirm every input in <100-400 ms (Doherty), and reveal advanced controls via Progressive Disclosure.

## Workflow checklist

Progress:
- [ ] Step 1: Audit working-memory load (Miller’s Law): group HUD stats into <= 4 clean clusters using **Proximity** spacing before adding decorative borders.
- [ ] Step 2: Cap active combat menus/wheels to 4-8 slices (Hick’s Law) and highlight only ONE primary CTA or critical alert per screen (Von Restorff Effect).
- [ ] Step 3: Guarantee multi-sensory feedback within `< 100-400 ms` on every press, hover, purchase, or loading state (Doherty Threshold).
- [ ] Step 4: Honor player mental models (Jakob’s Law: standard icons, rarity scales, Back/Confirm buttons) and favor visual recognition over hotkey memorization.
- [ ] Step 5: Enforce crisp Figure-Ground separation (subtle dark scrim, outline, or blur) so HUD text stays legible over bright skies, snow, and dark caves alike.

## Structural blueprint

```text
Gestalt + Cognitive Budget:
  [HP + Shield] (Proximity = survival)   [Ammo + Ability] (Proximity = offense)
  Response < 400ms (Doherty) · Options <= 7 chunks (Miller/Hick) · 1 primary CTA (Von Restorff)
```

## Gotchas & LLM anti-patterns

- Dumping 15 HUD counters and every subsystem in minute one triggers cognitive overload and tutorial abandonment.
- Equally spacing every HUD label destroys Proximity grouping — players cannot tell which number belongs to which meter.
- Floating white text with zero backdrop scrim vanishes completely whenever the camera turns toward bright sky or snow.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run a 5-second squint/blink test with 3 fresh testers: they must locate HP, current objective, and primary action in `< 2 seconds` without coaching.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops AI-generated game UIs from turning into cluttered web dashboards packed with equal-weight buttons and tiny text.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#psicologia-ux-leis
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
