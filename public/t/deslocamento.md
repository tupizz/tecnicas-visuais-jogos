# Surface displacement (displacement mapping)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/deslocamento
- **Mobile cost (estimate):** Heavy
- **Use when:** Rocks seen against the sky and cracks in the foreground.
- **Avoid when:** A surface with too few vertices for the size of the cracks.
- **Games:** Climbing, exploration

## What to notice

The line of the rock against the sky changes. Compare it with relief from light and with parallax, which preserve the outline of the mesh.

## How it works

1. Store the height in an image. Define the level that represents the original surface.
2. Divide the surface into closely spaced points and push each point in or out according to the height.
3. Check the silhouette from the side. A crack smaller than the space between points can disappear.

## AI prompt template

Really displace the rock with a height map. Compare the silhouette at a low angle with normal mapping and parallax. Preserve the seams and use a simplified version at a distance.

## Related Agent Skills

- [collision-broadphase-physics](https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics/SKILL.md)
- [rigid-body-integrators-constraints](https://tecnicas-visuais-jogos.vercel.app/skills/rigid-body-integrators-constraints/SKILL.md)
