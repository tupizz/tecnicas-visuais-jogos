# Crevice shadows (ambient occlusion)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/ao
- **Mobile cost (estimate):** Medium
- **Use when:** When objects look detached from the floor and the wall.
- **Avoid when:** Too strong, it makes everything look dirty. On phones, prefer the baked version.
- **Games:** Almost every genre. It debuted in <a href="https://en.wikipedia.org/wiki/Screen_space_ambient_occlusion" target="_blank" rel="noopener">Crysis</a>

## What to notice

Look under the car, between the boxes and where the floor meets the wall.

## How it works

1. For each point, look around: how much of the sky is blocked by something nearby?
2. A heavily blocked point, such as under the car, gets darker.
3. Bake that into a texture or compute it every frame from the screen depth (SSAO).

## AI prompt template

Add ambient occlusion with a 50 cm radius, only on ambient light and never on direct sun. On phones, bake it into a texture. On PC, use SSAO at half resolution with blur.

## Related Agent Skills

- [in-game-debug-telemetry](https://tecnicas-visuais-jogos.vercel.app/skills/in-game-debug-telemetry/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
