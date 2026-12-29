# Hidden object culling (frustum and occlusion culling)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/culling
- **Mobile cost (estimate):** Saves
- **Use when:** Cities, interiors and mazes, where walls hide a lot.
- **Avoid when:** Open fields gain little from the occlusion part. The test has a cost too.
- **Games:** City, shooter. <a href="https://advances.realtimerendering.com/s2015/aaltonenhaar_siggraph2015_combined_final_footer_220dpi.pdf" target="_blank" rel="noopener">Assassin's Creed Unity</a>

## What to notice

Seen from above, the yellow dot is the camera and the light bar is a wall. Only what is in green gets drawn.

## How it works

1. Wrap each object in a simple box or sphere.
2. Discard the ones outside the view cone of the camera.
3. Among the rest, discard the ones behind something large, such as a building.

## AI prompt template

Apply frustum culling per map block, with precomputed boxes. Then test occlusion by the large buildings. Show on screen how many objects were drawn and how many were discarded.

## Related Agent Skills

- [game-architecture-tradeoffs](https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md)
- [singleton-elimination](https://tecnicas-visuais-jogos.vercel.app/skills/singleton-elimination/SKILL.md)
- [component-ecs-composition](https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition/SKILL.md)
- [data-locality-soa-cache](https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- [dirty-flag-lazy-eval](https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md)
- [spatial-partition-indexing](https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
- [runtime-engine-layers](https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- [cpu-cache-memory-layout](https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout/SKILL.md)
- [3d-math-quaternions-frusta](https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- [in-game-debug-telemetry](https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [collision-broadphase-physics](https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics/SKILL.md)
- [world-streaming-handles-updates](https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- [large-world-floating-origin](https://tecnicas-visuais-jogos.vercel.app/skills/large-world-floating-origin/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
- [rigid-body-integrators-constraints](https://tecnicas-visuais-jogos.vercel.app/skills/rigid-body-integrators-constraints/SKILL.md)
- [save-games-phased-updates](https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates/SKILL.md)
