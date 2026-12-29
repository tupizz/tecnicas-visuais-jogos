---
name: game-ux-wireframing-playtesting
description: "Validate game menus, onboarding, and HUD flows cheaply before investing in final art or code using User Flows, greybox wireframes, complete edge-state specs, and silent think-aloud playtests. Use when designing new screens, fixing player confusion, or running usability tests."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Pocket Mentor for Video Game UX UI (Simon Brewer)"
  source_chapter: "Ch. 4: UX Research, Accessible Design, Wireframes & Playtesting"
  source_pages: "Ch. 5 · pp. 56-76"
  domain: "ux"
  part: "II · Research, Accessibility & Playtesting"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-wireframing-playtesting"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-wireframing-playtesting/SKILL.md"
---

# Game UX Wireflows, Greybox Prototypes & Unbiased Playtesting

> Source: **The Pocket Mentor for Video Game UX UI (Simon Brewer)** — Ch. 4 (Ch. 5 · pp. 56-76).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Map User Flows -> greybox clickable wireframes -> test 3-5 fresh players silently on concrete tasks (never coaching!) -> document all 6 edge states (Idle, Focus, Active, Disabled, Empty, Error) before building polished UI Art.

## Workflow checklist

Progress:
- [ ] Step 1: Define the player’s exact task and platform context before drawing any screen ("equip a stronger item during a 2-minute session").
- [ ] Step 2: Draw a screen-to-screen **User Flow** minimizing clicks/button presses to the core gameplay loop.
- [ ] Step 3: Build low-fidelity **greybox wireframes** covering ugly edge states: empty inventory, 40-char usernames, slow network, controller disconnect, and error recovery.
- [ ] Step 4: Run unguided think-aloud playtests with fresh testers: give realistic goals, stay silent while they hunt, and log every hesitation or misclick.
- [ ] Step 5: Distinguish **accidental UX friction** (fix ruthlessly!) from **intentional gameplay challenge** (protect!).

## Structural blueprint

```text
UX Iteration Loop:
  Task & Persona -> User Flow -> Greybox Wireframe (with Empty/Error states!)
  -> Silent Think-Aloud Playtest (3-5 users) -> Fix accidental friction -> UI Art
```

## Gotchas & LLM anti-patterns

- Designing only the "happy path" (1 short English item, zero errors) guarantees broken layouts in production.
- Hinting during a playtest ("try pressing Y") or asking "do you like this menu?" invalidates the entire test.
- Spending weeks on glossy UI art before testing the underlying flow makes teams emotionally unwilling to fix broken layouts.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Confirm >= 4 of 5 first-time testers complete core menu/HUD tasks unassisted within target step counts, and verify every screen renders Empty, Error, and +40% string states cleanly.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops LLMs from jumping straight to polished HTML/Canvas UI before validating screen flows and edge states.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#pesquisa-acessibilidade-testes
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Performance analysis (https://tecnicas-visuais-jogos.vercel.app/glossario#perfil)
