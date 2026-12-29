# Space colonization (attraction points)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/colonizacao
- **Mobile cost (estimate):** Light
- **Use when:** Guiding a treetop until it fills a region you drew.
- **Avoid when:** Computing the whole tree every frame or leaving points too far from the trunk.
- **Games:** Gardens, forest

## What to notice

The light dots mark available space. The branches split to reach the groups scattered through the treetop.

## How it works

1. Distribute attraction points in the volume the treetop should fill. Include some near the trunk.
2. Each point looks for the closest node within reach. That node grows one step in the average direction of the points that chose it.
3. Remove the points that were reached and repeat until growth stops. In the fractal tree, a local branching rule decides the split.

## AI prompt template

Define a wide treetop with attraction points, assign each point to its closest node and grow in the average direction. Remove the points that were reached, limit the rounds and show the skeleton before instancing flowers.
