# Ch. 15: World Streaming, Handles, Batched Updates & Events

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** IV · Gameplay
- **Pages:** pp. 869-978
- **Focus:** Scale & Streaming
- **Skill:** `world-streaming-handles-updates` (https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#gameplay-chunks

## Chapter summary

The production playbook for huge worlds: compares runtime object models, binary chunk formats, seamless **Game World Streaming**, safe **Handles**, parallelizable **Batched Updates**, messaging and scripting.

## Section map & key mechanics

### 15.2 — Object-Centric vs. Property-Centric architectures

Object-Centric groups fields per object (intuitive, poor cache); Property-Centric stores each property in contiguous per-type arrays (foundation of ECS and Data-Oriented Design).

### 15.3 — World Chunk data formats

Compares **Binary Object Images** (direct memory image, near-instant load with minimal fix-up), serialized descriptions and **Spawners with Type Schemas** (compact data spawning known types).

### 15.4 — Loading & Streaming Game Worlds

Progression from simple level loads -> **Air Locks** (corridors/doors masking loads) -> seamless **Game World Streaming** (**LSR — Load-and-Stay-Resident** core always in RAM + zones streamed in/out by distance, velocity and look direction, with flat memory on return visits).

### 15.5 — Object references: Pointers vs. Handles

In streamed worlds, objects unload and reload at new addresses. **Handles** (table index + generation/salt counter) resolve in `O(1)` and safely detect unloaded targets instead of pointing at the wrong lot!

### 15.6 — Updating in real time: Batched Updates & parallelism

Shows why naive `for (obj) obj.update()` breaks cache and interdependencies; solves it with **phased batched subsystem updates** (Physics -> Animation -> Culling -> Render) built for multicore execution.

### 15.7-15.9 — Events, Scripting & high-level game flow

Event encapsulation, queued vs. immediate dispatch, scripting architectures (embedded VM, hot reload) and save/load flow.

## Architecture & data flow

```text
Seamless World Streaming:
  [LSR Layer: coarse horizon + main roads + catalog] (always resident)
  [Near Ring <=150m: full geometry & fine detail]    (streamed + fade)
  [Mid Ring  <=700m: simplified roof boxes]          (light, ~40 tris/lot)
  [Far Ring   >700m: HLOD super-blocks]              (minimal VRAM)

  Safe Handle = (tableIndex : 16 bits) | (generation : 16 bits)
```

## Key engineering decisions

### Why use Handles in streamed worlds?

When a square unloads and another reuses its array slot, raw indices point to the wrong house on tap. A generation-tagged handle catches stale references instantly.

### Predictive streaming priority

Project camera velocity a few seconds ahead and weight chunks in the look direction (`dot(dir, look)`), adding hysteresis on eviction (load at 150 m, drop at 175 m).

### Phased batched updates

Running updates per domain (`roads.update`, `pages.gather`, `cars.update`, `plants.show`) fits cleanly inside a frame budget and avoids circular object dependencies.

## Common pitfalls

Uploading an entire chunk to the GPU in one frame (visible hitch), forgetting generation checks after unload, or letting VRAM climb on every new street visited due to asymmetric cleanup.
