// Uses the /personagem-3d guide as a visitor would, in both languages, at desktop and phone width.
// node test/personagem.mjs http://localhost:8790 ../evidence
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync,spawnSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE,args:['--enable-gpu','--ignore-gpu-blocklist',...(process.platform==='darwin'?['--use-angle=metal']:[])]});
const PESADOS=/\/guarda\/(three-visor\.js|[^/]+\.glb|filme\.mp4)$/;
// Names and lengths come from the finished file itself, at 30 frames per second.
const glb=fs.readFileSync(new URL('../public/guarda/guarda-da-caravana-plain.glb',import.meta.url));
const gltf=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)));
const QUADROS=Object.fromEntries(gltf.animations.map(a=>[a.name,Math.round(30*Math.max(...a.samplers.map(x=>gltf.accessors[x.input].max[0])))]));
assert.equal(Object.keys(QUADROS).length,11);
const relatorio={site,versao:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),navegador:browser.version(),casos:[]};
const nota=(caso,dados)=>relatorio.casos.push({caso,...dados});

async function abrir(rota,largura,{movimento='no-preference',antes}={}){
  const contexto=await browser.newContext({viewport:{width:largura,height:largura<600?844:900},reducedMotion:movimento,hasTouch:largura<600});
  contexto.setDefaultTimeout(60000);
  const p=await contexto.newPage(),erros=[],pedidos=[];
  p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/favicon/.test(m.location().url))erros.push(m.text())});
  p.on('pageerror',e=>erros.push(e.message));
  p.on('request',r=>pedidos.push(new URL(r.url()).pathname));
  await antes?.(p);
  await p.goto(site+rota,{waitUntil:'load'});
  return {p,erros,pesados:()=>pedidos.filter(x=>PESADOS.test(x)),fim:()=>contexto.close()};
}
const quadro=p=>p.locator('#guarda input[type=range]').evaluate(e=>Number(e.value));
const imagem=async p=>createHash('sha1').update(await p.locator('.g3-cena').screenshot()).digest('hex');

async function visita(rota,largura){
  const {p,erros,pesados,fim}=await abrir(rota,largura);
  await p.waitForTimeout(400);
  assert.deepEqual(pesados(),[],'nothing heavy before the visitor asks');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no sideways scroll');
  await p.locator('[data-abrir]').click();
  await p.waitForSelector('#guarda.vivo');
  assert.deepEqual(pesados().sort(),['/guarda/guarda-da-caravana.glb','/guarda/three-visor.js']);
  const vistos={};
  for(const [clipe,fim] of Object.entries(QUADROS)){
    await p.locator(`[data-clipe=${clipe}]`).click();
    await p.waitForTimeout(160);
    const q=await quadro(p);
    assert(q>0,clipe+' moves');
    assert.equal(await p.locator('#guarda input[type=range]').getAttribute('max'),String(fim),clipe);
    await p.locator('#guarda input[type=range]').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},Math.round(fim/2));
    await p.waitForTimeout(60);
    vistos[clipe]=await imagem(p);
  }
  assert.equal(new Set(Object.values(vistos)).size,11,'eleven different pictures');
  // Turning with the keyboard and changing the view both change the picture and leave the frame alone.
  const antes=await imagem(p),q=await quadro(p);
  await p.locator('.g3-cena canvas').focus();
  await p.keyboard.press('ArrowRight');
  await p.waitForTimeout(700);
  const girado=await imagem(p);
  assert.notEqual(girado,antes,'arrow key turns the guard');
  await p.locator('[data-vista=ossos]').click();await p.waitForTimeout(120);
  assert.notEqual(await imagem(p),girado,'bones show');
  assert.equal(await quadro(p),q);
  await p.locator('#guarda').screenshot({path:path.join(dir,`personagem-${rota.startsWith('/pt')?'pt':'en'}-${largura}.png`)});
  assert.deepEqual(erros,[]);
  nota('visit',{rota,largura,clipes:Object.keys(vistos).length,pesados:pesados()});
  await fim();
}

async function movimentoReduzido(){
  const {p,erros,fim}=await abrir('/personagem-3d',1280,{movimento:'reduce'});
  await p.locator('[data-abrir]').click();
  await p.waitForSelector('#guarda.vivo');
  await p.locator('[data-clipe=attack]').click();
  await p.waitForTimeout(250);
  const a=await quadro(p),i=await imagem(p);
  await p.waitForTimeout(500);
  assert.equal(await quadro(p),a);assert.equal(await imagem(p),i,'stays still');assert(a>0,'opens on a telling frame');
  await p.locator('[data-tocar]').click();await p.waitForTimeout(400);
  assert((await quadro(p))!==a,'plays when asked');
  assert.deepEqual(erros,[]);nota('reduced motion',{quadroParado:a});await fim();
}

async function falha(){
  let cair=true;
  const {p,fim}=await abrir('/pt/personagem-3d',390,{antes:p=>p.route('**/*.glb',r=>cair?r.abort():r.continue())});
  await p.locator('[data-abrir]').click();
  await p.locator('.g3-aviso').filter({hasText:/n[aã]o abriu/i}).waitFor();
  assert(await p.locator('.g3-foto').isVisible(),'the picture stays');
  cair=false;
  await p.locator('[data-abrir]').click();
  await p.waitForSelector('#guarda.vivo');
  nota('failed download, then retry',{ok:true});await fim();
}

// Installs with the exact command on the page. Only the address changes, so that the local build is tested.
async function instalacao(rota,copiar){
  const {p,fim}=await abrir(rota,1280);
  const comando=await copiar(p);
  const casa=fs.mkdtempSync(path.join(os.tmpdir(),'personagem-'));
  execFileSync('bash',['-e'],{input:comando.replaceAll('https://tecnicas-visuais-jogos.vercel.app',site),env:{...process.env,HOME:casa}});
  const pasta=path.join(casa,'.agents/skills/animated-3d-character');
  const arquivos=fs.readdirSync(pasta,{recursive:true}).filter(f=>fs.statSync(path.join(pasta,f)).isFile()).sort();
  assert.deepEqual(arquivos,['SKILL.md','references/build.md','references/guard-example.md','references/prompts.md','references/troubleshooting.md','scripts/check-glb.mjs']);
  const baixado=path.join(casa,'guarda.glb');
  fs.writeFileSync(baixado,Buffer.from(await (await fetch(site+'/guarda/guarda-da-caravana-plain.glb')).arrayBuffer()));
  const saida=execFileSync('node',[path.join(pasta,'scripts/check-glb.mjs'),baixado,'--loops','idle,run,stunned','--max-triangles','10000','--max-bones','40'],{encoding:'utf8'});
  assert.match(saida,/9,?322/);assert.match(saida,/31/);
  // A broken limit and a misspelt one must both stop the agent.
  const sai=(...a)=>spawnSync('node',[path.join(pasta,'scripts/check-glb.mjs'),baixado,...a]).status;
  assert.deepEqual([sai('--max-triangles','9000'),sai('--max-joints','40'),sai('--max-bones','many'),sai('--loops','idel')],[1,2,2,1]);
  nota('install',{rota,arquivos,medicao:saida.split('\n').slice(0,8)});
  await fim();
}

async function semJavascript(){
  const contexto=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),p=await contexto.newPage();
  await p.goto(site+'/personagem-3d');
  assert(await p.locator('.g3-foto').isVisible());
  assert.equal(await p.locator('.p3-passos>li').count(),12);
  assert(await p.locator('#filme video').isVisible());
  nota('no JavaScript',{ok:true});await contexto.close();
}

async function achar(){
  for(const [raiz,termo] of [['','3D character'],['/pt','personagem 3D']]){
    const {p,erros,fim}=await abrir(raiz+'/',1280);
    await p.keyboard.press('Control+k');
    await p.keyboard.type(termo,{delay:15});
    const alvo=p.locator(`a[href="${raiz}/personagem-3d"]:visible, a[href="/personagem-3d"]:visible`).last();
    await alvo.waitFor();
    await p.keyboard.press('Enter');
    await p.waitForURL('**'+raiz+'/personagem-3d');
    assert.deepEqual(erros,[]);nota('palette',{raiz,termo});await fim();
  }
}

const testes=[
  ()=>visita('/personagem-3d',1440),()=>visita('/pt/personagem-3d',390),movimentoReduzido,falha,semJavascript,achar,
  ()=>instalacao('/personagem-3d',p=>p.locator('#usar [data-copiar]').first().getAttribute('data-copiar')),
  ()=>instalacao('/skills',async p=>{await p.locator('button',{hasText:'Animated 3D Character'}).click();return p.locator('pre',{hasText:'curl'}).first().innerText()}),
];
// Two at a time: several 3D pages at once make a busy computer too slow to answer.
const resultados=[];
await Promise.all([0,1].map(async()=>{while(testes.length)resultados.push(...await Promise.allSettled([testes.shift()()]))}));
relatorio.falhas=resultados.filter(r=>r.status==='rejected').map(r=>r.reason.stack);
fs.writeFileSync(path.join(dir,'personagem.json'),JSON.stringify(relatorio,null,2));
await browser.close();
if(relatorio.falhas.length){console.error(relatorio.falhas.join('\n\n'));process.exit(1)}
console.log(`personagem OK: ${relatorio.casos.length} cases, 11 clips, install checked`);
