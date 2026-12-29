# Swimming koi (fish swimming · vertex deformation)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/carpas
- **Mobile cost (estimate):** Light
- **Use when:** Giving each fish body its own rhythm.
- **Avoid when:** Only moving the whole fish from side to side.
- **Games:** Aquarium, fishing

## What to notice

The head leads the curve and the tail swings more. Compare the same path with a rigid body. The rocks do not move.

## How it works

1. Choose a path for the whole fish. Point the head in the direction of travel.
2. Make a sideways wave run along the body from head to tail. Increase the swing near the tip.
3. Vary the starting moment of each fish. Let the light on the bottom follow another rhythm.

## AI prompt template

Animate two koi in the same lake with smooth paths and independent phases. Keep the head stable and propagate the wave to the tail. Compare it with the same path without deformation, keeping the caustics off.

## Related Agent Skills

- [state-machines-hfsm](https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md)
- [game-loop-fixed-timestep](https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md)
- [update-method-batched](https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched/SKILL.md)
- [skeletal-animation-blending](https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- [animation-blend-trees-ik](https://tecnicas-visuais-jogos.vercel.app/skills/animation-blend-trees-ik/SKILL.md)
