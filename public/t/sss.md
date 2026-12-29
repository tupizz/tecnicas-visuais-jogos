# Light passing through (subsurface scattering)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/sss
- **Mobile cost (estimate):** Medium
- **Use when:** Leaves, skin, wax, flags and wave crests.
- **Avoid when:** Stone, metal, concrete. For leaves, use the simple version.
- **Games:** Close-up characters, nature. <a href="https://history.siggraph.org/wp-content/uploads/2022/09/2018-Talks-Ang_The-Technical-Art-of-Sea-of-Thieves.pdf" target="_blank" rel="noopener">Sea of Thieves</a>, in the waves

## What to notice

The leaf lights up against the sun, and the thicker veins stay dark.

## How it works

1. In wax, skin and leaves, part of the light enters, scatters and leaves at another point.
2. For thin things, add the light coming from behind, filtered by the color of the material.
3. For skin, blur only the light, letting red travel farther, and keep the pores sharp.

## AI prompt template

Make the leaves translucent: when the sun is behind them, add yellow-green light according to the angle between the camera and the sun, multiplied by a thickness map with dark veins. Respect the shadows.
