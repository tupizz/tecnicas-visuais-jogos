# Variable penumbra (percentage-closer soft shadows · PCSS)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/pcss
- **Mobile cost (estimate):** Heavy
- **Use when:** Shadows of pillars or trees that start sharp at the ground.
- **Avoid when:** Increasing the blur of the whole shadow, including at the base.
- **Games:** Architecture, exploration

## What to notice

The shadow with a fixed filter keeps the same edge. With a variable penumbra, it starts thin at the foot of the pole and opens near the tip.

## How it works

1. Search the light map for blockers between the source and the ground. Estimate their average distance.
2. Compare the position of those blockers with the surface that receives the shadow. Increase the penumbra width with the separation and the size of the source.
3. Make several depth comparisons within that width and take the average. In fixed-radius PCF, the final search area does not vary this way.

## AI prompt template

Compare fixed PCF and PCSS with the same light, pole and ground. Search for blockers, estimate the penumbra from the separation and vary the filter radius. Keep the base in contact and look for noise at the far end of the shadow.
