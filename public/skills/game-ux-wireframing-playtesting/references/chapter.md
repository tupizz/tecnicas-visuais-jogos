# Ch. 4: UX Research, Accessible Design, Wireframes & Playtesting

- **Book:** The Pocket Mentor for Video Game UX UI (Simon Brewer)
- **Part:** II · Research, Accessibility & Playtesting
- **Pages:** Ch. 5 · pp. 56-76
- **Focus:** Process & Accessibility
- **Skill:** `game-ux-wireframing-playtesting` (https://tecnicas-visuais-jogos.vercel.app/skills/game-ux-wireframing-playtesting/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui#pesquisa-acessibilidade-testes

## Chapter summary

Walks through the UX workflow before visual art begins: competitive research and personas, day-one accessibility ("Accessibility Is for Everyone"), low-fidelity wireframes/prototypes and unguided usability playtesting.

## Section map & key mechanics

### 5.1-5.2 — Design Stages, Research & User Personas

Iterative loop: **Research & Planning -> Ideation & Wireframes -> Prototyping -> Playtest -> Refine**. Data-backed personas (motivations, hardware, play length) and competitive audits prevent designing on guesswork.

### 5.3 — Accessible Design ("Accessibility Is for Everyone")

Covers all 4 game accessibility pillars: **Visual** (WCAG contrast, Color Vision Deficiency palettes, scalable text & high-contrast modes), **Auditory** (speaker-tagged subtitles, directional visual cues for critical SFX), **Motor** (full remapping, hold-vs-toggle options, aim/QTE assists) and **Cognitive** (granular difficulty, objective reminders, reduced motion).

### 5.4 — Ideation, User Flows, Wireframes & Prototypes

Sketch **User Flows** (screen-to-screen graphs) and greybox **Wireframes** before any art polish — cheap enough to iterate 5 times in a single day. Clickable prototypes validate real controller/touch paths before engineering builds final screens.

### 5.5-5.6 — Usability Playtesting & UX Reality

Watch fresh players quietly (think-aloud protocol) without coaching: if 3 of 5 players stumble on the same button, the UI failed — never blame the player! Pair qualitative observation with telemetry funnels.

## Architecture & workflow

```text
UX Loop (cheap to fail early, pricey to fix late):
  Research & Personas ─> User Flow ─> Greybox Wireframe ─> Interactive Prototype
        ▲                                                          │
        └───────── Fix flow ◀── Playtest (observe silently!) ◀─────┘
```

## Key production decisions

### When should accessibility enter the pipeline?

On day 1 of UI architecture (text scaling, HID remapping, shape+color redundancy). Bolting accessibility on at the end almost always gets cut under deadline pressure.

### How do you keep playtests unbiased?

Never hint ("click top right") or ask leading questions ("do you like this?"). Give realistic tasks ("equip stronger armor and save") and watch exactly where eyes and cursors hesitate.

## Common pitfalls

Jumping straight to glossy mockups before validating flows, relying solely on team opinions or treating accessibility as a post-launch patch.
