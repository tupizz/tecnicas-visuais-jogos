import { pagina } from '../guia.js';
import { l } from '../textos.js';
import { titulo, rotas } from './rotas.js';
import { bancada } from './ensaios.js';
import { livros, porRota, porLivro, porId, leitura, cap, fontes, nomeLink, partes, sobre, referencia, seguir, indice, capitulosTitulo, nomeLab } from './leitura.js';

const url=p=>'/design/'+p.rota+'#'+p.id;
const simbolos={
  atraso:'M4 24h20m8 0h32M4 37h35m8 0h17M24 18v12m15 1v12',
  controle:'M4 38Q30 -19 54 34M42 37h23M4 38h11M48 30l6 4 1-7',
  impacto:'M6 27h23m-7-7 7 7-7 7M42 8v38m-5-32-6-7m6 33-6 6m19-26 9-9m-9 23 9 9',
  economia:'M5 39h57M5 31l11-7 11 8 11-12 10 4L62 6m-10 0h10v10',
  sorte:'M6 39V8m9 31V14m9 25V20m9 19V24m9 15V28m9 11v-8m9 8v-5',
  teste:'M5 26h14l15-15h23m-6-6 6 6-6 6M19 26l15 15h23m-6-6 6 6-6 6'
};
function inicio(){
  const lista=rotas.map(r=>`<a href="/design/${r.id}">
    <svg width="68" height="52" viewBox="0 0 68 52" aria-hidden="true"><path d="${simbolos[r.id]}" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>
    <strong>${r.nome}</strong><span>${r.resumo}</span><b aria-hidden="true">↗</b></a>`).join('');
  return `<nav class="livros" aria-label="${l('By book','Por livro')}">
    <a href="#capitulos">${capitulosTitulo} ↓</a>
    ${livros.map(b=>`<a href="#${b.id}">${b.autor} · ${b.capitulos.length}</a>`).join('')}
  </nav>
  <nav class="percursos" aria-label="${l('By problem','Por problema')}">${lista}</nav>
  <section id="capitulos">
    <h2>${capitulosTitulo}</h2>
    <p class="mu">${sobre}</p>
    <div class="procurar" hidden>
      <input type="search" maxlength="120" autocomplete="off" aria-label="${capitulosTitulo}" placeholder="${l('Try Swink 13 or landing','Tente Swink 13 ou pouso')}">
      <button type="button">${l('Clear','Limpar')}</button>
    </div>
    <p role="status"></p>
    ${livros.map(sumario).join('')}
  </section>`;
}
function sumario(b){
  return `<section class="livro" id="${b.id}">
    <h3>${b.autor}</h3>
    <p><a href="${b.ficha}" lang="en">${b.nome}</a> · ${b.edicao}${b.indice?` · <a href="${b.indice}">${indice}</a>`:''}</p>
    <ol>${porLivro(b.id).map(c=>{
      const p=porId(c.alvo);
      return `<li id="${c.id}" data-chaves="${b.autor} ${c.numero} ${p.nome}">
        <a href="${url(p)}"><b>${c.numero}</b><span lang="en">${c.nome}</span><strong>${c.pergunta}</strong></a></li>`;
    }).join('')}</ol>
  </section>`;
}
function artigo(p){
  const proxima=porId(p.proxima);
  const origem=leitura(p).map(c=>`<a href="/design#${c.id}">${cap(c)}</a>`).join(' ');
  const outras=p.fontes.map(k=>{
    const [autor,href,frase]=fontes[k];
    return `<p><a href="${href}">${autor} ↗</a> · ${frase}</p>`;
  }).join('');
  return `<article id="${p.id}">
    <h2><a href="#${p.id}">${p.nome}</a></h2>
    <div class="origem">${origem}</div>
    ${partes.map(([chave,rotulo])=>`<div class="trecho"><h3>${rotulo}</h3><p data-parte="${chave}">${p[chave]}</p></div>`).join('\n    ')}
    ${outras?`<aside aria-label="${referencia}">${outras}</aside>`:''}
    <div class="recursos">${p.ligacoes.map(k=>`<a href="/${k}">${nomeLink(k)} ↗</a>`).join('')}</div>
    <p class="proxima">${seguir} → <a href="${url(proxima)}">${proxima.nome}</a></p>
  </article>`;
}
export function guias(estilo){
  const paginas={design:pagina('design',titulo,estilo,inicio(),'design/indice')};
  for(const r of rotas){
    const caminho='design/'+r.id;
    const artigos=porRota(r.id);
    const conteudo=`<p class="resumo">${r.resumo}</p>${bancada(r.lab)}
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
