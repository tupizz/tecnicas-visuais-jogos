# Instanced copies (GPU instancing)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/instancia
- **Mobile cost (estimate):** Saves
- **Use when:** Many copies of the same piece: grass, trees, bricks, soldiers.
- **Avoid when:** Few pieces, or pieces that are all different. Dense grass still fills the screen with pixels.
- **Games:** Open world, crowds. <a href="https://gdcvault.com/play/1027214/" target="_blank" rel="noopener">Ghost of Tsushima</a>, <a href="https://advances.realtimerendering.com/s2015/aaltonenhaar_siggraph2015_combined_final_footer_220dpi.pdf" target="_blank" rel="noopener">Assassin's Creed Unity</a>

## What to notice

Each blade has a slightly different height, curve and color. That is what hides the repetition.

## How it works

1. Send the model of one grass blade to the graphics card a single time.
2. Send a list with the position, rotation, size and color of each copy.
3. Make a single draw request. The card repeats the model for the entire list.

## AI prompt template

Draw the grass with GPU instancing (InstancedMesh in three.js), split into 10-meter blocks so the ones off screen can be discarded. Vary height, rotation and tone per copy, sway it in the shader and reduce the amount with distance.

## Related Agent Skills

- [game-architecture-tradeoffs](https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md)
- [flyweight-shared-state](https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md)
- [type-object-archetypes](https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md)
- [component-ecs-composition](https://tecnicas-visuais-jogos.vercel.app/skills/component-ecs-composition/SKILL.md)
- [data-locality-soa-cache](https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- [object-pool-zero-alloc](https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md)
- [runtime-engine-layers](https://tecnicas-visuais-jogos.vercel.app/skills/runtime-engine-layers/SKILL.md)
- [profiling-benchmarking-discipline](https://tecnicas-visuais-jogos.vercel.app/skills/profiling-benchmarking-discipline/SKILL.md)
- [cpu-cache-memory-layout](https://tecnicas-visuais-jogos.vercel.app/skills/cpu-cache-memory-layout/SKILL.md)
- [custom-memory-allocators](https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [large-world-floating-origin](https://tecnicas-visuais-jogos.vercel.app/skills/large-world-floating-origin/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
