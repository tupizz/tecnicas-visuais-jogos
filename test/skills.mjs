// Strict validator for all 44 agentskills.io skills (36 chapter + 8 deep-dive), references/chapter.md,
// 46 inline SVG diagrams, 13 reference tables, manifest.json, llms.txt, llms-full.txt and .md twins.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SKILLS_DADOS } from '../src/skills-dados.js';
import { PADROES } from '../src/en/livros-padroes.js';
import { ENGINE } from '../src/en/livros-engine.js';
import { TECNICAS } from '../src/en/content.js';

const pub = new URL('../public/', import.meta.url);
const read = rel => fs.readFileSync(new URL(rel, pub), 'utf8');
const exists = rel => fs.existsSync(new URL(rel, pub));

// 1. 1-to-1 coverage of all 20 GPP + 16 GEA chapters + 8 GEA deep-dive specialty skills = 44 skills
assert.equal(SKILLS_DADOS.length, 44, 'Expected 44 skills (20 GPP + 16 GEA + 8 deep-dive)');
const gppSkills = SKILLS_DADOS.filter(s => s.book === 'padroes' && !s.specialty);
const geaSkills = SKILLS_DADOS.filter(s => s.book === 'engine' && !s.specialty);
const specSkills = SKILLS_DADOS.filter(s => s.specialty);
assert.equal(gppSkills.length, PADROES.length);
assert.equal(geaSkills.length, ENGINE.length);
assert.equal(specSkills.length, 8);
assert.deepEqual(new Set(gppSkills.map(s => s.chapterId)), new Set(PADROES.map(p => p.id)));
assert.deepEqual(new Set(geaSkills.map(s => s.chapterId)), new Set(ENGINE.map(e => e.id)));

// 2. Validate every SKILL.md against https://agentskills.io/specification & best-practices
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
for (const s of SKILLS_DADOS) {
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

// 3. Validate inline SVG diagrams & reference comparison tables in both book readers (EN + PT)
for (const prefix of ['', 'pt/']) {
  const gppHtml = read(`${prefix}livros/padroes.html`);
  const geaHtml = read(`${prefix}livros/engine.html`);
  assert.equal((gppHtml.match(/<figure class="diagrama-svg">/g) || []).length, 20, `${prefix}livros/padroes.html expected 20 SVGs`);
  assert.equal((geaHtml.match(/<figure class="diagrama-svg">/g) || []).length, 16, `${prefix}livros/engine.html expected 16 SVGs`);
  assert.equal((gppHtml.match(/<table class="livro-tabela">/g) || []).length, 4, `${prefix}livros/padroes.html expected 4 tables`);
  assert.equal((geaHtml.match(/<table class="livro-tabela">/g) || []).length, 9, `${prefix}livros/engine.html expected 9 tables`);
}

// 4. Validate manifest.json, llms.txt, llms-full.txt and .md twins
const manifest = JSON.parse(read('skills/manifest.json'));
assert.equal(manifest.count, 44);
assert.equal(manifest.skills.length, 44);

for (const f of ['llms.txt', 'llms-full.txt', 'skills.md', 'livros.md', 'livros/padroes.md', 'livros/engine.md', 'glossario.md', 'orcamento.md', 'search-index.json']) {
  assert(exists(f) && read(f).length > 200, `Missing or empty ${f}`);
}
const searchIdx = JSON.parse(read('search-index.json'));
assert(searchIdx.length >= 200, `Expected >= 200 entries in search-index.json, got ${searchIdx.length}`);
for (const prefix of ['', 'pt/']) {
  assert(read(`${prefix}orcamento.html`).includes('id="calculadora"'), `${prefix}orcamento.html missing calculator`);
  assert(read(`${prefix}t/culling.html`).includes('class="barra-mestria"'), `${prefix}t/culling.html missing mastery bar`);
  assert(read(`${prefix}skills/data-locality-soa-cache.html`).includes('class="barra-mestria"'), `${prefix}skill missing mastery bar`);
  assert(read(`${prefix}index.html`).includes('/paleta.js'), `${prefix}index.html missing paleta.js`);
}
const llms = read('llms.txt');
assert(llms.includes('/orcamento.md'), 'llms.txt missing /orcamento.md');
for (const s of SKILLS_DADOS) assert(llms.includes(`/skills/${s.name}/SKILL.md`), `llms.txt missing ${s.name}`);
for (const [id] of TECNICAS) {
  assert(exists(`t/${id}.md`) && read(`t/${id}.md`).length > 200, `Missing t/${id}.md`);
  assert(llms.includes(`/t/${id}.md`), `llms.txt missing t/${id}.md`);
}

console.log(`skills OK: 44 agentskills.io SKILL.md + 44 references + 46 SVG diagrams + 13 reference tables + ${searchIdx.length} Cmd+K entries + /orcamento + llms.txt + ${TECNICAS.length} technique .md twins verified.`);
