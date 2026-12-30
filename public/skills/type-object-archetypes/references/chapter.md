# Ch. 13: Type Object

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 202-218
- **Focus:** Data-Driven
- **Skill:** `type-object-archetypes` (https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1616 (26:56–29:01, 2m 05s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#type-object

## Core intent

Create new object "types" flexibly in data without adding new code classes, by giving each generic instance a reference to a shared type descriptor.

## How it works in practice

Instead of coding subclasses `Oak`, `Palm`, `Tower60s` or `TrollArcher`, define one `Species`/`Breed` Type Object and one generic instance pointing to its descriptor.

Adding new plant species, vehicle kinds, building families or monster breeds becomes a pure data edit — no new class hierarchy or shader explosion.

For single-inheritance defaults between types (`parent`), Nystrom contrasts **copy-down delegation** (copy inherited fields from parent at load time — `O(1)` runtime reads with zero pointer chains) vs. **dynamic delegation** (walk parent links on lookup — great for live editors).

Putting a factory method on the Type Object (`breed.newMonster()`) also lets the type control pooling and guarantee every instance starts validly initialized.

## Structure & flow

```text
Type (shared data):  Species { parent?, name, avgHeight, crownShape, palette }
                         ▲  (copy-down on load OR dynamic delegation)
Instances (many):    Plant { species: ref(Species), x, y, age, seed }
Factory on type:     const p = species.spawn(x, y);
```

## When to use

Vegetation species, vehicle catalogs, architectural families, weapons, items, monsters and data-driven biomes.

## When to avoid & pitfalls

When every type needs radically different algorithmic code (combine with Strategy/Component or keyed functions instead).

## Design decisions in the chapter

### Encapsulate or expose the type object?

Encapsulating lets instances override attributes dynamically (e.g. a dry tree shifting tint without mutating the species); exposing keeps read-only lookups and debugging simple.

### How are typed objects created?

Via constructor `new Monster(breed)` (caller controls memory) or a factory method `breed.newMonster()` (the type controls pooling and setup).

### Can an instance change type at runtime?

Yes — polymorphing an enemy or renovating a building is swapping one reference/index, just remember to revalidate derived fields like max HP.

### Copy-down or dynamic delegation for type inheritance?

Copy-down on load gives `O(1)` reads with zero pointer hops; dynamic delegation only pays off when designers edit parent types live.

## Cost & verification

- **Cost / trade-off:** Cuts code complexity and memory (acts as a metadata Flyweight); needs schema validation on data files.
- **How to verify:** Try adding a new species or building family solely by adding one table entry: if no `if/switch` needs editing, the pattern works.
