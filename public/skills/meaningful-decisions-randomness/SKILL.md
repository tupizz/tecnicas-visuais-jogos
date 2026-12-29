---
name: meaningful-decisions-randomness
description: "Eliminate false choices, dominant strategies, grinding, and toxic output randomness while keeping single-player games fresh via Input Randomness and controlling asymmetrical balance complexity. Use when designing combat math, loot, roguelikes, card games, or multiplayer rosters."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Design Theory (Keith Burgun)"
  source_chapter: "Ch. 3: Randomness (Input vs. Output), Symmetry & Matchup Explosion"
  source_pages: "Ch. 2 · pp. 56-70"
  domain: "design"
  part: "II · Design Principles, Elegance & Randomness"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/meaningful-decisions-randomness"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/meaningful-decisions-randomness/SKILL.md"
---

# Meaningful Decisions, Input vs. Output RNG & Matchup Balance

> Source: **Game Design Theory (Keith Burgun)** — Ch. 3 (Ch. 2 · pp. 56-70).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Put randomness BEFORE player decisions (**Input Randomness**: map/draw/spawn) and keep action resolution reliable (minimize harsh **Output Randomness**); audit out dominant moves, grinding, and save-scumming, and budget asymmetrical rosters for `N*(N+1)/2` matchups.

## Workflow checklist

Progress:
- [ ] Step 1: Separate **Input Randomness** (generates fresh tactical situations BEFORE the player decides — essential in single-player!) from **Output Randomness** (random whiff/crit AFTER a smart move — keep tight or remove!).
- [ ] Step 2: Audit every option for **False Choices / Dominant Strategies**: if choice A beats choice B in >90% of states, delete B or give B a distinct situational niche.
- [ ] Step 3: Eliminate **Grinding** and **Save-Scumming** incentives: reward smarter tactical adaptation rather than repeating trivial chores or reloading until a dice roll succeeds.
- [ ] Step 4: Budget asymmetrical balance realistically: `N` characters/factions require `N * (N + 1) / 2` matchups (10 = 55; 30 = 465) — prefer tight modular symmetry over bloated casts.
- [ ] Step 5: In co-op games, defeat the **Alpha Player (Quarterbacking)** problem via hidden personal info, real-time pacing, or asymmetrical constraints.

## Structural blueprint

```text
Input RNG (good):  [Procedural problem] -> [Player chooses] -> [Reliable outcome]
Output RNG (risk): [Player plans well]  -> [Random miss!]   -> [Frustration]
Choice Audit:      Dominant move? Cut. +1% stat clone? Cut. Grinding loophole? Cut.
```

## Gotchas & LLM anti-patterns

- Generating 50 near-identical weapons (`+2% dmg`, `+3% dmg`) creates tedious choice bloat with zero genuine strategic difference.
- Adding 20 asymmetrical factions without realizing balance effort scales quadratically (`O(N^2)`) leads to broken dominant builds.
- Designing open-information turn-based co-op lets one expert dictate every teammate’s move.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run simulated playouts / telemetry confirming no single option exceeds 65% pick-rate across scenarios, zero profitable grinding loops exist, and skilled players consistently outscore random bots.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Equips AI agents with formal game-balance math instead of arbitrary stat spreadsheets.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/teoria#aleatoriedade-simetria-balanco
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Procedural noise](https://tecnicas-visuais-jogos.vercel.app/t/ruido.md)
- [Wave function collapse](https://tecnicas-visuais-jogos.vercel.app/t/wfc.md)

### Interactive glossary labs
- Generation seed (https://tecnicas-visuais-jogos.vercel.app/glossario#semente)
