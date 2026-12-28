import { pagina } from '../guia.js';
import { l } from '../textos.js';
import { titulo, rotas } from './rotas.js';
import { arte, simbolos, icon } from '../navegacao.js';
import { bancada } from './ensaios.js';
import { livros, porRota, porLivro, porId, leitura, cap, fontes, nomeLink, partes, sobre, referencia, seguir, indice, capitulosTitulo, nomeLab } from './leitura.js';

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
      <div><h3>${b.autor}</h3>
      <p><a href="${b.ficha}" lang="en">${b.nome} ↗</a></p>
      <p class="mu">${b.edicao}${b.indice?` · <a href="${b.indice}">${indice}</a>`:''}</p></div>
    </div>
    <ol>${porLivro(b.id).map(c=>{
      const p=porId(c.alvo);
      return `<li id="${c.id}" data-chaves="${b.autor} ${b.nome} ${c.numero} ${p.nome}">
        <a href="${url(p)}"><b>${c.numero}</b><span lang="en">${c.nome}</span><strong>${c.pergunta}</strong></a>
        ${p.ligacoes.filter(k=>k.endsWith('#ensaio')).map(k=>`<a class="experimentar" href="/${k}">${icon('lab')}${nomeLink(k)}</a>`).join('')}</li>`;
    }).join('')}</ol>
  </section>`;
}
// A point mass at 6 m/s upwards and 3 m/s horizontally under gravity of 10 m/s².
function saltos(){
  function curva(t){
    const h=6*t-5*t*t;
    const v=(6-10*t)/2;
    const d=(v+Math.sqrt(v*v+20*h))/10;
    const x=16+180*t,y=125-60*h;
    return `M16 125 Q${16+90*t} ${125-180*t} ${x} ${y} Q${x+90*d} ${y-30*v*d} ${x+180*d} 125`;
  }
  return `<figure class="saltos">
    <svg viewBox="0 0 312 148" width="312" height="148" aria-hidden="true">
      <path d="M16 125H296" stroke="#65867d" stroke-width="2"/>
      <path d="${curva(.24)}" fill="none" stroke="#70efbb" stroke-width="3"/>
      <path d="${curva(.06)}" fill="none" stroke="#ffc172" stroke-dasharray="6 3" stroke-width="3"/>
      <text x="165" y="38" fill="#70efbb">240 ms</text>
      <text x="39" y="68" fill="#ffc172">60 ms</text>
    </svg>
    <figcaption>${l('The longer press carries the ball farther. It starts at 6 m/s up and 3 m/s across. Gravity is 10 m/s². Releasing the button halves the remaining upward speed.',
      'Com o toque mais longo, a esfera vai mais longe. Ela parte a 6 m/s para cima e 3 m/s na horizontal. A gravidade é de 10 m/s². Soltar o botão reduz pela metade a velocidade de subida que resta.')}</figcaption>
  </figure>`;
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
    ${p.id==='salto'?saltos():''}
    ${partes.map(([chave,rotulo])=>`<div class="trecho"><h3>${rotulo}</h3><p data-parte="${chave}">${p[chave]}</p></div>`).join('\n    ')}
    ${outras?`<aside aria-label="${referencia}">${outras}</aside>`:''}
    <div class="recursos">${p.ligacoes.map(k=>`<a href="/${k}">${nomeLink(k)} ↗</a>`).join('')}</div>
    <p class="proxima">${seguir} → <a href="${url(proxima)}">${proxima.nome}</a></p>
  </article>`;
}
export function guias(estilo){
  const paginas={design:pagina('design','Game Design',estilo,inicio(),'design/indice')};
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
