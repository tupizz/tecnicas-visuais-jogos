# Cartoon look (cel shading + outline)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/toon
- **Mobile cost (estimate):** Light
- **Use when:** A style of your own that reads quickly on a small screen and ages well.
- **Avoid when:** When the goal is to look like a photo.
- **Games:** Fighting, adventure. <a href="https://gdcvault.com/play/1022031/" target="_blank" rel="noopener">Guilty Gear Xrd</a>

## What to notice

The shadow has a hard edge, and the black line separates the figure from the background even on a small screen.

## How it works

1. Compute the light as usual.
2. Instead of a gradient, use a few steps: light, middle and shadow.
3. Draw the outline. A common way is to repeat the model slightly larger, in black and turned inside out.

## AI prompt template

Do cel shading with 3 tones per color. The shadow should be a cooler color, not black. An outline of 2 to 3 pixels, constant on screen, and a hard highlight only on the metal.
