# Ch. 6: Interchangeable Dialogue & Dialogue Engines (Adams & Bateman)

- **Book:** Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)
- **Part:** II · Localization, Voice, Interchangeable Lines & Engines (Ch. 11-14)
- **Pages:** Ch. 13-14 · pp. 255-314
- **Focus:** Dialogue Systems
- **Skill:** `dialogue-engines-interchangeable` (https://tecnicas-visuais-jogos.vercel.app/skills/dialogue-engines-interchangeable/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/escrita#dialogo-intercambiavel-motores

## Chapter summary

Two legendary technical chapters: **Dr. Ernest Adams** on mapping speech spaces, simultaneous events and vocal inflections; and **Chris Bateman** on engineering event-driven and state-aware **Dialogue Engines**.

## Section map & key mechanics

### Ch. 13.1 — Speech Space, Simultaneous Events & Interruptions (Ernest Adams)

Maps every game event that triggers speech (single-line, optional multi-line, long commentary). Enforces strict **simultaneous-event & interruption rules** (priority, short expiry queue or clean cut — never overlapping crosstalk or stale lines firing 10 seconds late!).

### Ch. 13.2 — Vocal Inflections & Modular Recording Rules

When stitching dynamic commentary (e.g. sports play-by-play), pitch contour shifts by sentence role (**declarative, imperative, interrogative**)! To avoid "Frankenstein splicing", record **same time of day, same mic, fixed mic distance** and never mix clips across years!

### Ch. 14 — Dialogue Engine Architectures (Chris Bateman)

Classifies production engines: **Event-Driven** (direct actions, spatial triggers and game-state events, e.g. *eat pellet -> eat ghost*), **Choice Trees/Hubs** and **Rule/Criteria Engines** (score live world state to pick the most specific unused bark!).

## Architecture & workflow

```text
Event & Criteria-Driven Dialogue Engine (Adams + Bateman):
  Game Event (e.g. HP < 20% + Rain + Target = Boss)
    ─> Score Criteria Specificity (most matching facts = highest priority!)
    ─> Check Speaker Exclusivity + Cooldown + Interruption Queue
    ─> Play sharpest matching clip (mark spent so next trigger varies!)
```

## Key production decisions

### When should you splice interchangeable audio clips?

Mainly in sports/racing commentary covering hundreds of names — and even then record multiple pitch inflections in the same booth session! Narrative games should record complete lines selected via criteria engines.

## Game Dialogue Engine Types Compared (Bateman Ch. 14)

| Engine Kind | How Lines Trigger | Best Use | Critical Safeguard |
| --- | --- | --- | --- |
| Linear / Sequential | Ordered list fired by triggers | Walk-and-talk, tight beats | Handle mid-sentence combat interruption cleanly |
| Choice Tree / Hub | Explicit player picks + flags | RPGs, detective games, visual novels | Test flag permutations & tone-honest labels |
| Event / Criteria Engine | Queries world state for sharpest match | Reactive barks (Left 4 Dead, Hades, Uncharted) | Cooldowns, per-speaker exclusivity & expiry TTL |

## Common pitfalls

Letting stale queued lines fire 8 seconds after combat ends, splicing clips recorded at different mic distances/inflections or omitting interruption priority.
