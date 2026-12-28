// Aceitação no Brave. Guarde a pasta de evidência fora de public/.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {l,termos} from '../src/textos.js';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,pasta]=process.argv.slice(2);
assert(site&&pasta,'Informe URL e pasta de evidências.');
const raiz=l('','/pt'),base=site+raiz;
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE,headless:true});
const rel={base,data:new Date(),versao:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  navegador:browser.version(),casos:[],erros:[]};
const tela=async(p,n)=>p.screenshot({path:pasta+'/'+n+'.png'});
const url=id=>base+'/glossario#'+id;
const aguardar=async(p,id)=>p.waitForSelector('[data-estudo="'+id+'"] canvas',{state:'visible'});
async function abrir(w){
  const p=await browser.newPage({locale:l('en-US','pt-BR'),viewport:{width:w,height:w>900?940:844},hasTouch:w<900,isMobile:w<900,reducedMotion:'reduce'});
  p.on('pageerror',e=>rel.erros.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)rel.erros.push(r.url())});
  p.setDefaultTimeout(9500);
  return p;
}
const enorme=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url());
try{
  const p=await abrir(390);
  await p.goto(base+'/glossario');
  await aguardar(p,'recursao');await tela(p,'indice-390');
  rel.inicial=await p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].map(r=>[r.name,r.transferSize]));
  assert.equal(rel.inicial.filter(([url])=>/lab\/(tempo|jogo|mundo|material|imagem)\.js/.test(url)).length,1);
  const par=await p.evaluateHandle(()=>document.createElement('canvas'));
  const altura=165;
  await par.evaluate((c,h)=>{c.width=1120;c.height=h*8},altura);
  for(const [i,{id}] of termos.entries()){
    await p.goto(url(id));
    await aguardar(p,id);
    const alvo=p.locator('#'+id+' .laboratorio');
    const faixa=alvo.locator('input').first();
    assert.equal(await p.locator('canvas').count(),1,id);
    await enorme(p);

    const amostra=async lado=>{
      const valor=await alvo.evaluate((e,{c,i,id,lado,h})=>{
        const tela=e.querySelector('canvas'),ctx=c.getContext('2d');
        const x=i%2*560+279*lado,y=Math.floor(i%16/2)*h;
        ctx.fillStyle='#161616';ctx.fillRect(x,y,280,h);
        ctx.font='14px monospace';ctx.fillStyle='#f4f5ff';ctx.fillText(id+' · '+(lado?'depois':'antes'),x+6,y+18);
        ctx.drawImage(tela,x+3,y+23,273,137);
        return [Array.from(e.querySelector('output').children,n=>n.textContent).join(' '),tela.toDataURL()];
      },{c:par,i,id,lado,h:altura});
      return valor;
    };
    const [antes,figura]=await amostra(0);
    const inicio=Number(await faixa.inputValue());
    const passos={perfil:5,colisao:1,fsm:2,raio:18,aliasing:40,wfc:1};
    if(passos[id]){
      for(let j=0;j<passos[id];j++)await faixa.press('ArrowRight');
    }else await faixa.press(inicio===Number(await faixa.getAttribute('max'))?'Home':'End');
    const [depois,modificada]=await amostra(1);
    const fim=Number(await faixa.inputValue());
    const imagemMudou=modificada!==figura;
    if(!imagemMudou)rel.erros.push(id+' não alterou o desenho');
    if(['gpu','z-fighting','aspereza','gtao','fluxo','navmesh','particulas','recursao','raio'].includes(id))await tela(p,id+'-mudanca');
    const botao=alvo.locator('[data-modo]');
    if(await botao.count()){
      const inicial=await botao.getAttribute('aria-pressed');
      await botao.tap();
      assert.notEqual(await botao.getAttribute('aria-pressed'),inicial,id);
      if(['recursao','fluxo','overdraw','normal','profundidade'].includes(id)){
        assert(await alvo.locator('canvas').evaluate((e,v)=>e.toDataURL()!==v,modificada),id+' sem diagnóstico');
        await tela(p,id+'-diagnostico');
      }
    }
    if(await alvo.locator('input').count()>1)await alvo.locator('input').last().press('Home');
    await alvo.locator('[data-repor]').tap();
    assert.equal(await faixa.inputValue(),String(inicio));
    const reinicio=await alvo.locator('canvas').evaluate((e,v)=>e.toDataURL()===v,figura);
    if(!reinicio)rel.erros.push(id+' não restaurou a imagem');
    assert.equal(await alvo.locator('output>*').evaluateAll(ns=>ns.map(n=>n.textContent).join(' ')),antes);
    rel.casos.push({id,inicio,fim,antes,depois,imagemMudou,reinicio});
    if(i%16===15||i===termos.length-1){
      const img=await par.evaluate(c=>c.toDataURL('image/jpeg',.91).split(',')[1]);
      fs.writeFileSync(pasta+'/prancha-'+Math.floor(i/16)+'.jpg',Buffer.from(img,'base64'));
      await par.evaluate(c=>c.width=c.width);
    }
  }
  assert.equal(rel.casos.length,61);
  await p.goto(url('fluxo'));
  await aguardar(p,'fluxo');
  const animar=p.locator('#fluxo [data-animar]');
  assert.equal(await animar.textContent(),l('Animate','Animar'));
  await animar.tap();
  const canvas=p.locator('canvas');
  const estado=()=>canvas.evaluate(e=>e.toDataURL());
  const frame=await estado();await p.waitForTimeout(220);assert(frame!==await estado());
  await animar.tap();const parado=await estado();await p.waitForTimeout(175);assert(parado===await estado());
  await p.locator('#fluxo summary').tap();
  await p.waitForSelector('canvas',{state:'detached'});
  await p.goto(url('recursao'));
  await aguardar(p,'recursao');
  await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));
  await p.waitForSelector('canvas',{state:'detached'});
  await p.evaluate(()=>document.getElementById('recursao').scrollIntoView());
  await aguardar(p,'recursao');
  await p.locator('button[data-tema]').tap();
  await tela(p,'claro');
  await p.goto(base+'/t/vento');
  assert.equal(await p.locator('html').getAttribute('data-tema'),'claro');
  await p.locator('h1').tap();
  assert.equal(await p.locator('html').getAttribute('data-tema'),'claro');
  await p.locator('button[data-tema]').tap();
  assert.equal(await p.locator('html').getAttribute('data-tema'),'escuro');
  await p.close();
  const d=await abrir(1320);
  await d.goto(base+'/');
  await d.locator('[data-page=lab]').click();
  await d.locator('#hit-term-recursao a').click();
  await aguardar(d,'recursao');await tela(d,'inicio');
  await d.goto(url('aspereza'));await aguardar(d,'aspereza');await tela(d,'material');
  await d.locator('[data-indice="recursao"]').press('Enter');
  assert(await d.locator('#recursao summary').evaluate(e=>e===document.activeElement));
  await aguardar(d,'recursao');await tela(d,'arvore');
  await d.goBack();await aguardar(d,'aspereza');
  await d.goto(url('navmesh'));await aguardar(d,'navmesh');
  await d.locator('#navmesh [data-modo]').click();await tela(d,'caminho');
  await d.goto(base+'/#q=vento');
  await d.locator('.principal a[href="'+raiz+'/glossario"]').click();
  await d.locator('[data-indice="cpu"]').click();
  await aguardar(d,'cpu');
  await d.locator('[data-volta]').click();
  await d.waitForURL(base+'/#q=vento');
  assert.equal(await d.inputValue('.busca'),'vento');
  await d.close();
  const menor=await abrir(320);
  for(const id of ['recursao','cadencia','mip-streaming','pcss','checkpoint']){
    await menor.goto(url(id));await aguardar(menor,id);
    await enorme(menor);await tela(menor,id+'-320');
  }
  await menor.close();
  assert.deepEqual(rel.erros,[]);
  rel.completo=true;console.log(rel.casos.length+'/61 verificados, incluindo reinício e navegação.');
}finally{
  fs.writeFileSync(pasta+'/laboratorio.json',JSON.stringify(rel,null,2));
  await browser.close();
}
