# Fake interior (interior mapping)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/interior
- **Mobile cost (estimate):** Light
- **Use when:** Hundreds of windows the player never goes through.
- **Avoid when:** Houses you can enter, or an open window seen up close.
- **Games:** City, racing, superhero. <a href="https://gamedeveloper.com/programming/interior-mapping-rendering-real-rooms-without-geometry" target="_blank" rel="noopener">Marvel's Spider-Man</a>, <a href="https://www.gamedeveloper.com/design/game-tech-deep-dive-a-window-into-playground-games-latest-shader-development" target="_blank" rel="noopener">Forza Horizon 4</a>

## What to notice

Each room shows the back wall, one side and the floor at the right angle, even though the room does not exist.

## How it works

1. The window is a flat rectangle. Imagine a box behind it.
2. For each pixel, follow the line of sight and compute which wall, floor or ceiling of that box it hits.
3. Paint the color of that point. Pick furniture, colors and lights at random for each window.

## AI prompt template

Apply interior mapping to the building windows: one virtual room per window, with 4 variations of walls and furniture, 60% of the lights on at night and the glass reflection on top. Far from the camera, switch to a simple color.
