---
name: multiplayer-prediction-lag-comp
description: "Engineer responsive, cheat-resistant real-time multiplayer loops combining Client-Side Prediction, Server Reconciliation via numbered Command replay, Entity Interpolation for remote players, Server Lag Compensation (hitbox rewind), and delta-compressed snapshots (or deterministic Lockstep for RTS). Use when adding online multiplayer or fixing rubber-banding and laggy controls."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 16: Cameras, Mechanics, AI & Multiplayer Networking"
  source_pages: "pp. 981-986"
  domain: "loops"
  part: "V · Conclusion"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/multiplayer-prediction-lag-comp"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/multiplayer-prediction-lag-comp/SKILL.md"
---

# Multiplayer Netcode: Prediction, Reconciliation & Lag Comp

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 16 (pp. 981-986).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Keep the server authoritative for action games: stamp every local Command with a monotonic `seq`, predict locally for 0 ms feel, replay unacked commands on server ack (Reconciliation), render remote players smoothly ~100 ms behind (Entity Interpolation), and rewind hitboxes server-side for hitscan validation.

## Workflow checklist

Progress:
- [ ] Step 1: Pick the right topology from GEA Ch. 7.7 / 16.1: **Authoritative Client-Server** for action/FPS/MMO vs. **Deterministic Lockstep** for high-unit-count RTS (1,000+ units).
- [ ] Step 2: Assign every local input Command a monotonic sequence number (`seq`), apply it immediately on the client (**Client-Side Prediction**) and buffer it in a pending history ring.
- [ ] Step 3: When an authoritative server snapshot arrives with `lastProcessedSeq`, discard acked commands, snap/blend to authoritative state and replay all buffered commands `> lastProcessedSeq` (**Server Reconciliation**).
- [ ] Step 4: Buffer remote player snapshots and render them ~2 snapshot intervals (~100 ms) in the past via smooth interpolation (**Entity Interpolation**) — avoid naive extrapolation jitter.
- [ ] Step 5: Quantize and delta-compress snapshots at the bit level (send only changed fields vs. last acked baseline) and keep a ~250 ms server hitbox history ring for fair **Lag Compensation**.

## Structural blueprint

```text
Client (0 ms local feel): Input(seq) -> Predict Local + Send(seq) -> Ack(seq_s, pos_s) -> Replay(seq_s+1..now)
Remote Entities:          Snapshot Ring -> Render smoothly at (now - 100ms) [Entity Interpolation]
Server Hit Validation:    Rewind target hitboxes to (shotTime - clientRTT/2) [Lag Compensation]
```

## Gotchas & LLM anti-patterns

- Waiting for server confirmation before moving the local player makes even 80 ms RTT feel unbearably sluggish.
- Trusting client-reported positions or hit confirmations invites trivial speed/teleport hacks.
- Sending full unquantized JSON world snapshots at 60 Hz blows past bandwidth budgets — quantize angles/positions, run 20-30 Hz snapshots and delta-compress against the last acked tick.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Test under simulated `120 ms RTT + 30 ms jitter + 3% packet loss`: local movement feels 0 ms responsive, reconciliation causes zero visible rubber-banding on normal motion, and remote players move smoothly.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops LLMs from shipping naive "emit player.x over WebSocket" multiplayer that rubber-bands and breaks under real internet latency.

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
