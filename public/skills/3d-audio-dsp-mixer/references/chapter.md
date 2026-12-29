# Ch. 13: Audio Technology & Architecture

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 743-844
- **Focus:** Audio
- **Skill:** `3d-audio-dsp-mixer` (https://tecnicas-visuais-jogos.vercel.app/skills/3d-audio-dsp-mixer/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-audio

## Chapter summary

Added in the 2nd edition: covers sound physics and perception (decibels, binaural cues), signal math/DSP (convolution, filters, Fourier), 3D sound rendering (attenuation, pan, reverb, Doppler) and bus-based audio engine architecture.

## Section map & key mechanics

### 13.1-13.3 — Sound physics, signal math & digital audio

Frequency, logarithmic loudness (dB), PCM sampling (Nyquist theorem), compression (OGG/AAC/Opus) and LTI systems/filters.

### 13.4 — Rendering audio in 3D

Distance attenuation curves, stereo panning / HRTF, wall occlusion and obstruction, reverb zones (indoors vs. open street) and Doppler shift.

### 13.5-13.6 — Audio engine architecture & game features

Virtual vs. physical voices (polyphony limits + voice stealing: quietest/oldest/farthest), **Voice Bus -> Submix Buses (SFX, Ambience, Dialog, Music) -> Master Mixer** with limiter, streaming long tracks vs. RAM-resident short clips, sidechain ducking and interactive music (**vertical remixing** & **horizontal re-sequencing**).

## Architecture & data flow

```text
3D Sources (footsteps, doors, street) ─> Priority / Polyphony
  ─> Submix Buses (Steps / Ambience / UI) + Filters/Reverb
  ─> Master Mixer (Limiter) ─> WebAudio / Hardware Output
```

## Key engineering decisions

### RAM-resident clips vs. streaming

Keep short footsteps, clicks and doors decoded in RAM for zero latency; stream long ambiences/music or use light procedural synthesis.

### Subtle variation without asset bloat

Tiny pitch (±3-5%) and gain variation paired with floor-material selection (asphalt, tile, wood, grass) kills mechanical "machine-gun" repetition.

## Common pitfalls

Firing dozens of identical voices in the same millisecond (clipping/distortion) or forgetting user-gesture audio unlock policies on browsers and iOS.
