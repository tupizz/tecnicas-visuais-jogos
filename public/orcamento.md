# Frame Budget & Game Diagnostics Reference

> Interactive workbench: https://tecnicas-visuais-jogos.vercel.app/orcamento
> Grounded in *Game Engine Architecture, 2nd Ed.* (Ch. 7, 9, 10) and *Game Programming Patterns* (Ch. 3, 15, 17, 18, 19, 20).

## Production Reference Budgets

| Metric | Mobile / iPhone 60 FPS | Desktop Mid 60 FPS | Desktop 120 FPS / VR | Primary Agent Skill |
| --- | --- | --- | --- | --- |
| Frame time (p95) | <= 14.5 ms (cap 16.6) | <= 14.5 ms (cap 16.6) | <= 7.5 ms (cap 8.3) | [profiling-benchmarking-discipline](https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md) |
| Draw calls / frame | <= 60-80 | <= 150-300 | <= 120 | [flyweight-shared-state](https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md) |
| Triangles (main pass) | 150k-400k | 1M-3M | 500k-1.5M | [spatial-partition-indexing](https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md) |
| GPU Texture Format | ASTC 4x4-6x6 (KTX2) | BC7 / BC5 (KTX2) | BC7 / ASTC | [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md) |
| Hot-loop heap allocs | 0 B/frame | 0 B/frame | 0 B/frame | [object-pool-zero-alloc](https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md) |
| GPU upload slice / frame | <= 2-4 MB / <= 2 ms | <= 8 MB / <= 3 ms | <= 4 MB / <= 1.5 ms | [event-queue-frame-budget](https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md) |

## Symptom-to-Skill Triage Matrix

- **Mobile GC hitches & frame spikes:** `object-pool-zero-alloc`, `data-locality-soa-cache`, `custom-memory-allocators`, `event-queue-frame-budget`
- **Low FPS from draw calls & hidden geometry:** `flyweight-shared-state`, `spatial-partition-indexing`, `dirty-flag-lazy-eval`, `rendering-pipeline-culling-pbr`
- **VRAM bloat & iOS Safari crashes:** `resource-manager-asset-pipeline`, `rendering-pipeline-culling-pbr`, `custom-memory-allocators`, `in-game-debug-telemetry`
- **Open-world chunk streaming & pop-in:** `world-chunks-data-driven`, `world-streaming-handles-updates`, `state-machines-hfsm`, `job-system-multicore-loop`
- **Sluggish controls & refresh-rate physics bugs:** `game-loop-fixed-timestep`, `hid-input-contexts-gestures`, `collision-broadphase-physics`, `camera-feel-multiplayer-loop`
- **AI coding agent writing messy slow OOP code:** `game-architecture-tradeoffs`, `type-object-archetypes`, `subclass-sandbox-dsl`, `component-ecs-composition`, `command-pattern-replay`
