# Ch. 9: Game Loop

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 133-147
- **Focus:** Time & Pacing
- **Skill:** `game-loop-fixed-timestep` (https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#game-loop

## Core intent

Decouple the progression of simulation time from user input, processor speed and display refresh rate.

## How it works in practice

Measure elapsed wall time, clamp spikes (e.g. max 100 ms), accumulate into `lag`, step simulation in fixed deterministic chunks (`MS_PER_UPDATE`, e.g. 16 ms), and render an interpolated pose using `lag / MS_PER_UPDATE`.

Fixed timesteps guarantee identical jumps, collisions and physics on 30, 60 and 120 Hz screens, avoiding numerical blow-ups from variable `dt`.

Clamping elapsed time protects against the "spiral of death" after tab switches, breakpoints or slow frames.

## Structure & flow

```text
lag += min(now - previous, 0.1)
while (lag >= FIXED_STEP):
  updateSimulation(FIXED_STEP)
  lag -= FIXED_STEP
render(alpha = lag / FIXED_STEP)
```

## When to use

Every interactive real-time simulation or game; vital for stable physics and smooth frame pacing.

## When to avoid & pitfalls

Feeding raw variable `dt` straight into physics integration, or spinning at 120 Hz when the scene is idle on phones (use idle throttling to save battery and thermals).

## Design decisions in the chapter

### Do you own the loop or does the platform?

In browsers (`requestAnimationFrame`) and iOS (`CADisplayLink`), the platform drives display callbacks; your code manages the fixed-step accumulator and per-frame work budget inside each tick.

### How do you manage power on mobile?

Drop render cadence to 20-30 Hz while the camera and scene rest, while restoring full refresh rate on the very first touch or key event.

### How do you prevent the spiral of death?

Cap the max simulation sub-steps per frame and profile any update that exceeds `FIXED_STEP`.

## Cost & verification

- **Cost / trade-off:** The single hottest loop in the engine; directly controls frame pacing, input latency and thermal throttling.
- **How to verify:** Run the same jump and camera path at 30 Hz, 60 Hz and after backgrounding the tab for 10 seconds: speed and height must stay identical.
