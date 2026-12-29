# Flow map (directional flow)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/fluxo
- **Mobile cost (estimate):** Medium
- **Use when:** Carrying foam downriver and bending waves around rocks.
- **Avoid when:** Moving the whole texture in one direction or letting it stretch without a reset.
- **Games:** Rivers, rapids

## What to notice

Follow the white streaks. In the uniform flow, they go straight. With the map, they open a path around the rocks. The inverted image of the cabin stays the same.

## How it works

1. Draw arrows over the river. Store the two components of each direction in the red and green channels of a texture.
2. Read the local direction to shift the small-wave texture and the foam texture. Near the shore, shorten the arrow to reduce the speed.
3. Blend two copies with different timing. While one returns to the start, the other appears and hides the jump.

## AI prompt template

Make the current split before the rock and join again after it. Use a two-channel flow map with a lower speed at the shore and two texture phases. Freeze the reflection and compare it with straight flow.
