# Ch. 14: Anatomy of a Game World & Data-Driven Engines

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** IV · Gameplay
- **Pages:** pp. 847-868
- **Focus:** World Architecture
- **Skill:** `world-chunks-data-driven` (https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#anatomia-mundo

## Chapter summary

Bridges low-level engine tech and the living world: classifies static and dynamic elements, introduces spatial **World Chunks** and establishes data-driven engine design.

## Section map & key mechanics

### 14.1 — Anatomy of a game world & World Chunks

Separates static background geometry, props, dynamic actors, triggers and navigation data; shows how worlds larger than RAM split into self-contained spatial **chunks**.

### 14.2 — Tool-side vs. runtime object models

Authoring tools need rich, editable, human-readable schemas; runtime needs flat, compact, cache-friendly memory layouts — never force both sides to share one structure!

### 14.3-14.4 — Data-driven engines & the world editor

Moving rules, catalogs, placement and tuning into versioned data lets teams iterate quickly and scale content without rewriting engine code.

## Architecture & data flow

```text
Authoring / Measured Data (readable, rich, versioned)
              │
   Asset Conditioning / Build
              ▼
Runtime World Chunks (binary, compact, self-contained, streaming-ready)
```

## Key engineering decisions

### Seamless chunk boundaries

Seed every lot or prop from its stable spatial identity (never its array order) and include a narrow neighbor context strip so chunks generate identically regardless of load order.

### Unified schema for measured and inferred data

Flagging provenance (`measured` vs. `inferred`) inside one shared chunk format lets regions upgrade progressively without touching renderer code.

## Common pitfalls

Keeping heavy authoring/generation metadata pinned in RAM during exploration (e.g. closures capturing entire city plans after meshes are built).
