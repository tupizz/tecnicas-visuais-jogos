# Ch. 13: Type Object

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 202-218
- **Focus:** Data-Driven
- **Skill:** `type-object-archetypes` (https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#type-object

## Core intent

Create new object "types" flexibly in data without adding new code classes, by giving each generic instance a reference to a shared type descriptor.

## How it works in practice

Instead of coding subclasses `Oak`, `Palm`, `Tower60s`, `ArtDecoShop`, define one `Species`/`Family` Type Object and one generic instance pointing to its descriptor.

Adding new plant species, vehicle kinds, building families or monster breeds becomes a pure data edit — no new class hierarchy or shader explosion.

Type Objects can even inherit defaults from a parent Type Object, blending cleanly with Prototype.

## Structure & flow

```text
Type (shared data):  Species { name, avgHeight, crownShape, palette, stiffness }
                         ▲
Instances (many):    Plant { species: ref(Species), x, y, age, seed }
```

## When to use

Vegetation species, vehicle catalogs, architectural families, weapons, items, monsters and data-driven biomes.

## When to avoid & pitfalls

When every type needs radically different algorithmic code (combine with Strategy/Component or keyed functions instead).

## Design decisions in the chapter

### Encapsulate or expose the type object?

Encapsulating lets instances override attributes dynamically (e.g. a dry tree shifting tint without mutating the species); exposing keeps read-only lookups simple.

### Can an instance change type at runtime?

With Type Object, changing type is swapping one reference/index — trivial compared to reconstructing a new subclass.

## Cost & verification

- **Cost / trade-off:** Cuts code complexity and memory (acts as a metadata Flyweight); needs schema validation on data files.
- **How to verify:** Try adding a new species or building family solely by adding one table entry: if no `if/switch` needs editing, the pattern works.
