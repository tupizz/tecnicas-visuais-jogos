// Strict validator for the 60 agentskills.io skills from 7 classic books, the skill from our own project, 60 references/chapter.md,
// 75 rendered chapter SVGs (62 distinct SVGs), 26 reference tables, manifest.json, llms.txt, llms-full.txt & .md twins.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SKILLS_DADOS } from '../src/skills-dados.js';
import { PADROES } from '../src/en/livros-padroes.js';
import { ENGINE } from '../src/en/livros-engine.js';
import { CAPS_UX } from '../src/en/livros-ux.js';
import { CAPS_TEORIA } from '../src/en/livros-teoria.js';
import { CAPS_NARRATIVA } from '../src/en/livros-narrativa.js';
import { CAPS_ESCRITA } from '../src/en/livros-escrita.js';
import { CAPS_STORYTELLING } from '../src/en/livros-storytelling.js';
import { SKILLS_PROPRIAS } from '../src/skills-proprias.js';
import { TECNICAS } from '../src/en/content.js';

const pub = new URL('../public/', import.meta.url);
const read = rel => fs.readFileSync(new URL(rel, pub), 'utf8');
const exists = rel => fs.existsSync(new URL(rel, pub));

// 1. Verify exact 60 skills across all 7 structured books
assert.equal(SKILLS_DADOS.length, 60, 'Expected 60 skills (20 GPP + 16 GEA + 8 GEA deep-dive + 16 UX/Design/Narrative)');
const gppSkills = SKILLS_DADOS.filter(s => s.book === 'padroes' && !s.specialty);
const geaSkills = SKILLS_DADOS.filter(s => s.book === 'engine' && !s.specialty);
const specSkills = SKILLS_DADOS.filter(s => s.specialty);
const uxSkills = SKILLS_DADOS.filter(s => s.book === 'ux-ui');
const teoriaSkills = SKILLS_DADOS.filter(s => s.book === 'teoria');
const narrativaSkills = SKILLS_DADOS.filter(s => s.book === 'narrativa');
const escritaSkills = SKILLS_DADOS.filter(s => s.book === 'escrita');
const storytellingSkills = SKILLS_DADOS.filter(s => s.book === 'storytelling');

assert.equal(gppSkills.length, PADROES.length);
assert.equal(geaSkills.length, ENGINE.length);
assert.equal(specSkills.length, 8);
assert.equal(uxSkills.length, 4);
assert.equal(teoriaSkills.length, 3);
assert.equal(narrativaSkills.length, 2);
assert.equal(escritaSkills.length, 4);
assert.equal(storytellingSkills.length, 3);
assert.deepEqual(new Set(gppSkills.map(s => s.chapterId)), new Set(PADROES.map(p => p.id)));
assert.deepEqual(new Set(geaSkills.map(s => s.chapterId)), new Set(ENGINE.map(e => e.id)));

// 2. Validate every SKILL.md against https://agentskills.io/specification & best-practices
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const uniqueNames = new Set();
for (const s of SKILLS_DADOS) {
  assert(!uniqueNames.has(s.name), `Duplicate skill slug: ${s.name}`);
  uniqueNames.add(s.name);
  assert(NAME_RE.test(s.name) && s.name.length <= 64, `Invalid agentskills.io name: ${s.name}`);
  const skillPath = `skills/${s.name}/SKILL.md`;
  const refPath = `skills/${s.name}/references/chapter.md`;
  assert(exists(skillPath), `Missing ${skillPath}`);
  assert(exists(refPath), `Missing ${refPath}`);

  const raw = read(skillPath);
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert(fmMatch, `${skillPath} missing valid YAML frontmatter`);
  const [, fm, body] = fmMatch;
  assert(fm.includes(`name: ${s.name}\n`), `${skillPath} name must match parent directory`);
  assert(fm.includes('description: "'), `${skillPath} missing description`);
  assert(fm.includes('license: MIT'), `${skillPath} missing license`);
  assert(s.description.length >= 60 && s.description.length <= 1024, `${s.name} description length out of spec`);
  assert(/\bUse (?:when|whenever|for|in|before|to|only)\b/i.test(s.description), `${s.name} description must specify when to trigger`);

  const lineCount = raw.split('\n').length;
  assert(lineCount < 500, `${skillPath} exceeds 500-line progressive-disclosure limit (${lineCount})`);
  assert(raw.length < 20000, `${skillPath} exceeds recommended token budget (${raw.length} chars)`);
  assert(body.includes('- [ ] Step 1:'), `${skillPath} missing checklist workflow`);
  assert(body.includes('## Gotchas'), `${skillPath} missing Gotchas section`);
  assert(body.includes('## Validation loop'), `${skillPath} missing Validation loop`);
  assert(body.includes('(references/chapter.md)'), `${skillPath} missing 1-level-deep reference link`);

  const ref = read(refPath);
  assert(ref.length > 500, `${refPath} reference too short`);

  // Check both EN and PT HTML pages exist and contain inline SVG diagram + alternate markdown link
  for (const prefix of ['', 'pt/']) {
    const html = read(`${prefix}skills/${s.name}.html`);
    assert(html.includes('<figure class="diagrama-svg"><svg '), `${prefix}skills/${s.name}.html missing SVG diagram`);
    assert(html.includes('type="text/markdown"'), `${prefix}skills/${s.name}.html missing markdown alternate link`);
    assert(!html.includes('undefined'), `${prefix}skills/${s.name}.html contains undefined`);
  }
}

// 3. Validate inline SVG diagrams & reference comparison tables in all 7 book readers (EN + PT)
const bookSpecs = [
  ['livros/padroes.html', PADROES.length, 4],
  ['livros/engine.html', ENGINE.length, 9],
  ['livros/ux-ui.html', CAPS_UX.length, 3],
  ['livros/teoria.html', CAPS_TEORIA.length, 3],
  ['livros/narrativa.html', CAPS_NARRATIVA.length, 2],
  ['livros/escrita.html', CAPS_ESCRITA.length, 3],
  ['livros/storytelling.html', CAPS_STORYTELLING.length, 2],
];
for (const prefix of ['', 'pt/']) {
  for (const [page, expSvgs, expTables] of bookSpecs) {
    const html = read(`${prefix}${page}`);
    assert.equal((html.match(/<figure class="diagrama-svg">/g) || []).length, expSvgs, `${prefix}${page} expected ${expSvgs} SVGs`);
    assert.equal((html.match(/<table class="livro-tabela">/g) || []).length, expTables, `${prefix}${page} expected ${expTables} tables`);
  }
}

// 4. Validate manifest.json, llms.txt, llms-full.txt and .md twins across all 7 books
const manifest = JSON.parse(read('skills/manifest.json'));
assert.equal(manifest.count, 61);
assert.equal(manifest.skills.length, 61);

const mdTwins = [
  'llms.txt', 'llms-full.txt', 'skills.md', 'livros.md',
  'livros/padroes.md', 'livros/engine.md', 'livros/ux-ui.md', 'livros/teoria.md',
  'livros/narrativa.md', 'livros/escrita.md', 'livros/storytelling.md',
  'glossario.md', 'orcamento.md', 'search-index.json',
];
for (const f of mdTwins) {
  assert(exists(f) && read(f).length > 200, `Missing or empty ${f}`);
}
const searchIdx = JSON.parse(read('search-index.json'));
assert(searchIdx.length >= 290, `Expected >= 290 entries in search-index.json, got ${searchIdx.length}`);

for (const prefix of ['', 'pt/']) {
  assert(read(`${prefix}orcamento.html`).includes('id="calculadora"'), `${prefix}orcamento.html missing calculator`);
  assert(read(`${prefix}t/culling.html`).includes('class="barra-mestria"'), `${prefix}t/culling.html missing mastery bar`);
  assert(read(`${prefix}skills/data-locality-soa-cache.html`).includes('class="barra-mestria"'), `${prefix}skill missing mastery bar`);
  assert(read(`${prefix}skills/game-ui-diegetic-hud-layout.html`).includes('class="barra-mestria"'), `${prefix}ux skill missing mastery bar`);
  assert(read(`${prefix}index.html`).includes('/paleta.js'), `${prefix}index.html missing paleta.js`);
}

const llms = read('llms.txt');
for (const mdPath of ['/orcamento.md', '/livros/ux-ui.md', '/livros/teoria.md', '/livros/narrativa.md', '/livros/escrita.md', '/livros/storytelling.md']) {
  assert(llms.includes(mdPath), `llms.txt missing ${mdPath}`);
}
for (const s of SKILLS_DADOS) assert(llms.includes(`/skills/${s.name}/SKILL.md`), `llms.txt missing ${s.name}`);
for (const [id] of TECNICAS) {
  assert(exists(`t/${id}.md`) && read(`t/${id}.md`).length > 200, `Missing t/${id}.md`);
  assert(llms.includes(`/t/${id}.md`), `llms.txt missing t/${id}.md`);
}

// 5. The skill from our own project: every published file matches its source, the links inside it work, and the site leads to it
const sitemap = read('sitemap.xml');
assert.equal(SKILLS_PROPRIAS.length, 1);
for (const s of SKILLS_PROPRIAS) {
  const pasta = `skills/${s.name}/`;
  const entrada = manifest.skills.find(x => x.name === s.name);
  assert(entrada && NAME_RE.test(s.name) && !uniqueNames.has(s.name));
  assert(s.description.length >= 60 && s.description.length <= 1024 && /\bUse when\b/.test(s.description), `${s.name} description`);
  assert(read(`${pasta}SKILL.md`).split('\n').length < 500 && read(`${pasta}SKILL.md`).length < 20000, `${s.name} too long`);
  assert.deepEqual(entrada.files.map(u => u.split(pasta)[1]).sort(), [...s.arquivos].sort());
  for (const f of s.arquivos) {
    const texto = read(pasta + f);
    assert.equal(texto, fs.readFileSync(new URL(`../src/skills/${s.name}/${f}`, import.meta.url), 'utf8'), f);
    if (f.endsWith('.md')) for (const [, alvo] of texto.matchAll(/\]\((?!https?:|#)([^)#]+)/g)) {
      assert(exists(new URL(alvo, `file:///${pasta}${f}`).pathname.slice(1)), `${f} links to missing ${alvo}`);
    }
  }
  assert(llms.includes(`/${pasta}SKILL.md`) && llms.includes('/personagem-3d'), 'llms.txt');
  assert(read('llms-full.txt').includes(s.raw.slice(-400).trim()), 'llms-full.txt has the text of the skill');
  assert(searchIdx.some(x => JSON.stringify(x).includes('/personagem-3d')) && searchIdx.some(x => JSON.stringify(x).includes(`/skills/${s.name}`)), 'search index');
  assert(read('personagem-3d.md').length > 5000);
  for (const [prefix, raiz] of [['', ''], ['pt/', '/pt']]) {
    for (const rota of [`skills/${s.name}`, 'personagem-3d']) {
      const html = read(`${prefix}${rota}.html`);
      const semCodigo = html.replace(/<pre[\s\S]*?<\/pre>/g, '');
      assert(html.includes('fluidanimation.dev') && !semCodigo.includes('undefined'), prefix + rota);
      assert(sitemap.includes(`<loc>https://tecnicas-visuais-jogos.vercel.app${raiz}/${rota}</loc>`), `sitemap ${prefix}${rota}`);
    }
    assert(read(`${prefix}skills.html`).includes(`href="${raiz}/personagem-3d"`), 'hub leads to the guide');
    assert(read(`${prefix}index.html`).includes(`href="${raiz}/personagem-3d"`), 'home leads to the guide');
  }
}

console.log(`skills OK: 60 book skills + ${SKILLS_PROPRIAS.length} from our own project, agentskills.io format + 60 references + 75 book SVGs + 26 reference tables + ${searchIdx.length} Cmd+K entries + 7 book .md mirrors + llms.txt + ${TECNICAS.length} technique .md twins verified.`);
