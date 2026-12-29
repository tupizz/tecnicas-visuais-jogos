---
name: 3d-audio-dsp-mixer
description: "Design a clean, distortion-free 3D game audio system with virtual-to-physical voice pooling, distance attenuation, occlusion low-pass filters, submix buses, ducking, and subtle pitch/gain variation. Use when adding spatial sound, footsteps, ambience, or interactive music without clipping or mobile autoplay bugs."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 13: Audio Technology & Architecture"
  source_pages: "pp. 743-844"
  domain: "loops"
  part: "III · Graphics, Motion and Sound"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/3d-audio-dsp-mixer"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/3d-audio-dsp-mixer/SKILL.md"
---

# 3D Spatial Audio, Voice Pooling & Submix Bus Architecture

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 13 (pp. 743-844).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep short latency-sensitive clips decoded in RAM, stream long ambience/music, route all sounds through `Voice Pool (polyphony cap) -> Submix Buses (SFX/Ambience/Dialog/Music) -> Master Limiter`, and randomize pitch +/-3-5% to kill repetition.

## Workflow checklist

Progress:
- [ ] Step 1: Handle browser/iOS user-gesture audio unlock cleanly on the first pointer/key event without throwing errors.
- [ ] Step 2: Separate RAM-resident short clips (footsteps, UI, doors) from streamed/procedural long ambience and music.
- [ ] Step 3: Enforce a physical voice polyphony cap (e.g. 16-32 voices) with virtual voice stealing (steal quietest/farthest/oldest) and same-frame cooldown coalescing.
- [ ] Step 4: Route voices into dedicated Submix Buses (SFX, Ambience, Dialog, Music) with per-bus volume, sidechain ducking, and a Master brickwall limiter.
- [ ] Step 5: Apply distance rolloff, stereo/HRTF panning, subtle pitch/gain variation (+/-4%), floor-material selection, and low-pass filtering for wall occlusion.

## Structural blueprint

```text
3D Sources -> Coalesce & Voice Pool (max 24) -> Submix Buses (SFX / Ambience / Music)
  -> Occlusion LPF / Reverb Zone -> Master Limiter -> WebAudio / Hardware
```

## Gotchas & LLM anti-patterns

- Triggering 15 simultaneous collision clips in the same millisecond causes harsh clipping/distortion without coalescing and a master limiter.
- Playing one identical footstep WAV repeatedly produces the robotic "machine-gun effect" — vary pitch (+/-4%) and alternate 3-4 takes.
- Creating a new `AudioContext` per sound hits browser context limits (~6) and crashes audio silently.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Fire 50 rapid simultaneous audio triggers and confirm active physical voices stay `<= cap`, output never clips (`<= 0 dBFS`), and iOS Safari unlocks cleanly on first tap.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Turns flat, annoying AI-generated sound effects into polished spatial soundscapes in under 150 lines of WebAudio.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-audio
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Particles](https://tecnicas-visuais-jogos.vercel.app/t/particulas.md)

### Interactive glossary labs
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
