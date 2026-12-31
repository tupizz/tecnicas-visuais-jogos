import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  idioma, l, lang, cenas, oficina, exercicios, extras, DETALHES, TECNICAS, SITUACOES, GENEROS, EXTRAS, PESOS, ids
} from './src/textos.js';
import { acoes, cabecalho, descoberta, editor, glossario, termosDaFicha, voltar } from './src/guia.js';
import {
  barraMestriaFicha, livrosDaFicha, paginaEngine, paginaEscrita, paginaLivros,
  paginaNarrativa, paginaPadroes, paginaStorytelling, paginaTeoria, paginaUxUi
} from './src/livros.js';
import { paginaCapituloProfundoGea } from './src/capitulo-profundo.js';
import { SKILLS_DADOS, carregarRawSkills, gerarArquivosLLM, paginaSkill, paginaSkillPropria, paginaSkillsHub } from './src/skills.js';
import { paginaOrcamento } from './src/orcamento.js';
import { paginaPersonagem } from './src/personagem-3d.js';
import { SKILLS_PROPRIAS, TOTAL_SKILLS, copiarSkillsProprias } from './src/skills-proprias.js';
import { aprofundar, galeria, leituras, outras, paginaCena, prancha, videoCena } from './src/paginas.js';
import fs from 'node:fs';
import { guias } from './src/design/guia.js';
import { documentar } from './src/design/markdown.js';
import { marca, simbolos } from './src/navegacao.js';
import { bancadaAtalhos, categoriasBarra, livrosEngenharia, problemas, resultados } from './src/biblioteca.js';
// One run per language. English goes to public/ and Portuguese to public/pt/.
if (!process.env.IDIOMA) {
  for (const IDIOMA of ['en','pt']) {
    execFileSync(process.execPath,[fileURLToPath(import.meta.url)],{env:{...process.env,IDIOMA},stdio:'inherit'});
  }
  process.exit();
}
const { matsynth } = await import(l('./src/en/','./src/')+'guia-matsynth.js');
const titulo = marca;

const fonte = nome => fs.readFileSync(new URL('src/'+nome,import.meta.url),'utf8');
const chips=s=>s.split(' ').map(k=>`<a class="chip" href="#t-${k}">${ids[k][2]}</a>`).join('');
const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title>
<meta name="description" content="${TECNICAS.length} ${l('graphics techniques for games, with images without and with each one: when to use it, when to avoid it and how much it costs on phones.','técnicas gráficas para jogos, com imagem sem e com: quando usar, quando evitar e quanto pesa no celular.')}">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${TECNICAS.length} ${l('techniques, with images without and with each one: when to use it, when to avoid it and how much it costs.','técnicas com imagem sem e com: quando usar, quando evitar e quanto pesa.')}"><meta property="og:image" content="https://tecnicas-visuais-jogos.vercel.app/og.jpg"><meta property="og:url" content="https://tecnicas-visuais-jogos.vercel.app"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://tecnicas-visuais-jogos.vercel.app"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e58430' d='M0 0h16v32H0z'/%3E%3Cpath fill='%23285a7a' d='M16 0h16v32H16z'/%3E%3C/svg%3E">
<style>
:root{color-scheme:light dark;--background:#fff;--foreground:#171717;--muted-foreground:#5f6368;--border:#dcdee1;--secondary:#eff1f3;--secondary-foreground:#171717;--accent:#e0e4e8;--accent-foreground:#171717;--primary:#171717;--primary-foreground:#fff;--ring:#2563eb;--radius:10px}
@media(prefers-color-scheme:dark){:root{--background:#131517;--foreground:#eceef0;--muted-foreground:#a2a8ae;--border:#2f3438;--secondary:#24282c;--secondary-foreground:#eceef0;--accent:#343a40;--accent-foreground:#fff;--primary:#eceef0;--primary-foreground:#131517;--ring:#7aa7ff}}
main{max-width:1160px;margin:0 auto;padding:28px 18px 56px}h1{font-size:clamp(26px,6vw,38px);line-height:1.12;margin:0 0 26px;letter-spacing:-.02em;text-wrap:balance}footer{margin-top:30px;padding-top:16px;border-top:1px solid var(--border)}
*{box-sizing:border-box}html,body{margin:0}body{background:var(--background,#fff);color:var(--foreground,#171717);font:15px/1.45 var(--font-sans,system-ui,sans-serif)}
h2{font-size:19px;margin:34px 0 10px;line-height:1.25}h2:first-child{margin-top:0}p{margin:0 0 12px}.mu{color:var(--muted-foreground,#666)}
a{color:inherit;text-underline-offset:3px;text-decoration-color:var(--muted-foreground,#888)}
table{width:100%;border-collapse:collapse}th{text-align:left;font-size:13px;font-weight:600;color:var(--muted-foreground,#666);padding:6px 12px 6px 0;border-bottom:1px solid var(--border,#ddd)}td{padding:10px 12px 10px 0;border-bottom:1px solid var(--border,#ddd);vertical-align:top}td:first-child{font-weight:600}
.chip{display:inline-block;margin:0 5px 5px 0;padding:3px 9px;border-radius:7px;background:var(--secondary,#f0f0f0);color:var(--secondary-foreground,#171717);text-decoration:none;font-size:13.5px;font-weight:500}.chip:hover{background:var(--accent,#e5e5e5);color:var(--accent-foreground,#171717)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:26px 20px}.card{min-width:0;scroll-margin-top:12px}.card:target h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.mais{display:inline-block;margin-top:9px;font-weight:600;font-size:14.5px}h3 a{text-decoration:none}h3 a:hover{text-decoration:underline}.im{display:block;position:relative;border-radius:var(--radius,10px);overflow:hidden;aspect-ratio:12/5}.im img{width:100%;height:100%;display:block;object-fit:cover}.im span{position:absolute;bottom:6px;background:rgba(0,0,0,.72);color:#fff;font-size:12px;padding:1px 7px;border-radius:5px}.im .a{left:6px}.im .b{left:calc(50% + 6px)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:9px 0 5px}h3{font-size:16px;margin:0;line-height:1.3}h3 small{display:block;font-weight:400;font-size:13px;color:var(--muted-foreground,#666)}
.pe{flex:none;font-size:12.5px;font-weight:600;padding:2px 8px;border-radius:6px}.g{background:#d5efdc;color:#11512a}.y{background:#fbe9b5;color:#5f4300}.r{background:#f9d3cd;color:#7a1c10}
dl{margin:0;display:grid;grid-template-columns:52px 1fr;gap:3px 8px;font-size:14px}dt{color:var(--muted-foreground,#666)}dd{margin:0}
@media(max-width:560px){.st thead{display:none}.st tr{display:block;padding:10px 0;border-bottom:1px solid var(--border,#ddd)}.st td{display:block;border:0;padding:0 0 5px}.st td[data-l]:before{content:attr(data-l) ": ";color:var(--muted-foreground,#666);font-size:13px}}
${fonte('cenas.css')}
</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="biblioteca">
${cabecalho('/')}
${simbolos}
<h1 id="explorar">${l('Game dev workbench','Bancada de jogos')}</h1>
<p class="lead-home">${l(`Compare graphics before and after, test frame budgets and mechanics live, and grab ${TOTAL_SKILLS} installable AI skills.`,`Compare gráficos antes e depois, teste orçamentos de quadro e mecânicas ao vivo e baixe ${TOTAL_SKILLS} skills de IA.`)}</p>
${descoberta}
<div id="inicio">${bancadaAtalhos}${problemas}
<section class="galeria"><h2>${l('Explore by scene','Explorar por cena')}</h2>${galeria}</section>${livrosEngenharia}</div>
<div id="visual"><div class="resultado" id="lista"><h2 id="contador" role="status">${TECNICAS.length} ${l('visual techniques','técnicas visuais')}</h2>
<a class="convite" hidden></a></div>
${categoriasBarra}
<div id="vazio" hidden><p>${l('Try a shorter phrase or check the spelling.','Tente uma frase mais curta ou confira a grafia.')}</p></div>
<div id="laboratorio"><div id="engenharia">${resultados}</div></div></div>
<p class="mu" id="estimativa">${l('Estimated on phones. “Saves” can free up resources.','Estimativa no celular. “Alivia” pode poupar recursos.')}</p>
<div class="cartas">
<details id="situacoes"><summary>${l('Which one to use in each situation','Qual usar em cada situação')}</summary>
<table class="st"><thead><tr><th style="width:27%">${l('The problem','O problema')}</th><th>Use</th><th style="width:30%">${l('Does not solve','Não resolve')}</th></tr></thead><tbody>${SITUACOES.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="${l('Does not solve','Não resolve')}" class="mu">${s[2]}</td></tr>`).join('')}</tbody></table></details>
<details><summary>${l('Which one to use in each type of game','Qual usar em cada tipo de jogo')}</summary>
<table class="st"><thead><tr><th style="width:27%">${l('Game','Jogo')}</th><th>${l('Start with','Comece por')}</th><th style="width:30%">${l('Then, if it fits','Depois, se couber')}</th></tr></thead><tbody>${GENEROS.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="${l('Then','Depois')}">${chips(s[2])}</td></tr>`).join('')}</tbody></table></details>
<details><summary>${l('Performance you cannot see in the image','Desempenho que não aparece na imagem')}</summary>
<table class="st"><thead><tr><th style="width:32%">${l('Technique','Técnica')}</th><th>${l('When to use it','Quando usar')}</th><th style="width:18%">${l('Source','Fonte')}</th></tr></thead><tbody>${EXTRAS.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td><td data-l="${l('Source','Fonte')}">${s[2]}</td></tr>`).join('')}</tbody></table></details></div>
<footer class="mu"><p>${l('The images are illustrations generated by code, not screenshots of the games. Some simulate the result of the technique instead of running the full method. The cost is an estimate: measure it in your game.','As imagens são ilustrações geradas por código, não capturas dos jogos. Algumas simulam o resultado da técnica em vez de rodar o método completo. O peso é estimativa: meça no seu jogo.')}</p>
<p>${l('The idea came from two videos by','A ideia partiu de dois vídeos de')} <a href="https://www.instagram.com/ali.builds.things/" target="_blank" rel="noopener">@ali.builds.things</a>. <a href="https://github.com/tupizz/tecnicas-visuais-jogos">${l('Code and shaders on GitHub','Código e shaders no GitHub')}</a>, ${l('MIT license','licença MIT')}. ${l('For LLMs &amp; AI agents:','Para LLMs e agentes de IA:')} <a href="/llms.txt">llms.txt</a> · <a href="/skills">${TOTAL_SKILLS} Agent Skills</a>.</p></footer>
</main><script type="module" src="/busca.js"></script></body></html>`;

const base = html.slice(html.indexOf('<style>') + 7, html.indexOf('main{max-width'));
const url = 'https://tecnicas-visuais-jogos.vercel.app';
const fora = 'target="_blank" rel="noopener"';
const pedido = texto => '<div class="ped"><p>'+texto+'</p><button class="cop" type="button">'+l('Copy','Copiar')+'</button><div role="status"></div></div>';
const pagina = (d, i) => {
  const [id, cat, nome, en, use, evite, peso, jogos] = d, x = DETALHES[id] || oficina[id];
  const [vid, vt, va, vd] = x.video || [];
  const ant = TECNICAS[(i + TECNICAS.length - 1) % TECNICAS.length], prox = TECNICAS[(i + 1) % TECNICAS.length];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome} (${en}): ${l('how it works','como funciona')}</title>
<meta name="description" content="${x.passos[0].replace(/"/g, '&quot;')}"><link rel="canonical" href="${url}/t/${id}">
<meta property="og:title" content="${nome}: ${l('how it works','como funciona')}"><meta property="og:description" content="${use.replace(/"/g, '&quot;')}"><meta property="og:image" content="${url}/img/${id}.jpg"><meta property="og:url" content="${url}/t/${id}"><meta name="twitter:card" content="summary_large_image">
<style>${base}
*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--foreground);font:16.5px/1.5 var(--font-sans,system-ui,sans-serif)}p{margin:0 0 12px}a{color:inherit;text-underline-offset:3px;text-decoration-color:var(--muted-foreground)}.mu{color:var(--muted-foreground);font-size:15px}
main{max-width:1060px;margin:0 auto;padding:20px 18px 56px}.topo{display:inline-block;padding:6px 0;margin-bottom:10px}
h1{font-size:clamp(27px,6vw,40px);line-height:1.1;margin:0;letter-spacing:-.02em;text-wrap:balance}.en{margin:5px 0 18px;color:var(--muted-foreground)}
.cmp{position:relative;border-radius:12px;overflow:hidden;aspect-ratio:6/5;background:var(--secondary);--x:32%}.cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cmp .sem{clip-path:inset(0 calc(100% - var(--x)) 0 0)}
.cmp i{position:absolute;top:0;bottom:0;left:var(--x);width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.5);pointer-events:none}.cmp i:after{content:"";position:absolute;top:50%;left:50%;width:40px;height:40px;margin:-20px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' fill='none' stroke='%23222' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 14l-6 6 6 6M25 14l6 6-6 6'/%3E%3C/svg%3E");box-shadow:0 1px 6px rgba(0,0,0,.45)}
.cmp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.cmp input:focus-visible~i:after{outline:3px solid var(--ring);outline-offset:2px}
.cmp span{position:absolute;bottom:10px;background:rgba(0,0,0,.72);color:#fff;font-size:13px;padding:2px 9px;border-radius:6px;pointer-events:none}.cmp .l{left:10px}.cmp .r{right:10px}
.g2{display:grid;gap:8px 44px}h2{font-size:20px;margin:30px 0 10px}ol{margin:0;padding-left:24px}li{margin-bottom:10px;padding-left:4px}li::marker{font-weight:700}
dl{margin:0;display:grid;grid-template-columns:58px 1fr;gap:8px 10px}dt{color:var(--muted-foreground)}dd{margin:0}
.ped{background:var(--secondary);border-radius:10px;padding:16px}.ped p{margin:0 0 12px}button{font:inherit;color:inherit}.cop{background:var(--primary);color:var(--primary-foreground);border:0;border-radius:8px;padding:9px 16px;font-weight:600;font-size:15px;cursor:pointer}
.vid{position:relative;display:block;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#000;border:0;padding:0;cursor:pointer}.vid img,.vid iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0}.vid:after{content:"";position:absolute;left:50%;top:50%;width:66px;height:46px;margin:-23px -33px;border-radius:12px;background:rgba(0,0,0,.78) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 66 46' fill='%23fff'%3E%3Cpath d='M26 13l18 10-18 10z'/%3E%3C/svg%3E")}.vid.on:after{display:none}
.cap{margin:8px 0 0}.nav{display:flex;justify-content:space-between;gap:20px;margin-top:40px;padding-top:18px;border-top:1px solid var(--border);font-weight:600}.nav a:last-child{text-align:right}
@media(min-width:860px){.g2{grid-template-columns:1fr 1fr}}
${fonte('ficha.css')}
</style><link rel="stylesheet" href="/guia.css"><script src="/tema.js"></script></head><body><main class="tecnica">${cabecalho("/#visual")}<nav class="voltar">${voltar('/#t-'+id,l('All techniques','Todas as técnicas'))}<a class="topo" href="/prompts#${id}">${l('Build a prompt','Montar prompt')} →</a></nav>
<h1>${nome}</h1><p class="en">${en}</p>
${barraMestriaFicha(id)}
<div class="g2"><div>
${prancha(id,nome)}
${oficina[id]?'<p class="observacao">'+l('Teaching illustration from this library. The result in a game depends on the implementation.','Ilustração didática da biblioteca. O resultado no jogo depende da implementação.')+'</p>':''}
<h2>${l('What to notice','Repare')}</h2><p>${x.repare}</p>${outras(id)}${termosDaFicha(id)}${livrosDaFicha(id)}</div>
<div><h2 style="margin-top:0">${l('How it works','Como funciona')}</h2><ol>${x.passos.map(p => `<li>${p}</li>`).join('')}</ol>
<h2>${l('When to use it','Quando usar')}</h2><dl><dt>Use</dt><dd>${use}</dd><dt>${l('Avoid','Evite')}</dt><dd>${evite}</dd><dt>${l('Weight','Peso')}</dt><dd>${PESOS[peso][0]} ${l('on phones, estimated','no celular, em estimativa')}</dd><dt>${l('Games','Jogos')}</dt><dd>${jogos}</dd></dl>${aprofundar(id)}</div></div>
<div class="g2"><div><h2>${l('How to ask an AI for it','Como pedir para uma IA')}</h2>${acoes(id)}${pedido(x.pedido)}${exercicios[id]?'<h2>'+l('Scene exercise','Exercício da cena')+'</h2>'+pedido(exercicios[id]):''}
<h2>${l('To read','Para ler')}</h2>${leituras(id,x.leitura)}</div>
<div><h2>${l('To watch','Para ver')}</h2>${vid?`<button class="vid" type="button" data-v="${vid}" aria-label="${l('Play the video','Tocar o vídeo')} ${vt.replace(/"/g, '&quot;')}"><img src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt="" loading="lazy"></button><p class="cap"><a href="https://www.youtube.com/watch?v=${vid}" ${fora}>${vt}</a><br><span class="mu">${va}, ${vd}, ${l('in English','em inglês')}</span></p>`:videoCena(id)}</div></div>
<nav class="nav"><a href="/t/${ant[0]}">${ant[2]}</a><a href="/t/${prox[0]}">${prox[2]}</a></nav>
</main><script src="/comum.js"></script><script>
document.querySelector('.vid')?.addEventListener('click',e=>{const b=e.currentTarget;if(b.classList.contains('on'))return;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.title='${l('Video','Vídeo')}';const d=document.createElement('div');d.className='vid on';d.append(f);b.replaceWith(d)});
</script><script type="module" src="/comparar.js"></script></body></html>`;
};

const existe = f => { if (!fs.existsSync(new URL(`public/img/${f}.jpg`, import.meta.url))) throw new Error(`Falta a imagem ${f}.jpg`); };
// Templates use the default addresses. The Portuguese copy gets its own links, canonical and counterpart.
const pasta = new URL('public/'+l('','pt/'),import.meta.url);
const rotas = [];
function publicar(rota, conteudo) {
  rotas.push(rota);
  const caminho = rota === 'index' ? '' : '/'+rota;
  const en = url+caminho, pt = url+'/pt'+(caminho||'/');
  let saida = conteudo.replaceAll('{{outra}}',l('/pt','')+(caminho||'/'))
    .replace(/<link rel="canonical" href="[^"]+">/,`<link rel="canonical" href="${l(en,pt)}"><link rel="alternate" hreflang="en" href="${en}"><link rel="alternate" hreflang="pt-BR" href="${pt}"><link rel="alternate" hreflang="x-default" href="${en}">`)
    .replace(/<meta property="og:url" content="[^"]+">/,`<meta property="og:url" content="${l(en,pt)}"><meta property="og:locale" content="${l('en_US','pt_BR')}"><meta property="og:locale:alternate" content="${l('pt_BR','en_US')}">`);
  if (idioma === 'pt') {
    saida = saida.replace(/<a ([^>]*?)href="\/(?!pt\b)([^"]*)"/g,(tudo,antes,resto) =>
      antes.includes('data-idioma') || /\.(?:md|txt|json|mjs|glb)(?:$|[?#])/.test(resto) ? tudo : `<a ${antes}href="/pt/${resto}"`);
  }
  if (!saida.includes('type="text/markdown"')) {
    const mdHref = rota === 'index' ? `${url}/llms.txt`
      : rota.startsWith('t/') ? `${url}/${rota}.md`
      : rota === 'glossario' ? `${url}/glossario.md`
      : `${url}/llms.txt`;
    saida = saida.replace('</head>', `<link rel="alternate" type="text/markdown" href="${mdHref}"></head>`);
  }
  saida=saida.replace('</head>','<link rel="stylesheet" href="/biblioteca.css"></head>')
    .replace('</body>','<script type="module" src="/paleta.js"></script><script type="module" src="/livros-motion.js"></script></body>');
  const arquivo = new URL(rota+'.html',pasta);
  fs.mkdirSync(new URL('.',arquivo),{recursive:true});
  fs.writeFileSync(arquivo,saida);
}

TECNICAS.forEach((d, i) => {
  if (!DETALHES[d[0]] && !oficina[d[0]]?.passos) throw new Error(`Falta a explicação de ${d[0]} em src/details.js`);
  for (const lado of ['', '-sem', '-com']) existe(d[0] + lado);
  publicar('t/'+d[0],pagina(d, i));
});
publicar('index',html);
for(const k of Object.keys(extras)) for(const lado of ['', '-sem', '-com']) existe(k+lado);
const estilo=html.slice(html.indexOf('<style>') + 7,html.indexOf('</style>'));
const rawSkills = idioma === 'en'
  ? await gerarArquivosLLM(new URL('public/', import.meta.url))
  : await carregarRawSkills();
for(const [rota,gerar] of Object.entries({
  glossario,prompts:editor,matsynth,
  livros:paginaLivros,'livros/padroes':paginaPadroes,'livros/engine':paginaEngine,
  'livros/engine/motor-renderizacao':paginaCapituloProfundoGea,
  'livros/ux-ui':paginaUxUi,'livros/teoria':paginaTeoria,'livros/narrativa':paginaNarrativa,
  'livros/escrita':paginaEscrita,'livros/storytelling':paginaStorytelling,
  skills:paginaSkillsHub,orcamento:paginaOrcamento,'personagem-3d':paginaPersonagem
})) {
  publicar(rota,gerar(estilo));
}
for (const s of SKILLS_DADOS) {
  publicar('skills/' + s.name, paginaSkill(s, estilo, rawSkills[s.name]));
}
for (const s of SKILLS_PROPRIAS) publicar('skills/' + s.name, paginaSkillPropria(s, estilo));
for(const [rota,conteudo] of Object.entries(guias(estilo)))publicar(rota,conteudo);
documentar();
for(const cena of cenas) {
  publicar('cenas/'+cena.id,paginaCena(cena,estilo));
}
// The editor and its scripts have one copy per language. The other files are shared.
fs.writeFileSync(new URL('montar.js',pasta),fonte('montar.js'));
fs.writeFileSync(new URL('roteiros.js',pasta),fonte(l('en/','')+'roteiros.js'));
// Every page exists in both languages, so one run writes the sitemap for the two.
if (idioma === 'en') {
  const pares = rotas.map(r => r === 'index' ? '' : '/' + r).map(c => [url + (c || '/'), url + '/pt' + (c || '/')]);
  const entrada = ([en, pt]) => [en, pt].map(loc => `<url><loc>${loc}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}"/></url>`).join('\n');
  fs.writeFileSync(new URL('public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pares.map(entrada).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(new URL('public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);
}
if(idioma==='en'){
copiarSkillsProprias(new URL('public/',import.meta.url));
fs.mkdirSync(new URL('public/design/',import.meta.url),{recursive:true});
fs.cpSync(new URL('src/design/jogar/',import.meta.url),new URL('public/design/jogar/',import.meta.url),{recursive:true});
for(const arq of ['guia.css','jogar.css','modelos.js','simulador.js','indice.js']){
  fs.writeFileSync(new URL('public/design/'+arq,import.meta.url),fonte('design/'+arq));
}
for(const arq of ['biblioteca.css','comparar.js','ilustracoes.js','comum.js','busca.js','livros-busca.js','livros-motion.js','skills-busca.js','paleta.js','orcamento-app.js','capitulo-profundo-app.js','guarda.js','personagem-3d.css','guia.css','tema.js','matsynth.css','matsynth.js']) {
  fs.writeFileSync(new URL('public/'+arq,import.meta.url),fonte(arq));
}
fs.mkdirSync(new URL('public/lab/',import.meta.url),{recursive:true});
for(const arq of fs.readdirSync(new URL('src/lab/',import.meta.url)).filter(n=>n.endsWith('.js'))){
  fs.writeFileSync(new URL('public/lab/'+arq,import.meta.url),fonte('lab/'+arq));
}
}
console.log(`${idioma}: ${TECNICAS.length} techniques, ${cenas.length} scenes, Matsynth, glossary and prompt editor in public/${l('','pt/')}`);
