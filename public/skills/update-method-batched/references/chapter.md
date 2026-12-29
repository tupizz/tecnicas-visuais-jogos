# Ch. 10: Update Method

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 148-163
- **Focus:** Simulation
- **Skill:** `update-method-batched` (https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#update-method

## Core intent

Simulate a collection of independent objects by telling each to process one small frame slice of behavior at a time.

## How it works in practice

The world holds a list of active entities and invokes `update(dt)` on each during every frame so all progress concurrently without blocking one another.

Long-running behaviors (patrolling, time-sliced mesh building, opening doors) save explicit progress across frames or use cooperative generators/coroutines.

Never mutate the active list mid-iteration directly: defer additions and removals until after the pass so entities are neither skipped nor double-updated.

## Structure & flow

```text
for each entity in world.active (or batched by subsystem):
  entity.update(dt)
flushPendingSpawnsAndRemovals()
```

## When to use

Independent dynamic actors (AI, projectiles, animations, time-sliced streaming tasks).

## When to avoid & pitfalls

Polymorphic per-object `update()` calls across tens of thousands of static or dormant props (buildings, trees, rocks) — ruins CPU cache. Use batched subsystem updates instead.

## Design decisions in the chapter

### Where does `update()` live?

On the entity (simple), on homogeneous component arrays (cache-friendly), or in batched subsystem managers.

### How should dormant objects be handled?

Pack active objects at the front of the array (Data Locality) or keep a separate active list instead of testing `if (active)` on thousands of idle items.

## Cost & verification

- **Cost / trade-off:** Scales linearly with active count; severe cache-miss penalty if iterating scattered heap objects.
- **How to verify:** Measure update CPU time when nothing moves on screen: idle objects should cost near zero.
