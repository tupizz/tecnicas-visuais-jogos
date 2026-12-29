# Ch. 2: Core Mechanism, Minimalism, Elegance & Space/Time

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** II · Design Principles, Elegance & Randomness
- **Pages:** Ch. 2 · pp. 40-55
- **Focus:** Elegance
- **Skill:** `game-systems-taxonomy-elegance` (https://tecnicas-visuais-jogos.vercel.app/skills/game-systems-taxonomy-elegance/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#mecanismo-central-elegancia

## Chapter summary

Establishes the bedrock of formal game design: build around one **Core Mechanism**, maximize **Elegance** (emergent depth divided by inherent complexity) and choose intentionally between discrete and continuous space/time.

## Section map & key mechanics

### 2.1-2.2 — Minimalism & the Core Mechanism

Great poets express the most in the fewest words. Every strong game grows from **one core mechanism** (jumping in *Mario*, fitting tetriminos in *Tetris*, surrounding stones in *Go*) — cut every subsystem that fails to support or amplify it!

### 2.3 — Inherent Complexity vs. Emergent Depth (Elegance)

**Inherent Complexity** is the rule load players must memorize; **Emergent Depth** is the rich tactical space rising out of those rules (*Go* has tiny rules and vast depth). *"Hiding Behind Complexity"* piles on 40 bloated subsystems to disguise a shallow core.

### 2.4 — Discrete vs. Continuous Space/Time · Execution vs. Decisions

**Discrete space/time** (grids and turns, `X=5, Y=4`) keeps state exact so minds stay 100% on choices; **continuous space/time** (`X=0.4164`) injects motor execution and real-time reflexes — beware the digital habit of making everything continuous when a grid delivers sharper tactical clarity.

## Architecture & workflow

```text
The Elegance Formula (Burgun Ch. 2):
                 Emergent Depth (interesting decisions per turn)
  Elegance  =  ──────────────────────────────────────────────────
                 Inherent Complexity (rules to memorize)

  Pruning rule: if a new rule doubles complexity for +5% depth -> CUT IT!
```

## Key production decisions

### When does a new mechanic earn its keep?

Only when it multiplies interesting interactions with the existing core mechanism — never to pad a feature list.

### Discrete (grid/turn) or Continuous (real-time)?

Choose discrete when clarity and tactical calculation lead; choose continuous when physical game feel and motor timing are the star.

## Common pitfalls

Equating "more systems" with "deeper game" (digital bloat), bolting unrelated minigames onto the main loop or mistaking bureaucratic complexity for strategic depth.
