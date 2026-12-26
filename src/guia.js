import { TECNICAS, ids, CATEGORIAS, SITUACOES, GENEROS, PESOS } from './content.js';
import { areas, termos, bibliografia } from './engenharia.js';
import { situacoes, modos, engines, plataformas } from './roteiros.js';

const opcoes = lista => Object.entries(lista).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
const nome = id => situacoes[id]?.[0] || ids[id][2];
const favoritos = [['vento','Vento no capim'],['piso','Piso piscando'],['floresta','Floresta travando']];
const ordem = (a,b) => a[2].localeCompare(b[2],'pt-BR');
const prompt = (id,txt) => `<a href="/prompts#${id}">${txt}</a>`;
const comparar = id => `<a href="/t/${id}">${nome(id)}</a>`;
export const cabecalho = (ativa='') => `<nav class="principal" aria-label="Principal">
  ${[['/','Biblioteca'],['/#cenas','Cenas'],['/glossario','Glossário'],['/prompts','Prompts']].map(([url,t])=>
    `<a href="${url}"${ativa===url?' aria-current="page"':''}>${t}</a>`).join('')}
</nav>`;
export const voltar = (destino,rotulo) => `<a class="topo" data-volta href="${destino}">← ${rotulo}</a>`;
const campo = placeholder=>`<div class="pesquisa">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
  <input disabled class="busca" type="search" autocomplete="off" maxlength="150" aria-label="${placeholder}" placeholder="Buscar ${placeholder.toLowerCase()}">
  <kbd aria-hidden="true">/</kbd></div>`;
const limpar = '<button type="button" id="limpar" hidden>Limpar busca e filtros</button>';
const problemas = (itens,prefixo) => itens.map(([nome,inicio,fim],i)=>`<option value="${prefixo}${i}" data-ids="${inicio}${prefixo==='g'?' '+fim:''}">${nome}</option>`).join('');
export const descoberta = `<section id="tecnicas" aria-label="Busca na biblioteca">
  <div class="filtros">${campo('Técnica, sigla ou sintoma')}
  <select disabled id="objetivo" aria-label="Situação ou tipo de jogo"><option value="">Situação</option>
  <optgroup label="O que acontece">${problemas(SITUACOES,'s')}</optgroup><optgroup label="Tipo de jogo">${problemas(GENEROS,'g')}</optgroup></select>
  <select disabled id="area" aria-label="Área"><option value="">Área</option>${opcoes(CATEGORIAS)}</select>
  <select disabled id="custo" aria-label="Custo estimado no celular"><option value="">Custo</option>${opcoes(PESOS.map(p=>p[0]))}</select></div>
  <div class="atalhos-busca"><span id="exemplos">${favoritos.map(([id,n])=>`<a href="#q=${encodeURIComponent(n)}">${n}</a>`).join('')}</span>${limpar}</div>
  <div id="sugestoes" hidden>
    <a class="convite" hidden></a><div class="acertos">${termos.map(t=>`<a hidden href="/glossario#${t.id}" data-termo="${t.id}" data-chaves="${t.busca}" data-ids="${t.fichas.join(' ')}" data-pedido="${t.pedido||t.fichas[0]}" data-nome="${nome(t.pedido||t.fichas[0])}"><strong>${t.en}</strong> <span>${t.pt}</span></a>`).join('')}</div>
    <a class="todos" href="/glossario">Ver no glossário</a>
  </div>
</section>`;
export function termosDaFicha(id) {
  const lista=termos.filter(t=>t.fichas.includes(id));
  return `<section class="contexto"><h2>Termos desta técnica</h2>
    ${lista.map(t=>`<details><summary>${t.pt} <span>${t.en}</span></summary><p>${t.definicao}</p>
    <a href="/glossario#${t.id}">Exemplo e teste no jogo</a></details>`).join('')}</section>`;
}
export const acoes = id=>`<nav class="acoes" aria-label="Personalizar prompt">${Object.entries(modos).map(([modo,n])=>
  `<a href="/prompts#${id}${modo==='adicionar'?'':'&amp;modo='+modo}">${n}</a>`).join('')}</nav>`;

const pagina = (rota,titulo,estilo,conteudo,script) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo} · Técnicas visuais para jogos</title>
<link rel="modulepreload" href="/${script}.js">
${rota==='prompts'?'<link rel="modulepreload" href="/roteiros.js">':''}
<link rel="canonical" href="https://tecnicas-visuais-jogos.vercel.app/${rota}">
<style>${estilo}</style><link rel="stylesheet" href="/guia.css"></head><body><main class="${rota}">
${cabecalho('/'+rota)}${voltar('/','Biblioteca')}
<h1>${titulo}</h1>${conteudo}</main>
<script src="/comum.js"></script><script type="module" src="/${script}.js"></script></body></html>`;

function verbete(t) {
  const [fonte,url]=bibliografia[t.fonte];
  const id=t.pedido||t.fichas[0];
  return `<details id="${t.id}" data-area="${t.area}" data-chaves="${t.busca}">
    <summary><strong>${t.pt}</strong> <span>${t.en}</span></summary>
    <div class="conceito"><p>${t.definicao}</p><h3>No jogo</h3><p>${t.exemplo}</p><h3>Como conferir</h3><p>${t.teste}</p>
    <p class="links">${t.fichas.map(comparar).join(' ')}</p>
    <p>${prompt(id,'Montar prompt · '+nome(id))}</p>
    <div class="referencia"><a href="${url}" target="_blank" rel="noopener">${fonte} ↗</a><a href="#${t.id}">Link deste termo</a></div></div></details>`;
}
export const glossario = estilo=>pagina('glossario','Glossário de engenharia de jogos',estilo,`
  <div class="filtros">${campo('Sigla, nome ou sintoma')}<select disabled id="area" aria-label="Área"><option value="">Todas as áreas</option>${opcoes(areas)}</select></div>
  <div class="resultado"><span id="contador" role="status">${termos.length} termos</span>${limpar}</div>
  <div class="verbetes"><div id="correspondencias"></div>${Object.entries(areas).map(([k,n])=>`<section><h2>${n}</h2>${termos.filter(t=>t.area===k).map(verbete).join('')}</section>`).join('')}</div>`,'busca');

const lista = (itens)=>itens.map(id=>`<option value="${id}">${nome(id)}</option>`).join('');
const grupo= (label,itens)=>`<optgroup label="${label}">${lista(itens)}</optgroup>`;
export const editor = estilo=>pagina('prompts','Montar um prompt',estilo,`
  <nav class="favoritos" aria-label="Exemplos de prompts">${favoritos.map(([id,n])=>`<a href="#${id}" data-exemplo="${id}"><img width="94" height="72" src="/img/${situacoes[id]?.[1]||id}-com.jpg" alt="">${n}</a>`).join('')}</nav>
  <div class="montagem">
  <div class="escolhas">
    <label>O que você quer mudar<select disabled id="assunto">${grupo('Situações de jogo',Object.keys(situacoes))}${Object.entries(CATEGORIAS).map(([k,n])=>
      grupo(n,TECNICAS.filter(t=>t[1]===k).sort(ordem).map(t=>t[0]))).join('')}</select></label>
    <fieldset disabled><legend>Objetivo</legend><div>${Object.entries(modos).map(([k,n])=>`<label><input type="radio" name="modo" value="${k}"><span>${n}</span></label>`).join('')}</div></fieldset>
    <div class="ambiente"><label>Engine<select disabled id="engine">${opcoes({...engines,atual:"Do projeto"})}</select></label>
    <label>Plataforma<select disabled id="plataforma">${opcoes({...plataformas,atual:"Do projeto"})}</select></label></div>
    <label>Sua cena <small>Opcional, fica só nesta página</small><textarea disabled id="cena" autocomplete="off" spellcheck="false" maxlength="500" rows="2" placeholder="Ex. Na subida entre a ponte e a torre"></textarea></label>
    <a hidden id="ver" href="/t/vento">Ver comparação</a>
  </div>
  <section class="previa"><div class="resultado"><h2>Pedido completo</h2><button disabled class="cop" type="button" data-alvo="texto">Copiar prompt</button></div>
    <div role="status">Preparando a prévia…</div><p id="texto" tabindex="0"></p></section>
  </div><noscript>Ative o JavaScript para montar o pedido. As fichas da biblioteca também têm prompts prontos.</noscript>`,'montar');
