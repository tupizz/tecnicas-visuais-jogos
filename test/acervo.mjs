// Execute após o build. Confere endereços antigos, relações nos dois sentidos e conteúdo publicado.
import assert from 'node:assert/strict';
import fs from 'node:fs';
// IDIOMA=pt confere as páginas em português. Sem a variável, confere as páginas em inglês.
import { l, lang, TECNICAS, ids, cenas, reelURL, oficina, fontes } from '../src/textos.js';
import { SKILLS_DADOS } from '../src/skills-dados.js';
const raiz = l('','/pt');

const page = path => fs.readFileSync(new URL('../public/'+l('','pt/')+path+'.html', import.meta.url),'utf8');
const home = page('index');
const originais = 'ruido erosao wfc splat triplanar instancia lod clipmap culling impostor interior normal parallax decal pbr sss toon ibl gi ao sombra fresnel reflexo causticas neblina raios rayleigh particulas bloom aces aa quaternion'.split(' ');
assert.deepEqual(TECNICAS.slice(0,32).map(t=>t[0]), originais);
assert.equal(Object.keys(ids).length, TECNICAS.length);
assert.deepEqual(cenas.map(c=>c.etapas.length), [3,17,15,9,11]);
const usados = new Set();
for (const c of cenas) {
  const rota = 'cenas/'+c.id;
  const html = page(rota);
  assert(home.includes('href="'+raiz+'/'+rota+'"'));
  assert(html.includes(reelURL(c)) && html.includes('@'+c.autor));
  c.etapas.forEach(([s,nome,,links],i) => {
    const alvo = 'etapa-'+(i+1);
    const bloco = html.split('id="'+alvo+'"')[1]?.split('</li>')[0];
    assert(bloco?.includes(nome), c.id+' '+nome);
    for (const id of links.split(' ')) {
      usados.add(id);
      assert(ids[id] && bloco.includes('href="'+raiz+'/t/'+id), id);
      assert(page('t/'+id).includes('href="'+raiz+'/'+rota+'#'+alvo+'"'),id+' sem volta');
    }
  });
}
assert.deepEqual(usados,new Set(Object.keys(oficina)));
for (const [id] of TECNICAS) {
  const html = page('t/'+id);
  assert(home.includes('id="t-'+id+'"'));
  assert(html.includes('type="range"') && html.includes(l('Copy','Copiar')) && html.includes(l('To watch','Para ver')));
  assert(!html.includes('undefined'));
  if(!oficina[id]) continue;
  const refs = oficina[id].fontes.split(' ').map(k=>fontes[k]);
  assert.deepEqual(new Set(refs.map(r=>r[0])),new Set(l(['Book','Documentation','Article'],['Livro','Documentação','Artigo'])),id);
  for (const [,,link] of refs) assert(html.includes(link),id+' sem '+link);
}
console.log(TECNICAS.length+' fichas, '+usados.size+' ligadas às cenas, '+cenas.length+' cenas.');

const capitulos=['sellers','swink'].flatMap((id,i)=>Array.from({length:i?19:12},(_,n)=>'design/'+id+'-'+(n+1)));
const arquivos = ['index','design',...capitulos,...['atraso','controle','impacto','economia','sorte','teste'].map(id=>'design/'+id),'glossario','prompts','matsynth','livros','livros/padroes','livros/engine','livros/engine/motor-renderizacao','livros/ux-ui','livros/teoria','livros/narrativa','livros/escrita','livros/storytelling','skills',...SKILLS_DADOS.map(s=>'skills/'+s.name),'orcamento',...cenas.map(c=>'cenas/'+c.id),...TECNICAS.map(d=>'t/'+d[0])];
const paginas = new Map(arquivos.map(rota=>[rota,page(rota)]));
for (const [rota,html] of paginas) {
  assert(html.includes('<html lang="'+lang+'">'),rota);
  // A outra língua fica no mesmo endereço, com ou sem /pt.
  const outra=l('/pt','')+(rota==='index'?'/':'/'+rota);
  assert(html.includes('href="'+outra+'" hreflang="'+l('pt-BR','en')+'"'),rota+' sem '+outra);
  const ancoras=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ancoras).size,ancoras.length,rota+' com identificador repetido');
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]*)"/g)){
    if(!link.startsWith('/')&&!link.startsWith('#')) continue;
    if(link===outra)continue;
    let [arquivo,id]=link.split('#');
    if(arquivo.endsWith('.webp')||arquivo.endsWith('.jpg')||arquivo.endsWith('.png')||arquivo.endsWith('.mp4')||arquivo.endsWith('.js')||arquivo.endsWith('.css')||arquivo.endsWith('.md')||arquivo.endsWith('.txt')||arquivo.endsWith('.json')) {
      assert(fs.statSync(new URL('../public'+arquivo,import.meta.url)).size>0,link);
      continue;
    }
    if(raiz&&arquivo){assert(arquivo.startsWith('/pt/'),rota+' sai do português em '+link);arquivo=arquivo.slice(3)}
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
    if(id?.startsWith('livro=')&&alvo===paginas.get('skills')){assert(alvo.includes('value="'+id.slice(6)+'"'),link);continue}
    assert(alvo && (!id||alvo.includes('id="'+id+'"')),rota+' → '+link);
  }
}
assert.equal(new Set(Object.values(fontes).map(v=>v[2])).size,Object.keys(fontes).length);
assert.deepEqual(new Set(Object.values(oficina).flatMap(t=>t.fontes.split(' '))),new Set(Object.keys(fontes)));
