# Clean edges (anti-aliasing, MSAA, TAA)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/aa
- **Mobile cost (estimate):** Light
- **Use when:** Wires, railings, roof tiles and leaves that shake as you walk.
- **Avoid when:** TAA can blur fast motion. On phones, MSAA is usually a good trade.
- **Games:** Every 3D game. TAA: <a href="https://www.adriancourreges.com/blog/2016/09/09/doom-2016-graphics-study/" target="_blank" rel="noopener">DOOM (2016)</a>

## What to notice

The wires vanish in pieces on the left. On the right they are continuous. The example is exaggerated so you can see it.

## How it works

1. Each pixel picks a single color. A thin line crosses half a pixel and turns into a step.
2. MSAA tests several points per pixel at the edges of objects and takes the average.
3. TAA shifts the point slightly every frame and blends it with the previous ones. It solves more cases, but it can leave a trail.

## AI prompt template

Turn on MSAA 4x. For leaves and railings, use alpha to coverage. Generate mipmaps and use 8x anisotropic filtering on the ground textures. Check it with the camera moving slowly, because the problem shows up in motion.

## Related Agent Skills

- [command-pattern-replay](https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay/SKILL.md)
- [observer-decoupled-events](https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events/SKILL.md)
- [double-buffer-atomic-swap](https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md)
- [service-locator-testability](https://tecnicas-visuais-jogos.vercel.app/skills/service-locator-testability/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [camera-feel-multiplayer-loop](https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
- [multiplayer-prediction-lag-comp](https://tecnicas-visuais-jogos.vercel.app/skills/multiplayer-prediction-lag-comp/SKILL.md)
- [game-ui-diegetic-hud-layout](https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-diegetic-hud-layout/SKILL.md)
- [game-ui-accessibility-contrast](https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-accessibility-contrast/SKILL.md)
