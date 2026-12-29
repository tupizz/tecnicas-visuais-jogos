# Ch. 4: False Choices, Design Sins, Invisible Teaching & Game Theory

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** II · Design Principles, Elegance & Randomness
- **Pages:** Ch. 2 · pp. 71-94
- **Focus:** Meaningful Choices
- **Skill:** `invisible-onboarding-teaching` (https://tecnicas-visuais-jogos.vercel.app/skills/invisible-onboarding-teaching/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#falsas-escolhas-ensino-teoria-jogos

## Chapter summary

Catalogs classic design sins (Save-Scumming, Grinding, False/Dominant Choices, Choice Bloat), urges questioning inherited genre clutter ("Take Nothing for Granted"), teaching without boring tutorials and applying Game Theory.

## Section map & key mechanics

### 2.8 — False Choices & Other Design Sins

Exposes four enemies of real agency: **Save/Load anywhere** (destroys risk and invites *save-scumming*), **Grinding** (rewarding boring repetition instead of skill), **Dominant / False Choices** (one move mathematically dominates every situation) and **Too Many Choices** (40 near-identical weapons paralyze players without adding distinct decisions).

### 2.9 — Take Nothing for Granted

Challenges inherited genre baggage (e.g. why do roguelikes/RPGs automatically include 8 armor slots handing out `+3%` stat boosts?). If a convention creates upkeep without interesting dilemmas, cut it!

### 2.10-2.11 — Teaching Your Game & Sister Disciplines (Game Theory)

Text-heavy tutorials bore players: teach rules via **safe isolated spaces, instant visual feedback and gradual escalation** (*Mario* World 1-1 style). Connects game design to **Game Theory** (Prisoner’s Dilemma, Nash equilibrium, cooperate-vs-defect incentives) and psychology.

## Architecture & workflow

```text
Real-Choice Audit (run on every mechanic):
  1. Is one option strictly dominant in every state? ──> False Choice (cut or rebalance!)
  2. Can players beat challenges purely by repeating easy chores? ──> Grinding (remove!)
  3. Can players grasp the rule on try 1 without 5 text popups? ──> Invisible Teaching!
```

## Key production decisions

### Save-anywhere vs. meaningful stakes?

In tactical/roguelike games centered on risk management, *save-on-exit* or clean checkpoints preserve real tension — unrestricted save-loading turns risk into tedious reloading.

### How do you replace text tutorial popups?

Introduce a safe obstacle that can only be crossed with the new mechanic and provide crystal-clear visual/audio feedback immediately.

## Common pitfalls

Padding loot tables with `+1%` stat clones (false choices), rewarding grinding hours over mastery or opening with 10 minutes of tutorial text boxes.
