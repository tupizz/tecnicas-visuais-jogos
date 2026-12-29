# Roughness and metal (PBR, roughness map)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/pbr
- **Mobile cost (estimate):** Light
- **Use when:** Telling chrome, rust, concrete and puddles apart. The base of any realistic material.
- **Avoid when:** A flat cartoon look, which can do without it.
- **Games:** Racing, horror, simulation

## What to notice

The metal becomes a mirror and the rust looks matte. On the left both shine the same and look like plastic.

## How it works

1. Say whether each point is metal. Metal reflects with its own color and everything else reflects white.
2. Say how rough each point is. Smooth gives a sharp reflection and rough scatters the light.
3. The shader combines that with the light from the surroundings. The same material works by day and by night.

## AI prompt template

Use a PBR material with color, metalness, roughness and normal maps. Clean metal with roughness 0.1 to 0.3, and rust with metalness 0 and roughness 0.8 to 1. Vary the roughness within each surface and use an HDR image as the environment.

## Related Agent Skills

- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
