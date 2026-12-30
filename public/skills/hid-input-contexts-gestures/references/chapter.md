# Ch. 8: Human Interface Devices (HID)

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 381-410
- **Focus:** Interaction
- **Skill:** `hid-input-contexts-gestures` (https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=788 (13:08–15:01, 1m 53s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#entrada-hid

## Chapter summary

Explains how to abstract keyboards, mice, touchscreens, accelerometers and gamepads into clean logical actions covering polling vs. interrupts, radial dead zones, signal filtering, chords/combos, multiplayer pads and context stacks.

## Section map & key mechanics

### 8.1-8.2 — HID kinds & interfacing (Polling vs. Interrupts)

Separates per-frame *polling* (current analog stick/key state) from *interrupt-driven* events (brief taps, clicks, wireless disconnects) that must be latched so they never vanish between frames.

### 8.3-8.4 — Inputs (digital, analog, relative, sensors) & Haptic outputs

Digital buttons, absolute analog axes (sticks/triggers), relative axes (mouse/trackpad), accelerometers/gyros and haptic outputs (low/high rumble and force-feedback).

### 8.5.1-8.5.3 — Dead Zones (Axial vs. Scaled Radial) & Analog Filtering

Explains why axial dead zones create clunky cardinal snapping; a **Scaled Radial Dead Zone** smoothly remaps magnitude from `dz..1` onto `0..1`. Adds **low-pass filtering** (moving average or `1 - exp(-k*dt)` smoothing) to kill jitter without sluggish lag.

### 8.5.4 — Edges, Chords & Sequences / Combos

Tracks 4 states (`down`, `wasDown`, `wentDown`, `wentUp`), detects **chords** (simultaneous buttons with a forgiving ~50 ms tolerance window) and **sequences/combos/gestures** via a ring buffer of timestamped inputs (e.g. quarter-circle + punch).

### 8.5.5-8.6 — Multiple Players, Remapping, Contexts & Disabling Input

Manages multiple local controllers (including clean pause on wireless disconnect!), physical-to-logical remapping, **input context stacks** (Modal > Inspect > Walk > Aerial), selective cutscene disabling and honoring `prefers-reduced-motion`.

## Architecture & workflow

```text
Hardware (Keyboard / Mouse / Touch / Gamepad)
   ─> Scaled Radial Dead Zone + Low-Pass Filter (1 - exp(-k*dt))
   ─> Edge / Chord / Combo Sequence Ring Buffer
   ─> Input Context Stack (Modal > Inspect > Walk > Aerial)
   ─> Logical Action (Move, Look, Jump, Pick, Back)
```

## Key production decisions

### Tap vs. drag on touchscreens

Combine a distance threshold (<= 8 px) and duration cap (<= 600 ms) to separate selection taps from camera drags, clearing state on `pointercancel` and window `blur`.

### Framerate-independent smoothing

Never write `x = lerp(x, target, 0.1)` (runs 2x faster at 120 Hz than 60 Hz); always use `alpha = 1 - Math.exp(-speed * dt)`.

### How do you never drop brief clicks under fixed timesteps?

Latch interrupt `wentDown` edges until the next fixed simulation step consumes them (and add 80-120 ms input buffering for jumps/attacks).

## Common pitfalls

Hardcoding raw key codes inside camera/character logic, using axial dead zones, forgetting `blur`/`pointercancel` (permanently stuck keys) or letting look sensitivity vary between 60 and 120 Hz.
