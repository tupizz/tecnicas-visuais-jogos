# Ringed terrain mesh (geometry clipmaps)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/clipmap
- **Mobile cost (estimate):** Saves
- **Use when:** Huge terrain with an open horizon.
- **Avoid when:** A small map, an interior or terrain with caves.
- **Games:** Flight, driving, open world. <a href="https://developer.nvidia.com/gpugems/gpugems2/part-i-geometric-complexity/chapter-2-terrain-rendering-using-gpu-based-geometry" target="_blank" rel="noopener">NVIDIA article</a>

## What to notice

The red dot is the camera. The small triangles stay only near it.

## How it works

1. Place a fine mesh around the camera.
2. Around it, place larger and larger rings. Each ring has squares twice the size.
3. When the camera moves, the rings move along and read the terrain height at the new place.

## AI prompt template

Draw the terrain with geometry clipmaps: 6 rings centered on the camera, each with twice the spacing of the previous one. Read the height in the vertex shader, move the rings in steps of their own grid and join the edges so no gaps open.

## Related Agent Skills

- [spatial-partition-indexing](https://tecnicas-visuais-jogos.vercel.app/skills/spatial-partition-indexing/SKILL.md)
- [resource-manager-asset-pipeline](https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
- [world-chunks-data-driven](https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md)
- [world-streaming-handles-updates](https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- [save-games-phased-updates](https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates/SKILL.md)
