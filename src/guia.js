import {
  l, lang, TECNICAS, ids, CATEGORIAS, SITUACOES, GENEROS, PESOS, areas, termos, bibliografia,
  situacoes, modos, engines, plataformas, outroTermo, PADROES, ENGINE
} from './textos.js';

import { navegacao, icon, marca } from './navegacao.js';
import { relacionadas } from './design/leitura.js';

const opcoes = lista => Object.entries(lista).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
const nome = id => situacoes[id]?.[0] || ids[id][2];
const favoritos = [['vento',l('Windy grass','Vento no capim')],['piso',l('Flickering floor','Piso piscando')],['floresta',l('Stuttering forest','Floresta travando')]];

const guiaMat = `<a class="guia-mat" href="/matsynth"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>Matsynth · ${l('Test materials','Testar materiais')} ↗</a>`;
const termosMat = new Set(['pbr','normal','aspereza','mascara','semente','uv','mipmaps']);
const fichasMat = new Set(['pbr','normal','parallax','deslocamento','veios','ruido','desgaste','splat']);
const ordem = (a,b) => a[2].localeCompare(b[2],lang);
const prompt = (id,txt) => `<a href="/prompts#${id}">${txt}</a>`;
const comparar = id => `<a href="/t/${id}">${nome(id)}</a>`;
export const cabecalho = (ativa='') => `<nav class="principal" aria-label="${l('Main','Principal')}">
  ${navegacao(ativa)}
<a class="idioma" data-idioma="${l('pt','en')}" href="{{outra}}" hreflang="${l('pt-BR','en')}" title="${l('Ver em português','View in English')}" aria-label="${l('PT, ver em português','EN, view in English')}" lang="${l('pt-BR','en')}">${l('PT','EN')}</a>
<button type="button" data-tema aria-label="${l('Use light theme','Ativar tema claro')}" title="${l('Use light theme','Ativar tema claro')}">
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
    <g><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></g>
    <path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>
  </svg></button>
</nav>`;
export const voltar = (destino,rotulo) => `<a class="topo" data-volta href="${destino}">← ${rotulo}</a>`;
const campo = placeholder=>`<div class="pesquisa">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
  <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${placeholder}" placeholder="${placeholder}">
  <kbd aria-hidden="true">/</kbd></div>`;
const limpar = `<button type="button" id="limpar" hidden>${l('Clear search and filters','Limpar busca e filtros')}</button>`;
const problemas = (itens,prefixo) => itens.map(([nome,inicio,fim],i)=>`<option value="${prefixo}${i}" data-ids="${inicio}${prefixo==='g'?' '+fim:''}">${nome}</option>`).join('');
export const descoberta = `<section id="tecnicas" aria-label="${l('Search the library','Busca na biblioteca')}">
  <div class="encontrar">
    ${campo(l('Problem, term, book or chapter','Problema, termo, livro ou capítulo'))}
    <details id="filtros"><summary>${icon('filter')}<span>${l('Filters','Filtros')}</span></summary>
      <div class="menu-filtros">
        <label>${l('Results','Resultados')}<select disabled id="tipo">
          ${opcoes({'':l('Everything','Tudo'),visual:l('Visual techniques','Técnicas visuais'),practice:l('Practices','Práticas'),term:l('Engineering','Engenharia'),lab:l('Lab','Laboratório'),book:l('Books','Livros'),scene:l('Scenes','Cenas')})}
        </select></label>
        <fieldset><legend>${l('Visual techniques','Técnicas visuais')}</legend>
  <select disabled id="objetivo" aria-label="${l('Situation or type of game','Situação ou tipo de jogo')}"><option value="">${l('Situation','Situação')}</option>
  <optgroup label="${l('What happens','O que acontece')}">${problemas(SITUACOES,'s')}</optgroup><optgroup label="${l('Type of game','Tipo de jogo')}">${problemas(GENEROS,'g')}</optgroup></select>
  <select disabled id="area" aria-label="${l('Area','Área')}"><option value="">${l('Area','Área')}</option>${opcoes(CATEGORIAS)}</select>
  <select disabled id="custo" aria-label="${l('Estimated cost on phones','Custo estimado no celular')}"><option value="">${l('Cost','Custo')}</option>${opcoes(PESOS.map(p=>p[0]))}</select>
        </fieldset>
      </div>
    </details>
  </div>
  <div id="ativos"><div></div>${limpar}</div>
</section>`;
export function termosDaFicha(id) {
  const lista=termos.filter(t=>t.fichas.includes(id));
  return `<section class="contexto">${relacionadas('t/'+id)}<h2>${l('Terms for this technique','Termos desta técnica')}</h2>${fichasMat.has(id)?guiaMat:""}
    ${lista.map(t=>`<details><summary>${t.pt} <span>${t.en}</span></summary><p>${t.definicao}</p>
    <a href="/glossario#${t.id}">${l('Example and in-game test','Exemplo e teste no jogo')}</a></details>`).join('')}</section>`;
}
export const acoes = id=>`<nav class="acoes" aria-label="${l('Customize the prompt','Personalizar prompt')}">${Object.entries(modos).map(([modo,n])=>
  `<a href="/prompts#${id}${modo==='adicionar'?'':'&amp;modo='+modo}">${n}</a>`).join('')}</nav>`;

// The prompt editor has one copy per language, each next to its own scripts.
const modulo = nome => (['montar','roteiros'].includes(nome)?l('/','/pt/'):'/')+nome+'.js';
export const pagina = (rota,titulo,estilo,conteudo,script) => {
  const design=rota==='design'||rota.startsWith('design/');
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo} · ${marca}</title>
${script?'<link rel="modulepreload" href="'+modulo(script)+'">':''}
${rota==='prompts'?'<link rel="modulepreload" href="'+modulo('roteiros')+'">':''}
<link rel="canonical" href="https://tecnicas-visuais-jogos.vercel.app/${rota}">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css">${rota==='matsynth'?'<link rel="stylesheet" href="/matsynth.css">':''}${design?'<link rel="stylesheet" href="/design/guia.css">':''}${rota.startsWith('design/')?'<link rel="stylesheet" href="/design/jogar.css">':''}<script src="/tema.js"></script></head><body><main class="${design?'design':rota}">
${cabecalho('/'+rota)}<div class="retorno">${voltar('/',l('Library','Biblioteca'))}${rota.startsWith('design/')?'<a class="topo todos-problemas" href="/design">'+l('All problems','Problemas')+' ↗</a>':''}</div>
<h1>${titulo}</h1>${conteudo}</main>
<script src="/comum.js"></script>${script?'<script type="module" src="'+modulo(script)+'"></script>':''}</body></html>`;
};

function experimento(id,grupo){
  return `<div class="laboratorio" data-estudo="${id}" data-grupo="${grupo}"><noscript>${l('Turn on JavaScript to try it.','Ative o JavaScript para experimentar.')}</noscript></div>`;
}
function livrosDoTermo(id) {
  const ps = PADROES.filter(p => p.termos.includes(id));
  const es = ENGINE.filter(e => e.termos.includes(id));
  if (!ps.length && !es.length) return '';
  const ch = l('Ch.', 'Cap.');
  return `<h3>${l('In the books', 'Nos livros')}</h3><p class="links">${[
    ...ps.map(p => `<a href="/livros/padroes#${p.id}">${p.pt} (GPP ${ch} ${p.num})</a>`),
    ...es.map(e => `<a href="/livros/engine#${e.id}">${e.pt} (GEA ${ch} ${e.num})</a>`),
  ].join(' ')}</p>`;
}
function verbete(t) {
  const [fonte,url]=bibliografia[t.fonte];
  const id=t.pedido||t.fichas[0];
  return `<details id="${t.id}" data-area="${t.area}" data-outro="${outroTermo(t.id).nome}" data-chaves="${t.busca} ${outroTermo(t.id).busca}${termosMat.has(t.id)?' matsynth mat synth':''}">
    <summary><strong>${t.pt}</strong> <span>${t.en}</span></summary>
    <div class="descricao"><span class="tipo">[ ${l('Teaching simulation','Simulação didática')} ]</span>
    ${experimento(t.id,t.area)}
    <div class="conceito"><p>${t.definicao}</p><h3>${l('In the game','No jogo')}</h3><p>${t.exemplo}</p><h3>${l('How to check','Como conferir')}</h3><p>${t.teste}</p>
    ${livrosDoTermo(t.id)}
    <p class="links">${[t.fichas.map(comparar).join(' '),relacionadas('glossario#'+t.id)].filter(Boolean).join(' ')}</p>
    ${termosMat.has(t.id)?guiaMat:''}<p>${prompt(id,l('Build a prompt','Montar prompt')+' · '+nome(id))}</p>
    <div class="referencia"><a href="${url}" target="_blank" rel="noopener">${fonte} ↗</a><span class="mu">${l('In English','Em inglês')}</span><a href="#${t.id}">${l('Link to this term','Link deste termo')}</a></div></div></div></details>`;
}
export const glossario = estilo=>pagina('glossario',l('Game engineering glossary','Glossário de engenharia de jogos'),estilo,`
  <div class="filtros">${campo(l('Acronym, name or symptom','Sigla, nome ou sintoma'))}<select disabled id="area" aria-label="${l('Area','Área')}"><option value="">${l('All areas','Todas as áreas')}</option>${opcoes(areas)}</select></div>
  <div class="resultado"><span id="contador" role="status">${termos.length} ${l('terms','termos')}</span>${limpar}${guiaMat}</div>
  <div class="bancada"><nav class="indice" aria-label="${l('Index of terms','Índice dos termos')}"></nav>
  <div class="verbetes"><div id="correspondencias"></div>${Object.entries({mundo:areas.mundo,...areas}).map(([k,n])=>`<section><h2>${n}</h2>${termos.filter(t=>t.area===k).sort((a,b)=>Number(b.id==='recursao')-Number(a.id==='recursao')).map(verbete).join('')}</section>`).join('')}</div></div>`,'busca');

const lista = (itens)=>itens.map(id=>`<option value="${id}">${nome(id)}</option>`).join('');
const grupo= (label,itens)=>`<optgroup label="${label}">${lista(itens)}</optgroup>`;
const situacoesJogo = Object.keys(situacoes).slice(0, 9);
const situacoesLivros = Object.keys(situacoes).slice(9);
export const editor = estilo=>pagina('prompts',l('Build a prompt','Montar um prompt'),estilo,`
  <nav class="favoritos" aria-label="${l('Prompt examples','Exemplos de prompts')}">${favoritos.map(([id,n])=>`<a href="#${id}" data-exemplo="${id}"><img width="94" height="72" src="/img/${situacoes[id]?.[1]||id}-com.jpg" alt="">${n}</a>`).join('')}</nav>
  <div class="montagem">
  <div class="escolhas">
    <label>${l('What do you want to change','O que você quer mudar')}<select disabled id="assunto">${grupo(l('Game situations','Situações de jogo'),situacoesJogo)}${grupo(l('Architecture & optimization (books)','Arquitetura e otimização (livros)'),situacoesLivros)}${Object.entries(CATEGORIAS).map(([k,n])=>
      grupo(n,TECNICAS.filter(t=>t[1]===k).sort(ordem).map(t=>t[0]))).join('')}</select></label>
    <fieldset disabled><legend>${l('Goal','Objetivo')}</legend><div>${Object.entries(modos).map(([k,n])=>`<label><input type="radio" name="modo" value="${k}"><span>${n}</span></label>`).join('')}</div></fieldset>
    <div class="ambiente"><label>Engine<select disabled id="engine">${opcoes({...engines,atual:l('From the project','Do projeto')})}</select></label>
    <label>${l('Platform','Plataforma')}<select disabled id="plataforma">${opcoes({...plataformas,atual:l('From the project','Do projeto')})}</select></label></div>
    <label>${l('Your scene','Sua cena')} <small>${l('Optional, stays on this page','Opcional, fica só nesta página')}</small><textarea disabled id="cena" autocomplete="off" spellcheck="false" maxlength="500" rows="2" placeholder="${l('E.g. On the climb between the bridge and the tower','Ex. Na subida entre a ponte e a torre')}"></textarea></label>
    <a hidden id="ver" href="/t/vento">${l('See comparison','Ver comparação')}</a>
  </div>
  <section class="previa"><div class="resultado"><h2>${l('Full prompt','Pedido completo')}</h2><button disabled class="cop" type="button" data-alvo="texto">${l('Copy prompt','Copiar prompt')}</button></div>
    <div role="status">${l('Preparing the preview…','Preparando a prévia…')}</div><p id="texto" tabindex="0"></p></section>
  </div><noscript>${l('Turn on JavaScript to build the prompt. The technique pages in the library also have ready-made prompts.','Ative o JavaScript para montar o pedido. As fichas da biblioteca também têm prompts prontos.')}</noscript>`,'montar');
