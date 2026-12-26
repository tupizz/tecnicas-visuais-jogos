// Execute após o build. Confere endereços antigos, relações nos dois sentidos e conteúdo publicado.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TECNICAS, ids } from '../src/content.js';
import { cenas, reelURL } from '../src/cenas.js';
import { oficina } from '../src/oficina.js';
import { fontes } from '../src/fontes.js';

const page = path => fs.readFileSync(new URL('../public/'+path+'.html', import.meta.url),'utf8');
const home = page('index');
const originais = 'ruido erosao wfc splat triplanar instancia lod clipmap culling impostor interior normal parallax decal pbr sss toon ibl gi ao sombra fresnel reflexo causticas neblina raios rayleigh particulas bloom aces aa quaternion'.split(' ');
assert.deepEqual(TECNICAS.slice(0,32).map(t=>t[0]), originais);
assert.equal(Object.keys(ids).length, TECNICAS.length);
assert.deepEqual(cenas.map(c=>c.etapas.length), [3,17,15,9,11]);
const usados = new Set();
for (const c of cenas) {
  const rota = 'cenas/'+c.id;
  const html = page(rota);
  assert(home.includes('href="/'+rota+'"'));
  assert(html.includes(reelURL(c)) && html.includes('@'+c.autor));
  c.etapas.forEach(([s,nome,,links],i) => {
    const alvo = 'etapa-'+(i+1);
    const bloco = html.split('id="'+alvo+'"')[1]?.split('</li>')[0];
    assert(bloco?.includes(nome), c.id+' '+nome);
    for (const id of links.split(' ')) {
      usados.add(id);
      assert(ids[id] && bloco.includes('href="/t/'+id), id);
      assert(page('t/'+id).includes('href="/'+rota+'#'+alvo+'"'),id+' sem volta');
    }
  });
}
assert.deepEqual(usados,new Set(Object.keys(oficina)));
for (const [id] of TECNICAS) {
  const html = page('t/'+id);
  assert(home.includes('id="t-'+id+'"'));
  assert(html.includes('type="range"') && html.includes('Copiar') && html.includes('Para ver'));
  assert(!html.includes('undefined'));
  if(!oficina[id]) continue;
  const refs = oficina[id].fontes.split(' ').map(k=>fontes[k]);
  assert.deepEqual(new Set(refs.map(r=>r[0])),new Set(['Livro','Documentação','Artigo']),id);
  for (const [,,link] of refs) assert(html.includes(link),id+' sem '+link);
}
console.log(TECNICAS.length+' fichas, '+usados.size+' ligadas às cenas, '+cenas.length+' cenas.');

const arquivos = ['index','glossario','prompts','matsynth',...cenas.map(c=>'cenas/'+c.id),...TECNICAS.map(d=>'t/'+d[0])];
const paginas = new Map(arquivos.map(rota=>[rota,page(rota)]));
for (const [rota,html] of paginas) {
  const ancoras=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ancoras).size,ancoras.length,rota+' com identificador repetido');
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]*)"/g)){
    if(!link.startsWith('/')&&!link.startsWith('#')) continue;
    const [arquivo,id]=link.split('#');
    if(arquivo.endsWith('.jpg')||arquivo.endsWith('.js')||arquivo.endsWith('.css')) {
      assert(fs.statSync(new URL('../public'+arquivo,import.meta.url)).size>0,link);
      continue;
    }
    const alvo=paginas.get(arquivo?arquivo.slice(1)||'index':rota);
    if(id && alvo===paginas.get('prompts')){
      const [assunto,...args]=id.split('&amp;');
      assert(alvo.includes('value="'+assunto+'"'),link);
      for(const [chave,valor] of new URLSearchParams(args.join('&'))){
        assert(['modo','engine','plataforma'].includes(chave)&&alvo.includes('value="'+valor+'"'),link);
      }
      continue;
    }
    if(id?.startsWith('q=')&&alvo===home){assert(decodeURIComponent(id.slice(2)).length>0);continue}
    assert(alvo && (!id||alvo.includes('id="'+id+'"')),rota+' → '+link);
  }
}
assert.equal(new Set(Object.values(fontes).map(v=>v[2])).size,Object.keys(fontes).length);
assert.deepEqual(new Set(Object.values(oficina).flatMap(t=>t.fontes.split(' '))),new Set(Object.keys(fontes)));
