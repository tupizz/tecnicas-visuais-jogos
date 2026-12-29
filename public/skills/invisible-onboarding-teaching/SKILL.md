---
name: invisible-onboarding-teaching
description: "Replace front-loaded tutorial text walls with safe, isolated level encounters, crisp feedback, and gradual complexity ramps (plus 3D spatial depth cues like contact drop shadows). Use when onboarding new players or fixing high minute-1 drop-off."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Design Theory (Keith Burgun)"
  source_chapter: "Ch. 4: False Choices, Design Sins, Invisible Teaching & Game Theory"
  source_pages: "Ch. 2 · pp. 71-94"
  domain: "design"
  part: "II · Design Principles, Elegance & Randomness"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/invisible-onboarding-teaching"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/invisible-onboarding-teaching/SKILL.md"
---

# Invisible Onboarding & Teaching Rules Through Play

> Source: **Game Design Theory (Keith Burgun)** — Ch. 4 (Ch. 2 · pp. 71-94).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Teach ONE mechanic at a time inside a zero-penalty interactive setup where trying the verb gives immediate unmistakable feedback — cut modal tutorial popups by >= 80%.

## Workflow checklist

Progress:
- [ ] Step 1: List the minimum verbs needed in minute 1 and strip every advanced system from the opening screen (Progressive Disclosure).
- [ ] Step 2: Design a safe, isolated obstacle for each core mechanic that can only be solved by performing that verb — zero text wall required.
- [ ] Step 3: Escalate in the classic 4-step beat: **Introduce safely -> Practice with mild stakes -> Twist/Combine -> Test mastery**.
- [ ] Step 4: In 3D platforming/action, guarantee unmistakable spatial readability (vertical contact drop shadow straight under the character, clear silhouettes, coyote time).
- [ ] Step 5: Playtest minute 1-5 silently with fresh players and fix every confusion point through level signifiers/feedback rather than adding another popup box.

## Structural blueprint

```text
4-Beat Invisible Teaching Loop:
  1. Safe Sandbox (zero death) -> 2. Mild Challenge -> 3. Combine w/ Prior Verb -> 4. Mastery Test
```

## Gotchas & LLM anti-patterns

- Opening with 8 sequential modal tutorial popups causes players to spam-click "Skip" and immediately forget every rule.
- Teaching 4 unrelated controls before the player gets 10 seconds of actual fun spikes early churn.
- 3D jumps without a vertical ground-contact shadow make landing depth guesswork.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Watch 5 first-time players play the opening 5 minutes with zero hints: >= 4 of 5 must execute every core verb smoothly without reading a manual.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops AI prototypes from starting with a giant wall of "Press WASD to move, E to interact..." overlay text.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/teoria#falsas-escolhas-ensino-teoria-jogos
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Return point (https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint)
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
