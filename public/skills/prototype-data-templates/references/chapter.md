# Ch. 5: Prototype

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 67-81
- **Focus:** Data Modeling
- **Skill:** `prototype-data-templates` (https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=627 (10:27–12:26, 1m 59s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#prototype

## Core intent

Define object archetypes with a template instance (or delegating data record) and create variants by cloning or overriding only changed fields.

## How it works in practice

Instead of coding separate factory classes (`GhostSpawner`, `DemonSpawner`), one spawner takes a configured prototype and calls `prototype.clone()`.

Nystrom gives an honest critique in C++: writing `clone()` on every subclass is nearly as tedious as writing factories — **spawn callback functions** (`spawnGhost`) or class templates (`SpawnerFor<Ghost>`) are often cleaner in code.

Where Prototype truly shines in modern games is **data modeling** (inspired by Self/JavaScript prototype chains): JSON files where `"goblin_archer"` sets `"prototype": "goblin_base"` and overrides only weapon and HP.

This eliminates massive data duplication across enemy, weapon and building catalogs without freezing the engine into brittle class hierarchies.

## Structure & flow

```text
In code (lighter alternatives to clone()):
  SpawnFn = () => new Ghost(...)   or   SpawnerFor<Ghost>

In data (prototype delegation):
  BasePrototype ("residential_base"): { floorHeight: 3.0, setback: 2.5, window: "slider" }
          ▲ delegates missing fields
  Variant ("tower_1970s"): { prototype: "residential_base", floors: 12, louver: true }
```

## When to use

Species catalogs, architectural families, vehicle presets, enemy archetypes and item databases with many subtle variants.

## When to avoid & pitfalls

Deep-cloning heavy geometries, textures or large TypedArrays at runtime: clone lightweight metadata and share immutable buffers (Flyweight).

## Design decisions in the chapter

### `clone()` method or spawn functions / templates?

In typed languages, passing a spawn function or generic template eliminates maintaining error-prone `clone()` overrides on every subclass.

### Resolve data inheritance at build time or runtime?

Flattening prototype chains during offline Asset Conditioning yields `O(1)` runtime records and catches cycles before launch.

### Live delegation (JS-style) or copy-on-load?

Live delegation propagates edits instantly inside editors; copy-on-load avoids walking prototype chains inside hot loops.

## Cost & verification

- **Cost / trade-off:** Near-zero if flattened at load/build time; watch out for accidental shallow copies sharing mutable nested sub-objects.
- **How to verify:** Edit one field on a base family prototype and verify every child variant inherits the change cleanly with cycle detection.
