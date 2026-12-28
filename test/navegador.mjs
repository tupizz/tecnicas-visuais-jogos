import { descobrir } from './caminhos.mjs';
// Teste de aceitação opcional. Requer playwright-core externo ao gerador.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { l, cenas, reelURL, animados } from '../src/textos.js';

const { chromium }=await import(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const [site, pasta]=process.argv.slice(2);
const raiz=l('','/pt'), base=site+raiz;
if(!site||!pasta)throw new Error('Informe a URL e uma pasta de evidências fora de public.');
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE,headless:true});
const falhas=[];
const evidencias={
  versao:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  alteracoesLocais:!!execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim(),
  base,data:new Date(),navegador:browser.version(),cenarios:[], falhas,
};
const ir=async(p,caminho)=>p.goto(base+caminho,{waitUntil:'domcontentloaded'});
const tamanho=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url());
async function captura(p,nome){
  await p.screenshot({path:pasta+'/'+nome+'.png'});
}
async function registrarComparacao(p,id) {
  const box=p.locator('[data-id="'+id+'"]');
  for(const [valor,lado] of [[100,'antes'],[0,'depois']]){
    await box.locator('[data-corte="'+valor+'"]').click();
    await p.evaluate(()=>scrollTo(0,document.querySelector(':target')?.offsetTop||0));
    await captura(p,id+'-'+lado);
  }
}
async function pagina(mobile) {
  const p=await browser.newPage({locale:l('en-US','pt-BR'),viewport:mobile?{width:390,height:844}:{width:1280,height:900},
    isMobile:mobile,hasTouch:mobile,colorScheme:mobile?'light':'dark',reducedMotion:'reduce'});
  await p.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(site).origin});
  p.setDefaultTimeout(12000);
  p.on('pageerror',e=>falhas.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)falhas.push(r.url())});
  return p;
}
async function comparar(p,id) {
  const box=p.locator('[data-id="'+id+'"]');
  await box.scrollIntoViewIfNeeded();
  await box.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
  const input=box.locator('input');
  for (const val of [100,0,50]) {
    await box.locator('[data-corte="'+val+'"]').click();
    assert.equal(await input.inputValue(),String(val));
    assert.equal(await box.evaluate(e=>e.style.getPropertyValue('--x')),val+'%');
  }
  await input.press('ArrowRight');
  assert.equal(await input.inputValue(),'50.5');
}
async function copiar(p) {
  const botoes=p.locator('.cop');
  assert(await botoes.count());
  for(const b of await botoes.all()) {
    const esperado=await b.evaluate(el=>el.previousElementSibling.textContent);
    assert(esperado.length>70);
    await b.click();
    assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),esperado);
  }
}
async function movimento(p,id) {
  const box=p.locator('[data-id="'+id+'"]');
  await box.scrollIntoViewIfNeeded();
  const botao=box.locator('.tocar');
  assert.equal(await botao.textContent(),l('Animate','Animar'));
  assert.equal(await box.locator('canvas').count(),0);
  await botao.click();
  const tela=box.locator('canvas').first();
  await tela.waitFor();
  const imagem=()=>tela.evaluate(el=>el.toDataURL('image/jpeg',.55));
  const inicial=await imagem();
  await p.waitForTimeout(430);
  await botao.click();
  const pausa=await imagem();
  assert(inicial!==pausa,'sem mudança em '+id);
  await p.waitForTimeout(180);
  assert(pausa===await imagem(),'não pausou em '+id);
  evidencias.cenarios.push(id+' começou parado, mudou e pausou');
}
try {
  const p=await pagina(true);
  await ir(p,'/');
  await p.waitForSelector('#cenas img');
  await p.locator('#cenas img').evaluateAll(list=>Promise.all(list.map(i=>i.decode())));
  await tamanho(p);
  await captura(p,'capa');
  assert.equal(await p.locator('.card').count(),59);
  await descobrir(p,site,evidencias,captura);
  await p.fill('.busca',l('koi','carpas'));
  assert(await p.locator('#t-carpas').isVisible());
  await p.tap('#filtros summary');
  await p.selectOption('#area','f');
  await p.tap('#filtros summary');
  assert.equal(await p.locator('.card:visible').count(),0);
  await p.locator('#limpar').click();
  await p.fill('.busca','oclusao GTAO');
  assert(await p.locator('#t-gtao').isVisible());
  await p.fill('.busca','wind waves');
  assert.equal(await p.locator('.card:visible').count(),1);
  await p.locator('#limpar').click();
  await p.locator('#situacoes summary').click();
  await p.locator('.chip[href="#t-reflexo"]').first().click();
  assert(await p.locator('#t-reflexo').isVisible());
  evidencias.cenarios.push('390 px, busca em dois idiomas, acentos, filtro, estados vazio e limpo, atalho');
  const escolhas=['vento','foco','bioluz','carpas','fluxo'];
  for(const [i,c] of cenas.entries()){
    const id=escolhas[i],rota='/cenas/'+c.id;
    await p.locator('#cenas a[href="'+raiz+rota+'"]').click();
    await p.waitForURL(base+rota);
    assert.equal(await p.locator('.etapas li').count(),c.etapas.length);
    assert.equal(await p.locator('h1').textContent(),c.nome);
    assert.equal(await p.locator('a[href*="instagram"]').getAttribute('href'),reelURL(c));
    await tamanho(p);
    await p.locator('.etapas img').first().evaluate(el=>el.decode());
    await captura(p,c.id);
    const etapa=c.etapas.findIndex(t=>t[3].split(' ').includes(id))+1;
    await p.locator('#etapa-'+etapa+' a.link[href="'+raiz+'/t/'+id+'"]').click();
    await p.waitForURL(base+'/t/'+id);
    await tamanho(p);
    await comparar(p,id);
    if(animados.includes(id))await movimento(p,id);
    await p.evaluate(()=>scrollTo(0,0));
    await captura(p,id);
    await registrarComparacao(p,id);
    await copiar(p);
    const destino=rota+'#etapa-'+etapa;
    await p.locator('a[href="'+raiz+destino+'"]').click();
    await p.waitForURL(base+destino);
    assert.equal(await p.locator(':target').getAttribute('id'),'etapa-'+etapa);
    await p.locator('.principal [aria-controls=menu]').tap();
    await p.locator('[data-page=scenes]').tap();
    await p.waitForURL(base+'/#cenas');
    evidencias.cenarios.push(c.id+' → '+id+' → etapa '+etapa+' → capa, comparação e cópia');
  }
  for(const [id,extras] of Object.entries({particulas:['polen','petalas','respingos'],causticas:['rede'],refracao:['refracao'],grao:['grao']})){
    await ir(p,'/t/'+id);
    await p.waitForSelector('.controle button[aria-pressed]');
    await copiar(p);
    for(const k of extras)await movimento(p,k);
  }
  for(const id of ['halation','flare','bloom#halo','reflexo#espelho','pcss','gtao']){
    await ir(p,'/t/'+id);
    await p.waitForSelector('.controle button[aria-pressed]');
    const k=id.split('#').at(-1);
    await comparar(p,k);
    await p.evaluate(()=>scrollTo(0,document.querySelector(':target')?.offsetTop||0));
    await captura(p,k);
    await registrarComparacao(p,k);
  }
  await p.close();
  const desktop=await pagina(false);
  await desktop.emulateMedia({reducedMotion:'no-preference'});
  await ir(desktop,'/');
  await captura(desktop,'biblioteca-escuro');
  await desktop.keyboard.press('/');
  assert(await desktop.locator('.busca').evaluate(e=>e===document.activeElement));
  await desktop.keyboard.press('Tab');
  assert(await desktop.locator('#filtros summary').evaluate(e=>e===document.activeElement));
  await desktop.keyboard.press('Enter');
  await desktop.keyboard.press('Tab');
  assert(await desktop.locator('#tipo').evaluate(e=>e===document.activeElement));
  await desktop.keyboard.press('Tab');
  assert(await desktop.locator('#objetivo').evaluate(e=>e===document.activeElement));
  for(const [area,count] of Object.entries({m:11,p:6,s:13,l:8,a:11,f:10})){
    await desktop.selectOption('#area',area);
    assert.equal(await desktop.locator('.card:visible').count(),count,area);
  }
  await desktop.selectOption('#area','');
  await desktop.locator('.principal [href="'+raiz+'/glossario"]').click();
  await desktop.fill('.busca','PCSS');
  const linha=desktop.locator('[data-indice="pcss"]');
  await linha.focus();
  await desktop.keyboard.press('Enter');
  assert(await desktop.locator('#pcss .conceito').isVisible());
  await captura(desktop,'glossario-escuro');
  await desktop.locator('#pcss a[href="'+raiz+'/prompts#pcss"]').click();
  await desktop.selectOption('#engine','three');
  await desktop.selectOption('#plataforma','web');
  await desktop.locator('[value=adicionar]').focus();
  await desktop.keyboard.press('ArrowRight');
  await desktop.locator('.cop').click();
  const copiado=await desktop.evaluate(()=>navigator.clipboard.readText());
  assert(copiado.includes('Three.js')&&copiado.includes(l('Browser','Navegador'))&&copiado.includes(l('blocker that was found','bloqueador encontrado')));
  await captura(desktop,'prompt-escuro');
  await ir(desktop,'/');
  await desktop.fill('.busca',l('wind','vento'));
  await desktop.locator('#t-vento .mais').click();
  await desktop.waitForSelector('canvas');
  assert.equal(await desktop.locator('.tocar').textContent(),l('Pause','Pausar'));
  await desktop.locator('.tocar').click();
  const rect=await desktop.locator('.cmp').boundingBox();
  await desktop.mouse.move(rect.x+rect.width*.32,rect.y+50);
  await desktop.mouse.down();
  await desktop.mouse.move(rect.x+rect.width*.8,rect.y+50,{steps:8});
  await desktop.mouse.up();
  assert(Number(await desktop.inputValue('input'))>70);
  await tamanho(desktop);
  await captura(desktop,'desktop');
  evidencias.cenarios.push('1280 px, tema escuro, seis categorias e contagens, animação automática, pausa e arraste');
  assert.deepEqual(falhas,[]);
  console.log(evidencias);
} finally {
  fs.writeFileSync(pasta+'/resultados.json',JSON.stringify(evidencias,null,2));
  await browser.close();
}
