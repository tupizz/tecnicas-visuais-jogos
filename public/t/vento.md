# Wind gusts in the grass (wind waves · vertex animation)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/vento
- **Mobile cost (estimate):** Light
- **Use when:** Wind crossing a hillside or a crop field.
- **Avoid when:** Moving every blade at the same time or shifting the base.
- **Games:** Exploration, racing

## What to notice

Pause when the tip of a clump is bent. The next clump is still almost straight and the bases stay on the ground.

## How it works

1. Mark the height along the blade, from zero at the base to one at the tip. Use that mark even on sloped terrain.
2. Make a wave move forward over time. The position of the root along the wind direction decides when the wave reaches each clump.
3. Multiply the sway by the height squared. The root gets zero and the tip travels the widest arc.

## AI prompt template

Animate the grass with a wave that crosses the hillside from left to right. Compute the phase from the root in world space and weight the offset by the square of the local height. Keep the bases fixed and sync the shadows. Include a pause to inspect a gust.

## Related Agent Skills

- [game-loop-fixed-timestep](https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md)
- [job-system-multicore-loop](https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- [skeletal-animation-blending](https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- [animation-blend-trees-ik](https://tecnicas-visuais-jogos.vercel.app/skills/animation-blend-trees-ik/SKILL.md)
- [participatory-story-environments](https://tecnicas-visuais-jogos.vercel.app/skills/participatory-story-environments/SKILL.md)
