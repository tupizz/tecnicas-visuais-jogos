# Relief from light (normal mapping)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/normal
- **Mobile cost (estimate):** Light
- **Use when:** Plaster, brick, wood, fabric. It is the first step toward realism.
- **Avoid when:** Deep relief seen from the side. The outline stays flat.
- **Games:** Practically every realistic 3D game

## What to notice

The top edge of the bricks catches light and the bottom edge darkens. The wall is still flat.

## How it works

1. Each pixel of a special image stores a direction instead of a color. That is why it usually looks bluish.
2. The shader uses that direction in place of the real direction of the flat surface.
3. The light brightens one side of the joint and darkens the other. The eye reads it as relief.

## AI prompt template

Add a normal map to the brick, with joints 1 cm deep and fine texture on the face. Check that the relief is not inverted: with light coming from above, the top edge of the brick should be bright.
