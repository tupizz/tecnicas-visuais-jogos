# Levels of detail (LOD)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/lod
- **Mobile cost (estimate):** Saves
- **Use when:** Objects seen both up close and far away.
- **Avoid when:** A small scene with a fixed camera. Watch the switch, which can "pop" on screen.
- **Games:** Open world, racing. <a href="https://adriancourreges.com/blog/2015/11/02/gta-v-graphics-study-part-2" target="_blank" rel="noopener">GTA V</a>

## What to notice

The ball in the back has few sides. At the size it appears in the game, almost nobody notices.

## How it works

1. Make versions of the same object: full, medium and simple.
2. Measure the size it takes up on screen, or its distance to the camera.
3. Switch versions when it gets small. A margin between the way in and the way out keeps it from flickering at the boundary.

## AI prompt template

Create 3 levels of detail per object: 100%, 40% and 10% of the triangles. Switch by size on screen, with a 10% margin between the way in and the way out and a short transition so it does not pop.

## Related Agent Skills

- [game-architecture-tradeoffs](https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md)
- [state-machines-hfsm](https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md)
- [event-queue-frame-budget](https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md)
- [dirty-flag-lazy-eval](https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md)
- [spatial-partition-indexing](https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
- [runtime-engine-layers](https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- [profiling-benchmarking-discipline](https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md)
- [resource-manager-asset-pipeline](https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
- [in-game-debug-telemetry](https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [world-streaming-handles-updates](https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
- [save-games-phased-updates](https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates/SKILL.md)
- [environmental-storytelling-cities](https://tecnicas-visuais-jogos.vercel.app/skills/environmental-storytelling-cities/SKILL.md)
