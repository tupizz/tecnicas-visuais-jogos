# Leaves on cutout cards (leaf cards · alpha cutout / alpha test)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/recorte
- **Mobile cost (estimate):** Light
- **Use when:** Branches and palm trees with many small gaps.
- **Avoid when:** Cards much larger than the branch. Even the empty part takes work.
- **Games:** Jungle, islands

## What to notice

The rectangle around the branch disappears. Through the gaps you can see the same landscape as before.

## How it works

1. Draw the branch on a card. Store the silhouette in a channel called alpha.
2. At points below the alpha threshold, discard the drawing. At the others, show the whole leaf.
3. Cross cards at different angles to keep the volume when the camera passes by the side.

## AI prompt template

Cut the leaflets out with alpha, including in the shadow. Show front and back, test the edge-on view of the card and adjust the cutoff until the gaps survive with the camera moving.

## Related Agent Skills

- [flyweight-shared-state](https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
