import fs from 'node:fs';
import { TECNICAS, SITUACOES, GENEROS, EXTRAS, CATEGORIAS, PESOS, ids } from './src/content.js';

const chips=s=>s.split(' ').map(k=>`<a class="chip" href="#t-${k}">${ids[k][2]}</a>`).join('');
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Técnicas visuais para jogos</title>
<meta name="description" content="32 técnicas gráficas para jogos, com imagem sem e com: quando usar, quando evitar e quanto pesa no celular.">
<meta property="og:title" content="Técnicas visuais para jogos"><meta property="og:description" content="32 técnicas com imagem sem e com: quando usar, quando evitar e quanto pesa."><meta property="og:image" content="https://tecnicas-visuais-jogos.vercel.app/og.jpg"><meta property="og:url" content="https://tecnicas-visuais-jogos.vercel.app"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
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
.im{position:relative;border-radius:var(--radius,10px);overflow:hidden;aspect-ratio:12/5}.im img{width:100%;height:100%;display:block;object-fit:cover}.im span{position:absolute;bottom:6px;background:rgba(0,0,0,.72);color:#fff;font-size:12px;padding:1px 7px;border-radius:5px}.im .a{left:6px}.im .b{left:calc(50% + 6px)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:9px 0 5px}h3{font-size:16px;margin:0;line-height:1.3}h3 small{display:block;font-weight:400;font-size:13px;color:var(--muted-foreground,#666)}
.pe{flex:none;font-size:12.5px;font-weight:600;padding:2px 8px;border-radius:6px}.g{background:#d5efdc;color:#11512a}.y{background:#fbe9b5;color:#5f4300}.r{background:#f9d3cd;color:#7a1c10}
dl{margin:0;display:grid;grid-template-columns:52px 1fr;gap:3px 8px;font-size:14px}dt{color:var(--muted-foreground,#666)}dd{margin:0}
${['t','m','p','s','l','a','f'].map(k=>`#f-${k}:checked~.f label[for=f-${k}]{background:var(--primary,#171717);color:var(--primary-foreground,#fff);border-color:transparent}#f-${k}:focus-visible~.f label[for=f-${k}]{outline:2px solid var(--ring,#888);outline-offset:2px}${k=='t'?'':`#f-${k}:checked~.cards .card:not(.c-${k}){display:none}`}`).join('\n')}
@media(max-width:560px){.st thead{display:none}.st tr{display:block;padding:10px 0;border-bottom:1px solid var(--border,#ddd)}.st td{display:block;border:0;padding:0 0 5px}.st td[data-l]:before{content:attr(data-l) ": ";color:var(--muted-foreground,#666);font-size:13px}}
</style></head><body><main>
<h1>Técnicas visuais para jogos</h1>
<h2>Qual usar em cada situação</h2>
<table class="st"><thead><tr><th style="width:27%">O problema</th><th>Use</th><th style="width:30%">Não resolve</th></tr></thead><tbody>${SITUACOES.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="Não resolve" class="mu">${s[2]}</td></tr>`).join('')}</tbody></table>
<h2>Qual usar em cada tipo de jogo</h2>
<table class="st"><thead><tr><th style="width:27%">Jogo</th><th>Comece por</th><th style="width:30%">Depois, se couber</th></tr></thead><tbody>${GENEROS.map(s=>`<tr><td>${s[0]}</td><td>${chips(s[1])}</td><td data-l="Depois">${chips(s[2])}</td></tr>`).join('')}</tbody></table>
<h2>As 32 técnicas, com e sem</h2>
<p class="mu">A etiqueta é o peso no celular, em estimativa. "Alivia" deixa o jogo mais leve ou não pesa.</p>
<div><input class="rd" type="radio" name="f" id="f-t" checked>${Object.keys(CATEGORIAS).map(k=>`<input class="rd" type="radio" name="f" id="f-${k}">`).join('')}
<div class="f"><label for="f-t">Todas</label>${Object.entries(CATEGORIAS).map(([k,v])=>`<label for="f-${k}">${v}</label>`).join('')}</div>
<div class="cards">${TECNICAS.map(d=>`<article class="card c-${d[1]}" id="t-${d[0]}"><div class="im"><img src="img/${d[0]}.jpg" width="960" height="400" loading="lazy" alt="${d[2]}: sem a técnica à esquerda, com a técnica à direita"><span class="a">sem</span><span class="b">com</span></div><div class="hd"><h3>${d[2]}<small>${d[3]}</small></h3><span class="pe ${PESOS[d[6]][1]}">${PESOS[d[6]][0]}</span></div><dl><dt>Use</dt><dd>${d[4]}</dd><dt>Evite</dt><dd>${d[5]}</dd><dt>Jogos</dt><dd>${d[7]}</dd></dl></article>`).join('')}</div></div>
<h2>Desempenho que não aparece na imagem</h2>
<table class="st"><thead><tr><th style="width:32%">Técnica</th><th>Quando usar</th><th style="width:18%">Fonte</th></tr></thead><tbody>${EXTRAS.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td><td data-l="Fonte">${s[2]}</td></tr>`).join('')}</tbody></table>
<footer class="mu"><p>As imagens são ilustrações geradas por código, não capturas dos jogos. Algumas simulam o resultado da técnica em vez de rodar o método completo. O peso é estimativa: meça no seu jogo.</p>
<p>A ideia partiu de dois vídeos de <a href="https://www.instagram.com/ali.builds.things/" target="_blank" rel="noopener">@ali.builds.things</a>. <a href="https://github.com/tupizz/tecnicas-visuais-jogos">Código e shaders no GitHub</a>, licença MIT.</p></footer>
</main><script>
// Um atalho pode apontar para um cartão escondido pelo filtro: volta para "Todas" antes de rolar.
document.addEventListener('click',e=>{if(e.target.closest('.chip'))document.getElementById('f-t').checked=true});
</script></body></html>`;

for (const [id] of TECNICAS) if (!fs.existsSync(new URL(`public/img/${id}.jpg`, import.meta.url))) throw new Error(`Falta a imagem ${id}.jpg`);
fs.writeFileSync(new URL('public/index.html', import.meta.url), html);
console.log(`${TECNICAS.length} técnicas em public/index.html`);
