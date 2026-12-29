# Ch. 8: Human Interface Devices (HID)

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** II · Low-Level Engine Systems
- **Pages:** pp. 381-410
- **Focus:** Interaction
- **Skill:** `hid-input-contexts-gestures` (https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#entrada-hid

## Chapter summary

Explains how to abstract keyboards, mice, touchscreens and gamepads into logical actions with dead zones, smoothing, gesture/sequence detection and input contexts.

## Section map & key mechanics

### 8.1-8.4 — Device kinds, polling vs. events & outputs

Digital buttons, analog axes, pointers/touch and haptic feedback.

### 8.5 — Game engine HID architecture

**Scaled radial dead zones** (beating naive axial dead zones on analog sticks and eliminating micro-jitter on touch taps), framerate-independent exponential smoothing (`1 - exp(-k*dt)`), edge detection (`down`/`wasDown`/`wentDown`/`wentUp`), **chords and sequences**, **physical-to-logical action mapping** and **input context stacks** (menu vs. walking vs. inspection).

### 8.6 — HID in practice

Selectively disabling input during transitions, framerate-independent look sensitivity and honoring `prefers-reduced-motion`.

## Architecture & data flow

```text
Hardware (Keyboard / Mouse / Touch / Gamepad)
   ─> Normalization & Dead Zone (e.g. drag > 8px != tap)
   ─> Active Context (Walk / Orbit / Inspect)
   ─> Logical Action (Move, Look, Pick, Back)
```

## Key engineering decisions

### Tap vs. drag on touchscreens

Combine a distance threshold (<= 8 px) and duration cap (<= 600 ms) to separate selection taps from camera drags, clearing state on `pointercancel`.

### Input contexts

Scope key/gesture bindings to the active mode so `Escape`, arrows or taps never trigger conflicting actions across layers.

## Common pitfalls

Hardcoding raw key codes inside camera/character logic, or dropping brief button presses that occur between two fixed physics steps.
