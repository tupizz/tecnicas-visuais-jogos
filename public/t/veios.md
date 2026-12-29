# Wood grain (procedural texture)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/veios
- **Mobile cost (estimate):** Light
- **Use when:** Long planks with fibers that follow the cut.
- **Avoid when:** Changing the grain direction on each face of the same plank.
- **Games:** Building, sailing

## What to notice

The lines bend around the knots and continue along the length of the plank. None of them crosses the joint.

## How it works

1. Choose the direction of the fiber. Start with thin, almost parallel bands.
2. Deform the position of the bands with smooth noise. Near a knot, make the lines go around the center.
3. Change the starting point from one plank to the next. Use only part of the pattern to vary the roughness.

## AI prompt template

Create procedural grain along each plank, disturb the position of the bands at two scales and open the fibers around the knots. Vary the origin per piece and preserve the joints.
