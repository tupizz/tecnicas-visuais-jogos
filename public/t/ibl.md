# Light from the surroundings (image-based lighting)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/ibl
- **Mobile cost (estimate):** Light
- **Use when:** Every outdoor object, and metal always. Cheap, and it changes a lot.
- **Avoid when:** A single image for both street and interior. The room gets too bright.
- **Games:** Racing, product showcase, open world

## What to notice

The golden ball only looks like metal when it has something to reflect. The shadow on the ground turns bluish because of the sky.

## How it works

1. Use a 360-degree photo of the sky, with the real strength of the sun and the clouds.
2. Make blurred versions of it. The blurriest one becomes the overall light and the others become reflections.
3. Each point reads the photo in the direction it faces. The rougher the point, the blurrier the version it uses.

## AI prompt template

Light the scene with a prefiltered HDR image of the sky (PMREMGenerator in three.js). Keep the sun as a separate light so it casts shadows, and remove the sun from the image to avoid lighting twice. Use another image indoors.

## Related Agent Skills

- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
