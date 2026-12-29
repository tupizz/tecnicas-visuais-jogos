---
name: game-loop-fixed-timestep
description: "Decouple deterministic fixed-step simulation from variable display refresh rates (30/60/120/144 Hz) using a clamped accumulator and alpha interpolation. Use whenever writing a main loop, fixing refresh-rate-dependent jump/physics bugs, or preventing tab-switch tunneling."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Programming Patterns (Robert Nystrom)"
  source_chapter: "Ch. 9: Game Loop"
  source_pages: "pp. 133-147"
  domain: "loops"
  part: "III · Sequencing Patterns"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md"
---

# Fixed-Timestep Game Loop & Render Interpolation

> Source: **Game Programming Patterns (Robert Nystrom)** — Ch. 9 (pp. 133-147).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Step simulation with a constant `FIXED_DT = 1/60`, clamp incoming frame deltas to `<= 0.1s` (preventing the spiral of death), and render `lerp(prevState, currState, lag / FIXED_DT)`.

## Workflow checklist

Progress:
- [ ] Step 1: Measure frame delta with a monotonic high-resolution clock (`performance.now()`), never wall-clock `Date.now()`.
- [ ] Step 2: Clamp `elapsed = Math.min(elapsed, 0.1)` so debugger pauses or background tab switches never trigger 500 physics steps.
- [ ] Step 3: Drain `while (lag >= FIXED_DT) { stepPhysics(FIXED_DT); lag -= FIXED_DT; }` with a max sub-steps cap (e.g. `<= 5`).
- [ ] Step 4: Interpolate rendered transforms by `alpha = lag / FIXED_DT` between previous and current simulation states for silky 120 Hz output.
- [ ] Step 5: Add idle throttling (e.g. 20-30 Hz when camera/world is completely static) on mobile/web to save battery and prevent thermal throttling.

## Structural blueprint

```text
const FIXED_DT = 1 / 60;
let lag = 0;
function frame(now) {
  const dt = Math.min((now - prev) / 1000, 0.1);
  prev = now; lag += dt;
  for (let s = 0; lag >= FIXED_DT && s < 5; s++, lag -= FIXED_DT) {
    savePrevState(); stepSimulation(FIXED_DT);
  }
  render(lag / FIXED_DT);
}
```

## Gotchas & LLM anti-patterns

- LLMs almost always write `pos += vel * dt` directly in `requestAnimationFrame` — causing different jump arcs at 30 Hz vs. 120 Hz and wall tunneling on any lag spike.
- Forgetting to clamp `dt` causes a "spiral of death" when the browser tab returns from background.
- Sampling discrete button taps once per render frame instead of latching edges drops inputs between fixed steps.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Simulate the exact same jump/movement sequence at 30 Hz, 60 Hz, and 144 Hz tick timings and assert final position error `< 1 mm`.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Fixed-timestep loops are the foundation of deterministic AI playtesting and automated game-feel verification.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/padroes#game-loop
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Wind gusts in the grass](https://tecnicas-visuais-jogos.vercel.app/t/vento.md)
- [Swimming koi](https://tecnicas-visuais-jogos.vercel.app/t/carpas.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
- Motion between steps (https://tecnicas-visuais-jogos.vercel.app/glossario#interpolacao)
- Frame budget (https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
