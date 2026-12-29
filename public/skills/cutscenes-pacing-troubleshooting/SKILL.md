---
name: cutscenes-pacing-troubleshooting
description: "Preserve Flow and player agency by avoiding climactic agency-stealing cutscenes, smoothing Participation Intensity shifts, guaranteeing painless boss retries, and revising cleanly around scope cuts (Glassner Ch. 10 & Heussner Ch. 8-9). Use when pacing drags, players hate retries, or production cuts hit story beats."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Interactive Storytelling (Andrew Glassner)"
  source_chapter: "Ch. 5: Common Pitfalls of Interactive Storytelling"
  source_pages: "Ch. 10 · pp. 259-290"
  domain: "narrative"
  part: "IV-V · Merging Structures, Pitfalls & Story Environments (Ch. 8-14)"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/cutscenes-pacing-troubleshooting"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/cutscenes-pacing-troubleshooting/SKILL.md"
---

# Cutscene Discipline, Participation Intensity & Narrative Troubleshooting

> Source: **Interactive Storytelling (Andrew Glassner)** — Ch. 5 (Ch. 10 · pp. 259-290).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Play every dramatic beat you possibly can (scripted in-world events > skippable `< 90 s` cutscenes), **NEVER resolve the climax inside a passive cutscene**, keep checkpoints AFTER pre-boss dialogue (*Repeat Painlessly*), and keep load-bearing reveals portable across scope cuts.

## Workflow checklist

Progress:
- [ ] Step 1: Apply the **Playable-First Gate**: convert passive cutscenes into in-world scripted events or *walk-and-talk* beats whenever facial close-ups are not essential.
- [ ] Step 2: Smooth **Participation Intensity** (Glassner): avoid jarring 100%-combat-to-0%-movie cliffs — keep light movement, look, or choice engagement during story transitions.
- [ ] Step 3: Enforce **Repeat Painlessly**: put retry checkpoints strictly AFTER pre-boss speeches/cutscenes and make every cutscene skippable with subtitles.
- [ ] Step 4: Protect the **Climax**: the decisive blow, escape, or moral choice MUST happen on the player’s controller — never in a passive movie.
- [ ] Step 5: Troubleshoot late cuts by relocating critical reveals into portable camp dialogues/environmental props, trimming 20-30% excess prose on a table read, and testing every conditional flag.

## Structural blueprint

```text
Flow-Safe Pacing Check:
  [Playable Beat] -> [Gentle Valley / Walk-and-Talk (40% active)] -> [Checkpoint] -> [Playable Climax!]
  Blacklist: x Unskippable pre-boss speech  x Climactic cutscene stealing win  x Moon-logic puzzles
```

## Gotchas & LLM anti-patterns

- Forcing players to watch a 45-second speech every time they retry a tough boss makes them despise the story.
- Winning a hard boss fight only to watch your hero lose in the immediate cutscene creates intense player resentment.
- Welding an essential plot reveal to an optional or cuttable mid-game level leaves gaping continuity holes.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Audit every boss/challenge retry loop (`<= 3 s` from death to retry, 0 repeated speeches), verify 100% of cutscenes are skippable, and confirm the climax is player-executed.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Stops AI-designed quests from falling into classic movie-envy traps (long unskippable cutscenes and painful retry loops).

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/storytelling#armadilhas-comuns-ficcao-interativa
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Return point (https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint)
- Even frame delivery (https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia)
