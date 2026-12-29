---
name: camera-feel-multiplayer-loop
description: "Engineer smooth, motion-sickness-free camera controllers (spring-damper follow, sphere-cast wall avoidance, mode FSM, UI framing) and responsive multiplayer loops (Client-Side Prediction, Server Reconciliation, Entity Interpolation, delta bitpacking). Use when polishing player feel, fixing camera wall clipping, or adding low-latency networking."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 16: Cameras, Mechanics, AI & Multiplayer Networking"
  source_pages: "pp. 981-986"
  domain: "loops"
  part: "V · Conclusion"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop/SKILL.md"
---

# Camera Controllers, Anti-Clip Sweeps & Multiplayer Sync

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 16 (pp. 981-986).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Isolate camera modes inside a dedicated controller with critically damped spring smoothing (`1 - exp(-k*dt)`) and sphere-cast wall avoidance; for real-time multiplayer, run Client-Side Prediction locally, reconcile against authoritative server ticks via Command replay, and interpolate remote entities ~100 ms behind.

## Workflow checklist

Progress:
- [ ] Step 1: Encapsulate camera modes (Orbit, First-Person Walk, Eased Flight, Inspect) in a dedicated controller with clean mode handoff.
- [ ] Step 2: Prevent camera wall clipping using a **sphere-cast / whisker sweep** from target to desired camera position (pulling in fast, easing back out slowly).
- [ ] Step 3: Use framerate-independent exponential/spring-damper smoothing and honor `prefers-reduced-motion` (instant/gentle cuts).
- [ ] Step 4: Account for HUD/panel framing offsets so focal targets stay centered in the visible unobstructed viewport.
- [ ] Step 5: For multiplayer: send timestamped Command inputs, predict locally for 0 ms feel, replay unacked commands on server reconciliation, and delta-compress remote snapshots.

## Structural blueprint

```text
Camera pipeline: DesiredPos -> SphereCast(target -> desired) -> FastPullIn / SlowEaseOut -> UI Offset
Multiplayer loop: Local Input -> Predict (0ms) + Send(seq) -> Server Ack(seq, state) -> Reconcile & Replay(seq+1..)
```

## Gotchas & LLM anti-patterns

- Snapping the camera both IN and OUT at identical speed causes nauseating jitter near doorways and narrow alleys — pull in fast, ease out slowly.
- Trusting the client as authority in multiplayer invites trivial cheating, while waiting for server round-trip before moving makes controls feel unbearably laggy.
- Re-running LOD switches immediately on rapid camera swings causes visible popping — add slight temporal/distance hysteresis.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Sweep camera through tight corners (0 wall clipping), test transitions across 30/60/120 Hz, and in networked games simulate 120 ms RTT + 3% packet loss to confirm smooth reconciliation.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Even a 60 FPS engine feels amateur without proper camera damping and anti-clip; this skill bakes AAA camera polish in from day one.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#alem-do-motor
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Rotation without gimbal lock](https://tecnicas-visuais-jogos.vercel.app/t/quaternion.md)
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)
- [Clean edges](https://tecnicas-visuais-jogos.vercel.app/t/aa.md)

### Interactive glossary labs
- Quaternion rotation (https://tecnicas-visuais-jogos.vercel.app/glossario#quaternion)
- Motion between steps (https://tecnicas-visuais-jogos.vercel.app/glossario#interpolacao)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
- Navigation mesh (https://tecnicas-visuais-jogos.vercel.app/glossario#navmesh)
