# Ch. 5: UI Representation (Diegetic/Meta/Spatial/HUD) & Attention

- **Book:** The Pocket Mentor for Video Game UX UI (Simon Brewer)
- **Part:** III · Visual Craft, UI Representation & Systems
- **Pages:** Ch. 6 · pp. 77-95
- **Focus:** UI Craft
- **Skill:** `game-ui-diegetic-hud-layout` (https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-diegetic-hud-layout/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#representacao-ui-atencao

## Chapter summary

Covers the canonical 4-quadrant game UI representation matrix (Non-Diegetic, Diegetic, Spatial, Meta), platform ergonomics (10-ft TV vs. PC vs. Mobile), Attentional Spotlight / UFOV / Inattentional Blindness, UI channels and defining a Visual Route.

## Section map & key mechanics

### 6.1-6.3 — Form vs. Function, Platform Ergonomics & Visual Principles

Clear function first, art amplifying function. **Know your platform:** 10-foot living-room TVs (large type, 100% gamepad focus, safe areas), PC (precise cursor, hotkeys, ultrawide anchoring) and Mobile (thumb zones, >= 44 px hit targets, notches, one-handed play).

### 6.4 — The 4-Quadrant UI Representation Matrix

Crosses two axes — **Exists in game fiction?** x **Exists in 3D space?** — yielding: **Non-Diegetic** (classic 2D HUD), **Diegetic** (inside world & fiction: *Dead Space* RIG spine, physical map/watch), **Spatial** (in 3D space, outside fiction: floating health bars, world outlines) and **Meta** (in fiction, on the 2D screen plane: visor cracks, blood splatter).

### 6.5 — Attentional Spotlight, UFOV & Inattentional Blindness

Explains **endogenous** (voluntary) vs. **exogenous** (motion/sound-captured) attention, **Useful Field of View (UFOV)** — peripheral awareness shrinks sharply under combat stress! — and **Inattentional Blindness** (players completely miss a corner notification while locked onto a boss!).

### 6.6-6.7 — UI Channels & Visual Direction Routes (Style Guides)

Anatomy of the 5 channels (**Start Screen**, **Frontend Menus**, **Settings/Options**, **HUD**, **In-Game Overlays**) and building a Visual **Route** (Name, Slogan, Pillars, Execution, Mood Boards, Style Guide, Mockups/Previs and balancing the *Rule of Cool* against legibility).

## Architecture & workflow

```text
4-Quadrant Game UI Matrix (Fagerholt & Lorentzon / Brewer Ch. 6):
                        In 3D world space?
                    NO                YES
  In fiction? NO   [ Non-Diegetic  ] [ Spatial       ]  (2D HUD · Floating bars)
              YES  [ Meta          ] [ Diegetic      ]  (Visor frost · Dead Space RIG)
```

## Key production decisions

### Diegetic vs. Non-Diegetic HUD?

Diegetic UI maximizes immersion (horror, sims, VR) at the cost of slower scan time and harder scaling/accessibility; fast competitive games favor crisp Non-Diegetic or Spatial indicators near the focal reticle (UFOV).

### How do you defeat Inattentional Blindness in combat?

Bring urgent cues near the center of attention (around reticle/character via Spatial/Meta UI) paired with an audio cue — never rely on tiny corner text during intense action!

## The 4 Game UI Representation Quadrants (Ch. 6)

| Type | In Fiction? | In 3D Space? | Real Examples | Key Trade-Off |
| --- | --- | --- | --- | --- |
| Non-Diegetic | No | No (2D overlay) | Classic HP bar, minimap, inventory grid | Fastest read & scaling; breaks pure immersion |
| Diegetic | Yes | Yes (in world) | Dead Space spine, Pip-Boy, car dashboard | Peak immersion; harder to read & scale cleanly |
| Spatial | No | Yes (in world) | Floating damage numbers, floor arrows, outlines | Keeps eyes inside action center (UFOV) |
| Meta | Yes | No (2D overlay) | Screen-edge blood, helmet frost/cracks | Visceral feeling with zero numbers; low precision |

## Common pitfalls

Parking urgent warnings outside the player’s UFOV, forcing illegible diegetic displays where precision matters or ignoring TV overscan safe areas and mobile notches.
