// Validates all 7 structured books (75 chapters: 20 GPP + 16 GEA + 8 UX/UI + 6 Theory + 9 Narrative + 9 Writing + 7 Storytelling),
// 9 problem tracks, cross-links and 15 custom book prompts in both EN and PT.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  CAPS_ESCRITA, CAPS_NARRATIVA, CAPS_STORYTELLING, CAPS_TEORIA, CAPS_UX,
  ENGINE, PADROES, PARTES_PADROES, ids, l, lang, termos
} from '../src/textos.js';
import { LIVROS_ESTRUTURADOS, TRILHAS } from '../src/livros.js';

const { compor, modos, roteiros, situacoes } = await import(l('../src/en/', '../src/') + 'roteiros.js');
const pasta = l('', 'pt/');
const raiz = l('', '/pt');
const ler = rota => fs.readFileSync(new URL('../public/' + pasta + rota + '.html', import.meta.url), 'utf8');
const termosSet = new Set(termos.map(t => t.id));
const padroesSet = new Set(PADROES.map(p => p.id));
const engineSet = new Set(ENGINE.map(e => e.id));

assert.equal(PADROES.length, 20);
assert.equal(ENGINE.length, 16);
assert.equal(CAPS_UX.length, 8);
assert.equal(CAPS_TEORIA.length, 6);
assert.equal(CAPS_NARRATIVA.length, 9);
assert.equal(CAPS_ESCRITA.length, 9);
assert.equal(CAPS_STORYTELLING.length, 7);
assert.equal(TRILHAS.length, 9);

const hub = ler('livros');
const pgPadroes = ler('livros/padroes');
const pgPrompts = ler('prompts');

for (const html of [hub, pgPadroes]) {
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

let totalEstruturados = 0;
for (const bk of LIVROS_ESTRUTURADOS) {
  const html = ler(bk.rota);
  assert(html.includes(`<html lang="${lang}">`), `${bk.rota} wrong lang`);
  assert(!html.includes('undefined'), `${bk.rota} contains undefined`);
  assert(!html.includes('[object Object]'), `${bk.rota} contains [object Object]`);
  const seen = new Set();
  for (const c of bk.caps) {
    assert(!seen.has(c.id), `duplicate chapter id ${bk.id}:${c.id}`);
    seen.add(c.id);
    assert(bk.partes[c.parte], `${bk.id}:${c.id} invalid part ${c.parte}`);
    assert(html.includes(`id="${c.id}"`), `${bk.rota} missing #${c.id}`);
    assert(hub.includes(`${raiz}/${bk.rota}#${c.id}`), `hub missing ${bk.rota}#${c.id}`);
    assert(c.secoes.length >= 2 && c.decisoes.length >= 1, `${bk.id}:${c.id} missing sections/decisions`);
    for (const f of c.fichas || []) assert(ids[f], `${bk.id}:${c.id} -> ficha ${f}`);
    for (const t of c.termos || []) assert(termosSet.has(t), `${bk.id}:${c.id} -> termo ${t}`);
    for (const p of c.padroes || []) assert(padroesSet.has(p), `${bk.id}:${c.id} -> padrao ${p}`);
    for (const e of c.engine || []) assert(engineSet.has(e), `${bk.id}:${c.id} -> engine ${e}`);
    assert(roteiros[c.prompt] && pgPrompts.includes(`value="${c.prompt}"`), `${bk.id}:${c.id} -> prompt ${c.prompt}`);
    totalEstruturados++;
  }
}

for (const tr of TRILHAS) {
  assert(hub.includes(`id="trilha-${tr.id}"`), tr.id);
  assert(roteiros[tr.prompt], tr.id);
}

const novosPrompts = [
  'data-locality', 'spatial-partition', 'dirty-flag', 'double-buffer', 'event-queue',
  'alocadores', 'texturas-gpu', 'job-system', 'handles', 'desacoplar',
  'ux-hud', 'acessibilidade', 'elegancia-regras', 'dialogo-arvore', 'narrativa-ambiente',
];
for (const id of novosPrompts) {
  assert(situacoes[id] && roteiros[id] && pgPrompts.includes(`value="${id}"`), id);
  for (const modo of Object.keys(modos)) {
    const txt = compor(id, modo, 'three', 'ios', 'City centre');
    assert(txt.includes('City centre') && txt.includes('Three.js') && txt.includes('iPhone') && !txt.includes('undefined'), `${id}/${modo}`);
  }
}

console.log(`${lang}: ${PADROES.length + totalEstruturados} chapters across 7 structured books, ${TRILHAS.length} tracks and ${novosPrompts.length} custom book prompts verified.`);
