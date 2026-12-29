# Emissive material (self illumination)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/emissao
- **Mobile cost (estimate):** Light
- **Use when:** Making the lantern visible even without outside light.
- **Avoid when:** Expecting the material to light the wall in every renderer.
- **Games:** City at night, fantasy

## What to notice

The paper area brightens. The ground keeps the same brightness and the edge of the lantern stays defined.

## How it works

1. Separate the area that should look lit with a mask. Leave the frame out of it.
2. Add the emitted color to the look of that area, regardless of the light coming from outside.
3. Test the neighboring wall. To brighten it, use a light or a lighting system that takes emission into account. To spread the glow across the image, use bloom.

## AI prompt template

Light only the lantern paper with an emissive mask. Leave the slats dark and show the material without a halo first. Allow the surrounding light and the bloom to be turned on separately.
