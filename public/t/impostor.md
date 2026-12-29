# Impostor (octahedral impostor)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/impostor
- **Mobile cost (estimate):** Saves
- **Use when:** Very distant trees and buildings become a card with a photo on it.
- **Avoid when:** Close to the camera, where you can tell it is flat.
- **Games:** Open world, forest. <a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/impostor-baker-plugin-in-unreal-engine" target="_blank" rel="noopener">Fortnite</a>, without Nanite

## What to notice

The tree on the right is two triangles with a photo. The red outline shows the card.

## How it works

1. Photograph the model from several angles and store everything in a single image.
2. In place of the distant tree, draw a card facing the camera.
3. Show the photo with the closest angle and blend it with its neighbors so the turn is smooth.

## AI prompt template

Generate octahedral impostors for the trees, with 8 by 8 angles, color and normals. Replace the model with the card when the tree takes up less than 10% of the screen height, with a smooth transition.

## Related Agent Skills

- [world-streaming-handles-updates](https://tecnicas-visuais-jogos.vercel.app/skills/world-streaming-handles-updates/SKILL.md)
- [save-games-phased-updates](https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates/SKILL.md)
