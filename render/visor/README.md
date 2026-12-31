# The 3D library of the guard's viewer

`src/guarda.js` is the viewer.
It loads `public/guarda/three-visor.js`, which holds only the parts of [three.js](https://threejs.org) listed in `entrada.js`.
The normal site build does not touch that file, so the site still needs no installed packages.

To update three.js, work in a folder outside the repository, where `REPO` is the path of this one:

```bash
npm init -y
npm install --ignore-scripts three@0.188.0 esbuild@0.28.2
cp "$REPO/render/visor/entrada.js" .
npx esbuild entrada.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile="$REPO/public/guarda/three-visor.js"
cp node_modules/three/LICENSE "$REPO/public/guarda/three-LICENSE.txt"
```

three.js and the meshoptimizer decoder it carries are under the MIT license.
