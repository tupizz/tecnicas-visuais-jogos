# Ch. 5: Prototype

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** II · Design Patterns Revisited
- **Pages:** pp. 67-81
- **Focus:** Data Modeling
- **Skill:** `prototype-data-templates` (https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#prototype

## Core intent

Define object archetypes with a template instance (or delegating data record) and create variants by cloning or overriding only changed fields.

## How it works in practice

Instead of coding separate factory classes (`SpawnGreenGhost`, `SpawnBlueGhost`), one spawner takes a configured prototype and clones its properties.

In modern engines, Nystrom emphasizes **prototype-based data modeling**: JSON/YAML records where a building or enemy sets `"prototype": "tower-70s"` and overrides only what differs.

This removes massive data duplication across catalogs without building brittle class hierarchies.

## Structure & flow

```text
BasePrototype ("residential_base"): { floorHeight: 3.0, setback: 2.5, window: "slider" }
        ▲ delegates missing fields
Variant ("tower_1970s"): { prototype: "residential_base", floors: 12, louver: true }
```

## When to use

Species catalogs, architectural families, vehicle presets, enemy archetypes and item databases.

## When to avoid & pitfalls

Deep-cloning heavy geometries, textures or large TypedArrays at runtime: clone lightweight metadata and share immutable buffers (Flyweight).

## Design decisions in the chapter

### Resolve inheritance at runtime or build time?

Flattening prototype chains during the offline Asset Conditioning step gives fast, flat runtime records with zero lookup cost.

### Live delegation or copy-on-load?

Copy-on-load keeps runtime lookups O(1); live delegation is mainly useful inside editors.

## Cost & verification

- **Cost / trade-off:** Near-zero if flattened at load/build time; watch out for accidental deep copies of large buffers.
- **How to verify:** Edit one field on a base family prototype and verify every child variant inherits the change without duplicating files.
