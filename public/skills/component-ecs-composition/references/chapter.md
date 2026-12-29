# Ch. 14: Component

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** V · Decoupling Patterns
- **Pages:** pp. 219-239
- **Focus:** Decoupling
- **Skill:** `component-ecs-composition` (https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#component

## Core intent

Allow a single entity to span multiple independent domains (input, physics, rendering, audio) without coupling those domains together.

## How it works in practice

Instead of a 3,000-line monolithic `Player` class tangling physics, shaders, audio and controls, an entity becomes a thin container (or integer ID in ECS) wired to focused components.

Each domain evolves in its own module and composes freely (a house can have rendering + collision + footstep material without AI).

Storing components of the same type in contiguous arrays per domain unites Component with Data Locality to form modern ECS.

## Structure & flow

```text
Entity #42
  ├── TransformComponent (x, y, z, yaw)
  ├── MeshComponent      (page, triangle range)
  ├── CollisionComponent (AABB / layer)
  └── AudioComponent     (surface footstep kind)
```

## When to use

Multi-faceted game objects, reusable engine modules and worlds where you want to unload one domain (distant meshes) while keeping another (collision or picking metadata).

## When to avoid & pitfalls

Tiny homogeneous single-domain items (individual particles or bricks), where component indirection wastes memory and cache.

## Design decisions in the chapter

### How do components talk to each other?

Three options: (1) shared state on the container (position/velocity), (2) direct reference when coupling is natural (render reads physics), or (3) lightweight messages for full independence.

### Where should components live in memory?

In contiguous per-type pools (Data Locality / Property-Centric) rather than scattered `new` heap objects.

## Cost & verification

- **Cost / trade-off:** Extra wiring overhead; without contiguous storage, adds pointer chasing.
- **How to verify:** Run physics and world rules headless in Node without importing the renderer: domains should work cleanly in isolation.
