---
name: dialogue-engines-interchangeable
description: "Engineer reactive, event- and criteria-driven Dialogue Engines (Adams & Bateman) that select the most context-specific unused line while enforcing speaker exclusivity, cooldowns, TTL expiry, and clean combat interruptions. Use when building dynamic NPC chatter, reactive companions, or sports/action commentary."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)"
  source_chapter: "Ch. 6: Interchangeable Dialogue & Dialogue Engines (Adams & Bateman)"
  source_pages: "Ch. 13-14 · pp. 255-314"
  domain: "narrative"
  part: "II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/dialogue-engines-interchangeable"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/dialogue-engines-interchangeable/SKILL.md"
---

# Criteria-Driven Dialogue Engines & Interruptible Bark Systems

> Source: **Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)** — Ch. 6 (Ch. 13-14 · pp. 255-314).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Model dynamic barks as a **Criteria-Scoring Engine** (`event + worldFacts -> highest specificity unused line`) guarded by per-speaker exclusivity, group/line cooldowns, short queue TTL (`<= 1.5 s`), and explicit interruption priorities.

## Workflow checklist

Progress:
- [ ] Step 1: Map the game’s **Speech Space**: list every discrete event (`onLowHP`, `onReload`, `onEnterRain`, `onKillBoss`) and its priority tier (Story > Combat Alert > Companion Banter > Idle).
- [ ] Step 2: Score candidate lines by **criteria specificity** (lines matching 3 facts beat generic 1-fact lines) and track `playedCount`/`lastPlayedTime` to avoid repeats.
- [ ] Step 3: Enforce **per-speaker exclusivity** (one character never talks over themselves) and **TTL expiry** (drop queued barks older than ~1.5 s so stale alerts never play late!).
- [ ] Step 4: Support graceful **interrupt & resume** for walk-and-talk lines ("Wait, enemies!" -> combat ends -> "As I was saying...").
- [ ] Step 5: If stitching interchangeable audio (sports/racing commentary), record declarative/imperative/interrogative inflections in the exact same mic/session.

## Structural blueprint

```text
Criteria Rule Entry:
  { id: "BARK_RAIN_BOSS", event: "combat_start",
    when: { weather: "rain", enemyType: "boss", hpPct: "<40" }, // score = 3 (beats generic!)
    priority: 80, cooldownSec: 45, playOnce: false, ttlMs: 1200 }
```

## Gotchas & LLM anti-patterns

- Firing a queued "Watch out, grenade!" bark 6 seconds after the explosion makes AI companions sound broken.
- Selecting barks purely at random without specificity scoring wastes handcrafted reactive context lines.
- Concatenating recorded voice clips across different mic setups or vocal inflections creates robotic "Frankenstein" speech.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Simulate 100 rapid mixed game events and assert: 0 overlapping lines per speaker, 0 expired stale barks (`age > ttlMs`), highest-specificity line always wins, and no line repeats within cooldown.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Gives games Left 4 Dead / Hades-level reactive dialogue using tiny deterministic data tables — zero runtime LLM latency needed.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/escrita#dialogo-intercambiavel-motores
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
