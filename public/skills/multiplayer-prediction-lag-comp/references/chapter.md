# Ch. 16: Cameras, Mechanics, AI & Multiplayer Networking

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** V · Conclusion
- **Pages:** pp. 981-986
- **Focus:** System Overview
- **Skill:** `multiplayer-prediction-lag-comp` (https://tecnicas-visuais-jogos.vercel.app/skills/multiplayer-prediction-lag-comp/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=1737 (28:57–31:00, 2m 03s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#alem-do-motor

## Chapter summary

Closes the book by connecting low-level engine engineering to the player’s perceived experience — **anti-clip cameras**, **low-latency multiplayer networking** (prediction, reconciliation, interpolation and lag compensation), **traversal mechanics** and **AI/navigation**.

## Section map & key mechanics

### 16.1.1 — Real-time video playback & in-engine cinematics

Streaming decoded video directly to GPU textures without stalling audio vs. in-engine cutscenes driving the same animation, camera and audio mix-snapshot pipelines.

### 16.1.2 — Multiplayer Networking (Prediction, Reconciliation & Lag Comp)

The core real-time netcode triad: **Client-Side Prediction** (0 ms local feel via numbered Commands), **Server Reconciliation** (rewind to authoritative server tick and replay unacked commands) and **Entity Interpolation** (smooth remote entities ~100 ms in the past), plus **Lag Compensation** (server rewinds hitboxes to validate shots), delta snapshot bitpacking and deterministic lockstep.

### 16.2.1 — Camera Systems (Spring-Damper, Anti-Clip & Modes)

The camera shapes how every frame feels: **critically damped spring smoothing**, wall avoidance via **sphere/whisker casts** (**pull in fast on contact, ease out slowly** to avoid nausea!), mode FSM transitions (aerial <-> street <-> inspect <-> rail/lock-on) and smart UI framing offsets.

### 16.2.2 — Player Mechanics & Traversal Polish

Ledge/vault registration, downward slope ground snapping, max walk slope clamping, *coyote time* (~100 ms jump grace after leaving a ledge) and *input buffering* (~100 ms pre-landing jump memory).

### 16.2.3 — Game AI & Spatial Navigation

Navigable space (**NavMesh + A* pathfinding** with funnel string-pulling), decision architectures (**Behavior Trees**, **Utility AI**, **GOAP**), tactical **Influence Maps** and frame-budgeted vision/hearing perception queries.

## Architecture & workflow

```text
AAA Camera Pipeline:
  Target ─> Sphere-Cast (fast pull-in / slow ease-out) ─> Spring-Damper ─> UI Offset

Action Multiplayer Loop:
  Input(seq) ─> Predict Local (0ms) + Send ─> Server Authoritative Ack(seq)
             ─> Reconcile (replay seq+1..) · Remotes interpolate ~100ms behind
```

## Key production decisions

### Dedicated camera controller

Isolating camera modes (aerial orbit, first-person walk, anti-clip 3rd-person, eased flights) keeps transitions smooth and prevents modes from clobbering each other.

### Asymmetric camera anti-clip speed

Snapping both IN and OUT at identical speed causes nauseating jitter near doorways; pull in immediately on wall contact and ease back out over ~0.4-0.6 s.

### Server authority vs. local responsiveness

Never wait 120 ms for a server round-trip before moving locally, and never trust raw client positions: pair local Command prediction with server authority and reconciliation.

## Common pitfalls

Treating the camera as an afterthought (even at locked 60 FPS, a jittery or wall-clipping camera ruins the game), trusting client authority in multiplayer or running 50 full A* searches in one frame.
