---
name: game-ui-diegetic-hud-layout
description: "Select the right UI representation (Non-Diegetic, Diegetic, Spatial, or Meta), position urgent combat cues inside the player’s Useful Field of View (UFOV), respect TV/mobile safe zones, and build resilient gamepad Menu & Focus Systems. Use when designing HUDs, console menus, or responsive mobile game interfaces."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Pocket Mentor for Video Game UX UI (Simon Brewer)"
  source_chapter: "Ch. 5: UI Representation (Diegetic/Meta/Spatial/HUD) & Attention"
  source_pages: "Ch. 6 · pp. 77-95"
  domain: "ux"
  part: "III · Visual Craft, UI Representation & Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-diegetic-hud-layout"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-diegetic-hud-layout/SKILL.md"
---

# Diegetic/Spatial HUD Matrix, UFOV & Gamepad Focus Systems

> Source: **The Pocket Mentor for Video Game UX UI (Simon Brewer)** — Ch. 5 (Ch. 6 · pp. 77-95).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep urgent combat warnings inside the focal UFOV (Spatial/Meta near reticle + audio cue), enforce 5-10% edge safe areas and >= 44 px mobile thumb targets, and manage gamepad/keyboard UI navigation via an explicit Focus Stack that never strands focus.

## Workflow checklist

Progress:
- [ ] Step 1: Assign every UI indicator consciously to one quadrant: **Non-Diegetic** (fast precision HUD), **Diegetic** (in-world immersion), **Spatial** (in-3D world reticles/bars), or **Meta** (screen-edge damage/frost).
- [ ] Step 2: Defeat **Inattentional Blindness**: bring critical low-HP, reload, or parry cues inside the player’s narrow combat UFOV rather than tucking them in far corners.
- [ ] Step 3: Adapt to platform ergonomics: 10-ft TV safe zones + 100% gamepad focus (no sluggish virtual analog cursor!), PC hotkeys, or mobile thumb zones (`>= 44x44 px` hitboxes + notch padding).
- [ ] Step 4: Build a strict **Menu Stack + Focus System**: every control has 5 clear states (`Idle`, `Focus`, `Pressed`, `Active`, `Disabled`), closing a modal restores prior focus, and glyphs swap live between Mouse/Keyboard/Gamepad.
- [ ] Step 5: Keep UI transitions snappy and interruptible (`120-240 ms`) — never lock player input waiting for an animation to finish.

## Structural blueprint

```text
4-Quadrant UI Matrix:
  Non-Diegetic (2D HUD) | Spatial (3D world bars) | Meta (visor fx) | Diegetic (in-world rig)
Focus Stack Invariant:
  popModal() -> always restores valid focus handle (fallback to first focusable item if deleted!)
```

## Gotchas & LLM anti-patterns

- Placing critical boss warnings in the top-left corner while the player’s eyes are locked on center screen guarantees Inattentional Blindness.
- Deleting a list item on console without moving the focus pointer strands gamepad players permanently.
- Blocking menu clicks during a 700 ms slide-in animation makes the entire game feel sluggish and unresponsive.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Navigate every screen end-to-end using gamepad-only, keyboard-only, and 390px touch viewports: 0 stranded focus states, 0 clipped notch/safe-area edges, and `< 250 ms` interruptible transitions.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Gives LLMs a concrete console/mobile game-UI architecture instead of mouse-only web CSS.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#representacao-ui-atencao
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)
- [Glow that spills over](https://tecnicas-visuais-jogos.vercel.app/t/bloom.md)

### Interactive glossary labs
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Tone conversion (https://tecnicas-visuais-jogos.vercel.app/glossario#tom)
