# Hydraulic erosion (droplet simulation)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/erosao
- **Mobile cost (estimate):** Light
- **Use when:** Mountains seen from afar or explored on foot.
- **Avoid when:** Flat terrain, or terrain rebuilt every frame. Compute it once and keep the result.
- **Games:** Open world, flight, strategy

## What to notice

The grooves run down and join, as water would carve them. A hill made only of noise does not have this pattern.

## How it works

1. Start with a simple terrain made of noise.
2. Release thousands of virtual drops. Each one follows the steepest side down and gains speed.
3. A fast drop tears soil away and a slow drop deposits it. After many drops, valleys, ridges and fans of soil appear.

## AI prompt template

Create a 512 by 512 height map with noise and apply droplet-based hydraulic erosion: 70 thousand drops, with adjustable inertia, carrying capacity, erosion, deposition and evaporation. Compute it once, when the world is created, and store the result.
