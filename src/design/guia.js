import {praticaInterativa,play} from './experiencias.js';
import { pagina } from '../guia.js';
import { l } from '../textos.js';
import { titulo, rotas } from './rotas.js';
import { arte, simbolos, icon } from '../navegacao.js';
import { bancada } from './ensaios.js';
import { estudos, estudo, rotulos, laboratorios } from './capitulos.js';
import { paginaEstudo } from './pagina.js';
import { trajetorias, legendaSalto } from './figura.js';
import { livros, porRota, porLivro, porId, leitura, cap, fontes, nomeLink, partes, sobre, referencia, seguir, indice, capitulosTitulo, nomeLab } from './leitura.js';
import { GF_VIDEO_COMPLETO } from './swink-videos.js';

const videoLivroSwink=()=>{
  const label=l(
    `Play full animated book: ${GF_VIDEO_COMPLETO.tituloEn} (${GF_VIDEO_COMPLETO.duracao})`,
    `Assistir livro completo animado: ${GF_VIDEO_COMPLETO.tituloPt} (${GF_VIDEO_COMPLETO.duracao})`
  );
  return `<details class="livro-video-completo">
      <summary><span class="cap-vid-dot" aria-hidden="true"></span><strong>${l('Full animated book video (all 19 chapters · pt-BR)','Vídeo completo do livro (todos os 19 capítulos animados)')}</strong> <span class="mu">${GF_VIDEO_COMPLETO.duracao} · YouTube</span></summary>
      <figure class="cap-video cap-video-full">
        <div class="cap-video-bar">
          <span class="cap-video-tag">${l(GF_VIDEO_COMPLETO.tituloEn,GF_VIDEO_COMPLETO.tituloPt)}</span>
          <span class="cap-video-meta">${GF_VIDEO_COMPLETO.duracao} · <a href="${GF_VIDEO_COMPLETO.url}" target="_blank" rel="noopener">YouTube ↗</a></span>
        </div>
        <button class="cap-vid-btn" type="button" data-yt-id="${GF_VIDEO_COMPLETO.youtubeId}" aria-label="${label}">
          <img src="${GF_VIDEO_COMPLETO.poster}" width="960" height="540" loading="lazy" alt="${label}">
          <span class="cap-vid-play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Watch full book','Assistir livro completo')} · ${GF_VIDEO_COMPLETO.duracao}</span></span>
        </button>
      </figure>
    </details>`;
};

const url=p=>'/design/'+p.rota+'#'+p.id;
function inicio(){
  const lista=rotas.map(r=>`<a href="/design/${r.id}">
    ${arte(r.id)}<span><strong>${r.nome}</strong>${r.resumo}</span>${icon('next')}</a>`).join('');
  return `${simbolos}
  <nav class="percursos dupla" aria-label="${l('By problem','Por problema')}">${lista}</nav>
  <nav class="livros" aria-label="${l('By book','Por livro')}">
    <a href="#capitulos">${capitulosTitulo} ↓</a>
    ${livros.map(b=>`<a href="#${b.id}">${b.autor} · ${b.capitulos.length}</a>`).join('')}
  </nav>
  <section id="capitulos">
    <h2>${l('Books','Livros')}</h2>
    <div class="procurar" hidden>
      <input type="search" maxlength="120" autocomplete="off" aria-label="${capitulosTitulo}" placeholder="${l('Try Swink 13 or landing','Tente Swink 13 ou pouso')}">
      <button type="button">${l('Clear','Limpar')}</button>
    </div>
    <p role="status"></p>
    ${livros.map(sumario).join('')}
    <p class="mu">${sobre}</p>
  </section>`;
}
function sumario(b){
  return `<section class="livro" id="${b.id}">
    <div class="volume">
      <div aria-hidden="true" class="capa">${icon('books')}<b>${b.nome.split(':')[0]}</b></div>
      <div><h3>${b.autor}</h3><p>${b.resumo}</p>
      <p><a href="${b.ficha}" lang="en">${b.nome} ↗</a></p>
      <p class="mu">${b.edicao}${b.indice?` · <a href="${b.indice}">${indice}</a>`:''}</p></div>
    </div>
    ${b.id==='swink'?videoLivroSwink():''}
    <ol>${porLivro(b.id).map(c=>{
      const p=porId(c.alvo);
      const e=estudo(c);
      return `<li id="${c.id}" data-chaves="${b.autor} ${b.nome} ${c.numero} ${p.nome} ${e.termos} ${e.titulo}">
        <a href="${url(p)}"><b>${c.numero}</b><span lang="en">${c.nome}</span><strong>${c.pergunta}</strong></a>
        <a class="ler" href="/design/${c.id}">${rotulos.abrir} ${cap(c)} →</a>
        <a class="experimentar" href="/design/${c.id}#jogar">${icon('lab')}${play}</a>
        ${e.recursos.filter(k=>k.endsWith('#ensaio')).map(k=>`<a class="experimentar" href="/${k}">${icon('lab')}${nomeLink(k)}</a>`).join('')}</li>`;
    }).join('')}</ol>
  </section>`;
}
const saltos=()=>`<figure class="saltos">${trajetorias()}<figcaption>${legendaSalto}</figcaption></figure>`;
function artigo(p){
  const proxima=porId(p.proxima);
  const origem=leitura(p).map(c=>`<a href="/design/${c.id}">${rotulos.abrir} ${cap(c)} →</a>`).join(' ');
  const indices=leitura(p).map(c=>`<a href="/design#${c.id}">${rotulos.indice} · ${cap(c)}</a>`).join(' ');
  const outras=p.fontes.map(k=>{
    const [autor,href,frase]=fontes[k];
    return `<p><a href="${href}">${autor} ↗</a> · ${frase}</p>`;
  }).join('');
  return `<article id="${p.id}">
    <h2><a href="#${p.id}">${p.nome}</a></h2>
    ${praticaInterativa(p,`<div class="origem">${origem}</div>
    ${p.id==='salto'?saltos():''}
    ${partes.map(([chave,rotulo])=>`<div class="trecho"><h3>${rotulo}</h3><p data-parte="${chave}">${p[chave]}</p></div>`).join('\n    ')}
    ${outras?`<aside aria-label="${referencia}">${outras}</aside>`:''}
    `)}
    <div class="recursos">${p.ligacoes.map(k=>`<a href="/${k}">${nomeLink(k)} ↗</a>`).join('')}</div>
    <p class="proxima">${seguir} → <a href="${url(proxima)}">${proxima.nome}</a></p>
    <div class="origem">${indices}</div>
  </article>`;
}
export function guias(estilo){
  const paginas={design:pagina('design','Game Design',estilo,inicio(),'design/indice')};
  for(const e of estudos)paginas['design/'+e.id]=paginaEstudo(e,estilo,e.id==='swink-13'?saltos():'');
  for(const r of rotas){
    const caminho='design/'+r.id;
    const artigos=porRota(r.id);
    const leituras=r.lab?`<div class="origem leituras-lab">${laboratorios[r.id].map(id=>
      `<a href="/design/${id}">${rotulos.abrir} ${cap(estudo({id}))} →</a>`).join(' ')}</div>`:'';
    const conteudo=`<p class="resumo">${r.resumo}</p>${bancada(r.lab)}${leituras}
      <div class="caderno">
        <nav aria-label="${l('On this page','Nesta página')}">
          ${r.lab?`<a href="#ensaio">↑ ${nomeLab[r.lab]}</a>`:''}
          ${artigos.map(p=>`<a href="#${p.id}">${p.nome}</a>`).join('')}
          <a href="/design#capitulos">${capitulosTitulo} ↗</a>
        </nav>
        <div>${artigos.map(artigo).join('\n')}</div>
      </div>
      <footer><a href="/design">← ${titulo}</a></footer>`;
    paginas[caminho]=pagina(caminho,r.nome,estilo,conteudo,r.lab?'design/simulador':null).replace(/ +$/gm,'');
  }
  return paginas;
}
