# Rim light (Fresnel rim light)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/fresnel
- **Mobile cost (estimate):** Light
- **Use when:** Making a character or an enemy stand out from a dark background.
- **Avoid when:** On an entire realistic set, which turns into shiny plastic.
- **Games:** Action, multiplayer, horde. <a href="https://www.cs.princeton.edu/courses/archive/fall07/cos597B/papers/mitchell-team-fortress.pdf" target="_blank" rel="noopener">Team Fortress 2</a>

## What to notice

The figure is the same. Only the lit edge separates it from the background, blue on one side and orange on the other.

## How it works

1. Compare the direction of the surface with the direction of the view.
2. Head on, the value is low. At the edge, where the surface turns sideways, it is high.
3. Use that value to add light to the outline, in any color you like.

## AI prompt template

Add a rim light to the character with exponent 3 and a warm color, stronger on the side opposite the main light. Use it only on characters and enemies, and reduce it on the lower part of the body.
