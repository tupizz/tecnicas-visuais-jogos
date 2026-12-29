# Ch. 16: Additional Systems & Gameplay Layers

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** V · Conclusion
- **Pages:** pp. 981-986
- **Focus:** System Overview
- **Skill:** `camera-feel-multiplayer-loop` (https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#alem-do-motor

## Chapter summary

Closes the book by linking low-level engine engineering back to perceived player experience — cameras, movement mechanics, AI, video and networking — emphasizing that architecture exists to serve fluidity and feel.

## Section map & key mechanics

### 16.1 — Additional engine subsystems

Real-time movie playback and multiplayer networking architecture (**Client-Side Prediction**, **Server Reconciliation**, **Entity Interpolation**, lag compensation and delta-compressed snapshot bitpacking).

### 16.2 — Gameplay systems: Mechanics & Cameras

Camera control is one of the most delicate subsystems: spring-damper follow smoothing, collision avoidance (sphere/whisker shape casts), mode transitions (aerial <-> street <-> inspect) and smart framing around UI overlays.

## Architecture & data flow

```text
Perceived player experience:
  Camera stability + Immediate input response
  + Even frame pacing + Invisible LOD and streaming transitions
```

## Key engineering decisions

### Dedicated camera controller

Isolating camera modes (aerial orbit, first-person walk, eased flights, UI framing lift) keeps transitions smooth and prevents modes from clobbering each other.

## Common pitfalls

Treating the camera as an afterthought: even at locked 60 FPS, a camera without proper damping, LOD hysteresis or wall collision makes the whole game feel rough.
