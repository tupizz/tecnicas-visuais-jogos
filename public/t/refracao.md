# Water refraction (screen-space refraction)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/refracao
- **Mobile cost (estimate):** Medium
- **Use when:** Showing rocks or fish under a rippling surface.
- **Avoid when:** Distorting objects that are in front of the lake.
- **Games:** Diving, fishing

## What to notice

The strip of underwater rocks ripples. The shore stays in place. In a reflection, what you see comes from above the water.

## How it works

1. When it goes from air to water, light changes direction. Each small wave tilts the surface in its own way.
2. As an approximation, draw the background without the water and shift the point where you read that image.
3. Reduce the shift at shallow edges. If the sample comes from in front of the surface, return to the original position.

## AI prompt template

Show the bottom of the lake through the waves with screen-space refraction. Use depth to keep the shore from entering the lake. Turn off reflections and caustics in the comparison.
