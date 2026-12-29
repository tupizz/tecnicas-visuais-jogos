---
name: hid-input-contexts-gestures
description: "Translate raw keyboard, mouse, touch, and gamepad signals into crisp, framerate-independent logical actions with scaled radial dead zones, edge latching, gesture thresholds, and context stacks. Use when building responsive controls across desktop and mobile."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 8: Human Interface Devices (HID)"
  source_pages: "pp. 381-410"
  domain: "loops"
  part: "II · Low-Level Engine Systems"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures/SKILL.md"
---

# HID Abstraction: Radial Dead Zones, Smoothing & Contexts

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 8 (pp. 381-410).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Map raw hardware through Scaled Radial Dead Zones -> framerate-independent exponential smoothing (`1 - exp(-k * dt)`) -> active Input Context Stack -> logical actions, latching edge transitions across fixed simulation ticks.

## Workflow checklist

Progress:
- [ ] Step 1: Replace raw axial dead zones with a **Scaled Radial Dead Zone** so diagonal movement stays smooth without snapping to cardinals.
- [ ] Step 2: Separate tap vs. camera drag on touchscreens using combined distance (`<= 8 px`) and time (`<= 600 ms`) thresholds, resetting cleanly on `pointercancel`.
- [ ] Step 3: Track four button states (`down`, `wasDown`, `wentDown`, `wentUp`) and latch brief taps so fixed-timestep ticks never drop fast clicks.
- [ ] Step 4: Use framerate-independent exponential smoothing `alpha = 1 - Math.exp(-speed * dt)` instead of `lerp(a, b, 0.1)`.
- [ ] Step 5: Organize bindings in a prioritized Input Context Stack (Modal -> Inspect -> Walk -> Aerial) and respect `prefers-reduced-motion`.

## Structural blueprint

```text
// Scaled Radial Dead Zone (smooth magnitude from 0..1 after deadzone):
const mag = Math.hypot(x, y);
const scaled = mag < dz ? 0 : Math.min(1, (mag - dz) / (1 - dz));
const outX = mag > 0 ? (x / mag) * scaled : 0;
```

## Gotchas & LLM anti-patterns

- Writing `val = lerp(val, target, 0.1)` makes camera/aim sensitivity twice as fast at 120 Hz as at 60 Hz!
- Using independent X/Y axial dead zones creates clunky "sticky cross" aiming on gamepads.
- Forgetting `pointercancel` or window `blur` leaves movement keys or touch drags permanently stuck.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Test edge-press capture across 30/60/144 Hz, tap-vs-drag rejection on mobile touch, and clean state reset on `blur`/`pointercancel`.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Fixes the subtle "why do controls feel sluggish or broken on mobile/120Hz?" bugs common in AI-generated prototypes.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#entrada-hid
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
