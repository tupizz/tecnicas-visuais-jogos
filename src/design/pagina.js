import {experiencia} from './experiencias.js';
import {pagina} from '../guia.js';
import {l} from '../textos.js';
import {cap,nomeLink,fontes} from './leitura.js';
import {nomeEstudo,rotulos as r} from './capitulos.js';
import {GF_VIDEO_COMPLETO,GF_VIDEOS,gfWatchUrl} from './swink-videos.js';

const trecho=(e,k)=>`<h2>${r[k]}</h2><p data-leitura="${k}">${e[k]}</p>`;
const tabela=([head,...linhas])=>`<table>
  <thead><tr>${head.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead>
  <tbody>${linhas.map(([k,...vs])=>`<tr><th scope="row">${k}</th>${vs.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
</table>`;
const escapar=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const escAttr=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const videoEstudo=e=>{
  const v=GF_VIDEOS[e.id];
  if(!v)return '';
  const watch=gfWatchUrl(e.id);
  const label=l(
    `Play animated chapter ${e.numero}: ${e.nome} (${v.dur}, Portuguese narration)`,
    `Assistir aula animada do Cap. ${e.numero}: ${e.titulo} (${v.dur})`
  );
  return `<figure class="cap-video">
      <div class="cap-video-bar">
        <span class="cap-video-tag"><span class="cap-vid-dot" aria-hidden="true"></span>${l('Animated chapter video (pt-BR)','Aula animada do capítulo')}</span>
        <span class="cap-video-meta">${v.ts}–${v.endTs} · ${v.dur} · <a href="${watch}" target="_blank" rel="noopener">YouTube ↗</a></span>
      </div>
      <button class="cap-vid-btn" type="button" data-yt-id="${GF_VIDEO_COMPLETO.youtubeId}" data-yt-start="${v.start}" data-yt-end="${v.end}" aria-label="${escAttr(label)}">
        <img src="${v.poster}" width="800" height="450" loading="lazy" alt="${escAttr(label)}">
        <span class="cap-vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg><span>${l('Watch chapter','Assistir capítulo')} · ${v.dur}</span></span>
      </button>
    </figure>`;
};
export function paginaEstudo(e,estilo,figura){
  const {livro}=e;
  const [nome,url,nota]=fontes[e.fonte];
  const corpo=`<div class="leitura ${livro.id}">
    <article>
      <a class="obra" href="/design#${e.id}">${livro.autor} · ${l('Chapter','Capítulo')} ${e.numero} · <span lang="en">${e.nome}</span></a>
      ${trecho(e,'ideia')}
      <p class="aplicacao">${e.aplicacao}</p>
      ${videoEstudo(e)}
      <h2 class="demo-title">${l('Try the guide’s simulation','Experimente a simulação do guia')}</h2>
      ${experiencia(e.id,true)}
      ${trecho(e,'exemplo')}
      ${figura}
      ${e.tabela?tabela(e.tabela):''}
      ${e.codigo?`<pre><code>${escapar(e.codigo)}</code></pre>`:''}
      ${trecho(e,'escolha')}
      ${trecho(e,'teste')}
    </article>
    <aside>
      <section><h2>${r.pratica}</h2>
        ${e.praticas.map(p=>`<a href="/design/${p.rota}#${p.id}">${p.nome} →</a>`).join('')}
        ${e.recursos.map(k=>`<a href="/${k}">${nomeLink(k)} ↗</a>`).join('')}
      </section>
      <section><h2>${r.outro}</h2>
        ${e.pontes.map(({outro,frase})=>`<a class="ponte" href="/design/${outro.id}">${nomeEstudo(outro)} →</a><p>${frase}</p>`).join('')}
      </section>
      <section><h2>${r.fonte}</h2><a href="${url}">${nome} ↗</a><p>${nota}</p></section>
    </aside>
  </div>
  <footer class="recursos"><a href="/design#${e.id}">← ${r.indice} · ${cap(e)}</a>
    <a href="${livro.ficha}" lang="en">${livro.nome} ↗</a></footer>`;
  return pagina('design/'+e.id,e.titulo,estilo,corpo.replace(/ +$/gm,''));
}
