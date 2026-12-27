# Maps for the Matsynth guide

The PNGs in `public/materiais/` were generated for this library with [xirtus/Matsynth](https://github.com/xirtus/Matsynth/tree/5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18).
The recipes in this folder are original and use colors in linear light.
In the file names, `piso` means floor, `chuva` means rain and `casca` means bark.
The viewer contains no photos, third-party presets or generator code.
The [program is licensed under MPL 2.0](https://github.com/xirtus/Matsynth/blob/5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18/LICENSE).
The source repository does not state a specific license for the outputs.
Check the license of each sample before using other data.

## Reproduce them in an empty folder

Use the revision above in a folder outside this project, with Cargo and Rust 1.95 or newer.
Check the code and the dependencies before compiling.
From the root of this library, set MATSYNTH to the absolute path of that checkout.
The procedure below uses Bash and compares the maps of two seeds.
The 17b run uses the same recipe file with an extra argument, to check that the `preset` seed comes from the file.

```bash
set -eu
test "$(git -C "$MATSYNTH" rev-parse HEAD)" = 5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18
(cd "$MATSYNTH" && cargo build --release --locked --bin matsynth -j 3)
pasta=$(mktemp -d)
for tipo in piso chuva casca; do
  nome=piso
  agua=0
  if [ "$tipo" = casca ]; then nome=casca; fi
  if [ "$tipo" = chuva ]; then agua=0.75; fi
  for caso in 17 17b 83; do
    id="$tipo-$caso"
    sed -e "s/^seed 17$/seed ${caso%b}/" -e "s/^wet 0$/wet $agua/" "render/matsynth/$nome.preset" > "$pasta/$id.preset"
    extra=()
    if [ "$caso" = 17b ]; then extra=(--seed 83); fi
    "$MATSYNTH/target/release/matsynth" preset "$pasta/$id.preset" --size 512 --out "$pasta/png/$id" "${extra[@]}"
  done
done
node render/matsynth/importar.mjs "$pasta"
```

The importer checks size, bit depth and equality between the repeated runs before copying the 24 files.
A normal `node build.js` only uses the maps already included.
A different architecture, compiler or encoder can change the bytes.
