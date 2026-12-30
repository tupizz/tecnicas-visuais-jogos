# Ch. 10: Update Method

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** III · Sequencing Patterns
- **Pages:** pp. 148-163
- **Focus:** Simulation
- **Skill:** `update-method-batched` (https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1248 (20:48–22:47, 1m 59s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#update-method

## Core intent

Simulate a collection of independent objects by telling each to process one small frame slice of behavior at a time.

## How it works in practice

The world holds a list of active entities and invokes `update(dt)` on each during every frame so all progress concurrently without blocking one another.

Long-running behaviors (patrolling, time-sliced mesh building, opening doors) save explicit progress across frames or use cooperative generators/coroutines.

Nystrom flags two subtle mid-loop mutation bugs: (1) **spawning a new entity at the tail** makes it update on the exact frame it was born before ever rendering — fix by looping only up to `initialCount`; (2) **deleting an earlier entity** shifts the array left and **silently skips the next entity** — defer removals until after the pass.

For thousands of dormant/sleeping objects (distant props or idle enemies), packing active elements at the front of the array or keeping a separate awake list avoids burning cache on `if (active)` checks.

## Structure & flow

```text
const initialCount = world.active.length;
for (let i = 0; i < initialCount; i++) {
  world.active[i].update(dt);  // newly spawned items sit past initialCount
}
flushPendingRemovalsAndSpawns();
```

## When to use

Independent dynamic actors (AI, projectiles, animations, time-sliced streaming tasks).

## When to avoid & pitfalls

Polymorphic per-object `update()` calls across tens of thousands of static or dormant props (buildings, trees, rocks) — ruins CPU cache. Use batched subsystem updates instead.

## Design decisions in the chapter

### Where does `update()` live?

On the entity (simple, invites deep inheritance), on homogeneous component arrays (cache-friendly), or in batched subsystem managers.

### How should dormant objects be handled?

Testing `if (!active) continue` pollutes cache and branch prediction; pack active elements in `[0..activeCount)` or keep a separate awake list.

### How do you handle mid-loop spawning and destruction?

Snapshot `initialCount` before iterating and queue removals until the end of the phase so nothing is skipped or double-ticked.

## Cost & verification

- **Cost / trade-off:** Scales linearly with active count; severe cache-miss penalty if iterating scattered heap objects.
- **How to verify:** Measure update CPU time when nothing moves on screen: idle objects should cost near zero.
