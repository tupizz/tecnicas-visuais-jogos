# Water reflection (planar / screen space reflections)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/reflexo
- **Mobile cost (estimate):** Heavy
- **Use when:** Calm lakes, wet floors, mirrors.
- **Avoid when:** A busy scene, because the planar reflection draws everything again. A fixed image of the sky is the light option.
- **Games:** Racing in the rain, horror. <a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine" target="_blank" rel="noopener">Comparison by Epic</a>

## What to notice

The tower appears upside down, and the reflection trembles more the closer it is to the viewer.

## How it works

1. Planar reflection: a second camera, mirrored below the water, draws the scene again.
2. Screen space reflection (SSR): it reuses the finished image. It is cheaper, but it does not reflect what is off screen.
3. Distort it with the waves and make it stronger where the water is seen from the side.

## AI prompt template

Do the lake reflection with a planar reflection at half resolution, with only the sky, mountains and large buildings. Distort it with the wave relief and blend by Fresnel. On phones, use a fixed image of the sky.

## Related Agent Skills

- [double-buffer-atomic-swap](https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md)
