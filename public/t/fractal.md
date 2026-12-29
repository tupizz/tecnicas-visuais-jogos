# Branching tree (recursive branching · fractal trees)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/fractal
- **Mobile cost (estimate):** Light
- **Use when:** Generating a family of trees with a similar silhouette.
- **Avoid when:** Repeating the same angle at every fork or letting it grow without a limit.
- **Games:** Forest, strategy

## What to notice

The first fork appears again at a smaller size in the tips. Here the drawing starts from the branch itself.

## How it works

1. Start with a trunk and split the tip into two or more branches.
2. Make each child thinner and shorter. Rotate its direction starting from the parent branch.
3. Repeat the rule until the branch is small. Space colonization uses external points to guide this growth.

## AI prompt template

Build a pine tree with recursive branching. Reduce the length and thickness at each level, vary the angle with a fixed seed and stop at five levels. Show the outline without leaves.

## Related Agent Skills

- [prototype-data-templates](https://tecnicas-visuais-jogos.vercel.app/skills/prototype-data-templates/SKILL.md)
- [type-object-archetypes](https://tecnicas-visuais-jogos.vercel.app/skills/type-object-archetypes/SKILL.md)
