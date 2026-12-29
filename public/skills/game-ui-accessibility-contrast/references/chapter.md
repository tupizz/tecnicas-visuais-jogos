# Ch. 7: Color, Colorblindness (CVD), Typography, Icons, Motion & Audio

- **Book:** The Pocket Mentor for Video Game UX UI (Simon Brewer)
- **Part:** III · Visual Craft, UI Representation & Systems
- **Pages:** Ch. 7 · pp. 108-125
- **Focus:** Visual & Accessibility
- **Skill:** `game-ui-accessibility-contrast` (https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-accessibility-contrast/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#cor-tipografia-icones-movimento

## Chapter summary

Delivers the visual and sensory survival guide: color semantics and Color Vision Deficiency (never color alone!), scalable typography with a +40% localization buffer, clear iconography, layout grids, responsive UI motion and accessible UI audio.

## Section map & key mechanics

### 7.3 — Color Theory, Contrast & Color Vision Deficiency (CVD)

Restrict functional UI palettes to **2-4 semantic colors** (avoid rainbow clutter). For **Color Vision Deficiency (CVD)** — protanopia, deuteranopia, tritanopia — **never convey meaning through color alone**: always pair color + distinct shape/icon + label + customizable colorblind palettes!

### 7.4 — Typography, Scaling & the +40% Localization Buffer

Typography is your game’s voice: cap at 2 families (expressive display + ultra-clean sans body), size generously for TV and mobile, support dyslexia (clear spacing, avoid long ALL-CAPS paragraphs) and reserve a **+40% character buffer** in buttons and panels for longer languages (German, Portuguese, Russian).

### 7.5-7.6 — Iconography & Layout

Icons cross language barriers, yet bespoke abstract glyphs confuse players: pair new icons with labels/tooltips early, keep consistent stroke weight and grid geometry, and honor 5-10% screen-edge safe zones.

### 7.7-7.9 — UI Animation, UI Audio & Asset Workflow

**Functional motion:** conveys state change, continuity (*cloning*/morphing cards) and depth (background blur), while staying snappy (120-240 ms) and interruptible! **UI Audio:** reinforces focus, confirm, error and alerts — always paired with visual equivalents for deaf/HoH players. **Workflow:** clear naming (`T_`, `BG_`, `IC_`), compressed atlases and 9-slice panels to protect VRAM.

## Architecture & workflow

```text
UI Visual Survival Checklist:
  Color:      2-4 semantic colors · Contrast >= 4.5:1 · Shape + Icon redundancy (CVD!)
  Typography: Legible on 10-ft TV & 390px Mobile · +40% localization buffer
  Motion:     120-240 ms snappy · Interruptible input · Honors prefers-reduced-motion
  Audio+Vis:  Every critical sound cue has a matching visual indicator
```

## Key production decisions

### How fast should UI animations run?

Keep transitions and hover feedback crisp and interruptible (120-250 ms): if a player already pressed Confirm or Back, accept input immediately — never lock controls waiting for an animation to finish!

### Protecting VRAM in UI art

Pack icons into compressed texture atlases and use *9-slice scaling* for frames instead of shipping dozens of raw full-screen 4K backgrounds.

## Game UI Redundancy & Safety Standards (Ch. 7)

| Element | Common Failure | Golden Rule (Brewer) |
| --- | --- | --- |
| Color & CVD | Red enemy vs. green ally with identical icons | Always pair color + distinct icon/shape + CVD palettes |
| Typography | Button tightly fitted to English word length | Reserve +40% width buffer for localization + text scale |
| Icons | Invented abstract symbol with no explanation | Simple silhouette + label/tooltip on first introduction |
| UI Motion | Menu blocks input for 0.8 s while animating in | 120-240 ms, interruptible, reduced under reduced-motion |

## Common pitfalls

Using red/green alone for friend-or-foe, overflowing buttons in German/Portuguese without a 40% buffer, locking input during menu transitions or shipping un-sliced raw UI textures.
