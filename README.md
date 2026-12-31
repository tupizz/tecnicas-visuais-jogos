# Game Development Library

![Four techniques, without and with each one](public/og.jpg)

Search in English or Portuguese for a problem, a technique, a book or a chapter.
Try [infinite money](https://tecnicas-visuais-jogos.vercel.app/#q=infinite+money), [jagged shadows](https://tecnicas-visuais-jogos.vercel.app/#q=jagged+shadows) or [Swink 13](https://tecnicas-visuais-jogos.vercel.app/#q=Swink+13).
The library includes 59 graphics techniques, 26 practices and [65 interactive studies](https://tecnicas-visuais-jogos.vercel.app/#laboratorio).
Each technique has an image without it and another with it, so you can see what it changes before you spend time building it.

[Open the library](https://tecnicas-visuais-jogos.vercel.app) · [Em português](https://tecnicas-visuais-jogos.vercel.app/pt/)

## Game design and engineering

Read the [guide in English](docs/design/en/README.md) or [em português](docs/design/pt/README.md).
Each of the 31 chapters has a plain-language explanation, a playable experiment, a worked example, a design decision and a playtest.
[Try the 31 experiments](https://tecnicas-visuais-jogos.vercel.app/design#capitulos) or [run two workshops](https://tecnicas-visuais-jogos.vercel.app/design/economia#limiar).
[Experimente os 31 capítulos](https://tecnicas-visuais-jogos.vercel.app/pt/design#capitulos) ou [compare as duas oficinas](https://tecnicas-visuais-jogos.vercel.app/pt/design/economia#limiar).
A explicação e o exemplo de cada capítulo também funcionam sem JavaScript.
Search for a problem to try the quick practice, or choose **Read** to follow the reasoning and compare both books.
The examples and experiments are original teaching models.

| Book | English | Português |
| --- | --- | --- |
| Robert Nystrom · Game Programming Patterns | [20 chapters & patterns](https://tecnicas-visuais-jogos.vercel.app/livros/padroes) | [20 capítulos e padrões](https://tecnicas-visuais-jogos.vercel.app/pt/livros/padroes) |
| Jason Gregory · Game Engine Architecture (2nd ed.) | [16 chapters & subsystems](https://tecnicas-visuais-jogos.vercel.app/livros/engine) | [16 capítulos e subsistemas](https://tecnicas-visuais-jogos.vercel.app/pt/livros/engine) |
| Simon Brewer · The Pocket Mentor for Video Game UX UI | [8 modules (11 chapters)](https://tecnicas-visuais-jogos.vercel.app/livros/ux-ui) | [8 módulos (11 capítulos)](https://tecnicas-visuais-jogos.vercel.app/pt/livros/ux-ui) |
| Keith Burgun · Game Design Theory | [6 chapters & systems theory](https://tecnicas-visuais-jogos.vercel.app/livros/teoria) | [6 capítulos e teoria](https://tecnicas-visuais-jogos.vercel.app/pt/livros/teoria) |
| Tobias Heussner et al. · The Game Narrative Toolbox | [9 narrative chapters](https://tecnicas-visuais-jogos.vercel.app/livros/narrativa) | [9 capítulos de narrativa](https://tecnicas-visuais-jogos.vercel.app/pt/livros/narrativa) |
| Chris Bateman (ed.) · Game Writing (2nd ed.) | [9 modules (18 chapters)](https://tecnicas-visuais-jogos.vercel.app/livros/escrita) | [9 módulos (18 capítulos)](https://tecnicas-visuais-jogos.vercel.app/pt/livros/escrita) |
| Andrew Glassner · Interactive Storytelling | [7 modules (14 chapters)](https://tecnicas-visuais-jogos.vercel.app/livros/storytelling) | [7 módulos (14 capítulos)](https://tecnicas-visuais-jogos.vercel.app/pt/livros/storytelling) |
| Michael Sellers · Advanced Game Design | [12 chapters](docs/design/en/README.md#sellers) · [When does the second machine arrive?](docs/design/en/sellers-2.md) | [12 capítulos](docs/design/pt/README.md#sellers) · [Quando chega a segunda máquina?](docs/design/pt/sellers-2.md) |
| Steve Swink · Game Feel | [19 chapters](docs/design/en/README.md#swink) · [Can a longer press clear the gap?](docs/design/en/swink-13.md) | [19 capítulos](docs/design/pt/README.md#swink) · [Segurar o botão basta para cruzar o vão?](docs/design/pt/swink-13.md) |

## Make an animated 3D character

[![A caravan guard looks at the rim of his turquoise shield](public/guarda/og.jpg)](https://tecnicas-visuais-jogos.vercel.app/personagem-3d)

The [guide](https://tecnicas-visuais-jogos.vercel.app/personagem-3d) ([em português](https://tecnicas-visuais-jogos.vercel.app/pt/personagem-3d)) follows one guard from a sentence to a file with 11 animations.
Turn him in 3D, see what he cost, and read what went wrong and how it was corrected.
The [skill](https://tecnicas-visuais-jogos.vercel.app/skills/animated-3d-character) gives the same twelve steps to your AI agent, with prompts and a program that measures the finished `.glb`.

The guard was built with [3D Character Fluid Animation](https://fluidanimation.dev), a paid skill by another author.
It is not included here, and our skill also works without it.

## Books and Agent Skills

Browse all **9 classic books** and **9 problem tracks** in the [Books hub](https://tecnicas-visuais-jogos.vercel.app/livros) ([em português](https://tecnicas-visuais-jogos.vercel.app/pt/livros)), or install any of the **61 shareable [Agent Skills](https://tecnicas-visuais-jogos.vercel.app/skills)** in the `agentskills.io` format.
Sixty come from the books, each with `SKILL.md` and `references/chapter.md`, and share 62 inline SVG diagrams and 26 comparison matrices.
The other one comes from making the guard above.

For LLMs and AI agents, the library exposes [`/llms.txt`](https://tecnicas-visuais-jogos.vercel.app/llms.txt), [`/llms-full.txt`](https://tecnicas-visuais-jogos.vercel.app/llms-full.txt), [`/skills/manifest.json`](https://tecnicas-visuais-jogos.vercel.app/skills/manifest.json), and clean `.md` mirrors for every book, skill, glossary entry, and visual technique.

Try [Sellers 8](docs/design/en/sellers-8.md) alongside [Swink 13](docs/design/en/swink-13.md).
One explains when the game accepts a jump, the other how long the player can still shorten it.

Em português, leia [Sellers 8](docs/design/pt/sellers-8.md) junto com [Swink 13](docs/design/pt/swink-13.md).
O primeiro ajuda a decidir quando aceitar o salto.
O segundo mostra até quando soltar o botão ainda muda o pouso.

[![Holding for 750 ms makes A stop at 8 m and B hit the wall at 9 m](docs/design/en/pista.svg)](https://tecnicas-visuais-jogos.vercel.app/design/atraso)

| What happened? | What to try |
| --- | --- |
| [The controls feel late](docs/design/en/atraso.md) | [Replay a press](https://tecnicas-visuais-jogos.vercel.app/design/atraso) with a different brake or delay. |
| [I missed the landing](docs/design/en/controle.md) | Compare [jump timing](docs/design/en/controle.md#salto) with [a marker on the floor](docs/design/en/controle.md#piso). |
| [The hit feels weak](docs/design/en/impacto.md) | [Remove the cue](docs/design/en/impacto.md#contato) and check that the collision still counts. |
| [The economy stalls](docs/design/en/economia.md) | [Compare 5 and 6 parts](https://tecnicas-visuais-jogos.vercel.app/design/economia#limiar) and follow the first purchase. |
| [Some players wait too long](docs/design/en/sorte.md) | [Compare two rewards](https://tecnicas-visuais-jogos.vercel.app/design/sorte) that arrive every four attempts on average. |
| [One version feels better](docs/design/en/teste.md) | [Observe a first attempt](docs/design/en/teste.md#tentativa) before telling the player how it works. |

[Open all problems](https://tecnicas-visuais-jogos.vercel.app/design) · [Ver todos os problemas em português](https://tecnicas-visuais-jogos.vercel.app/pt/design)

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
- **Budget frames & diagnose bottlenecks.**
  Open the [Frame Budget & Diagnostics Workbench](https://tecnicas-visuais-jogos.vercel.app/orcamento) to model 16.6 ms / 33.3 ms frame waterfalls, compare ASTC 4×4 vs. RGBA8 VRAM, and run a 3-step game triage that generates a custom engineering plan and `agentskills.io` skill pack.
- **Jump anywhere with `⌘K` / `Ctrl+K`.**
  A global command palette searches across all 300+ visuals, labs, books, skills, and prompts from any page (press `Shift+Enter` on a skill to copy its raw `SKILL.md` straight to clipboard).
- **Test materials.**
  The [Matsynth guide](https://tecnicas-visuais-jogos.vercel.app/matsynth) compares bark, a dry floor and a wet floor with two seeds.
  The viewer reads maps made ahead of time and approximates the lighting in the browser.

## Language

The site opens in English.
The PT button in the navigation opens the same page in Portuguese, under `/pt/`, and the EN button comes back.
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

The pages in `public/` and the reading guides in `docs/design/` are generated and committed.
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
| `src/livros-*.js`, `src/livros-diagramas.js`, `src/livros.js`, `src/livros-busca.js` | Complete bilingual guides for 7 structured books (GPP 20 ch., GEA 16 ch., Brewer UX/UI 8 mod., Burgun Theory 6 ch., Narrative Toolbox 9 ch., Game Writing 9 mod., Interactive Storytelling 7 mod. — 75 chapters, 26 reference matrices, 62 inline SVGs), the `/livros` 9-book hub, 9 problem tracks, and cross-links. |
| `src/skills-dados.js`, `src/skills.js`, `src/skills-busca.js` | Generator for the 60 `agentskills.io` skills from the books (`SKILL.md` + `references/chapter.md`), `/skills` pack builder with 9 curated presets, `manifest.json`, `search-index.json`, `/llms.txt`, `/llms-full.txt`, and `.md` twins for all 7 structured books. |
| `src/skills/`, `src/skills-proprias.js` | Skills written from our own projects. The folder is published exactly as it is, and the list in `skills-proprias.js` puts it on the hub, in the manifest and in the search. |
| `src/personagem-3d.js`, `src/personagem-3d.css`, `src/guarda.js` | The 3D character guide in both languages, and the viewer that loads the guard when asked. |
| `src/orcamento.js`, `src/orcamento-app.js`, `src/paleta.js` | Interactive Frame Budget & Mobile VRAM estimator + 3-step game triage (`/orcamento`) and global `⌘K` Command Palette (`paleta.js`). |
| `src/en/` | The English text, in files with the same names. Links and ids come from the originals. |
| `src/textos.js` | Picks the language for the build. |
| `src/biblioteca.js`, `src/navegacao.js`, `src/guia.js`, `src/paginas.js`, `src/guia-matsynth.js` | Page templates. |
| `src/busca.js`, `src/montar.js`, `src/comum.js`, `src/tema.js` | Search, prompt editor, back links, copying, language and theme in the browser. |
| `src/lab/` | The glossary experiments, drawn on Canvas and split into five areas. `en.js` translates their text. |
| `src/design/` | Problems, practices and chapter links shared by the site and GitHub. The live experiments use the models in `modelos.js`. |
| `src/shaders.js` | GLSL shaders for the original 32 techniques. `ON` is 0 on the "without" half and 1 on the "with" half. |
| `src/ilustracoes.js` | Canvas drawings for the newer techniques, used for the still image and for the animation. |
| `render/` | Local tools that save the images. [Matsynth recipes and instructions](render/matsynth/README.md) and the [3D library of the guard's viewer](render/visor/README.md) are there too. |
| `test/` | The checks described below. |

### Add a design reference

1. Add the edition and its numbered entries to `src/design/livros.js`.
   Give each chapter a question in both languages and the stable ID of its practice.
2. Reuse a practice or add one to `src/design/praticas.js` under a problem in `rotas.js`.
   Separate the idea from the trial, expected observation and limitation.
   Tie each outside source to the claim it supports.
3. Write both versions of the reading together in `src/design/sellers.js` or `src/design/swink.js`.
   Keep the author's argument separate from the example, tradeoff and test.
   Add bilingual search terms and a source key from `livros.js`.
4. Explain the link to another chapter once in `src/design/capitulos.js`.
   Both directions use that text.
   The tables in `dados.js` and drawings in `figura.js` use the same models for the site and Markdown.
5. Add a browser module with the same chapter ID in `src/design/jogar/`.
   Keep the first decision and the result together and give both a keyboard and a touch path.
   Reuse a chapter module in a quick practice through `src/design/experiencias.js`.
6. Update the expected chapter destinations in `test/design.mjs` and run the build.
   The site and Markdown indexes, backlinks and drawings come from the same sources.

### Add a skill from a project

1. Create `src/skills/<name>/SKILL.md`, with `references/` and `scripts/` if it needs them.
   Publish only what you wrote or what an open license lets you share.
2. Add one entry to `SKILLS_PROPRIAS` in `src/skills-proprias.js`, with the titles, the Portuguese description, the picture and the guide.
3. Build and run `node test/skills.mjs`.
   It compares every published file with its source and follows the links inside the skill.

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

After changing comparisons or scenes, run `node render/miniaturas.js` with `cwebp` installed.
After changing a glossary drawing, serve the local build and run `node render/estudos.mjs http://localhost:8790` with the browser settings below.
Commit the resulting WebP previews in `public/thumb/`.
The normal site build uses those files directly.
The bundled Geist Latin font is distributed under the [SIL Open Font License](public/geist-OFL.txt).

## Test it

Run these after a build.
`IDIOMA=pt` checks the Portuguese pages.

```bash
node test/acervo.mjs
node test/engenharia.mjs
IDIOMA=pt node test/acervo.mjs
IDIOMA=pt node test/engenharia.mjs
node test/ingles.mjs
node --test test/modelos.mjs
node test/design.mjs
node test/livros.mjs
IDIOMA=pt node test/livros.mjs
node test/skills.mjs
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
node test/design-navegador.mjs http://localhost:8790 ../evidence
node test/explorar.mjs http://localhost:8790 ../evidence
node test/catalogo.mjs http://localhost:8790 ../evidence
node test/capitulos.mjs http://localhost:8790 ../evidence
node test/oficinas.mjs http://localhost:8790 ../evidence
node test/gestos.mjs http://localhost:8790 ../evidence
node test/experiencias.mjs http://localhost:8790 ../evidence
node test/leitura.mjs http://localhost:8790 ../evidence
node test/personagem.mjs http://localhost:8790 ../evidence
```

- `explorar.mjs` checks bilingual problem searches, chapter numbers, filtering, direct links, back navigation and the lab.
- `experiencias.mjs` runs two scenarios and a reset per chapter in both languages at phone and desktop widths.
- `oficinas.mjs` checks purchase timing, savings and the extra part on the direct workshop link.
- `gestos.mjs` checks release outside a control, focus loss, cancellation, drawing and timed inputs between frames.
- `leitura.mjs` follows the index and verifies the explanation and worked examples with JavaScript disabled.
- `personagem.mjs` opens the guard in 3D, plays the 11 clips, turns him with the keyboard, recovers from a failed download, and runs the copied install command in an empty folder.
- `catalogo.mjs` exercises every comparison and opens all 26 chapter destinations in each language.
- `capitulos.mjs` opens all 31 readings in both languages, checks keyboard focus and touch navigation back to filtered results, and follows links across the books.
  Set `AXE` to the local path of `axe.min.js` for automated accessibility checks.
- `navegador.mjs` goes through the five scenes, the search, the filters, the keyboard, the prompt editor and the clipboard.
- `laboratorio.mjs` opens the 61 terms, changes each drawing and checks that Reset brings the first image back.
- `matsynth.mjs` checks the six samples, the light, the maps, the scale, the prompts per engine and the recovery from a simulated network failure.
- `idioma.mjs` checks the language button, `?lang=`, the remembered choice, old addresses and the layout at four widths in both languages.
- `design-navegador.mjs` checks chapter search, backlinks, both languages and the three experiments.
  Set `AXE` to the local path of `axe.min.js` to include automated accessibility checks.

`navegador.mjs`, `laboratorio.mjs` and `matsynth.mjs` also accept `IDIOMA=pt`.
Every browser suite saves a JSON report.
All except `catalogo.mjs` and `oficinas.mjs` also save screenshots.
The tests emulate phone sizes, touch and the reduced motion preference.
Video playback depends on the original service and is not tested.

## What is ready

The 59 techniques, the 61 terms, the five scenes, the prompt editor (24 custom situations + 59 techniques), the Matsynth guide, the Frame Budget workbench, 61 installable Agent Skills, the 3D character guide, and 7 complete structured book guides (75 chapters across Engine, Patterns, UX/UI, Design Theory, Narrative Design, Game Writing, and Interactive Storytelling) are complete in both languages.
The design guide covers all 12 chapters of *Advanced Game Design* and 19 of *Game Feel*.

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
