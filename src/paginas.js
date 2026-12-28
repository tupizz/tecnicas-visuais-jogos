import { marca } from './navegacao.js';
import { cabecalho, voltar } from './guia.js';
import {
  l, lang, cenas, tempo, reelURL, ocorrencias, ids, fontes, extras, rotulos, animados, oficina
} from './textos.js';

const url='https://tecnicas-visuais-jogos.vercel.app';
const externo='target="_blank" rel="noopener"';
const etiquetas=id=>rotulos[id]||[l('without','sem'),l('with','com')];

export function miniatura(id,nome,compacta=false) {
  const [a,b]=etiquetas(id);
  return `<img src="${compacta?`/thumb/${id}.webp`:`/img/${id}.jpg`}" width="960" height="400" loading="lazy" alt="${nome}, ${a} ${l('on the left and','à esquerda e')} ${b} ${l('on the right','à direita')}"><span class="a">${a}</span><span class="b">${b}</span>`;
}

export function prancha(id,nome) {
  const [a,b]=etiquetas(id);
  const acao=(x,t)=>`<button type="button" data-corte="${x}">${t}</button>`;
  return `<div class="prancha" data-id="${id}">
  <div class="cmp">
  <img src="/img/${id}-com.jpg" width="960" height="800" alt="${nome}, ${b}">
  <img class="sem" src="/img/${id}-sem.jpg" width="960" height="800" alt="${nome}, ${a}">
  <input type="range" min="0" max="100" value="${id==='flare'?0:32}" step="0.5" aria-label="${l('Compare','Comparar')} ${nome}"><i></i>
  <span class="l">${a}</span><span class="r">${b}</span></div>
  <div class="controle">${acao(100,a)}${acao(50,l('Split','Dividir'))}${acao(0,b)}${animados.includes(id)?`<button type="button" class="tocar">${l('Animate','Animar')}</button>`:''}</div></div>`;
}

export function outras(id) {
  return (oficina[id]?.extras||[]).map(k=>
    `<section id="${k}"><h2>${extras[k]}</h2>${prancha(k,extras[k])}</section>`).join('');
}

const vizinhos={
  pcss:'sombra',sombra:'pcss',gtao:'ao',ao:'gtao',colonizacao:'fractal instancia',fractal:'colonizacao',
  raiz:'variacao vento',vento:'raiz variacao',variacao:'instancia dispersao',dispersao:'instancia variacao',instancia:'dispersao variacao',
  vidro:'fresnel refracao',fresnel:'vidro',sss:'recorte emissao',recorte:'sss',desgaste:'veios pbr',
  normal:'deslocamento parallax',parallax:'deslocamento normal',deslocamento:'normal parallax',
  cor:'aces grao',aces:'cor',foco:'blur',blur:'foco',bruma:'neblina rayleigh',rayleigh:'bruma',
  neblina:'bruma raios',raios:'neblina particulas',particulas:'raios',carpas:'causticas refracao',causticas:'carpas refracao',
  fluxo:'reflexo refracao',reflexo:'fluxo refracao',refracao:'reflexo fluxo',emissao:'bloom bioluz',bioluz:'emissao fluxo',
  bloom:'halation flare emissao',halation:'bloom flare',flare:'bloom halation',
};

export function aprofundar(id) {
  const info=oficina[id];
  if(!info)return '';
  const tambem=vizinhos[id]?.split(' ').map(k=>`<a href="/t/${k}">${ids[k][2]}</a>`).join(' · ');
  return `<h2>${l('How to apply it','Como aplicar')}</h2><p>${info.pratica}</p>
${tambem?`<p>${l('Compare with','Compare com')} ${tambem}.</p>`:''}
    <h2>${l('Where it appears','Onde aparece')}</h2>${ocorrencias(id).map(({cena,etapa,s,titulo})=>
    `<p><a href="/cenas/${cena.id}#etapa-${etapa}">${cena.nome} · ${titulo}</a> <span class="mu">${tempo(s)}</span></p>`).join('')}`;
}

export function leituras(id,leitura) {
  const refs=(oficina[id]?.fontes.split(' ')||[]).map(k=>fontes[k]);
  if(leitura && !refs.some(r=>r[2].replace(/\/$/,'')===leitura[2].replace(/\/$/,''))) {
    refs.push([leitura[1],leitura[0],leitura[2],'']);
  }
  return refs.map(([tipo,nome,link,nota])=>
    `<p class="ref"><span class="mu">${tipo}, ${l('in English','em inglês')}</span><br><a href="${link}" ${externo}>${nome}</a>${nota?'<br>'+nota:''}</p>`).join('');
}

export function videoCena(id) {
  const {cena,s,titulo}=ocorrencias(id)[0];
  return `<a class="filme" href="${reelURL(cena)}" ${externo}>
    <img src="/img/${cena.capa}-com.jpg" alt="" loading="lazy">
    <span>${l('Watch the Reel by','Ver Reel de')} @${cena.autor} ↗</span></a>
    <p class="cap">${cena.nome} · ${titulo} · ${l('around','cerca de')} ${tempo(s)}</p>`;
}

export function busca(id) {
  return ocorrencias(id).map(({cena,titulo,etapa})=>
    [cena.nome,cena.autor,cena.engine,titulo,cena.etapas[etapa-1][2]].join(' ')).join(' ');
}

export const galeria = `<nav id="cenas" aria-label="${l('Scenes','Cenas')}">${cenas.map(c=>
  `<a href="/cenas/${c.id}"><img src="/thumb/${c.capa}-com.webp" loading="lazy" alt="" width="960" height="800">
   <strong>${c.nome}</strong><span class="mu">${c.etapas.length} ${l('steps','etapas')}</span></a>`).join('')}</nav>`;

function etapaCena([s,titulo,texto,links,exemplo],i) {
  const tecnicas=links.split(' ');
  const principal=exemplo ? tecnicas.find(k=>oficina[k].extras.includes(exemplo)) : tecnicas[0];
  if(!principal) throw new Error('Exemplo sem vínculo em '+titulo);
  const imagem=exemplo||principal;
  const alvo=k=>'/t/'+k+(k===principal && exemplo?'#'+exemplo:'');
  return `<li id="etapa-${i+1}">
    <a href="${alvo(principal)}" class="im">${miniatura(imagem,extras[imagem]||ids[principal][2])}</a>
    <div><span class="mu">${l('Step','Etapa')} ${i+1} · ${tempo(s)}</span><h2>${titulo}</h2><p>${texto}</p>
    ${tecnicas.map(k=>`<a class="link" href="${alvo(k)}">${ids[k][2]} ↗</a>`).join('')}</div></li>`;
}

export function paginaCena(c,estilo) {
  const canon=url+'/cenas/'+c.id;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${c.nome} · ${marca}</title>
    <meta name="description" content="${c.intro}"><link rel="canonical" href="${canon}">
    <meta property="og:title" content="${c.nome}"><meta property="og:url" content="${canon}">
    <meta property="og:image" content="${url}/img/${c.capa}-com.jpg">
    <style>${estilo}</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="cena">${cabecalho("/#cenas")}
    <nav class="atalhos">${voltar('/#cenas',l('All scenes','Todas as cenas'))}<a href="/#tecnicas">${l('Find a technique','Buscar técnica')}</a></nav>
    <h1>${c.nome}</h1>
    <p><a href="${reelURL(c)}" ${externo}>${l('Watch the Reel by','Ver Reel de')} @${c.autor} ↗</a> · ${c.etapas.length} ${l('steps','etapas')}${c.engine?' · '+c.engine:''}</p>
    <p>${c.intro}</p><p class="mu">${l('Times are approximate. The illustrations and the implementation suggestions belong to this library.','Os tempos são aproximados. As ilustrações e as sugestões de implementação são da biblioteca.')}</p>
    <ol class="etapas">${c.etapas.map(etapaCena).join('')}</ol>
    <h2>${l('Explore scenes','Explorar cenas')}</h2>${galeria}</main><script src="/comum.js"></script></body></html>`;
}
