# Ch. 3: Randomness (Input vs. Output), Symmetry & Matchup Explosion

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** II · Design Principles, Elegance & Randomness
- **Pages:** Ch. 2 · pp. 56-70
- **Focus:** Balance
- **Skill:** `meaningful-decisions-randomness` (https://tecnicas-visuais-jogos.vercel.app/skills/meaningful-decisions-randomness/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#aleatoriedade-simetria-balanco

## Chapter summary

Dissects randomness (essential in single-player as **Input Randomness**, toxic as heavy **Output Randomness**), explains solvability and demonstrates the quadratic balance explosion of asymmetrical casts.

## Section map & key mechanics

### 2.5 — Randomness: Input vs. Output & Single-Player Ambiguity

In single-player games without an unpredictable human opponent, **Input Randomness** (next Tetris piece, procedural roguelike room) prevents the game from turning into a memorizable puzzle! Heavy **Output Randomness** (missing a 95% shot after playing flawlessly) invalidates smart decisions and breeds frustration.

### 2.6 — Information, Solvability & Healthy Difficulty

Simple perfect-information games can be solved outright; hidden information or input randomness sustains ambiguity. Distinguishes healthy difficulty (demanding smarter choices) from **bad difficulty** (HP sponges, blind trial-and-error, random instant kills).

### 2.7 — Symmetry vs. Asymmetry & Matchup Combinatorics

Symmetrical games (*Go*, *Tetris*) self-balance naturally. In **asymmetrical** games with `N` fighters or factions, unique matchups explode quadratically (`N * (N + 1) / 2`): growing from 10 to 30 characters jumps from **55 to 465 matchups** to balance!

## Architecture & workflow

```text
Healthy vs. Toxic Randomness:
  Input Randomness  (BEFORE choice): [Fresh situation] ─> [Player decides] ─> [Reliable result] (GOOD!)
  Output Randomness (AFTER choice):  [Player plans]    ─> [Dice roll]      ─> [Random whiff]    (RISKY!)

Asymmetry Scaling: 10 classes = 55 matchups · 30 classes = 465 matchups!
```

## Key production decisions

### How do you offer variety without breaking asymmetrical balance?

Build crisp parametric twists over shared core rules (modular symmetry) instead of inventing 30 rule-breaking exceptions.

### Where should randomness live in tactical games?

Place variance **upstream in problem generation** (maps, card draws, enemy spawns) and keep **player action resolution** deterministic or tightly bounded.

## Input Randomness vs. Output Randomness (Burgun Ch. 2)

| Kind | Timing | Impact on Play | Examples |
| --- | --- | --- | --- |
| Input Randomness | Before the choice | Generates fresh tactical situations to adapt to | Next Tetris block, card draw, roguelike floor |
| Output Randomness | After the choice | Can punish optimal play; risks frustration | 5% crit spike, random miss, post-plan dice |

## Common pitfalls

Using heavy output RNG to mask a thin ruleset, multiplying asymmetrical classes without a balance budget or mistaking bullet-sponge HP for real challenge.
