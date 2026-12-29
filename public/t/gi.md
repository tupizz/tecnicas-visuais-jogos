# Bounced light (global illumination)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/gi
- **Mobile cost (estimate):** Heavy
- **Use when:** Interiors and alleys. Baked into a texture it is light; live, it is heavy.
- **Avoid when:** The baked version does not work if the sun moves or a wall can break.
- **Games:** Interiors, parkour, horror. Baked: <a href="https://www.slideshare.net/slideshow/henrikgdc09-compat/3128065" target="_blank" rel="noopener">Mirror's Edge</a>

## What to notice

On the left, whatever the lamp does not reach is black. On the right, there is a reddish tone near the red wall.

## How it works

1. Direct light leaves the lamp and hits the wall.
2. Part of it comes back with the color of the wall and lights what is nearby.
3. If nothing moves, compute it in advance and bake it into a texture. If the light changes, use a live method, which costs a lot more.

## AI prompt template

Bake the light of the room into lightmaps with 3 bounces and 20 texels per meter. Use light probes for the objects that move. The main lamp stays live, only for the shadows of the character.
