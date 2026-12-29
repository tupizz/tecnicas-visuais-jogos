# Plant scattering (object scattering · Poisson disk)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/dispersao
- **Mobile cost (estimate):** Light
- **Use when:** Filling a roadside while keeping the road clear.
- **Avoid when:** Scattering at a uniform density or letting clumps run through each other.
- **Games:** Trails, farm

## What to notice

The dirt strip stays clear. The clumps gather more on one side than the other and leave room for larger plants.

## How it works

1. Paint a mask on the terrain, an image whose light parts accept more plants.
2. Pick random positions inside it and reject the ones too close to another plant.
3. Only then choose the model for each point. Scattering decides where to plant. Instancing reuses each model.

## AI prompt template

Plant clumps with Poisson Disk only on the road shoulder. Leave the asphalt out of the selection, vary the density with a mask and reserve a radius for each plant size. Keep the seed and draw the repeated species with instances.

## Related Agent Skills

- [data-locality-soa-cache](https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- [spatial-partition-indexing](https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
