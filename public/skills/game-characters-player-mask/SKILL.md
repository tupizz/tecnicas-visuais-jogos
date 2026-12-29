---
name: game-characters-player-mask
description: "Design compelling protagonists and NPCs anchored in Bateman’s Play Contracts (Avatar as Mask), Glassner’s 3-layer character tension (Mask/Flaw/Goal), distinct voice rhythms, and player-ego respect. Use when creating player characters, companions, or antagonists."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)"
  source_chapter: "Ch. 9: The Avatar, the Player’s Mask & Play Contracts"
  source_pages: "Ch. 18 · pp. 379-400"
  domain: "narrative"
  part: "III · MMOs, Narrative Cities, Script Formats & Play Contracts (Ch. 15-18)"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-characters-player-mask"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-characters-player-mask/SKILL.md"
---

# Game Characters, Distinct Voices & The Player’s Mask Contract

> Source: **Game Writing: Narrative Skills for Videogames, 2nd Ed. (Chris Bateman et al.)** — Ch. 9 (Ch. 18 · pp. 379-400).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Declare ONE explicit **Play Contract** (Mask, Take Turns, Curated Choices, or Our World Your Story) and keep it unbroken; build every lead around a Mask vs. Hidden Flaw tension and verify NPCs support — never steal — the player’s agency.

## Workflow checklist

Progress:
- [ ] Step 1: Pick and document the exact **Play Contract** upfront (e.g. *Solely a Mask* silent avatar vs. *Curated Choices* hybrid vs. *Take Turns* defined hero) and never violate it in cutscenes.
- [ ] Step 2: Define each major character in 4 lines: **Public Mask**, **Hidden Flaw/Fear**, **Concrete Goal**, and **Gameplay Role** (how they change play!).
- [ ] Step 3: Pass the **Hidden-Name Voice Test**: cover speaker names on 10 sample lines — every cast member must remain recognizable by rhythm, vocabulary, and priorities.
- [ ] Step 4: Protect the **Player’s Ego**: companions assist, react, and banter, but NEVER solve puzzles first or steal the decisive climax.
- [ ] Step 5: Deepen tropes into human specifics (goals, contradictions) instead of flat stereotypes.

## Structural blueprint

```text
Character Contract Card:
  Play Contract: [Curated Choices / Defined Hero / Pure Mask]
  Mask vs. Flaw: Confident leader (mask) <-> Terrified of repeating past failure (flaw)
  Gameplay Role: Calls flanks & boosts stamina (NEVER steals boss kill or puzzle answer!)
```

## Gotchas & LLM anti-patterns

- Letting an NPC companion bark the puzzle solution 4 seconds after entering a room destroys player satisfaction.
- Giving players free moral choices for 8 hours and then violating the Play Contract with a forced out-of-character cutscene ruins trust.
- Writing every character with the same quirky quippy tone makes the whole cast blur together.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run the Hidden-Name Voice Test across 12 dialogue lines (team identifies >= 90% of speakers accurately) and audit all major beats against the declared Play Contract.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Forces LLMs out of generic "snarky sidekick / chosen one" cliches into distinct, contract-respecting characters.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/escrita#avatar-mascara-contratos-jogo
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
