# Tone curve (ACES tone mapping)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/aces
- **Mobile cost (estimate):** Light
- **Use when:** Scenes that mix sun and shade, fire, a night with lamps.
- **Avoid when:** Cartoons with exact colors, or the interface. It changes the colors.
- **Games:** Every game with realistic light

## What to notice

On the left the sun disappears into a blotch. On the right you can see the disc and the colors around it.

## How it works

1. The game computes light with huge values: the sun can be thousands of times stronger than the shade.
2. The screen only goes from 0 to 1. Cutting off the excess turns the sky into a white blotch.
3. An S-shaped curve compresses the highlights, holds the darks and keeps contrast in the middle.

## AI prompt template

Render in HDR and apply ACES tone mapping at the end, after bloom, with adjustable exposure. Compare it with AgX if strong colors change too much. The interface should be drawn afterwards, without going through the curve.

## Related Agent Skills

- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
- [game-ui-accessibility-contrast](https://tecnicas-visuais-jogos.vercel.app/skills/game-ui-accessibility-contrast/SKILL.md)
