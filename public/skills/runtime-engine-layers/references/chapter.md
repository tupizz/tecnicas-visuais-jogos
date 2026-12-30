# Ch. 1: Introduction & Runtime Engine Architecture

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** I · Foundations
- **Pages:** pp. 3-62
- **Focus:** System Overview
- **Skill:** `runtime-engine-layers` (https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM (00:00–01:43, 1m 43s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#arquitetura-runtime

## Chapter summary

Frames a game engine as a soft real-time interactive simulation, explains how each genre shapes engine priorities, maps the full layered runtime stack and draws a sharp line between offline content tools and the runtime engine.

## Section map & key mechanics

### 1.1-1.3 — Game teams, games and soft real-time engines

Clarifies roles across engineers, artists, designers and producers; defines games as soft real-time 3D simulations (missing a 16.6 ms deadline degrades fluidity without crashing) and engines as reusable data-driven software.

### 1.4 — Engine differences across genres

Explains why no single engine layout fits every game: FPS demands indoor PVS/portals and low-latency aiming; 3rd-person/platformers demand anti-clip cameras and responsive locomotion; fighting games lock 60 FPS with frame-exact hitboxes; racing demands high-speed streaming and long horizons; RTS needs thousands of instanced units and lockstep networking; MMOGs need sharding and persistent databases.

### 1.5 — Game engine survey

Compares lineages and trade-offs across Quake (BSP/PVS), Unreal, Source, Frostbite, CryENGINE, PhyreEngine, Unity, proprietary AAA in-house engines (Naughty Dog) and open-source engines.

### 1.6 — Runtime engine architecture layers

Maps the canonical bottom-up stack: Target Hardware -> Drivers -> OS -> SDKs/Middleware -> Platform Independence Layer -> Core Systems (memory, containers, math, jobs) -> Resource Manager -> Rendering, Collision/Physics, Animation, HID, Audio -> Gameplay Foundation (chunks, objects, events, scripts) -> Game-Specific Subsystems.

### 1.7.1-1.7.4 — DCC tools, Asset Conditioning & Resource Database

DCC tools (Blender, Maya, Photoshop) output raw, heavy, human-friendly formats. The offline **Asset Conditioning Pipeline** transforms every asset type (3D meshes, skeletal animation, audio, particles) into compact binary bundles tracked by a Resource Database.

### 1.7.5 — Tool architecture (Standalone, In-Engine & Web UI)

Contrasts standalone tools (stable, lightweight) vs. in-engine editors (true WYSIWYG) vs. web-based tool UIs connected to the live runtime over HTTP/WebSocket for real-time tuning.

## Architecture & workflow

```text
┌──────────────────────────────────────────────────────────┐
│  Game-Specific Subsystems (rules, camera, UI, AI)        │
├──────────────────────────────────────────────────────────┤
│  Gameplay Foundation (objects, chunks, streaming, events)│
├──────────────┬──────────────┬──────────────┬─────────────┤
│  Rendering   │ Physics/Col. │  Animation   │  Audio/HID  │
├──────────────┴──────────────┴──────────────┴─────────────┤
│  Resource Manager  ·  Core Systems (Memory, Math, Jobs)  │
├──────────────────────────────────────────────────────────┤
│  Platform Layer  ·  OS / Browser  ·  Drivers / GPU       │
└──────────────────────────────────────────────────────────┘
```

## Key production decisions

### Raw vs. conditioned assets

Never make end-user hardware (especially phones) parse text, recompute smooth normals or decode raw RGBA images that could be conditioned offline at build time.

### Strict layer boundaries

Lower layers never depend on upper layers: pure geometry and world rules must not import the DOM or renderer, enabling headless Node tests and worker execution.

### Genre focus vs. over-generalization

Optimize first for your genre’s primary bottleneck (e.g. streaming + LOD for open worlds; latency + determinism for action/fighting) rather than building an infinite generic engine.

## How Genre Shapes Engine Priorities (Section 1.4)

| Genre | Primary Bottleneck | Critical Subsystems |
| --- | --- | --- |
| FPS / Indoor | Indoor overdraw + crisp aim | PVS/Portals, fast culling, low-latency HID, 3D audio |
| 3rd-Person / Platformer | Camera + traversal feel | Anti-clip camera, blend trees + IK, kinematic collision |
| Fighting | Frame-exact timing + 2 rich rigs | Locked 60 FPS, per-frame hitboxes, rollback netcode |
| Racing | Traversal speed + long horizon | Predictive fast streaming, aggressive LOD, tire physics |
| RTS / Sim | Unit count + pathfinding | GPU Instancing, batched pathing, deterministic lockstep |
| Open World / MMOG | World > RAM + persistence | LSR world chunks, HLOD/impostors, safe handles, sharding |

## Common pitfalls

Mixing gameplay logic into rendering code, letting expensive asset conversion happen during player startup and copying unnecessary AAA layers that do not match your genre.
