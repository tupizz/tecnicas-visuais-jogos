// Aceitação em Brave. Use uma pasta fora da raiz publicada.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
import {l} from '../src/textos.js';
const [site,pasta]=process.argv.slice(2);
assert(site&&pasta,'Informe URL e pasta de evidências.');
const raiz=l('','/pt'),base=site+raiz;
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE,headless:true});
const rel={base,data:new Date(),versao:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  navegador:browser.version(),entradas:[],erros:[],pedidos:[],imagens:{}};
const foto=(p,n)=>p.screenshot({path:pasta+'/mat-'+n+'.png'});
const ir=(p,path)=>p.goto(base+path,{waitUntil:'domcontentloaded'});
async function abrir(width){
  const p=await browser.newPage({locale:l('en-US','pt-BR'),viewport:{width,height:width===320?680:884},hasTouch:width<900,isMobile:width<900,reducedMotion:'reduce'});
  p.setDefaultTimeout(16000);
  p.on('pageerror',e=>rel.erros.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)rel.erros.push(r.url())});
  await p.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(site).origin});
  return p;
}
const semCorte=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url());
const pronto=async p=>p.waitForFunction(()=>{
  const c=document.querySelector('#amostra canvas');
  return c&&!c.hasAttribute('aria-busy')&&c.getAttribute('aria-label').includes('. ')&&
    !document.querySelector('#amostra [role=status]').textContent&&c.getContext('2d').getImageData(0,0,12,12).data.some((v,i)=>i%4!==3&&v);
});
async function registrar(p,nome,captura=true){
  await pronto(p);
  const hash=await p.locator('canvas').evaluate(async c=>{
    const px=c.getContext('2d').getImageData(0,0,c.width,c.height);
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',px.data)),n=>n.toString(16).padStart(2,'0')).join('');
  });
  rel.imagens[nome]=hash;
  if(captura)await p.locator('canvas').screenshot({path:pasta+'/mapa-'+nome+'.png'});
  return hash;
}
const botao=(k,v)=>'[data-chave="'+k+'"][value="'+v+'"]';
const selecionar=async(p,k,v)=>{
  const b=p.locator(botao(k,v));
  await b.click();
  assert.equal(await b.getAttribute('aria-pressed'),'true');
  await pronto(p);
};
async function desktop(){
  const p=await abrir(1240);
  await ir(p,'/');
  await p.locator('.busca:enabled').fill('Matsynth');
  assert.equal(await p.locator('.card:visible').count(),8);
  assert.equal(await p.locator('.convite').getAttribute('href'),raiz+'/prompts#matsynth');
  assert(!await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/materiais|matsynth/.test(r.name))));
  await foto(p,'busca');
  await p.locator('.guia-mat').click();
  await pronto(p);
  rel.entradas=await p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].map(r=>({url:new URL(r.name).pathname,bytes:r.transferSize})));
  assert.equal(rel.entradas.filter(r=>r.url.startsWith('/materiais/')).length,3);
  assert(!rel.entradas.some(r=>r.url.includes('disp')));
  await foto(p,'desktop');
  const inicial=await registrar(p,'piso-17');
  await p.locator('#luz').press('ArrowRight');
  assert.equal(await p.locator('#graus').innerText(),'136°');
  await p.locator('#luz').fill('315');
  assert.notEqual(await registrar(p,'piso-315'),inicial);
  await p.locator('#reiniciar').click();
  const resultados=[];
  for(const tipo of ['piso','chuva','casca']){
    await selecionar(p,'tipo',tipo);
    for(const seed of ['17','83']){
      await selecionar(p,'seed',seed);
      const nome=tipo+'-'+seed;
      for(const mapa of ['final','diff','nor_gl','rough','disp']){
        await selecionar(p,'mapa',mapa);
        resultados.push(await registrar(p,mapa==='final'?nome:nome+'-'+mapa,seed==='17'||mapa==='final'));
        assert.equal(await p.locator('#luz').isDisabled(),mapa!=='final');
        assert.equal(await p.locator('#png').getAttribute('href'),mapa==='final'?null:'/materiais/'+nome+'-'+mapa+'.png');
      }
    }
    await selecionar(p,'seed','17');
    await selecionar(p,'mapa','final');
    await p.locator('#luz').fill('315');
    assert.notEqual(await registrar(p,tipo+'-315'),rel.imagens[tipo+'-17']);
    await p.locator('#luz').fill('135');
  }
  assert.equal(new Set(resultados).size,30,'Seis materiais e cinco visualizações por material');
  for(const [escala,metros] of [['0.5',l('0.5 m','0,5 m')],['2','2 m'],['4','4 m']]){
    await selecionar(p,'escala',escala);
    assert.equal(await p.locator('#largura').innerText(),metros);
    assert.notEqual(await registrar(p,'casca-'+escala),rel.imagens['casca-17']);
  }
  await p.click('#girar');
  await p.waitForFunction(()=>document.querySelector('#graus').textContent!=='135°');
  await p.click('#girar');
  const pausado=await p.locator('#graus').innerText();
  await p.waitForTimeout(180);
  assert.equal(await p.locator('#graus').innerText(),pausado);
  await p.click('#reiniciar');
  assert.equal(await registrar(p,'reinicio',false),inicial);
  await p.click('#girar');
  await p.click('[href="#gerar"]');
  await p.waitForFunction(()=>document.querySelector('#girar').textContent===(document.documentElement.lang==='en'?'Turn light':'Girar luz'));
  await p.locator('.ped .cop').first().click();
  assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/5a34614fb7f1a9ef6c55a04848bae5c9c2a77e18/);
  await p.locator('[data-volta]').click();
  await p.waitForURL(base+'/#q=Matsynth');
  await p.locator('#t-pbr .mais').click();
  await p.locator('.contexto .guia-mat').click();
  await p.waitForURL(base+'/matsynth');
  await p.locator('.principal [href="'+raiz+'/glossario"]').click();
  await p.locator('.busca:enabled').fill('mat synth');
  await p.locator('.resultado .guia-mat').waitFor();
  assert.equal(await p.locator('.indice a:visible').count(),7);
  await p.close();
}
async function celular(width){
  const p=await abrir(width);
  await ir(p,'/matsynth');
  await pronto(p);
  await semCorte(p);
  await foto(p,width+'-inicio');
  const inicial=await registrar(p,'inicio-'+width,false);
  assert.equal(await p.locator('#graus').innerText(),'135°');
  await p.tap(botao('tipo','chuva'));
  assert.notEqual(await registrar(p,'chuva-'+width,false),inicial);
  await p.tap(botao('mapa','rough'));
  await pronto(p);
  await foto(p,width+'-chuva');
  await p.tap(botao('tipo','casca'));
  await p.tap(botao('seed','83'));
  await p.tap(botao('escala','4'));
  await p.tap(botao('mapa','final'));
  await pronto(p);
  await p.tap('#reiniciar');
  assert.equal(await registrar(p,'reinicio-'+width,false),inicial);
  await p.tap('button[data-tema]');
  await p.evaluate(()=>scrollTo(0,0));
  await foto(p,width+'-claro');
  assert.equal(await p.locator('html').getAttribute('data-tema'),'claro');
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
  await semCorte(p);
  await p.locator('#medidas').evaluate(el=>el.scrollIntoView());
  await foto(p,width+'-medidas');
  if(width===390){
    await p.tap('#unity a.pedido');
    await p.locator('#assunto:enabled').waitFor();
    assert.equal(await p.locator('#assunto').inputValue(),'matsynth');
    assert.equal(await p.locator('#engine').inputValue(),'unity');
    await p.selectOption('#plataforma','android');
    for(const [engine,canal] of [['unity','Metallic Alpha'],['godot','ORMMaterial3D'],['unreal','DirectX'],['three','roughnessMap']]){
      await p.selectOption('#engine',engine);
      for(const [modo,trecho] of [['adicionar','wet 0'],['corrigir',l('raised joints','juntas salientes')],['otimizar',l('peak memory','pico de memória')]]){
        await p.locator('label').filter({has:p.locator('[name=modo][value='+modo+']')}).tap();
        const texto=await p.locator('#texto').textContent();
        assert([canal,trecho,'Android','Matsynth'].every(t=>texto.includes(t)));
        rel.pedidos.push({engine,modo,canal,trecho});
      }
    }
    await p.tap('.cop');
    await p.getByText(l('Prompt copied.','Prompt copiado.'),{exact:true}).waitFor();
    assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await p.locator('#texto').textContent());
    await foto(p,'prompt');
    await p.tap('#ver');
    await pronto(p);
  }
  await p.close();
}
async function recuperacao(){
  const p=await abrir(960);
  await p.route('**/*-disp.png',r=>r.abort(),{times:1});
  await ir(p,'/matsynth');
  await pronto(p);
  await p.click(botao('mapa','disp'));
  await p.locator('#tentar').waitFor();
  await p.click('#tentar');
  await pronto(p);
  await p.click(botao('mapa','final'));
  await p.click(botao('tipo','casca'));
  // A leitura do Canvas no Brave varia entre contextos isolados.
  const antes=await registrar(p,'antes-da-troca',false);
  await p.evaluate(()=>{
    for(const v of ['disp','rough','final'])document.querySelector('[value="'+v+'"]').click();
  });
  assert.equal(await registrar(p,'troca-rapida',false),antes);
  rel.recuperacao='Falha de rede simulada ao abrir altura, nova tentativa e troca rápida.';
  await p.close();
}
try{
  await desktop();
  await celular(320);
  await celular(390);
  await recuperacao();
  assert.deepEqual(rel.erros,[]);
  rel.aprovado=true;
  console.log('6 conjuntos × 5 vistas, 3 escalas extras, luz, pausa e reinício, 12 pedidos, busca, retorno e recuperação.');
}finally{
  await browser.close();
  fs.writeFileSync(pasta+'/matsynth.json',JSON.stringify(rel,null,2));
}
