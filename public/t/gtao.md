# Horizon-based occlusion (ground-truth ambient occlusion · GTAO)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/gtao
- **Mobile cost (estimate):** Heavy
- **Use when:** Strengthening the contact between moving pieces and the set.
- **Avoid when:** Using a large radius on thin railings or darkening direct sunlight.
- **Games:** Interiors, architecture

## What to notice

Look at the gaps and the foot of the blocks. The dark patch follows the line where the surfaces meet. The drawing shows where to look for the effect, without computing GTAO.

## How it works

1. Use the scene depth and the orientation of the surface to estimate how much of the surroundings it can see.
2. In several slices around the point, look for the angles at which the neighborhood hides the horizon. Integrate the visible part, taking the local slope into account.
3. A simple SSAO counts blocked samples. GTAO estimates the integral from these horizons. Both miss what the camera cannot see. A baked texture keeps static details but ignores new objects.

## AI prompt template

Compare occlusion off, SSAO and GTAO with the same light and scale. Show the indirect contribution on its own and turn the camera near a railing to find halos and loss of contact at the screen edges.
