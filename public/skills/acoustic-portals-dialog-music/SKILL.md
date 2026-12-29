---
name: acoustic-portals-dialog-music
description: "Upgrade basic 3D audio to studio-grade interactive acoustics: Constant-Power Pan Law (-3 dB center), Obstruction vs. Occlusion vs. Exclusion with Sound Portals, Mix Snapshots, context-sensitive Dialog Priority/Exclusivity, and vertical/horizontal Interactive Music. Use when soundscapes feel flat, dialog overlaps awkwardly, or music cuts abruptly."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 13: Audio Technology & Architecture"
  source_pages: "pp. 743-844"
  domain: "loops"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/acoustic-portals-dialog-music"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/acoustic-portals-dialog-music/SKILL.md"
---

# Constant-Power Pan, Acoustic Portals, Dialog & Interactive Music

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 13 (pp. 743-844).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Pan stereo sources with Constant-Power (-3 dB center), distinguish Obstruction (dry LPF) from Occlusion (dry+wet LPF) via line-of-sight/Sound Portals, enforce per-character dialog exclusivity with priority rules, and transition music on beat boundaries or vertical stem layers.

## Workflow checklist

Progress:
- [ ] Step 1: Use the **Constant-Power Pan Law** (`gainL = cos(theta)`, `gainR = sin(theta)`, `-3 dB` center) so panning across center never drops perceived loudness.
- [ ] Step 2: Differentiate acoustic states: **Obstruction** (muffle direct dry path only, reverb stays), **Occlusion** (muffle dry + reverb across closed rooms) and **Sound Portals** (route indirect sound through open doorways).
- [ ] Step 3: Define **Mix Snapshots** (normal, pause, underwater, low-health, cinematic) that smoothly interpolate bus gains and low-pass filters over 150-500 ms.
- [ ] Step 4: Build a **Dialog Queue** enforcing per-speaker exclusivity (one actor never speaks two lines simultaneously), priority interruption (story > combat bark) and cooldown deduplication.
- [ ] Step 5: Structure **Interactive Music** with vertical stems (fade percussion/brass layers by tension) and horizontal bar-quantized transitions (switch segments strictly on musical beats/bars).

## Structural blueprint

```text
Acoustic State:  LOS clear -> Dry+Wet | Pillar -> Obstruction (Dry LPF) | Closed Room -> Occlusion (Dry+Wet LPF)
Constant-Power:  angle = (pan + 1) * PI / 4;  gainL = cos(angle);  gainR = sin(angle); // -3 dB at pan=0!
```

## Gotchas & LLM anti-patterns

- Linear panning (`gainL = 1-t; gainR = t`) drops perceived volume by 3 dB at dead center, making orbiting sources audibly dip as they cross in front of the player.
- Triggering combat barks without per-character exclusivity makes an NPC shout two overlapping lines out of the same mouth.
- Hard-cutting music tracks immediately on combat state change sounds jarring — quantize horizontal transitions to the next bar or cross-fade vertical stems.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Pan a test tone across -1..+1 (steady perceived loudness), walk through a doorway into a closed room (audible Obstruction -> Occlusion LPF shift), and fire 5 simultaneous dialog triggers verifying clean priority and 0 overlap.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Brings Naughty Dog’s acoustic craft from Gregory Ch. 13 directly into WebAudio, FMOD, Wwise and indie engines.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-audio
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)

### Interactive glossary labs
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
