# Ch. 13: Audio Technology & Architecture

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 743-844
- **Focus:** Audio
- **Skill:** `acoustic-portals-dialog-music` (https://tecnicas-visuais-jogos.vercel.app/skills/acoustic-portals-dialog-music/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=1380 (23:00–24:58, 1m 58s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-audio

## Chapter summary

Full 2nd-edition audio chapter (102 pages): sound physics and psychoacoustics (dB, Fletcher-Munson contours, comb filtering, ITD/ILD/HRTF), LTI/convolution/FFT DSP, Nyquist/PCM, Constant-Power Pan Law, Obstruction vs. Occlusion vs. Exclusion + Sound Portals, mixer bus architecture, dialog systems and interactive music.

## Section map & key mechanics

### 13.1 — Sound physics, Psychoacoustics & 3D Localization

Frequency, logarithmic loudness in **decibels (dB)**, **Fletcher-Munson Equal-Loudness Contours** (ears lose bass sensitivity at low volume!), audible band (20 Hz-20 kHz), **phase interference / comb filtering** (playing two identical clips simultaneously sounds hollow/metallic!) and human localization via **ITD** (inter-aural time delay), **ILD** (level difference) and **HRTF** (pinna filtering).

### 13.2 — Signal Math & DSP (LTI, Convolution & Fourier/FFT)

Linear Time-Invariant (**LTI**) systems, **Impulse Response & Convolution** (applying a real cathedral or tunnel acoustic signature to any sound!), **Fourier Transform / FFT** (time domain -> frequency domain where convolution becomes multiplication!) and digital filters (LPF, HPF, BPF, Shelving).

### 13.3 — Digital Audio: PCM, Nyquist & Codecs

**PCM** sampling and the **Nyquist-Shannon Theorem** (sample rate >= 2x highest frequency to avoid audible aliasing, e.g. 44.1/48 kHz), bit depth dynamic range (**~6 dB per bit** -> 16-bit = 96 dB), codecs (low-CPU ADPCM vs. compact Vorbis/Opus/AAC) and interleaved vs. planar buffers.

### 13.4.1-13.4.4 — 3D Attenuation & the Constant-Power Pan Law

Distance rolloff curves (min/max radius, atmospheric high-frequency absorption), **Constant-Power Pan Law (-3 dB at center)** fixing the perceived center volume dip of linear *constant-gain* panning, headroom and verticality cues.

### 13.4.5-13.4.6 — Environmental Acoustics: Obstruction, Occlusion, Exclusion & Sound Portals

Sharply distinguishes **Obstruction** (wall blocks direct dry path while wet reverb still wraps around in the same room), **Occlusion** (sound in another closed room: both dry AND wet muffled) and **Exclusion** (wet isolated while dry passes through an opening), plus reverb regions, **Sound Portals** (*The Last of Us* acoustic propagation through doors/windows) and Doppler shift.

### 13.5.1-13.5.6 — Audio Engine Pipeline: Voices, Buses & Master Mixer

Full signal graph: **Voice Bus** (codec -> gain -> pre/post filters -> reverb *Aux Sends* -> pan) -> **Submix Buses** (SFX, Ambience, Dialog, Music) -> **Master Mixer** with a **brickwall limiter**. Manages **virtual vs. physical voices** (polyphony cap + voice stealing: quietest/farthest/oldest).

### 13.5.7-13.5.8 — Asset Layers (Clips, Cues, Banks) & Dynamic Mixing

Separates raw **Audio Clips**, logical **Sound Cues** (randomization of pitch/gain/variations) and **Sound Banks** (RAM vs. streamed), plus **Sidechain Ducking** (dialog/explosions dip music smoothly), **Mix Snapshots** (underwater, pause, low-health presets) and instance limiting.

### 13.6 — Game Audio Features: Split-Screen, Dialog & Interactive Music

Multiple listeners in **split-screen**, full **Character Dialog Systems** (priority, interruption, per-speaker exclusivity, branching conversations, context-sensitive barks) and **Interactive Music** (**vertical remixing** fading stem layers + **horizontal re-sequencing** switching bars on exact musical beats).

## Architecture & workflow

```text
3D Sources (Sound Cues + pitch +/-4% + rolloff)
  ─> Virtual/Physical Voices (polyphony cap + voice stealing)
  ─> Voice Bus (Obstruction/Occlusion LPF + Aux Reverb Send + Constant-Power Pan)
  ─> Submix Buses (SFX / Ambience / Dialog / Music + Sidechain Ducking + Mix Snapshots)
  ─> Master Mixer (Brickwall Limiter) ─> WebAudio / Hardware
```

## Key production decisions

### RAM-resident clips vs. streaming

Keep short footsteps, clicks and doors decoded in RAM for zero latency; stream long ambiences/music or use light procedural synthesis.

### How do you stop machine-gun repetition and comb filtering?

Use Sound Cues cycling 3-4 takes with +/-3-5% pitch and gain variation, enforce a 30-60 ms cooldown and cap concurrent instances so two identical samples never stack in phase.

### When should you use Sound Portals / Occlusion LPF?

In indoor-outdoor worlds, a cheap low-pass filter (~800-1500 Hz) + gain drop when a wall blocks line-of-sight delivers 80% of acoustic realism for negligible CPU cost.

## Acoustic Obstruction vs. Occlusion vs. Exclusion (Section 13.4.5.3)

| Effect | Direct Sound (Dry) | Reverb (Wet) | In-Game Example |
| --- | --- | --- | --- |
| Obstruction | Damped + LPF | Unchanged (wraps around) | Enemy behind a pillar or low wall in the same room |
| Occlusion | Heavily damped + LPF | Heavily damped + LPF | Gunshot or radio playing inside another closed room |
| Exclusion | Clear (line of sight) | Blocked / damped | Hearing someone through an open window into dry outdoors |

## Common pitfalls

Firing dozens of identical voices in the same millisecond (clipping & comb filtering), using linear constant-gain panning (volume dip at center), spawning multiple `AudioContext`s or forgetting user-gesture unlock on iOS.
