import { cenas } from './src/cenas.js';
import { oficina, exercicios } from './src/oficina.js';
import { extras } from './src/ilustracoes.js';
import { aprofundar, busca, galeria, leituras, miniatura, outras, paginaCena, prancha, videoCena } from './src/paginas.js';
import fs from 'node:fs';
import { DETALHES } from './src/details.js';
import { TECNICAS, SITUACOES, GENEROS, EXTRAS, CATEGORIAS, PESOS, ids } from './src/content.js';

const fonte = nome => fs.readFileSync(new URL('src/'+nome,import.meta.url),'utf8');
const chips=s=>s.split(' ').map(k=>`<a class="chip" href="#t-${k}">${ids[k][2]}</a>`).join('');
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Técnicas visuais para jogos</title>
<meta name="description" content="${TECNICAS.length} técnicas gráficas para jogos, com imagem sem e com: quando usar, quando evitar e quanto pesa no celular.">
<meta property="og:title" content="Técnicas visuais para jogos"><meta property="og:description" content="${TECNICAS.length} técnicas com imagem sem e com: quando usar, quando evitar e quanto pesa."><meta property="og:image" content="https://tecnicas-visuais-jogos.vercel.app/og.jpg"><meta property="og:url" content="https://tecnicas-visuais-jogos.vercel.app"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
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
.f{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}.f label{padding:7px 12px;border:1px solid var(--border,#ddd);border-radius:8px;cursor:pointer;font-size:14px}.rd{position:absolute;opacity:0;pointer-events:none}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:26px 20px}.card{min-width:0;scroll-margin-top:12px}.card:target h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.mais{display:inline-block;margin-top:9px;font-weight:600;font-size:14.5px}h3 a{text-decoration:none}h3 a:hover{text-decoration:underline}.im{display:block;position:relative;border-radius:var(--radius,10px);overflow:hidden;aspect-ratio:12/5}.im img{width:100%;height:100%;display:block;object-fit:cover}.im span{position:absolute;bottom:6px;background:rgba(0,0,0,.72);color:#fff;font-size:12px;padding:1px 7px;border-radius:5px}.im .a{left:6px}.im .b{left:calc(50% + 6px)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:9px 0 5px}h3{font-size:16px;margin:0;line-height:1.3}h3 small{display:block;font-weight:400;font-size:13px;color:var(--muted-foreground,#666)}
.pe{flex:none;font-size:12.5px;font-weight:600;padding:2px 8px;border-radius:6px}.g{background:#d5efdc;color:#11512a}.y{background:#fbe9b5;color:#5f4300}.r{background:#f9d3cd;color:#7a1c10}
dl{margin:0;display:grid;grid-template-columns:52px 1fr;gap:3px 8px;font-size:14px}dt{color:var(--muted-foreground,#666)}dd{margin:0}
${['t',...Object.keys(CATEGORIAS)].map(k=>`#f-${k}:checked~.f label[for=f-${k}]{background:var(--primary,#171717);color:var(--primary-foreground,#fff);border-color:transparent}#f-${k}:focus-visible~.f label[for=f-${k}]{outline:2px solid var(--ring,#888);outline-offset:2px}${k=='t'?'':`#f-${k}:checked~.cards .card:not(.c-${k}){display:none}`}`).join('\n')}
@media(max-width:560px){.st thead{display:none}.st tr{display:block;padding:10px 0;border-bottom:1px solid var(--border,#ddd)}.st td{display:block;border:0;padding:0 0 5px}.st td[data-l]:before{content:attr(data-l) ": ";color:var(--muted-foreground,#666);font-size:13px}}
${fonte('cenas.css')}
#limpar{border:0;background:none;color:inherit;text-decoration:underline;cursor:pointer;font:inherit}
</style></head><body><main>
<h1>Técnicas visuais para jogos</h1>
<nav class="atalhos"><a href="#tecnicas">Buscar entre ${TECNICAS.length} técnicas</a><a href="#situacoes">Escolher por situação</a></nav>
<h2>Explorar por cena</h2>
${galeria}
<h2 id="situacoes">Qual usar em cada situação</h2>
<table class="st"><thead><tr><th style="width:27%">O problema</th><th>Use</th><th style="width:30%">Não resolve</th></tr></thead><tbody>${SITUACOES.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="Não resolve" class="mu">${s[2]}</td></tr>`).join('')}</tbody></table>
<h2>Qual usar em cada tipo de jogo</h2>
<table class="st"><thead><tr><th style="width:27%">Jogo</th><th>Comece por</th><th style="width:30%">Depois, se couber</th></tr></thead><tbody>${GENEROS.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="Depois">${chips(s[2])}</td></tr>`).join('')}</tbody></table>
<h2 id="tecnicas">As ${TECNICAS.length} técnicas, com e sem</h2>
<p class="mu">As etiquetas estimam o custo no celular. “Alivia” indica uma possível economia.</p>
<input class="busca" type="search" aria-label="Buscar técnica ou cena" placeholder="Buscar por técnica, cena ou efeito">
<div><input class="rd" type="radio" name="f" id="f-t" checked>${Object.keys(CATEGORIAS).map(k=>`<input class="rd" type="radio" name="f" id="f-${k}">`).join('')}
<div class="f"><label for="f-t">Todas (${TECNICAS.length})</label>${Object.entries(CATEGORIAS).map(([k,v])=>`<label for="f-${k}">${v} (${TECNICAS.filter(d=>d[1]===k).length})</label>`).join('')}</div>
<p><span id="contador" class="mu" role="status"></span> <button type="button" id="limpar" hidden>Limpar busca e filtros</button></p>
<div class="cards">${TECNICAS.map(d=>`<article class="card c-${d[1]}" id="t-${d[0]}" data-busca="${busca(d[0])}"><a class="im" href="/t/${d[0]}" aria-label="Como funciona: ${d[2]}">${miniatura(d[0],d[2])}</a><div class="hd"><h3><a href="/t/${d[0]}">${d[2]}</a><small>${d[3]}</small></h3><span class="pe ${PESOS[d[6]][1]}">${PESOS[d[6]][0]}</span></div><dl><dt>Use</dt><dd>${d[4]}</dd><dt>Evite</dt><dd>${d[5]}</dd><dt>Jogos</dt><dd>${d[7]}</dd></dl><a class="mais" href="/t/${d[0]}">Como funciona</a></article>`).join('')}</div></div>
<h2>Desempenho que não aparece na imagem</h2>
<table class="st"><thead><tr><th style="width:32%">Técnica</th><th>Quando usar</th><th style="width:18%">Fonte</th></tr></thead><tbody>${EXTRAS.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td><td data-l="Fonte">${s[2]}</td></tr>`).join('')}</tbody></table>
<footer class="mu"><p>As imagens são ilustrações geradas por código, não capturas dos jogos. Algumas simulam o resultado da técnica em vez de rodar o método completo. O peso é estimativa: meça no seu jogo.</p>
<p>A ideia partiu de dois vídeos de <a href="https://www.instagram.com/ali.builds.things/" target="_blank" rel="noopener">@ali.builds.things</a>. <a href="https://github.com/tupizz/tecnicas-visuais-jogos">Código e shaders no GitHub</a>, licença MIT.</p></footer>
</main><script>
${fonte('busca.js')}
</script></body></html>`;

const base = html.slice(html.indexOf('<style>') + 7, html.indexOf('main{max-width'));
const url = 'https://tecnicas-visuais-jogos.vercel.app';
const fora = 'target="_blank" rel="noopener"';
const pedido = texto => '<div class="ped"><p>'+texto+'</p><button class="cop" type="button">Copiar</button></div>';
const pagina = (d, i) => {
  const [id, cat, nome, en, use, evite, peso, jogos] = d, x = DETALHES[id] || oficina[id];
  const [vid, vt, va, vd] = x.video || [];
  const ant = TECNICAS[(i + TECNICAS.length - 1) % TECNICAS.length], prox = TECNICAS[(i + 1) % TECNICAS.length];
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome} (${en}): como funciona</title>
<meta name="description" content="${x.passos[0].replace(/"/g, '&quot;')}"><link rel="canonical" href="${url}/t/${id}">
<meta property="og:title" content="${nome}: como funciona"><meta property="og:description" content="${use.replace(/"/g, '&quot;')}"><meta property="og:image" content="${url}/img/${id}.jpg"><meta property="og:url" content="${url}/t/${id}"><meta name="twitter:card" content="summary_large_image">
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
</style></head><body><main><nav class="voltar"><a class="topo" href="/#t-${id}">Todas as técnicas</a><a class="topo" href="/#cenas">Cenas</a></nav>
<h1>${nome}</h1><p class="en">${en}</p>
<div class="g2"><div>
${prancha(id,nome)}
${oficina[id]?'<p class="observacao">Ilustração didática da biblioteca. O resultado no jogo depende da implementação.</p>':''}
<h2>Repare</h2><p>${x.repare}</p>${outras(id)}</div>
<div><h2 style="margin-top:0">Como funciona</h2><ol>${x.passos.map(p => `<li>${p}</li>`).join('')}</ol>
<h2>Quando usar</h2><dl><dt>Use</dt><dd>${use}</dd><dt>Evite</dt><dd>${evite}</dd><dt>Peso</dt><dd>${PESOS[peso][0]} no celular, em estimativa</dd><dt>Jogos</dt><dd>${jogos}</dd></dl>${aprofundar(id)}</div></div>
<div class="g2"><div><h2>Como pedir para uma IA</h2>${pedido(x.pedido)}${exercicios[id]?'<h2>Exercício da cena</h2>'+pedido(exercicios[id]):''}
<h2>Para ler</h2>${leituras(id,x.leitura)}</div>
<div><h2>Para ver</h2>${vid?`<button class="vid" type="button" data-v="${vid}" aria-label="Tocar o vídeo ${vt.replace(/"/g, '&quot;')}"><img src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt="" loading="lazy"></button><p class="cap"><a href="https://www.youtube.com/watch?v=${vid}" ${fora}>${vt}</a><br><span class="mu">${va}, ${vd}, em inglês</span></p>`:videoCena(id)}</div></div>
<nav class="nav"><a href="/t/${ant[0]}">${ant[2]}</a><a href="/t/${prox[0]}">${prox[2]}</a></nav>
</main><script>
for(const copiar of document.querySelectorAll('.cop'))copiar.addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);b.textContent='Copiado'}catch{b.textContent='Selecione o texto para copiar'}setTimeout(()=>b.textContent='Copiar',1800)});
document.querySelector('.vid')?.addEventListener('click',e=>{const b=e.currentTarget;if(b.classList.contains('on'))return;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.title='Vídeo';const d=document.createElement('div');d.className='vid on';d.append(f);b.replaceWith(d)});
</script><script type="module" src="/comparar.js"></script></body></html>`;
};

const existe = f => { if (!fs.existsSync(new URL(`public/img/${f}.jpg`, import.meta.url))) throw new Error(`Falta a imagem ${f}.jpg`); };
fs.mkdirSync(new URL('public/t/', import.meta.url), { recursive: true });
TECNICAS.forEach((d, i) => {
  if (!DETALHES[d[0]] && !oficina[d[0]]?.passos) throw new Error(`Falta a explicação de ${d[0]} em src/details.js`);
  for (const lado of ['', '-sem', '-com']) existe(d[0] + lado);
  fs.writeFileSync(new URL(`public/t/${d[0]}.html`, import.meta.url), pagina(d, i));
});
fs.writeFileSync(new URL('public/index.html', import.meta.url), html);
for(const k of Object.keys(extras)) for(const lado of ['', '-sem', '-com']) existe(k+lado);
const estilo=html.slice(html.indexOf('<style>') + 7,html.indexOf('</style>'));
fs.mkdirSync(new URL('public/cenas/',import.meta.url),{recursive:true});
for(const cena of cenas) {
  fs.writeFileSync(new URL('public/cenas/'+cena.id+'.html',import.meta.url), paginaCena(cena,estilo));
}
for(const arq of ['comparar.js','ilustracoes.js']) {
  fs.writeFileSync(new URL('public/'+arq,import.meta.url),fonte(arq));
}
console.log(`${TECNICAS.length} técnicas e ${cenas.length} cenas em public/`);
