import {experiencia} from './experiencias.js';
import {pagina} from '../guia.js';
import {l} from '../textos.js';
import {cap,nomeLink,fontes} from './leitura.js';
import {nomeEstudo,rotulos as r} from './capitulos.js';

const trecho=(e,k)=>`<h2>${r[k]}</h2><p data-leitura="${k}">${e[k]}</p>`;
const tabela=([head,...linhas])=>`<table>
  <thead><tr>${head.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead>
  <tbody>${linhas.map(([k,...vs])=>`<tr><th scope="row">${k}</th>${vs.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
</table>`;
const escapar=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
export function paginaEstudo(e,estilo,figura){
  const {livro}=e;
  const [nome,url,nota]=fontes[e.fonte];
  const corpo=`<div class="leitura ${livro.id}">
    <article>
      <a class="obra" href="/design#${e.id}">${livro.autor} · ${l('Chapter','Capítulo')} ${e.numero} · <span lang="en">${e.nome}</span></a>
      ${trecho(e,'ideia')}
      <p class="aplicacao">${e.aplicacao}</p>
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
