---
name: game-ui-accessibility-contrast
description: "Bake universal accessibility and localization safety into game UI from day one: never rely on color alone (CVD shapes/icons), WCAG contrast, speaker-tagged subtitles with audio visualizers, motor remapping/toggles, and +40% text layout headroom. Use whenever styling HUDs, palettes, fonts, icons, or settings screens."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Pocket Mentor for Video Game UX UI (Simon Brewer)"
  source_chapter: "Ch. 7: Color, Colorblindness (CVD), Typography, Icons, Motion & Audio"
  source_pages: "Ch. 7 · pp. 108-125"
  domain: "ux"
  part: "III · Visual Craft, UI Representation & Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-accessibility-contrast"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-accessibility-contrast/SKILL.md"
---

# Game Accessibility: CVD Colorblind Safety, Subtitles & +40% Loc

> Source: **The Pocket Mentor for Video Game UX UI (Simon Brewer)** — Ch. 7 (Ch. 7 · pp. 108-125).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Limit functional HUD palettes to 2-4 high-contrast colors ALWAYS paired with distinct shapes/icons (zero color-only encoding), reserve +40% text width for localization, ship scalable speaker-tagged subtitles, and provide hold-to-toggle + full input remapping.

## Workflow checklist

Progress:
- [ ] Step 1: Eliminate color-only encoding (Color Vision Deficiency / CVD): pair every team, rarity, health, or alert state with a distinct **shape, icon, pattern, or label** plus customizable CVD palettes.
- [ ] Step 2: Composite 2D HUD & overlays in a dedicated pass **AFTER HDR tone mapping, bloom, and motion blur** (GEA § 10.4.4), verifying text contrast `>= 4.5:1` over live 3D backgrounds (with scrims/outlines), legible font sizes on TV & mobile, and dyslexia-friendly spacing (avoid long ALL-CAPS blocks).
- [ ] Step 3: Expose independent user toggles for **motion blur, camera shake, bloom intensity, and flashing effects** (reduced-motion & photosensitivity safety).
- [ ] Step 4: Reserve a **+40% character buffer** in every button, badge, and tooltip so German, Portuguese, and Russian translations never clip or wrap awkwardly.
- [ ] Step 5: Include auditory & visual redundancy: speaker-tagged scalable subtitles, visual directional indicators for critical off-screen sounds, and respect `prefers-reduced-motion` (screen shake/flash toggles).
- [ ] Step 6: Provide motor & cognitive options: full key/button remapping, hold-vs-toggle accessibility switches, and clear objective reminders.

## Structural blueprint

```text
Accessibility 4-Pillar Gate:
  Visual:    Contrast >= 4.5:1 · Shape+Icon (CVD) · Text scale · +40% loc buffer
  Auditory:  Speaker-tagged subtitles · Visual cues for critical SFX
  Motor:     Full remapping · Hold-to-toggle · Aim/QTE assist
  Cognitive: Reduced-motion toggle · Objective log · Granular difficulty
```

## Gotchas & LLM anti-patterns

- Coloring enemies red and allies green with identical circles makes combat unreadable for ~8% of male players with red-green CVD.
- Sizing buttons tightly around short English labels ("Play", "Bag") breaks layouts immediately in Portuguese/German.
- Treating accessibility as a post-launch patch almost always causes it to get cut due to hardcoded HUD layouts and fixed keybindings.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Simulate Protanopia, Deuteranopia, Tritanopia, grayscale, +40% pseudo-localized strings, and mute audio: every gameplay state must remain 100% readable and playable.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Embeds inclusive AA/AAA accessibility standards automatically into every screen an AI agent builds.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#cor-tipografia-icones-movimento
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Tone curve](https://tecnicas-visuais-jogos.vercel.app/t/aces.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Tone conversion (https://tecnicas-visuais-jogos.vercel.app/glossario#tom)
- Texture residency (https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming)
