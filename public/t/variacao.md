# Color per piece (per-instance color variation)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/variacao
- **Mobile cost (estimate):** Light
- **Use when:** Repeated roof tiles, patches of green and dry leaves.
- **Avoid when:** Picking a new color every frame. The surface will flicker.
- **Games:** Villages, landscape

## What to notice

The yellower areas group several blades together. On the roof, each tile keeps its tone from start to finish.

## How it works

1. Choose a short palette. Reserve the driest tone for a few leaves.
2. Use the position on the terrain to color large patches. Within each patch, vary each piece a little.
3. Store the tone with the piece. As you move the camera, check that the same leaf stays yellow.

## AI prompt template

Give each roof tile a stable clay tone from its instance index. For the field, combine variation by position with sparse dry leaves. Preserve the roof pattern and the position of the clumps during the comparison.

## Related Agent Skills

- [flyweight-shared-state](https://tecnicas-visuais-jogos.vercel.app/skills/flyweight-shared-state/SKILL.md)
- [prototype-data-templates](https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates/SKILL.md)
- [type-object-archetypes](https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md)
- [narrative-design-pillars-bible](https://tecnicas-visuais-jogos.vercel.app/skills/narrative-design-pillars-bible/SKILL.md)
- [environmental-storytelling-cities](https://tecnicas-visuais-jogos.vercel.app/skills/environmental-storytelling-cities/SKILL.md)
