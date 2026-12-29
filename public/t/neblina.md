# Fog with volume (volumetric fog)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/neblina
- **Mobile cost (estimate):** Heavy
- **Use when:** Atmosphere, street lamp and headlight beams, and hiding the distance.
- **Avoid when:** Phones. Use simple distance fog and fake cones on the lights.
- **Games:** Horror, fantasy. Fog is a trademark of <a href="https://www.thesixthaxis.com/2022/10/20/silent-hill-2-remake-is-using-unreal-engine-5-with-lumen-and-nanite-graphics/" target="_blank" rel="noopener">Silent Hill 2</a>

## What to notice

The beam starts at the lamp, and the houses in the back lose contrast before the ones in front.

## How it works

1. Divide the space in front of the camera into small blocks.
2. For each block, compute how much fog there is and how much light reaches it.
3. Add up the blocks from near to far. The street lamp light becomes a beam and the background slowly disappears.

## AI prompt template

Use volumetric fog that is denser near the ground, with slow noise. The houses should be readable at 25 meters and gone at 60. Only the nearby street lamps scatter light. On phones, use distance fog and a transparent cone on each lamp.
