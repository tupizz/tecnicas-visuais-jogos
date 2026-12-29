# Glow that spills over (emissive bloom)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/bloom
- **Mobile cost (estimate):** Medium
- **Use when:** Neon, fire, lamps, magic, sun.
- **Avoid when:** On everything, because the image looks washed out. Strong reflections can pick up a halo too.
- **Games:** Sci-fi, horror, action. <a href="https://www.adriancourreges.com/blog/2015/11/02/gta-v-graphics-study-part-3/" target="_blank" rel="noopener">GTA V</a>

## What to notice

The neon tube has an almost white center and the color sits in the halo, as in a real photo.

## How it works

1. Take from the image only what is much brighter than the rest.
2. Blur it at several sizes, from small to huge.
3. Add it back to the image. The bright area looks more intense.

## AI prompt template

Apply bloom only to emissive materials, in HDR and before the tone treatment: 5 downsamples with blur, threshold above 1 and strength 0.3. A white wall in the sun must not glow.

## Related Agent Skills

- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
- [game-ui-diegetic-hud-layout](https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-diegetic-hud-layout/SKILL.md)
