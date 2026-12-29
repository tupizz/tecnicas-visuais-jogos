# Cloud layers (volumetric clouds)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/nuvens
- **Mobile cost (estimate):** Heavy
- **Use when:** Open sky with masses of light and shadow.
- **Avoid when:** Computing a full volume for a small window at the back of the scene.
- **Games:** Flight, open world

## What to notice

The top of the clouds receives more light. Between the masses there are stretches of clear sky.

## How it works

1. Choose where the vapor gathers. Start with the large shape and take small pieces off the edges.
2. In a cloud with volume, step through the air toward the camera and estimate how much sunlight reaches each stretch.
3. For a distant view, paint light and shadow on cutout layers. The illustration uses this shortcut.

## AI prompt template

Model clouds in an altitude band with a coverage mask and smaller noise at the edges. Leave gaps of sky and light the top. Prepare a distant version with painted layers.
