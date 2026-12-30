# Ch. 14: Component

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 219-239
- **Focus:** Decoupling
- **Skill:** `component-ecs-composition` (https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1741 (29:01–31:03, 2m 02s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#component

## Core intent

Allow a single entity to span multiple independent domains (input, physics, rendering, audio) without coupling those domains together.

## How it works in practice

Instead of a 3,000-line monolithic `Bjorn` class tangling physics, shaders, audio and controls, an entity becomes a thin container wired to focused components (`Input`, `Physics`, `Graphics`).

Each domain evolves in its own module and composes freely (a house can have rendering + collision + footstep material without AI; a ghost can have input + graphics without physics).

In the closing section ("No Bjorn at all?"), Nystrom reveals the leap that births modern **ECS**: if the container only holds pointers to components, the `GameObject` class can vanish entirely — an entity becomes just an **integer ID** indexing parallel per-domain component arrays!

Storing components of the same type in contiguous arrays (uniting Component + Data Locality) delivers both clean decoupling and peak CPU cache throughput.

## Structure & flow

```text
Step 1 — Container with Components:
  Entity #42 ──> { Transform, Mesh, Collision, Audio }

Step 2 — "No Container" (ECS / Property-Centric):
  Entity = integer 42 (just an ID!)
  transforms[42]  ·  meshes[42]  ·  colliders[42]  ·  audios[42]
```

## When to use

Multi-faceted game objects, reusable engine modules and worlds where you want to unload one domain (distant meshes) while keeping another (collision or picking metadata).

## When to avoid & pitfalls

Tiny homogeneous single-domain items (individual particles or bricks), where component indirection wastes memory and cache.

## Design decisions in the chapter

### How does the object get its components?

If the archetype is fixed, instantiate directly in the constructor (simpler); for data-driven composition, use a factory that reads component specs from an archetype file.

### How do components talk to each other?

Three options: (1) shared state on the container (position/velocity), (2) direct reference when coupling is natural (render reads physics), or (3) lightweight messages (`send(msg)`) for full independence.

### Where should components live in memory?

In contiguous per-type pools (Data Locality / Property-Centric) rather than scattered `new` heap objects.

## Cost & verification

- **Cost / trade-off:** Extra wiring overhead; without contiguous storage, adds pointer chasing.
- **How to verify:** Run physics and world rules headless in Node without importing the renderer: domains should work cleanly in isolation.
