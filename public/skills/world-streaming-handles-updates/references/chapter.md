# Ch. 15: World Streaming, Handles, Saves, Phased Updates & Scripting

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** IV · Gameplay
- **Pages:** pp. 869-978
- **Focus:** Scale & Streaming
- **Skill:** `world-streaming-handles-updates` (https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=1610 (26:50–28:57, 2m 07s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#gameplay-chunks

## Chapter summary

The 110-page production playbook for living worlds: compares runtime object models (OOP -> ECS), chunk binary formats, seamless streaming & **Saved Games**, generation **Handles**, **Phased/Bucketed Updates** (killing 1-frame lag!), events/visual scripting and runtime scripting languages.

## Section map & key mechanics

### 15.2 — Runtime Object Models: Object-Centric vs. Property-Centric (ECS)

Traces the full evolution: monolithic OOP hierarchies (hit the *Deadly Diamond of Death* and rigidity) -> composition -> generic components -> pure components -> **Property-Centric** (every property stored in contiguous per-type arrays — the foundation of ECS and Data-Oriented Design).

### 15.3 — World Chunk data formats

Compares **Binary Object Images** (direct memory image with minimal pointer fix-up — near-instant load), serialized text descriptions (slow to parse) and **Spawners with Type Schemas** (compact records inheriting defaults from schemas).

### 15.4.1-15.4.4 — Loading, Air Locks, Game World Streaming & Spawning Memory

Progression: loading screens -> **Air Locks** (elevators/corridors masking loads) -> seamless **Game World Streaming** (**LSR — Load-and-Stay-Resident** core always in RAM + zones prioritized by distance/velocity/look, PS4 PlayGo) backed by pre-budgeted spawn pools.

### 15.4.5 — Saved Games: Checkpoints vs. Save Anywhere

**Checkpoints** store tiny progression deltas (checkpoint ID, inventory, world flags — simple and resilient across patches!); **Save Anywhere** must serialize hundreds of live objects, remap handles/pointers and maintain **backward-compatible schema versioning** across game updates!

### 15.5 — Object References (Pointers vs. Handles) & World Queries

In streamed worlds, objects unload and reload at new addresses. **Handles** (`generation | tableIndex`) resolve in `O(1)` and safely reject stale references instead of targeting the wrong lot, paired with spatial, SID/name and type queries.

### 15.6.1-15.6.3 — Batched, Phased & Bucketed Updates & Eliminating 1-Frame Lag

Shows why `for (obj) obj.update()` breaks cache and ordering: fixes it with **Phased Updates** (Pre-Physics -> Physics -> Post-Physics -> Anim -> Post-Anim), **Bucketed Updates** (update parent vehicles BEFORE mounted passengers!), **Object State Caching** (reading frozen prior-tick state eliminates **one-frame-off lag**!) and **Time-Stamping** (lazy update once per frame on demand).

### 15.6.4 — Parallelizing Gameplay & Concurrent Subsystems

Distributing independent update buckets across parallel jobs and queuing commands into concurrent physics/animation/audio subsystems safely.

### 15.7 — Events, Chains of Responsibility & Visual Scripting (Data Pathways)

Encapsulated events with variant/key-value arguments, **Chains of Responsibility** (input flowing UI -> camera -> player), **queued vs. immediate dispatch trade-offs**, and a candid look at **visual node graphs** (Blueprints/Kismet: rapid designer prototyping, hard to diff/merge or scale to large logic).

### 15.8-15.9 — Runtime Scripting & High-Level Game Flow

Contrasts data-definition vs. runtime scripting (Lua, UnrealScript, QuakeC, Python, Pawn), **Native <-> Script binding**, **scripted FSMs**, **coroutines / yielding scripts** across frames without stalling the loop, and top-level game-flow state machines.

## Architecture & workflow

```text
Seamless World Streaming:
  [LSR Layer: coarse horizon + main roads + catalog] (always resident)
  [Near Ring <=150m: full geometry & fine detail]    (streamed + fade)
  [Mid Ring  <=700m: simplified roof boxes]          (light, ~40 tris/lot)
  [Far Ring   >700m: HLOD super-blocks]              (minimal VRAM)

  Safe Handle = (generation : 16 bits) | (tableIndex : 16 bits)
  Phased + Bucketed Update: [Vehicles/Parents] ─> [Passengers/Attachments] ─> [Camera] (0 one-frame lag!)
```

## Key production decisions

### Why use Handles in streamed worlds?

When a chunk unloads and another reuses its array slot, raw indices point to the wrong house on tap. A generation-tagged handle rejects stale references in `O(1)`.

### Checkpoints vs. Save Anywhere?

Favor **Checkpoints** whenever design allows (few KB, immune to mid-frame state bugs); if shipping Save Anywhere, build schema versioning and migration from day one.

### How do you eliminate 1-frame-off lag between vehicles, riders and cameras?

Use **Bucketed Updates** (parent vehicles in bucket 0, riders/weapons in bucket 1, camera last) or **Object State Caching** for consistent reads.

### Predictive streaming priority & hysteresis

Project camera velocity ahead and weight chunks in the look direction (`dot(dir, look)`), adding hysteresis on eviction (load at 150 m, drop at 175 m).

## Runtime Game Object Models Compared (Section 15.2)

| Architecture | Flexibility | CPU Cache | Primary Risk |
| --- | --- | --- | --- |
| Monolithic OOP Hierarchy | Low (rigid) | Poor | Deadly Diamond of Death; code bubbles up to root |
| Composition + Generic Components | High | Medium | Pointer lookup overhead if components scatter in heap |
| Pure Components (no base) | Very high | Med-High | Needs clear cross-component communication rules |
| Property-Centric (ECS / DOD) | Maximum | Excellent (SoA) | Learning curve; requires handle and phase discipline |

## Common pitfalls

Uploading an entire chunk to the GPU in one frame (hitch), forgetting generation checks after unload, updating the camera before the player (1-frame lag!) or breaking old save files on every patch.
