# Light patterns in water (caustics)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/causticas
- **Mobile cost (estimate):** Light
- **Use when:** Swimming pools, shallow rivers and clear seabeds.
- **Avoid when:** Water that is deep, murky or seen from afar.
- **Games:** Diving, island, adventure

## What to notice

The lines form cells, pass over the rocks and fade with distance.

## How it works

1. Waves act like lenses: they gather light at some points and spread it at others.
2. In games, it is almost always a texture of bright lines projected on the bottom.
3. Move two copies in different directions and keep the lower value. The repetition becomes less obvious.

## AI prompt template

Project caustics onto the bottom from the direction of the sun: two layers of the same texture, at different scales and speeds, combined with the minimum. Weaken them with depth and remove them where there is shadow.
