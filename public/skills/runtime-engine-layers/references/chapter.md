# Ch. 1: Introduction & Runtime Engine Architecture

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 3-62
- **Focus:** System Overview
- **Skill:** `runtime-engine-layers` (https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#arquitetura-runtime

## Chapter summary

Frames a game engine as a soft real-time interactive simulation, maps the full layered runtime stack from hardware to gameplay, and draws a sharp line between offline content tools and the runtime engine.

## Section map & key mechanics

### 1.1-1.3 — Game teams, games and engines

Clarifies team roles (engineers, artists, designers) and defines video games as soft real-time 3D simulations where missing a frame deadline degrades fluidity without crashing.

### 1.4-1.5 — Engine differences across genres & survey

Explains why FPS (tight interiors, PVS/portals), racing (high-speed streaming, distant LOD) and open worlds demand different trade-offs, surveying Quake, Unreal, Source, Frostbite, CryENGINE, Unity and proprietary engines.

### 1.6 — Runtime engine architecture layers

Maps the canonical bottom-up stack: Target Hardware -> Drivers -> OS -> SDKs/Middleware -> Platform Independence Layer -> Core Systems (memory, containers, math) -> Resource Manager -> Rendering, Collision/Physics, Animation, HID, Audio -> Gameplay Foundation -> Game-Specific Subsystems.

### 1.7 — Tools & the Asset Conditioning Pipeline

DCC tools (Blender, Maya, Photoshop) output raw, heavy, human-friendly formats. The offline Asset Conditioning Pipeline transforms them into compact binary data ready for direct GPU/CPU consumption.

## Architecture & data flow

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

## Key engineering decisions

### Raw vs. conditioned assets

Never make end-user hardware (especially phones) parse text, recompute smooth normals or decode raw RGBA images that could be conditioned offline at build time.

### Strict layer boundaries

Lower layers never depend on upper layers: pure geometry and world rules must not import the DOM or renderer, enabling headless Node tests and worker execution.

## Common pitfalls

Mixing gameplay logic into rendering code and letting expensive asset conversion happen during player startup.
