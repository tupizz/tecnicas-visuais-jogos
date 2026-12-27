import { pagina } from '../guia.js';
import { versao, receita, link, codigo, bloco, botoes } from '../guia-matsynth.js';

const motores=[
  ['unreal','Unreal Engine',`<p>Import the color with sRGB and connect it to Base Color. In the ${link('https://dev.epicgames.com/documentation/unreal-engine/texture-asset-editor-in-unreal-engine','Texture Asset Editor')}, use Normalmap and check Flip Green Channel to convert the Matsynth +Y normal to the DirectX convention. Check whether the import has already made the conversion.</p>
  <p>Use Roughness with linear data and Metallic at zero. To ${link('https://dev.epicgames.com/documentation/en-us/unreal-engine/using-texture-masks-in-unreal-engine','combine masks')}, turn sRGB off and connect the chosen channel explicitly. Test the floor on a 200 cm plane with one UV repeat. Create material instances to switch between the dry and wet sets.</p>`],
  ['unity','Unity',`<p>In URP Lit, send the color to Base Map with sRGB. Import the normal as a Normal Map, keep +Y and test the direction with light from the side. Use ${link('https://docs.unity3d.com/ScriptReference/TextureImporterSettings-flipGreenChannel.html','Flip Green Channel')} only if Y needs to be inverted.</p>
  <p>In the Metallic workflow, select Metallic Alpha as the Smoothness source. When you ${link('https://docs.unity3d.com/Manual/urp/shaders-in-universalrp-channel-packed-texture.html','pack channels')}, write R = 0 for stone, G = 1 if the same texture is used for occlusion without a map, and A = 1 − roughness. Set the multiplier to 1. Import the mask as ${link('https://docs.unity3d.com/Manual/LinearRendering-LinearTextures.html','linear data')}. Check the active shader before reusing this file in another pipeline.</p>`],
  ['godot','Godot',`<p>In ${link('https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html','StandardMaterial3D')}, put the color in Albedo, turn on Normal Map with the OpenGL +Y normal and connect the gray texture to Roughness. Leave Metallic at zero. If the map comes from another source with Y inverted, see ${link('https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html','Normal Map Invert Y')}.</p>
  <p>With ${link('https://docs.godotengine.org/en/stable/classes/class_ormmaterial3d.html','ORMMaterial3D')}, create another linear image with occlusion in R (1 when there is none), roughness in G and metalness in B. On an 8 m floor, use four repeats of 2 m along each axis.</p>`],
  ['three','Three.js',`<p>In ${link('https://threejs.org/docs/pages/MeshStandardMaterial.html','MeshStandardMaterial')}, use <code>map</code> with <code>THREE.SRGBColorSpace</code>. Keep <code>normalMap</code> and <code>roughnessMap</code> in ${link('https://threejs.org/manual/pages/color-management.html','NoColorSpace')}. Use +Y, <code>roughness = 1</code> and <code>metalness = 0</code>. When there is a map, the shader reads roughness from G and metalness from B.</p>
  <p>Apply <code>THREE.RepeatWrapping</code> on S and T and the same <code>repeat.set(4, 4)</code> on all three maps to cover 8 m with the floor. If you use <code>displacementMap</code>, subdivide the mesh and calibrate the scale and the zero offset. The outline can change without the collision following it.</p>`]
];

export function matsynth(estilo){
  return pagina('matsynth','Matsynth',estilo,`
  <nav class="atalhos" aria-label="In this guide"><a href="#gerar">Generate maps</a><a href="#motores">Engines</a><a href="/prompts#matsynth">Prompt →</a></nav>
  <section id="amostra" aria-label="Compare Matsynth materials">
    <div class="quadro">
      <canvas width="512" height="512" role="img" aria-label="Dry floor, seed 17"></canvas>
      <div class="aviso"><div role="status"></div><button id="tentar" hidden>Try again</button><noscript>Turn on JavaScript to test the maps.</noscript></div>
    </div>
    <div class="ajustes">
      ${botoes('tipo','Material',[['piso','Dry floor'],['chuva','Wet'],['casca','Bark']])}
      <div class="linha"><span>Map</span><a hidden id="png" target="_blank" rel="noopener">Open original PNG ↗</a></div>
      ${botoes('mapa','Map',[['final','Final'],['diff','Color'],['nor_gl','Normal'],['rough','Roughness'],['disp','Height']])}
      <p id="repare"></p>
      <div id="orientacao">
        <div class="linha"><label for="luz">Light <span aria-hidden="true" id="direcao">→</span></label><output for="luz" id="graus">135°</output><button id="girar">Turn light</button></div>
        <input type="range" id="luz" min="0" max="359" value="135" aria-describedby="repare">
      </div>
      <div class="linha"><span>Visible width</span><strong id="largura">2 m</strong></div>
      ${botoes('escala','Visible area',[['1','1 tile'],['0.5','Close up'],['2','2 × 2'],['4','4 × 4']])}
      <div class="linha base"><span>Seed</span>${botoes('seed','Seed',[['17','17'],['83','83']])}<button id="reiniciar">Reset</button></div>
    </div>
  </section>
  <p class="nota">Maps pregenerated in Matsynth · 512 × 512 px · Light simulated in the browser</p>
  <div class="leitura">
    <h2>Why does the water stay in the joints?</h2>
    <p>Choose Wet and open Roughness. The dark bands follow the low areas between the stones. Go back to Final and turn the light. On the bark, watch the light change sides along the grooves.</p>
    <p>${link('https://github.com/xirtus/Matsynth/tree/'+versao,'Matsynth by xirtus')} is a material generator written in Rust. The recipe describes how the surface was formed, so the rain can change without redrawing the stones. There is also a dataset called MatSynth, from another project.</p>
    <p>For the ${codigo('src/masonry.rs#L208','floor')}, the program lays courses of stone, chips corners, wears down the face and fills low points with water. For the ${codigo('src/bark.rs#L187','bark')}, the trunk thickens and the wide plates crack first. Old cracks get deeper. <a href="/t/ruido">Noise</a> helps vary the details. The formation rules tie those details to the shape and the color.</p>
    <details><summary>How much does it rain with wet 0.75?</summary>
      <p>The number chooses a water level. The ${codigo('src/masonry.rs#L271-L276','calculation')} sorts the heights and uses 0.75 × 0.35 of the list, close to the 26th percentile. Where the relief is below that level, the ${codigo('src/masonry.rs#L308-L319','surface becomes flat')}. With 1.5 mm of water or more, the roughness reaches 0.05. The color also darkens in the damp band around it. This model creates the look of rain without simulating the runoff.</p>
    </details>
    <h2>Four maps for one surface</h2>
    <p>Choose Color, Normal, Roughness or Height to open the original PNG. The drawing is flat. The light turns at 28° above the plane, relative to the center of the tile. We compute a diffuse share from the direction of the normal and approximate the reflection from the roughness. The water here does not reflect objects in the scene. See how a <a href="/t/pbr">PBR material</a> works.</p>
    <dl class="canais">
      <dt>Color</dt><dd><code>diff</code> holds the base color in sRGB, with 8 bits per channel. The recipe uses linear colors. The conversion happens when the PNG is written.</dd>
      <dt>Normal</dt><dd><code>nor_gl</code> encodes in RGB the slope computed from the height difference between neighbors. It uses the tangent space of the surface, with positive Y pointing up. The <a href="/t/normal">apparent relief</a> changes with the light, but the edge stays straight.</dd>
      <dt>Roughness</dt><dd><code>rough</code> goes from smooth to rough in 8-bit gray. The light areas scatter the reflection. For a smoothness control, use <code>1 − roughness</code>.</dd>
      <dt>Height</dt><dd><code>disp</code> stores 16 bits in gray, normalized between the extremes of each sample. The preview uses 8 bits. To recover meters, record the minimum and maximum before normalizing. Compare <a href="/t/parallax">parallax</a> with <a href="/t/deslocamento">real displacement</a>.</dd>
    </dl>
    <p>Import normal, roughness and height as linear data. The ${codigo('src/material.rs#L32-L96','standard output')} has no metalness. Use zero for these samples. The ${codigo('src/bin/matsynth.rs#L62-L86','--stack')} option creates extra masks, such as cavity and porosity. A <a href="/t/splat">blend mask</a> can limit the wet look to the area exposed to rain.</p>
    <h2 id="gerar">Reproduce the samples</h2>
    <p>Use Rust with Cargo and Git, in an empty folder. The revision tested was ${codigo('Cargo.toml','5a34614')}. Check the manifest, the dependencies and the build script before compiling. The test used Rust 1.100.1 and dependencies that were already downloaded.</p>
    ${bloco(`git clone https://github.com/xirtus/Matsynth.git
cd Matsynth
git checkout --detach ${versao}
cargo build --release --locked --bin matsynth -j 3`,'commands')}
    <p>Save the recipes below at the root of that copy. In the file names, <i>piso</i> means floor and <i>casca</i> means bark. The <code>scan</code> field names the output files. You do not need photos to generate these two samples.</p>
    ${['piso','casca'].map(k=>`<details><summary>${k}.preset</summary>${bloco(receita(k),'recipe')}</details>`).join('')}
    ${bloco(`target/release/matsynth preset piso.preset --size 512 --out dry
target/release/matsynth preset casca.preset --size 512 --out tree
target/release/matsynth oracle piso.preset --size 512 --out test`,'commands')}
    <p>In another copy of the floor, change <code>wet 0</code> to <code>wet 0.75</code> and choose another output folder. To change the stones, replace <code>seed 17</code> with <code>seed 83</code>. The seed is the starting number for the choices the generator makes. Keep the recipe, the resolution and the program version too. The ${codigo('src/bin/matsynth.rs#L42-L61','preset')} command reads the seed from the file. We checked that passing <code>--seed 83</code> only on the command line kept the maps of seed 17.</p>
    <p><code>size_m</code> is the width in meters. A floor tile covers 2 m per side, about 3.9 mm per pixel. The bark covers 1 m. Changing the <a href="/glossario#uv">UV</a> repeat stretches the result. To generate more detail at the same size, raise <code>--size</code> and check the normals.</p>
    <p>On the first floor, the joints took over the whole tile. The ${codigo('src/masonry.rs#L169-L179','distance to the edge')} is limited by the corner radius. In this recipe, with a radius of zero, even the center fell inside the mortar band. We set <code>corner 22</code> for <code>joint_w 4.5</code>. Always check the image before repeating the process in a batch.</p>

    <h2 id="medidas">What we measured</h2>
    <p>Compiling the executable took 137.85 s on a Mac with Apple Silicon, without the optional GPU feature. The table shows one run of each recipe, on the CPU, with other work running on the Mac. The Generate column comes from the program's own clock. The total includes starting the process, preparing the derived maps, encoding and writing the files.</p>
    <table><caption>Seed 17 · 512 × 512 · four PNGs</caption>
      <thead><tr><th>Sample</th><th>Generate</th><th>Total</th><th>PNG</th></tr></thead>
      <tbody><tr><td>Bark</td><td>1.44 s</td><td>1.88 s</td><td>1.49 MB</td></tr>
      <tr><td>Dry</td><td>3.32 s</td><td>6.40 s</td><td>1.14 MB</td></tr>
      <tr><td>Wet</td><td>0.85 s</td><td>0.90 s</td><td>0.99 MB</td></tr></tbody>
    </table>
    <p>Times varied between runs. The second bark took 0.36 s to grow. The second dry floor took 3.79 s. Do not use the difference between dry and wet to predict speed. When seed 17 was repeated, all 12 files had the same SHA-256. With seed 83, all 12 changed.</p>
    <details><summary>How big is each map?</summary>
      <table><caption>Bytes on disk · seed 17</caption>
        <thead><tr><th>Map</th><th>Bark</th><th>Dry</th><th>Wet</th></tr></thead>
        <tbody><tr><td>Color</td><td>382,233</td><td>271,616</td><td>287,476</td></tr>
        <tr><td>Normal</td><td>524,916</td><td>293,538</td><td>226,564</td></tr>
        <tr><td>Roughness</td><td>86,999</td><td>94,057</td><td>88,232</td></tr>
        <tr><td>Height</td><td>491,186</td><td>479,748</td><td>384,628</td></tr></tbody>
      </table>
      <p>The recipes used were 241 to 278 bytes, not counting the generator. Sending only parameters means porting or installing the generator at the destination and paying for the synthesis. For the first screen of a game, prepare the files ahead of time and load only the visible channels. Here, the height arrives when you open that map.</p>
      <p>PNG saves transfer. Memory depends on the format after reading. For example, three uncompressed 512² RGBA8 textures would take 3 MiB without mips and about 4 MiB with the full chain. That is a storage calculation and leaves out the browser's own copies. Compare the reading time, the decoding, the upload to the GPU and the cost of sampling each texture on the device.</p>
    </details>
    <p>The ${codigo('src/bin/matsynth.rs#L91-L148','oracle')} command generated lighting at 10° and 20° and a 2 × 2 mosaic. We divided the average height jump at the seam by the average jump inside the tile. With seed 17, horizontal and vertical gave 1.15 and 1.13 on the bark, 0.47 and 0.54 on the dry floor, and 0.95 and 0 on the wet one. On that last edge, the film of water leveled the joint. Even with a discreet seam, the same stones and the same knots come back in every square. ${codigo('src/stack.rs#L146-L165','How the ratio is calculated')}</p>

    <h2 id="motores">Take the maps into the game</h2>
    <p>Start with a plane at the size of the recipe, a light from the side and a still camera. As the light turns, the lit side of each joint should change in a way that agrees with the height. If it turns into a ridge, check the normal convention, the UV orientation and the tangents before changing the strength.</p>
    ${motores.map(([id,nome,guia])=>`<details id="${id}"><summary>${nome}</summary>${guia}
      <p><a class="pedido" href="/prompts#matsynth&amp;engine=${id}">Build a prompt for ${nome} →</a></p></details>`).join('')}
    <p>To move the camera away, generate <a href="/glossario#mipmaps">mipmaps</a> and test anisotropic filtering on floors seen from the side. Compare the native compression of the target with the original. Look for steps in the height, blocks in the normal and loss of the fine highlights. Go through 0.5, 2 and 8 m by day and by night. If the joints flicker, test the maps one by one before trying to hide the effect with post-processing.</p>
    <nav class="acoes" aria-label="Prompts for the project"><a href="/prompts#matsynth">Add</a><a href="/prompts#matsynth&amp;modo=corrigir">Fix</a><a href="/prompts#matsynth&amp;modo=otimizar">Optimize</a></nav>

    <h2 id="modelos">When the material needs an inside</h2>
    <p>A floor seen from above can use the four maps. When you saw a plank, however, you want to see at its end the rings that continue along the side. For that case, Matsynth offers another way to query the material.</p>
    <details><summary>Cut pieces, paint and metal</summary>
      <p>${codigo('src/solid.rs#L155-L198','At and Look')} describe a point of the piece in meters, the normal, the original half dimensions, the type of face and the size of a pixel on the surface. To see the same grain after a cut, the fragments need to keep the seed and the coordinates of the whole piece. The game creates the new face and says, for example, whether it was sawn or broken.</p>
      <p>${codigo('src/solid.rs#L928','solid::look')} returns linear color, a normal in the space of the piece, roughness, height and the fraction of exposed metal. Rust or soot can cover the metal. On ${codigo('src/solid/worn.rs#L4','painted wood')}, wear reveals the edges first. That normal cannot be connected as a tangent space texture without conversion.</p>
      <p>See also <a href="/t/veios">wood grain</a> and <a href="/t/desgaste">paint wear</a>.</p>
    </details>
    <details><summary>Soil, leaves and signs of use</summary>
      <p>For a repeating image of the ground, ${codigo('src/ground.rs#L180','grow_layers')} drops leaves, twigs and other particles onto a bed. For a cut in the terrain, ${codigo('src/earth.rs#L65-L83','Here')} gives the position in meters in the world, with the Y axis up, the depth below the original surface, loose soil, saturation, surface water, wear and living cover. ${codigo('src/earth.rs#L334','earth::look')} chooses the look of that layer.</p>
      <p>For a tire track, there is also a surface with state. ${codigo('src/events.rs#L124','Events')} change the terrain. The program can ${codigo('src/events.rs#L1060-L1110','recompute the changed regions')}. The game provides the contact, the position and the time. The wet floor above is a fixed recipe.</p>
    </details>
    <details><summary>What runs in Rust and what runs on the GPU</summary>
      <p>The path used here computes fields in rows on the CPU and writes PNGs. To query points directly in the shader, there are WGSL functions such as ${codigo('src/shaders/solid.wgsl#L876','solid_look')} and ${codigo('src/shaders/earth.wgsl#L228','earth_look')}. They need the helper functions in ${codigo('src/shaders/tools.wgsl#L39','tools.wgsl')}. The physical width of the pixel helps fade details that are too small for the current distance.</p>
      <p>The application still needs to send parameters, convert coordinates and connect the result to the material. There is also a ${codigo('src/shaders/horizon_bake.wgsl#L45','horizon calculation')} and ${codigo('tests/solid_gpu.rs','CPU/GPU matching tests')}. We ran 19 CPU tests from the generation, recipe, piece, terrain and event suites. We did not run the WGSL shaders or install an engine plugin. ${codigo('examples/solids.rs','Solids example')} · ${codigo('examples/earth.rs','Soil example')}</p>
    </details>
    <h2 id="referencias">Use a recipe or a scan?</h2>
    <p>For a recognizable facade in the foreground, keep the scan that already convinces. Compare the two options under the same light, distance and exposure. Prefer the recipe when you need many consistent variations or a surface that responds to cuts. If one stone fills the whole screen, raising the resolution of a finished image does not create the missing pores.</p>
    <details><summary>Fitting to a sample, comparison and tracing</summary>
      <p>With an authorized sample, the ${codigo('src/fit.rs#L33-L46','fit')} reads color, normal and roughness, uses height when available and can align the dominant direction. The <code>fit</code> command groups the colors into five tones and ${codigo('src/fit.rs#L120-L134','scores each candidate')} by brightness, by slopes and, when there is alignment, by the direction of the fibers. The ${codigo('src/calib.rs','calibration')} brings the brightness distribution, the color balance and the roughness closer. Use a working copy, because the fit writes to <code>presets/</code> and <code>ab --fit</code> changes calibrations in <code>fits/</code>.</p>
      <p>The ${codigo('src/ab.rs#L216-L273','ab comparison')} for the basic materials builds sheets and measures differences in luminance and slope at several scales. The ${codigo('README.md#L44-L57','first round by the author')} reports a distance of 3.22 dB in the brightness spectrum of the bark. It is a measure of statistical similarity in that test. The author also points out that the bark scales still look artificial at arm's length.</p>
      <p>If the position of the stones matters, ${codigo('src/trace.rs#L1-L25','trace')} tries to preserve the outlines and colors of the scan itself. That is a different problem from generating another layout with the same look. These routes need reference data and were left out of the local test.</p>
    </details>
    <p>The ${codigo('LICENSE','original code')} uses MPL 2.0. When you distribute code or binaries, check the obligations for the covered files in the ${link('https://www.mozilla.org/en-US/MPL/2.0/FAQ/','Mozilla FAQ')}. The reference assets from ${link('https://polyhaven.com/license','Poly Haven')} are CC0. For these examples we used our own recipes, without scans or images from the documentation. The project does not state a separate license for the outputs. Check the rights to the inputs in each new use.</p>
    <p class="links"><a href="#amostra">Back to the sample ↑</a><a href="/glossario#semente">Seed experiment</a><a href="/glossario#aspereza">Roughness and metalness</a></p>
  </div>`,'matsynth');
}
