# Relief with depth (parallax occlusion)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/parallax
- **Mobile cost (estimate):** Heavy
- **Use when:** Walls, cobblestones and trails seen up close and from the side.
- **Avoid when:** Distant surfaces and low-end phones.
- **Games:** Horror and first-person shooters

## What to notice

From the side, the bricks cover part of the joints and cast shadows on them.

## How it works

1. Use a height map along with the texture.
2. For each pixel, move forward in small steps along the line of sight until you hit the height in the map.
3. Use the color of the point you hit. The brick in front now covers the joint behind it.

## AI prompt template

Use parallax occlusion mapping on the wall, 3 cm deep: 8 steps from the front and 32 from the side, with refinement at the end. Fade it out between 8 and 12 meters and leave only the relief from light.
