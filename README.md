# Visual techniques for games

![Four techniques, without and with each one](public/og.jpg)

A guide to 59 graphics techniques for games, in English and Brazilian Portuguese.
Each technique has an image without it and another with it, so you can see what it changes before you spend time building it.

[Open the library](https://tecnicas-visuais-jogos.vercel.app) · [Em português](https://tecnicas-visuais-jogos.vercel.app/pt/)

## What you can do

- **Find a technique by name, acronym or symptom.**
  Search for [flickering floor](https://tecnicas-visuais-jogos.vercel.app/#q=flickering+floor) and the library suggests what to check.
  The search understands English and Portuguese on both versions of the site.
  Press `/` to jump to it.
- **Compare.**
  Every technique page has a draggable comparison, what to notice, how it works in three steps, when to use it, when to avoid it, a prompt for an AI, something to watch and something to read.
- **Follow a scene.**
  Five scenes break a short video down into steps and link each step to its techniques.
- **Try the 61 terms of the [glossary](https://tecnicas-visuais-jogos.vercel.app/glossario).**
  Each one has an interactive experiment, an explanation, a test to run in your game and a source.
  You can [open the branches of a tree](https://tecnicas-visuais-jogos.vercel.app/glossario#recursao), [move the light over three materials](https://tecnicas-visuais-jogos.vercel.app/glossario#pbr) or [change a robot's route](https://tecnicas-visuais-jogos.vercel.app/glossario#navmesh).
- **Build a prompt.**
  The [prompt editor](https://tecnicas-visuais-jogos.vercel.app/prompts#vento) writes a request to add, fix or optimize a technique in the project you already have.
  It also covers game features such as [a patrol](https://tecnicas-visuais-jogos.vercel.app/prompts#patrulha) or [a checkpoint](https://tecnicas-visuais-jogos.vercel.app/prompts#checkpoint).
- **Test materials.**
  The [Matsynth guide](https://tecnicas-visuais-jogos.vercel.app/matsynth) compares bark, a dry floor and a wet floor with two seeds.
  The viewer reads maps made ahead of time and approximates the lighting in the browser.

## Language

The site opens in English.
The PT button in the header opens the same page in Portuguese, under `/pt/`, and the EN button comes back.
`?lang=pt` and `?lang=en` work on any address.
The choice is remembered in the browser.

Page addresses and anchors keep their original Portuguese names, such as `/t/vento` (wind) and `/glossario#semente` (seed), so links shared before the translation still open the same page.

## Privacy

The address fragment holds the search, the filters and the prompt options.
What you type about your scene appears only in the preview and in the copied text.
It is not stored or sent to an AI service.
Language and theme are the only preferences saved in the browser.
If automatic copying fails, the text stays selected so you can copy it by hand.

## Run it

You need Node 20.11 or newer.
There are no dependencies to install.

```bash
npm run build
node test/servidor.mjs
```

Open http://localhost:8790.
Set `PORT` to use another port.

The pages in `public/` are generated and committed.
Change the sources in `src/` and build again instead of editing them.

## How it is organized

The code, the file names and the comments are mostly in Portuguese.
This is what each part does.

| Path | What it holds |
| --- | --- |
| `build.js` | Generates the pages. It runs once per language: English in `public/`, Portuguese in `public/pt/`. |
| `src/content.js`, `src/details.js`, `src/oficina.js` | The 59 techniques in Portuguese: names, uses, steps, prompts and exercises. |
| `src/engenharia.js` | The glossary terms, linked to techniques and sources. |
| `src/roteiros.js` | The prompts, with specific actions, constraints and checks. |
| `src/cenas.js`, `src/fontes.js` | The steps of each scene and what each reference is useful for. |
| `src/en/` | The English text, in files with the same names. Links and ids come from the originals. |
| `src/textos.js` | Picks the language for the build. |
| `src/guia.js`, `src/paginas.js`, `src/guia-matsynth.js` | Page templates. |
| `src/busca.js`, `src/montar.js`, `src/comum.js`, `src/tema.js` | Search, prompt editor, back links, copying, language and theme in the browser. |
| `src/lab/` | The glossary experiments, drawn on Canvas and split into five areas. `en.js` translates their text. |
| `src/shaders.js` | GLSL shaders for the original 32 techniques. `ON` is 0 on the "without" half and 1 on the "with" half. |
| `src/ilustracoes.js` | Canvas drawings for the newer techniques, used for the still image and for the animation. |
| `render/` | Local tools that save the images. [Matsynth recipes and instructions](render/matsynth/README.md) are there too. |
| `test/` | The checks described below. |

### Add a technique

1. Write the technique and its sources in Portuguese, create the illustration and link the technique to the step where it appears.
2. Link at least one term to it in `src/engenharia.js` and add a script with three actions to `src/roteiros.js`.
3. Add the English text to the files with the same names in `src/en/`.
   The build stops if a technique or a term has no English text.
4. For a new glossary experiment, use the id of the term as the key in the right module of `src/lab/` and translate its text in `src/lab/en.js`.

### Create or change an image

```bash
npm run render
```

Open http://localhost:8791 and wait for the "Done" message.
The images go to `public/img`.
Opening the page overwrites the images there.

To update a single illustration, open `http://localhost:8791/?only=vento`.
Use `?only=oficina` to update only the comparisons of the five scenes.

## Test it

Run these after a build.
`IDIOMA=pt` checks the Portuguese pages.

```bash
node test/acervo.mjs
node test/engenharia.mjs
IDIOMA=pt node test/acervo.mjs
IDIOMA=pt node test/engenharia.mjs
node test/ingles.mjs
```

They check the links in both directions, the sources, the prompts and the text of every page.
`ingles.mjs` looks for leftover Portuguese on the English pages and draws every experiment to check its translation.

The browser tests need Brave and `playwright-core`, which are not part of the project.
Set `BRAVE` to the browser executable.
If the module is outside the project, set `PLAYWRIGHT_CORE` to the path of its entry file.
Keep the evidence folder outside `public/`.

```bash
node test/navegador.mjs http://localhost:8790 ../evidence
node test/laboratorio.mjs http://localhost:8790 ../evidence
node test/matsynth.mjs http://localhost:8790 ../evidence
node test/idioma.mjs http://localhost:8790 ../evidence
```

- `navegador.mjs` goes through the five scenes, the search, the filters, the keyboard, the prompt editor and the clipboard.
- `laboratorio.mjs` opens the 61 terms, changes each drawing and checks that Reset brings the first image back.
- `matsynth.mjs` checks the six samples, the light, the maps, the scale, the prompts per engine and the recovery from a simulated network failure.
- `idioma.mjs` checks the language button, `?lang=`, the remembered choice, old addresses and the layout at four widths in both languages.

The first three also accept `IDIOMA=pt`.
Each one saves screenshots and a JSON file with the results.
The tests emulate phone sizes, touch and the reduced motion preference.
Video playback depends on the original service and is not tested.

## What is ready

The 59 techniques, the 61 terms, the five scenes, the prompt editor and the Matsynth guide are complete in both languages.

## Limits

- The images are illustrations, not screenshots of the games mentioned.
  Some simulate the result of a technique instead of running the full method.
  The erosion image, for example, uses noise instead of water droplets.
- The times and costs shown in the experiments illustrate teaching models.
  The cost on phones is an estimate.
  Measure it in your own game.
- Third-party videos and readings keep their original titles.
  The site says which language they are in.

## Sources and credit

The idea came from two videos by [@ali.builds.things](https://www.instagram.com/ali.builds.things/) about technical names that help you ask an AI for better graphics.
Each scene page credits its Reel and links to it.
Each technique page lists the books, documentation and articles it relies on.
The demonstrations and the implementation suggestions were made for this library.

The material maps were generated with [xirtus/Matsynth](https://github.com/xirtus/Matsynth), licensed under MPL 2.0, from recipes written for this project.

## License

[MIT](LICENSE)
