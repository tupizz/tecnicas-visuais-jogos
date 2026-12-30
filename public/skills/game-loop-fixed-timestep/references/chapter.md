# Ch. 9: Game Loop

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 133-147
- **Focus:** Time & Pacing
- **Skill:** `game-loop-fixed-timestep` (https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1120 (18:40–20:48, 2m 08s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#game-loop

## Core intent

Decouple the progression of simulation time from user input, processor speed and display refresh rate.

## How it works in practice

Nystrom walks through the 4 classic loop stages to prove why only the last holds up: (1) busy fixed loop (runs 10x fast on newer CPUs), (2) fixed step + `sleep()` (slows down on weak hardware), (3) raw variable `dt` (unstable physics, refresh-rate-dependent jump arcs, non-deterministic) and (4) **fixed simulation step + variable interpolated render**.

In the canonical loop, measure elapsed wall time, clamp spikes (e.g. max 100 ms against the spiral of death), accumulate into `lag`, step simulation in fixed chunks (`MS_PER_UPDATE`, e.g. 16 ms), and render an interpolated pose using `lag / MS_PER_UPDATE`.

Render interpolation removes micro-judder when refresh rates (120/144 Hz) are not exact multiples of physics (60 Hz), trading at most one simulation step of visual latency.

The chapter also covers **power management** (yielding or dropping cadence when idle on phones/laptops) and **gameplay speed control** (pause, slow-mo or fast-forward via a time multiplier).

## Structure & flow

```text
lag += min(now - previous, 0.1) * timeScale
steps = 0
while (lag >= FIXED_STEP && steps < 5):
  savePreviousState()
  updateSimulation(FIXED_STEP)
  lag -= FIXED_STEP; steps++
render(alpha = lag / FIXED_STEP)
```

## When to use

Every interactive real-time simulation or game; vital for stable physics, deterministic replays and smooth frame pacing.

## When to avoid & pitfalls

Feeding raw variable `dt` straight into physics integration, or spinning at 120 Hz when the scene is idle on phones (use idle throttling to save battery and thermals).

## Design decisions in the chapter

### Do you own the loop or does the platform?

In browsers (`requestAnimationFrame`) and iOS (`CADisplayLink`), the platform drives display callbacks; your code manages the fixed-step accumulator and per-frame work budget inside each tick.

### How do you manage power on mobile?

Drop render cadence to 20-30 Hz while the camera and scene rest, while restoring full refresh rate on the very first touch or key event.

### How do you control gameplay speed (pause / slow-mo)?

Multiply `elapsed` by `timeScale` (`0.0` pause, `0.25` slow-mo) on the game timeline while keeping UI and camera smooth on real time.

### How do you prevent the spiral of death?

Cap max simulation sub-steps per frame (e.g. 4-5) and profile any update that exceeds `FIXED_STEP`.

## Evolution of the 4 Game Loop Designs (Nystrom)

| Loop Variant | Fast Hardware | Slow Hardware | Physics & Determinism |
| --- | --- | --- | --- |
| 1. Busy fixed step | Runs way too fast | Runs in slow motion | Deterministic, tied to CPU speed |
| 2. Fixed step + sleep() | Correct speed | Runs in slow motion | Deterministic, cannot catch up |
| 3. Variable dt | Smooth | Huge step jumps | Unstable! Jump height varies with FPS, tunnels |
| 4. Fixed update + interpolated render | Silky (60/120/144 Hz) | Preserves real speed | 100% deterministic and stable (gold standard) |

## Cost & verification

- **Cost / trade-off:** The single hottest loop in the engine; directly controls frame pacing, input latency and thermal throttling.
- **How to verify:** Run the same jump and camera path at 30 Hz, 60 Hz and after backgrounding the tab for 10 seconds: speed and height must stay identical.
