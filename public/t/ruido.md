# Procedural noise (Perlin noise · fBm)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/ruido
- **Mobile cost (estimate):** Light
- **Use when:** Terrain, clouds, sand and stains that must not repeat.
- **Avoid when:** As the only texture on a realistic material. It ends up looking like plastic.
- **Games:** Exploration, generated worlds. <a href="https://gdcvault.com/play/1024265/" target="_blank" rel="noopener">No Man's Sky</a>

## What to notice

The big waves and the small grains come from the same formula at different sizes.

## How it works

1. Pick a random value for each point of a grid and smooth the path between them. The result is a soft pattern without jumps.
2. Add several layers: a large, strong one, another at half the size and half the strength, and so on.
3. Use the final number to decide something: the height of the ground, the color of the sand, where a tree grows.

## AI prompt template

Generate the sand with 5-layer fractal noise (fBm). Use a wide layer for the dunes, a medium one for the wind ripples and a fine one for the grains. Keep the same seed so the result can be repeated.

## Related Agent Skills

- [3d-math-quaternions-frusta](https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- [meaningful-decisions-randomness](https://tecnicas-visuais-jogos.vercel.app/skills/meaningful-decisions-randomness/SKILL.md)
