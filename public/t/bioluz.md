# Bioluminescent trail (bioluminescence · emissive wake)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/bioluz
- **Mobile cost (estimate):** Medium
- **Use when:** Highlighting the waves next to a hull at night.
- **Avoid when:** Lighting up all the water or leaving a rigid trail attached to the boat.
- **Games:** Sailing, fantasy

## What to notice

The blue dots are born next to the hull and fade in the wake. The reflected sky stays dark.

## How it works

1. Use the line where the hull meets the water as the origin. Mark the stretches where foam appears.
2. Give each mark an age and let the current carry it while the glow fades.
3. Multiply the emission by that mask. It is a visual suggestion of glowing water, without simulating organisms.

## AI prompt template

Create a blue-green trail only in the foam touched by the hull. Store the marks in world space, make each one fade with age and test a turn and a stop. Keep the sky reflection the same.
