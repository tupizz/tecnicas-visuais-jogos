# Ch. 14: Anatomy of a Game World, Editors & Data-Driven Engines

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** IV · Gameplay
- **Pages:** pp. 847-868
- **Focus:** World Architecture
- **Skill:** `world-chunks-data-driven` (https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=1498 (24:58–26:50, 1m 52s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#anatomia-mundo

## Chapter summary

Bridges low-level engine tech and the living world: classifies every element in a game world, introduces **World Chunks**, cleanly separates tool-side from runtime object models and lays out the anatomy of a rapid-iteration World Editor.

## Section map & key mechanics

### 14.1.1 — Taxonomy of game world elements

Splits the world into 6 clear buckets: **static background geometry** (render + static collision), **props** (instanced/destructible clutter), **dynamic game objects** (characters, vehicles, doors), **triggers/volumes** (events, reverb/weather zones), **navigation/AI data** (NavMeshes, cover nodes) and **lighting/probes**.

### 14.1.2-14.1.3 — World Chunks & high-level game flow

Partitions worlds larger than RAM into self-contained spatial **World Chunks** (holding geometry, spawners and local metadata) connected to top-level game flow (menus, levels, checkpoints).

### 14.2 — Tool-side vs. runtime object models

Authoring tools need rich, editable, human-readable schemas; runtime needs flat, binary, compact, cache-friendly memory layouts — **never force tool and runtime to share one internal structure**!

### 14.3 — Data-driven game engines

Moves archetypes, generation rules, placement, curves and tuning tables into schema-validated data so content scales rapidly without recompiling or bloating engine code.

### 14.4 — Game World Editor anatomy & rapid iteration

Essential capabilities: chunk management, visualization modes (wireframe/lit/collision), navigation, selection, **layers** (so multiple creators edit the same map in parallel without binary merge conflicts!), **Property Grids**, snap/alignment aids, integrated asset pipelines and **live hot-reload** on target hardware.

## Architecture & workflow

```text
Authoring / Editor Data (readable, artist layers, versioned)
              │
   Asset Conditioning / Build (validate schema + strip cold metadata)
              ▼
Runtime World Chunks (binary, compact, self-contained, streaming-ready)
```

## Key production decisions

### Seamless chunk boundaries

Seed every lot or prop strictly from its stable spatial identity (never array load order) and include a narrow neighbor context strip during build so chunks match seamlessly in any load order.

### Unified schema for measured and inferred data

Flagging provenance (`measured` vs. `inferred`) inside one shared chunk format lets regions upgrade progressively without duplicating renderer codepaths.

### Editor layers for multi-person teams

Splitting one spatial chunk into independent layers (architecture, lighting, foliage, audio, gameplay) eliminates binary file locks when teams edit the same area concurrently.

## Common pitfalls

Keeping heavy authoring/generation metadata pinned in RAM during exploration (closures capturing whole city plans after meshes are built) or locking the entire team into one monolithic scene file.
