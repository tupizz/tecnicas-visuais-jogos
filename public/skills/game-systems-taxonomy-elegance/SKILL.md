---
name: game-systems-taxonomy-elegance
description: "Classify what you are building accurately (Toy/Sandbox vs. Puzzle vs. Contest vs. Ambiguous Strategy Game), anchor every rule around one Core Mechanism, and maximize Elegance (Emergent Depth / Inherent Complexity). Use when scoping a game concept, cutting feature bloat, or diagnosing why a complex game still feels shallow."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Design Theory (Keith Burgun)"
  source_chapter: "Ch. 2: Core Mechanism, Minimalism, Elegance & Space/Time"
  source_pages: "Ch. 2 · pp. 40-55"
  domain: "design"
  part: "II · Design Principles, Elegance & Randomness"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-systems-taxonomy-elegance"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/game-systems-taxonomy-elegance/SKILL.md"
---

# Interactive Taxonomy, Core Mechanism & Rule Elegance

> Source: **Game Design Theory (Keith Burgun)** — Ch. 2 (Ch. 2 · pp. 40-55).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Declare your exact interactive form (Toy, Puzzle, Contest, or Strategy Game), center everything on ONE strong Core Mechanism, and cut any rule or QoL feature that adds inherent complexity or erases the central risk dilemma ("Death of Tetris").

## Workflow checklist

Progress:
- [ ] Step 1: Classify the core experience honestly: **Toy/Sandbox** (open play), **Puzzle** (solvable answer), **Contest** (execution skill), or **Strategy Game** (ambiguous decision-making).
- [ ] Step 2: Name your **single Core Mechanism** in one sentence (e.g. jump arc, tile placement, territory encirclement) and audit every secondary feature against it.
- [ ] Step 3: Compute the **Elegance trade-off** (`Emergent Depth / Inherent Complexity`): cut subsystems that double rule count for tiny tactical payoff ("hiding behind complexity").
- [ ] Step 4: Audit convenience/QoL features against the **"Death of Tetris"** test: make sure previews, hold slots, or undo buttons do not delete the core risk-management dilemma.
- [ ] Step 5: Choose discrete (grid/turn) vs. continuous (real-time/physics) space and time deliberately based on whether tactical clarity or motor execution is the star.

## Structural blueprint

```text
Taxonomy: Interactive Form (Toy) > Puzzle > Contest > Strategy Game (Ambiguous Decisions)
Elegance = Emergent Depth / Inherent Complexity
Pruning Gate: Does feature X multiply dilemmas with the Core Mechanism? If NO -> Cut it!
```

## Gotchas & LLM anti-patterns

- LLMs love padding game designs with crafting, skill trees, 8 armor slots, and crafting minigames that bloat Inherent Complexity while adding zero Emergent Depth.
- Adding "friendly" conveniences (like 6 Next-Boxes + Hold Box in modern Tetris) can accidentally destroy the uncertainty that made the game timeless.
- Treating a sandbox toy like a competitive strategy game (or vice versa) creates conflicting success criteria.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Explain all core rules in under 60 seconds and verify playtesters face genuinely ambiguous tactical trade-offs within the first 3 minutes of play.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Curbs the #1 LLM game-design vice: feature bloat ("let’s add 12 systems!") instead of deep, elegant core rules.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/teoria#mecanismo-central-elegancia
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Wave function collapse](https://tecnicas-visuais-jogos.vercel.app/t/wfc.md)
- [Shape grammar](https://tecnicas-visuais-jogos.vercel.app/t/gramatica.md)

### Interactive glossary labs
- Game cycle (https://tecnicas-visuais-jogos.vercel.app/glossario#loop)
- Simulation step (https://tecnicas-visuais-jogos.vercel.app/glossario#passo)
