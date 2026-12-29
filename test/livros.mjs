// Validates all 20 GPP chapters, 16 GEA chapters, 6 tracks, cross-links and 10 architecture prompts in both EN and PT.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ENGINE, PADROES, PARTES_ENGINE, PARTES_PADROES, ids, l, lang, termos } from '../src/textos.js';
import { TRILHAS } from '../src/livros.js';

const { compor, modos, roteiros, situacoes } = await import(l('../src/en/', '../src/') + 'roteiros.js');
const pasta = l('', 'pt/');
const raiz = l('', '/pt');
const ler = rota => fs.readFileSync(new URL('../public/' + pasta + rota + '.html', import.meta.url), 'utf8');
const termosSet = new Set(termos.map(t => t.id));
const padroesSet = new Set(PADROES.map(p => p.id));
const engineSet = new Set(ENGINE.map(e => e.id));

assert.equal(PADROES.length, 20);
assert.equal(ENGINE.length, 16);
assert.equal(padroesSet.size, 20);
assert.equal(engineSet.size, 16);

const hub = ler('livros');
const pgPadroes = ler('livros/padroes');
const pgEngine = ler('livros/engine');
const pgPrompts = ler('prompts');

for (const html of [hub, pgPadroes, pgEngine]) {
  assert(html.includes(`<html lang="${lang}">`), 'wrong lang');
  assert(!html.includes('undefined'), 'undefined found');
  assert(!html.includes('[object Object]'), '[object Object] found');
}

for (const p of PADROES) {
  assert(PARTES_PADROES[p.parte], p.id);
  assert(pgPadroes.includes(`id="${p.id}"`), p.id);
  assert(hub.includes(`${raiz}/livros/padroes#${p.id}`), p.id);
  assert(p.comoFunciona.length >= 2 && p.decisoes.length >= 1, p.id);
  for (const f of p.fichas) assert(ids[f], `${p.id} -> ${f}`);
  for (const t of p.termos) assert(termosSet.has(t), `${p.id} -> ${t}`);
  for (const e of p.engine) assert(engineSet.has(e), `${p.id} -> ${e}`);
  assert(roteiros[p.prompt] && pgPrompts.includes(`value="${p.prompt}"`), `${p.id} -> ${p.prompt}`);
}

for (const c of ENGINE) {
  assert(PARTES_ENGINE[c.parte], c.id);
  assert(pgEngine.includes(`id="${c.id}"`), c.id);
  assert(hub.includes(`${raiz}/livros/engine#${c.id}`), c.id);
  assert(c.secoes.length >= 2 && c.decisoes.length >= 1, c.id);
  for (const f of c.fichas) assert(ids[f], `${c.id} -> ${f}`);
  for (const t of c.termos) assert(termosSet.has(t), `${c.id} -> ${t}`);
  for (const p of c.padroes) assert(padroesSet.has(p), `${c.id} -> ${p}`);
  assert(roteiros[c.prompt] && pgPrompts.includes(`value="${c.prompt}"`), `${c.id} -> ${c.prompt}`);
}

for (const tr of TRILHAS) {
  assert(hub.includes(`id="trilha-${tr.id}"`), tr.id);
  assert(roteiros[tr.prompt], tr.id);
}

const novosPrompts = ['data-locality', 'spatial-partition', 'dirty-flag', 'double-buffer', 'event-queue', 'alocadores', 'texturas-gpu', 'job-system', 'handles', 'desacoplar'];
for (const id of novosPrompts) {
  assert(situacoes[id] && roteiros[id] && pgPrompts.includes(`value="${id}"`), id);
  for (const modo of Object.keys(modos)) {
    const txt = compor(id, modo, 'three', 'ios', 'City centre');
    assert(txt.includes('City centre') && txt.includes('Three.js') && txt.includes('iPhone') && !txt.includes('undefined'), `${id}/${modo}`);
  }
}

console.log(`${lang}: ${PADROES.length} GPP chapters, ${ENGINE.length} GEA chapters, ${TRILHAS.length} tracks and ${novosPrompts.length} prompts verified.`);
