# Blended ground textures (texture splatting)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/splat
- **Mobile cost (estimate):** Medium
- **Use when:** Ground with grass, dirt, rock and snow on the same terrain.
- **Avoid when:** Many layers on the same spot. On phones, start with up to 4.
- **Games:** Almost any game with open terrain

## What to notice

Snow stays on high, flat ground, rock shows where it is steep and grass sits at the bottom.

## How it works

1. Have one texture for each kind of ground: grass, dirt, rock, snow.
2. Create a map that says how much of each goes on every point. It can be painted or computed from height and slope.
3. The shader reads the textures and blends them by weight. Using the relief of each one as well lets the grass get into the cracks of the rock.

## AI prompt template

Paint the terrain with 4-layer texture splatting. Rock where the slope exceeds 40 degrees, snow above 70% of the height, dirt in the transition and grass everywhere else. Blend by the height of the textures, not only by transparency.

## Related Agent Skills

- [resource-manager-asset-pipeline](https://tecnicas-visuais-jogos.vercel.app/skills/resource-manager-asset-pipeline/SKILL.md)
