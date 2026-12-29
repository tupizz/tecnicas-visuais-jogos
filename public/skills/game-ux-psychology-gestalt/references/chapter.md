# Ch. 2: UX Psychology & Core Cognitive Laws in Games

- **Book:** The Pocket Mentor for Video Game UX UI (Simon Brewer)
- **Part:** I · UX Foundations & Player Psychology
- **Pages:** Ch. 4 · pp. 28-46
- **Focus:** Psychology
- **Skill:** `game-ux-psychology-gestalt` (https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-psychology-gestalt/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#psicologia-ux-leis

## Chapter summary

Gathers the behavioral psychology laws governing player attention, working memory and split-second choices: Hick, Fitts, Miller, Tesler, Jakob, Von Restorff, Doherty (< 400 ms), mental models, progressive disclosure and aesthetic-usability.

## Section map & key mechanics

### 4.1 — Decision & Action Laws: Hick, Fitts & Doherty

**Hick’s Law:** decision time grows logarithmically with options — trim and group combat choices. **Fitts’s Law:** time to hit a target depends on size and distance — frequent actions (and mobile touch controls) need generous hit targets near the thumb. **Doherty Threshold:** latency over **400 ms** breaks engagement (confirm every input immediately under 100-400 ms).

### 4.2 — Working Memory: Miller, Tesler & Cognitive Load

**Miller’s Law:** working memory holds ~5-7 chunks at once — chunk inventories and HUD gauges cleanly. **Tesler’s Law (Conservation of Complexity):** irreducible complexity lives either in the system or on the player — absorb tedious bookkeeping inside the UI without flattening meaningful gameplay decisions.

### 4.3 — Mental Models, Jakob’s Law & Progressive Disclosure

**Jakob’s Law:** players arrive with habits learned across thousands of games (gear icon = settings, rarity tiers grey->green->blue->purple->gold) — break conventions only for clear gain. **Progressive Disclosure:** unlock menus and telemetry gradually as mastery grows.

### 4.4 — Perceptual Biases: Von Restorff, Aesthetic-Usability, Peak-End & Serial Position

**Von Restorff Effect:** the visually distinct item wins attention and recall (reserve for the single primary CTA or lethal alert!). **Aesthetic-Usability:** polished UI feels easier and earns more patience. **Peak-End Rule** & **Serial Position:** players remember the first item, last item and emotional peak best.

## Architecture & workflow

```text
Player Cognitive Budget Under Pressure:
  [ Working Memory: 4-7 chunks ] ──> Chunk & cap options (Miller + Hick)
  [ System Response: < 400 ms  ] ──> Immediate audio/visual feedback (Doherty)
  [ Prior Conventions          ] ──> Honor mental models (Jakob)
  [ Selective Attention        ] ──> 1 dominant highlight per screen (Von Restorff)
```

## Key production decisions

### Recognition over Recall

Always prefer visual recognition (live button glyphs + action previews) over forcing players to memorize 18 hidden hotkeys.

### How do you tame cognitive load in deep RPG/RTS games?

Apply **Progressive Disclosure**: tuck secondary stats behind inspect tooltips/tabs and introduce new panels only after players master the current loop.

## Core UX Psychology Laws Applied to Games (Ch. 4)

| Law / Effect | Cognitive Mechanism | Concrete Game Application |
| --- | --- | --- |
| Hick’s Law | More choices slow decisions | Cap radial weapon/ability wheels to 4-8 grouped slices |
| Fitts’s Law | Bigger & closer targets win | Keep mobile touch targets >= 44-48 px inside thumb arcs |
| Miller’s Law | Working memory holds ~5-7 chunks | Group character stats into 3-4 scannable clusters |
| Doherty Threshold | Delays > 400 ms break flow | Show instant audio/visual feedback on clicks & loads |
| Jakob’s Law | Players transfer prior UI habits | Respect standard icons, rarity scales and Back/Confirm keys |
| Von Restorff Effect | The outlier grabs the eye first | Highlight only 1 primary CTA or lethal warning at a time |

## Common pitfalls

Dumping every system and 15 HUD counters in the first 2 minutes, overloading working memory during combat or reinventing universal icons for novelty.
