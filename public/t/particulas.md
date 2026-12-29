# Particles (VFX: fire, steam, trails)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/particulas
- **Mobile cost (estimate):** Medium
- **Use when:** Fire, smoke, dust, magic, jet exhaust and wing trails.
- **Avoid when:** Many large transparent layers in front of the camera.
- **Games:** Action, flight, magic, horde

## What to notice

The fire has a bright center and a colored edge, and it breaks up at the end. The diamonds get weaker with distance.

## How it works

1. Release many small cards with an image of smoke, spark or glow.
2. Give each one a lifetime, speed, size and color that change until it disappears.
3. Stack layers: a strong center, flames around it, sparks and smoke. For the jet, add diamonds of light at regular intervals.

## AI prompt template

Create the jet fire in layers: white center, orange flame and bluish edge, with shock diamonds at equal intervals that weaken until they vanish. Additive blending, at most 60 particles per engine and a single draw.

## Related Agent Skills

- [update-method-batched](https://tecnicas-visuais-jogos.vercel.app/skills/update-method-batched/SKILL.md)
- [subclass-sandbox-dsl](https://tecnicas-visuais-jogos.vercel.app/skills/subclass-sandbox-dsl/SKILL.md)
- [data-locality-soa-cache](https://tecnicas-visuais-jogos.vercel.app/skills/data-locality-soa-cache/SKILL.md)
- [object-pool-zero-alloc](https://tecnicas-visuais-jogos.vercel.app/skills/object-pool-zero-alloc/SKILL.md)
- [custom-memory-allocators](https://tecnicas-visuais-jogos.vercel.app/skills/custom-memory-allocators/SKILL.md)
- [3d-audio-dsp-mixer](https://tecnicas-visuais-jogos.vercel.app/skills/3d-audio-dsp-mixer/SKILL.md)
- [acoustic-portals-dialog-music](https://tecnicas-visuais-jogos.vercel.app/skills/acoustic-portals-dialog-music/SKILL.md)
