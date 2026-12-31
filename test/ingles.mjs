// Execute após o build. Procura português nas páginas em inglês e confere o dicionário dos estudos.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { estudos, frase, leitura, estudo, faltam } from '../src/lab/en.js';
import { ferramentas } from '../src/lab/arte.js';
const publico=new URL('../public/',import.meta.url);
const ler=rota=>fs.readFileSync(new URL(rota,publico),'utf8');
const rotas=[...fs.readdirSync(publico),...['t','cenas','design','livros','livros/engine','skills'].flatMap(p=>fs.readdirSync(new URL(p,publico)).map(f=>p+'/'+f))].filter(f=>f.endsWith('.html'));
// Palavras comuns do português que não existem em inglês. Nomes de pessoas e títulos com acento entram na lista de exceções.
const palavras=/(?<![\p{L}\d.\/_-])(não|você|para|com|uma?|dos?|das?|nos?|nas?|pel[ao]|que|quando|onde|como|ou|seu|sua|isso|mais|menos|cada|sem|luz|sombra|água|cor|cena|jogo|imagem|fonte|abrir|copiar|voltar|buscar|usar|montar|etapas?|técnicas?|termos?|semente|piso|casca|chuva|capim)(?![\p{L}\d.\/_-])/giu;
const aceitas=/Courrèges|Bézier|Moiré|moiré|Ver em português|ver em português|<i>(piso|casca)<\/i>/g;
let trechos=0;
for(const rota of rotas){
  const html=ler(rota).replace(aceitas,'').replace(/<(style|script)[\s\S]*?<\/\1>/g,'').replace(/<pre>[\s\S]*?<\/pre>/g,'')
    // Só a busca lê estes atributos, nas duas línguas.
    .replace(/data-(outro|chaves|busca)="[^"]*"/g,'');
  const textos=[...html.matchAll(/>([^<]+)</g),...html.matchAll(/(?:alt|title|aria-label|placeholder|content|data-nome|data-l)="([^"]*)"/g)].map(m=>m[1].trim()).filter(Boolean);
  for(const t of textos){
    trechos++;
    if(/^(piso|casca)\.preset$/.test(t))continue;
    // "do", "no", "as" e "a" também são palavras inglesas.
    const achadas=[...t.matchAll(palavras)].map(m=>m[0].toLowerCase()).filter(p=>!['do','no','nos','dos','das'].includes(p));
    assert(!achadas.length&&!/[ãõçáéíóúâêô]/i.test(t),rota+': '+achadas+' em "'+t+'"');
  }
}
for(const f of fs.readdirSync(new URL('pt/t/',publico)))assert(ler('pt/t/'+f).includes('<html lang="pt-BR">'),f);

// Desenhe cada estudo em todos os valores do eixo. O canvas falso recolhe o texto que iria à tela.
const escrito=[];
const c=new Proxy({},{get:(o,k)=>k in o?o[k]:k==='createImageData'||k==='getImageData'?(...a)=>({data:new Uint8ClampedArray(a.at(-1)*a.at(-2)*4)}):
  k==='fillText'?t=>escrito.push(String(t)):/Gradient$/.test(String(k))?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>(o[k]=v,true)});
const arte=ferramentas(c,frase);
let lidas=0;
for(const area of ['tempo','imagem','material','mundo','jogo']){
  const modulo=(await import('../src/lab/'+area+'.js'))[area];
  for(const [id,modelo] of Object.entries(modulo)){
    assert(estudos[id],id+' sem inglês');
    const m=estudo(id,modelo);
    const rotulos=[m.dica,m.eixo[0],...(modelo.extra?[m.extra[0]]:[]),...(modelo.modo?[m.modo]:[]),...(modelo.acao?[m.acao]:[]),...(modelo.nomes?m.nomes:[])];
    assert(rotulos.every(t=>typeof t==='string'&&t&&!/[ãõçáéíóúâêô]/i.test(t)),id);
    const pesado=['normal','pbr','aspereza','ibl','lut','fragmentos','mascara','overdraw','gpu','fill-rate','alfa','mipmaps'].includes(id);
    const [,,fim,,min=0,passo=1]=m.eixo;
    const valores=[];for(let v=min;v<=fim;v+=pesado?Math.max(passo,(fim-min)/4):passo)valores.push(v);
    if(!valores.includes(fim))valores.push(fim);
    for(const v of valores)for(const modo of [false,true]){
      const r=leitura(modelo.desenhar(arte,v,modelo.extra?.[1],modo,1));lidas++;
      assert(!r.join(' ').includes('undefined'),id+' '+r);
    }
  }
}
assert.deepEqual([...faltam],[]);
assert(!escrito.some(t=>/[ãõçáéíóúâêô]/i.test(t)),'texto em português no canvas');
assert.deepEqual(leitura(['3.200','cálculos','3.200 pontos × 1 luzes']),['3,200','calculations','3,200 points × 1 light']);
console.log(rotas.length+' páginas, '+trechos+' trechos, '+Object.keys(estudos).length+' estudos e '+lidas+' leituras em inglês.');
