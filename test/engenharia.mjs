// Verifica o que chega à pessoa, incluindo a combinação entre dados e texto copiado.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TECNICAS } from '../src/content.js';
import { termos, bibliografia } from '../src/engenharia.js';
import { roteiros, modos, compor } from '../src/roteiros.js';
const ler = rota => fs.readFileSync(new URL('../public/'+rota+'.html',import.meta.url),'utf8');
const glossario=ler('glossario'), editor=ler('prompts');
const textos=new Set();
for(const [id] of TECNICAS){
  const ficha=ler('t/'+id);
  assert(roteiros[id] && editor.includes('value="'+id+'"'),id);
  assert(ficha.includes('href="/prompts#'+id+'"'), id);
  const relacionados=termos.filter(t=>t.fichas.includes(id));
  assert(relacionados.length,id+' sem termo');
  for(const t of relacionados)assert(ficha.includes('href="/glossario#'+t.id+'"'),id+' → '+t.id);
  for(const modo of ['adicionar','corrigir','otimizar']){
    const texto=compor(id,modo,'godot','android','Pátio ao anoitecer');
    assert(texto.includes('Pátio ao anoitecer')&&texto.includes('Godot')&&texto.includes('Android'));
    assert(!texto.includes('undefined')&&!texto.includes('[object')&&!textos.has(texto));
    assert(texto.length>220, id);
    textos.add(texto);
  }
}
assert.equal(textos.size,TECNICAS.length*3);
assert.equal(Object.keys(modos).length,3);
assert.equal(new Set(termos.map(t=>t.id)).size,termos.length);
for(const t of termos){
  const bloco=glossario.split('id="'+t.id+'"')[1]?.split('</details>')[0];
  assert(bloco&&bloco.includes(t.definicao)&&bloco.includes(t.exemplo)&&bloco.includes(t.teste), t.id);
  assert(t.fichas.length>0);
  for(const k of t.fichas)assert(bloco.includes('href="/t/'+k+'"'),t.id+' → '+k);
  assert(bloco.includes(bibliografia[t.fonte][1]),t.id+' sem fonte');
}
for(const id of ['piso','floresta','pulo','tiros']){
  assert(editor.includes('value="'+id+'"')&&roteiros[id],id);
}
console.log(termos.length+' termos, '+textos.size+' pedidos das fichas e '+(Object.keys(roteiros).length-TECNICAS.length)+' situações adicionais.');
