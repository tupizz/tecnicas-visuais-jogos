# Game Design Theory — Keith Burgun (Foreword by Reiner Knizia)
---


---

> 1st Edition (CRC Press, 2013 · ISBN 978-1-4665-5421-4 · Intro + 5 chapters · 187 pages)
---

> Interactive page: https://tecnicas-visuais-jogos.vercel.app/livros/teoria
---


---

# Ch. 1: The Death of Tetris & Taxonomy of Interactive Systems

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** I · Definitions & Taxonomy of Interactive Systems
- **Pages:** Intro & Ch. 1 · pp. xi-39
- **Focus:** Taxonomy
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#morte-do-tetris-taxonomia

## Chapter summary

Opens with how modern Tetris undermined its own tension (6 Next-Boxes + Hold Box + Easy Spin) to build Burgun’s concentric taxonomy: Interactive Systems (Toys) > Puzzles > Contests > Games of Ambiguous Decision Making.

## Section map & key mechanics

### Intro — The Death of Tetris (how "convenience" kills dilemmas)

1989 Game Boy Tetris shone through **risk management under uncertainty** (push luck waiting for the line piece or take a safe triple?). Adding 6 preview boxes, a *Hold Box* and *Easy Spin* removed decision ambiguity and turned a deep strategy game into a pure execution speed contest.

### 1.1-1.2 — The 4 Concentric Interactive Forms

Maps all interactive media into 4 nested circles: (1) **Interactive System / Toy / Sandbox** (open play with no fixed goal: *SimCity*, *Garry’s Mod*), (2) **Puzzle** (fixed optimal solution — once solved, mystery ends), (3) **Contest** (measures execution/speed with little strategic ambiguity: weightlifting, sprint) and (4) **Game** (*"a system of rules in which agents compete by making ambiguous decisions"*).

### 1.3 — Why games degenerate into Puzzles or Contests

One broken dominant tactic turns a game into a solved puzzle (like Tic-Tac-Toe for adults); letting raw execution drown out choice degrades a game into a pure reflex contest.

## Architecture & workflow

```text
Concentric Map of Interactive Systems (Burgun Ch. 1):
  ┌───────────────────────────────────────────────────────────┐
  │ 1. Interactive Systems (Toys, Sandboxes, Simulators)      │
  │  ┌─────────────────────────────────────────────────────┐  │
  │  │ 2. Puzzles (problem with fixed optimal solution)    │  │
  │  │  ┌───────────────────────────────────────────────┐  │  │
  │  │  │ 3. Contests (measured execution competition)  │  │  │
  │  │  │  ┌─────────────────────────────────────────┐  │  │  │
  │  │  │  │ 4. GAMES (ambiguous decision making!)   │  │  │  │
  │  │  │  └─────────────────────────────────────────┘  │  │  │
  │  │  └───────────────────────────────────────────────┘  │  │
  │  └─────────────────────────────────────────────────────┘  │
  └───────────────────────────────────────────────────────────┘
```

## Key production decisions

### Are toys or puzzles inferior to games?

Not at all — theme parks, sandboxes and puzzles are rich art forms; the mistake is judging them by the wrong yardstick or bolting competitive score rules onto a sandbox carelessly.

### How do you avoid "killing your Tetris" with QoL features?

Before adding undo-anywhere, 6-turn previews or infinite pockets, ask: *does this remove tedious friction or delete the core risk dilemma itself?*

## The 4 Interactive System Classes (Burgun Ch. 1)

| Class | Fixed Goal? | What It Tests | Classic Examples |
| --- | --- | --- | --- |
| Toy / Sandbox | No (open) | Expression & exploration | SimCity, Garry’s Mod, Minecraft Creative |
| Puzzle | Yes (solve) | Finding the right answer | Portal, crosswords, Tic-Tac-Toe |
| Contest | Yes (win) | Physical/motor execution | 100m sprint, archery, pure rhythm |
| Game (Strategy) | Yes (win) | Ambiguous choices under uncertainty | Go, Poker, Tetris (1989), Chess, StarCraft |

## Common pitfalls

Calling every interactive app a "game" and mixing contradictory goals (injecting random punishment into a puzzle or handing perfect foresight to a push-your-luck game).

---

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

---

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

---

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

---

# Ch. 5: Historical Lineage & Structural Video Game Genre Critiques

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** III · History & Genre Critiques (Video & Board Games)
- **Pages:** Ch. 3-4 · pp. 63-132
- **Focus:** Genre Analysis
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#critica-generos-digitais

## Chapter summary

Traces ancient board games, cards and digital eras to audit structural pitfalls recurring across modern genres: Brawlers, 3D Action, RTS, TBS, RPGs, Racing, Fighting, FPS and Platformers.

## Section map & key mechanics

### 3.1-3.4 — Roots in board games, sports, cards & digital generations

Highlights how classic games (*Go*, Chess, playing cards) enjoyed centuries of rule refinement, whereas video games raced ahead in graphics and tech far faster than formal rule theory.

### 4.1-4.5 — Action, Strategy & RPGs under the decision lens

**Common sins:** disposable filler content, broken power curves and uneven difficulty. **RTS:** raw APM execution often swamps strategy; **TBS:** preserves cleaner decision bandwidth; **RPGs:** stat inflation and grinding routinely replace genuine tactical choice.

### 4.6-4.11 — Racing, Fighting, FPS, Platformers & the 3D Platformer Critique

**Fighting:** rich balance of mind games (*yomi*), spacing and risk-reward; **FPS:** tense positioning and partial info; **Platformers:** pure tension-and-release in the jump — plus Burgun’s sharp critique of **3D platformers** (perspective depth ambiguity compared to 2D, demanding unmistakable drop shadows directly under feet!).

## Architecture & workflow

```text
Genre Decision Audit (Burgun Ch. 4):
  RTS / Action ─> Do players lose to poor tactics or to fighting UI/APM?
  RPG          ─> Does combat reward positioning/synergy or raw level grinding?
  Platformer   ─> Is landing depth 100% readable (strict drop shadow in 3D!)?
```

## Key production decisions

### How do you fix depth perception in 3D platformers?

Render a crisp vertical **blob/contact shadow** straight below the character at all jump heights, stabilize camera pitch and add generous ledge *coyote time*.

### How do you stop RPGs from collapsing into stat grinding?

Flatten vertical level scaling and design abilities as situational tactical tools (displace, interrupt, combo) rather than bigger numbers.

## Common pitfalls

Inheriting every legacy flaw of a genre (RPG grinding, ambiguous 3D jumps, punishing RTS macro) without testing what actually creates compelling choices.

---

# Ch. 6: Board Game Lessons: Area Control, Bidding, Co-op & Cards

- **Book:** Game Design Theory (Keith Burgun)
- **Part:** III · History & Genre Critiques (Video & Board Games)
- **Pages:** Ch. 5 · pp. 133-175
- **Focus:** Tabletop Systems
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/teoria#critica-jogos-tabuleiro-coop

## Chapter summary

Distills timeless lessons from Eurogames and tabletop classics for digital designers: area control, dynamic auctions, solving the "Alpha Player" co-op flaw, worker placement and deck-building.

## Section map & key mechanics

### 5.1-5.3 — Area Control, Bidding & Wargames

**Area control:** tense shared-map interactions (watch out for *kingmaker* problems in 3+ player matches). **Bidding:** emergent player-driven pricing (cap bidding rounds to prevent sluggish stalls).

### 5.4-5.6 — Cooperative Games (Alpha Player) & Worker Placement

In open-information **co-op** games, the strongest player dictates everyone’s turns (*Alpha Player / Quarterbacking*). Classic fixes: **hidden personal information**, **limited communication**, **real-time pressure** or a **hidden traitor**! **Worker placement:** elegant indirect blocking without destructive combat.

### 5.7 — Card Games, CCGs vs. Deck-Builders

Explains why a 52-card deck is a masterclass in elegance, critiques pay-to-win and high draw luck in CCGs, and praises **Deck-Builders** (*Dominion*, *Puzzle Strike*) for making deck construction the actual game loop!

## Architecture & workflow

```text
Fixing the "Alpha Player" Flaw in Co-op Games:
  100% open info + zero clock ──> 1 expert plays for everyone (Quarterbacking)
  Proven fixes: [Hidden hands] · [Real-time asymmetrical roles] · [Hidden traitor]
```

## Key production decisions

### Why should digital designers study Eurogames?

Without 3D spectacle to hide behind, tabletop designs are forced into **high elegance** — every single rule must earn its cognitive weight on the table.

## Tabletop Mechanics & Digital Design Takeaways (Ch. 5)

| Family | Core Strength | Classic Pitfall | Design Fix |
| --- | --- | --- | --- |
| Area Control | Multi-player spatial tension | Kingmaker (loser picks winner) | Hidden scoring or secret objectives |
| Bidding / Auctions | Self-balancing player economy | Slow +1 increment stalls | Sealed single bid or 3-4 fixed tiers |
| Cooperative | Shared teamwork vs. system | Alpha-player quarterbacking | Hidden info, real-time clock or hidden traitor |
| Deck-Building | Engine building during the match | Snowballing / clogged decks | Card trashing & tight deck-cycle limits |

## Common pitfalls

Building turn-based co-op where one veteran solves every turn for the table, or importing high-luck card draws with no tactical mitigation.
