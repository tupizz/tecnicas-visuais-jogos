# Sun rays (crepuscular rays)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/raios
- **Mobile cost (estimate):** Medium
- **Use when:** Forests, church windows, sunrise.
- **Avoid when:** Midday without dust, or all the time. It gets tiring.
- **Games:** Fantasy, adventure, exploration

## What to notice

All the rays leave from the same point, the sun, and the trunks cut dark bands.

## How it works

1. Separate the bright part of the sky from what is in front of it, such as trunks and leaves.
2. From each pixel, walk in a straight line to the sun, adding up the light along the way.
3. Where the path is clear, the sum is high. Where there is a trunk, it is low. That is where the rays come from.

## AI prompt template

Add sun rays in post-processing: a sky mask at half resolution, 40 samples toward the sun, falloff with distance. Only when the sun is on screen or near the edge, at low strength.
