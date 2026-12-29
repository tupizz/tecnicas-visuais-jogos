# Wave function collapse (WFC · tile constraints)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/wfc
- **Mobile cost (estimate):** Light
- **Use when:** Cities, villages and dungeons built from pieces that have to fit together.
- **Avoid when:** When the place has to match a real one or tell an exact story.
- **Games:** Building, strategy, roguelike. <a href="https://en.wikipedia.org/wiki/Model_synthesis" target="_blank" rel="noopener">Townscaper, Bad North, Caves of Qud</a>

## What to notice

On the left the streets end in the middle of nowhere. On the right every street continues in the next tile.

## How it works

1. Define the tiles and which sides match: street with street, grass with grass.
2. At first, each cell of the board can be any tile. Choose the cell with the fewest options and pick one at random.
3. Remove the tiles that no longer fit from the neighbors and repeat. If a cell runs out of options, go back or start over.

## AI prompt template

Build a 20 by 20 neighborhood with wave function collapse. Tiles: straight, curve, T, crossing, dead end and lot. Each side has a type (street or grass), and only equal types can touch. If there is a contradiction, start again with another seed.

## Related Agent Skills

- [bytecode-behavior-vm](https://tecnicas-visuais-jogos.vercel.app/skills/bytecode-behavior-vm/SKILL.md)
- [job-system-multicore-loop](https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- [world-chunks-data-driven](https://tecnicas-visuais-jogos.vercel.app/skills/world-chunks-data-driven/SKILL.md)
- [game-systems-taxonomy-elegance](https://tecnicas-visuais-jogos.vercel.app/skills/game-systems-taxonomy-elegance/SKILL.md)
- [meaningful-decisions-randomness](https://tecnicas-visuais-jogos.vercel.app/skills/meaningful-decisions-randomness/SKILL.md)
