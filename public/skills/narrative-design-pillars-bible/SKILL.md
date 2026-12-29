---
name: narrative-design-pillars-bible
description: "Architect coherent interactive stories from pre-production using \"Play, Do Not Tell\", a 1-sentence High Concept tied to the core gameplay verb, the 10/90 Worldbuilding Iceberg, and scannable Story Bibles. Use when kicking off a game’s narrative, writing world lore, or fixing ludonarrative dissonance."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)"
  source_chapter: "Ch. 3: Worldbuilding: Macro vs. Micro & The Worldbuilding Iceberg"
  source_pages: "Ch. 3 · pp. 49-76"
  domain: "narrative"
  part: "I · Foundations, Concept & Worldbuilding"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/narrative-design-pillars-bible"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/narrative-design-pillars-bible/SKILL.md"
---

# Narrative Design Pillars, Play-Don’t-Tell & Worldbuilding Iceberg

> Source: **The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)** — Ch. 3 (Ch. 3 · pp. 49-76).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Anchor the High Concept in what the player DOES minute-to-minute, align scoring/XP rewards with the story’s moral theme, keep 90% of deep world logic submerged in a concise 1-2 page team Bible, and show only the sharpest 10% tip in-game.

## Workflow checklist

Progress:
- [ ] Step 1: Write a 1-sentence **High Concept** uniting protagonist fantasy + core gameplay verb + conflict + twist (fail it if it reads like a movie!).
- [ ] Step 2: Apply **"Play, Do Not Tell"**: convert passive opening exposition into an interactive playable beat that reveals stakes through action.
- [ ] Step 3: Build the **Worldbuilding Iceberg**: define consistent rules, economy, and limits in the 90% submerged Story Bible, but expose only the vivid 10% tip through streets, slang, props, and short lines.
- [ ] Step 4: Audit **Mechanic <-> Theme Alignment**: confirm XP, loot, and win conditions reward the exact behavior the story celebrates (zero ludonarrative dissonance!).
- [ ] Step 5: Keep documentation lean (1-2 page scannable briefs) so engineers, artists, and level designers actually read and use it.

## Structural blueprint

```text
Iceberg Rule:  10% in-game (props, slang, short lines) / 90% Story Bible (rules, economy, history)
High Concept:  [Fantasy] + [Core Play Verb] + [World/Conflict] + [Stakes]
```

## Gotchas & LLM anti-patterns

- Opening a game with 5 paragraphs of ancient empire lore ("infodump") makes players skip straight past your story.
- Writing a compassionate story inside a game that only awards XP for violent combat creates jarring ludonarrative dissonance.
- Writing a 150-page prose lore book that no engineer or artist has time to read creates team misalignment.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Verify a fresh developer can read your Story Overview in `< 3 minutes` and accurately explain the core gameplay verb, world rules, and opening playable hook.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Prevents LLMs from dumping verbose fantasy prose and keeps AI-assisted narrative tightly welded to gameplay mechanics.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/narrativa#worldbuilding-iceberg
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)
- [Color per piece](https://tecnicas-visuais-jogos.vercel.app/t/variacao.md)
- [Decals](https://tecnicas-visuais-jogos.vercel.app/t/decal.md)

### Interactive glossary labs
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
