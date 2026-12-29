# Soft sun shadows (soft shadow maps)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/sombra
- **Mobile cost (estimate):** Medium
- **Use when:** Whenever there is sun and there are objects on the ground.
- **Avoid when:** Many lights with shadows. On phones, use just one, at a short distance.
- **Games:** Every outdoor 3D game

## What to notice

Without a shadow, you cannot tell whether the car touches the ground. The edge gets blurrier away from the car.

## How it works

1. Draw the scene from the point of view of the sun and store only the distances.
2. When painting a point, compare: is there something closer to the sun in that direction? Then it is in shadow.
3. Repeat the test at neighboring points and take the average. The edge becomes soft.

## AI prompt template

Use a 2048-pixel shadow map for the sun with a PCF filter, covering only 40 meters around the player. Tune the bias so that no stripes appear and the shadow does not detach from the feet. On phones, 1024 pixels and a single light with shadows.

## Related Agent Skills

- [observer-decoupled-events](https://tecnicas-visuais-jogos.vercel.app/skills/observer-decoupled-events/SKILL.md)
- [double-buffer-atomic-swap](https://tecnicas-visuais-jogos.vercel.app/skills/double-buffer-atomic-swap/SKILL.md)
- [event-queue-frame-budget](https://tecnicas-visuais-jogos.vercel.app/skills/event-queue-frame-budget/SKILL.md)
- [dirty-flag-lazy-eval](https://tecnicas-visuais-jogos.vercel.app/skills/dirty-flag-lazy-eval/SKILL.md)
- [rendering-pipeline-culling-pbr](https://tecnicas-visuais-jogos.vercel.app/skills/rendering-pipeline-culling-pbr/SKILL.md)
- [occlusion-visibility-culling](https://tecnicas-visuais-jogos.vercel.app/skills/occlusion-visibility-culling/SKILL.md)
- [pbr-linear-shadows-lighting](https://tecnicas-visuais-jogos.vercel.app/skills/pbr-linear-shadows-lighting/SKILL.md)
