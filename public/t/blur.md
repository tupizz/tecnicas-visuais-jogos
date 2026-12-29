# Uniform blur (image filtering)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/blur
- **Mobile cost (estimate):** Medium
- **Use when:** Softening a background image or an effect layer.
- **Avoid when:** Applying it after the interface, or assuming every blur depends on motion.
- **Games:** Menus, transitions

## What to notice

The phone and the road lose sharpness together. This is a choice made for the comparison. The Reel only identifies it as blur.

## How it works

1. For each point in the image, gather the neighboring colors.
2. Give more weight to nearby colors and take an average. A larger radius erases larger details.
3. Compare a letter and a cloud. The edge of the letter usually shows the excess first.

## AI prompt template

Show one version with uniform Gaussian blur and a clean one. Keep the same aperture and exposure. Apply the filter before the interface and make the radius adjustable.
