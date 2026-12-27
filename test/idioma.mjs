// Aceitação da troca de língua no Brave. Guarde a pasta de evidência fora de public/.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,pasta]=process.argv.slice(2);
assert(site&&pasta,'Informe URL e pasta de evidências.');
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE,headless:true});
const rel={site,data:new Date(),versao:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),navegador:browser.version(),casos:[],telas:[],erros:[]};
// O navegador pede português em todos os casos. O endereço sem escolha continua em inglês.
async function abrir(width,extra={}){
  const contexto=await browser.newContext({locale:'pt-BR',viewport:{width,height:width>900?900:844},hasTouch:width<900,isMobile:width<900,reducedMotion:'reduce',...extra});
  const p=await contexto.newPage();
  p.setDefaultTimeout(30000);
  p.on('pageerror',e=>rel.erros.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)rel.erros.push(r.url())});
  return p;
}
const lang=p=>p.locator('html').getAttribute('lang');
const em=async(p,caminho,lingua)=>{
  await p.waitForURL(site+caminho);
  await p.waitForFunction(v=>document.documentElement.lang===v,lingua);
  rel.casos.push(caminho+' em '+lingua);
};
try{
  const p=await abrir(390);
  await p.goto(site+'/');
  await em(p,'/','en');
  assert.equal(await p.title(),'Visual techniques for games');
  // Endereços antigos com âncora abrem a mesma ficha.
  await p.goto(site+'/glossario#z-fighting');
  await p.locator('#z-fighting .conceito').waitFor();
  assert.equal(await lang(p),'en');
  // O botão leva à mesma ficha em português e guarda a escolha.
  await p.locator('[data-idioma=pt]').tap();
  await em(p,'/pt/glossario#z-fighting','pt-BR');
  await p.locator('#z-fighting .conceito').waitFor();
  await p.goto(site+'/t/vento');
  await em(p,'/pt/t/vento','pt-BR');
  await p.goto(site+'/prompts#vento&modo=corrigir&engine=godot');
  await em(p,'/pt/prompts#vento&modo=corrigir&engine=godot','pt-BR');
  await p.locator('#engine:enabled').waitFor();
  assert.equal(await p.inputValue('#engine'),'godot');
  assert((await p.locator('#texto').innerText()).includes('escorregar'));
  await p.locator('[data-idioma=en]').tap();
  await em(p,'/prompts#vento&modo=corrigir&engine=godot','en');
  await p.locator('#engine:enabled').waitFor();
  assert((await p.locator('#texto').innerText()).includes('slips'));
  await p.goto(site+'/pt/');
  await em(p,'/','en');
  // ?lang= guarda a escolha, sai do endereço e preserva o restante.
  await p.goto(site+'/?lang=pt#t-vento');
  await em(p,'/pt/#t-vento','pt-BR');
  assert(await p.locator('#t-vento').isVisible());
  await p.reload();await em(p,'/pt/#t-vento','pt-BR');
  await p.goto(site+'/glossario?lang=en#cpu');
  await em(p,'/glossario#cpu','en');
  await p.goto(site+'/t/aa?lang=fr');
  await em(p,'/t/aa','en');
  // Após a troca, voltar leva à página anterior, sem repetir a mesma ficha na outra língua.
  await p.goto(site+'/#q=wind');
  await p.locator('#t-vento .mais').tap();
  await p.waitForURL(site+'/t/vento');
  await p.locator('[data-idioma=pt]').tap();
  await em(p,'/pt/t/vento','pt-BR');
  assert.equal(await p.locator('[data-volta]').textContent(),'← Voltar à biblioteca');
  await p.locator('[data-volta]').tap();
  await em(p,'/pt/#q=wind','pt-BR');
  assert(await p.locator('#t-vento').isVisible());
  await p.context().close();
  // Sem JavaScript, o link do botão ainda troca a língua.
  const semJs=await abrir(390,{javaScriptEnabled:false});
  await semJs.goto(site+'/t/vento');
  await semJs.locator('[data-idioma=pt]').tap();
  await semJs.waitForURL(site+'/pt/t/vento');
  assert.equal(await lang(semJs),'pt-BR');
  await semJs.context().close();
  // Telas nas duas línguas: sem rolagem lateral, sem texto cortado e sem controles sobrepostos no topo.
  for(const largura of [320,360,390,1280]){
    const t=await abrir(largura);
    for(const raiz of ['','/pt'])for(const rota of ['/','/glossario','/prompts','/matsynth','/t/vento','/t/pcss','/cenas/cabine']){
      if(raiz&&rota==='/')await t.goto(site+'/?lang=pt');
      else if(!raiz&&rota==='/')await t.goto(site+'/?lang=en');
      else await t.goto(site+raiz+rota);
      assert.equal(await lang(t),raiz?'pt-BR':'en');
      if(['/','/glossario'].includes(rota))await t.locator('.laboratorio canvas').waitFor();
      if(rota==='/prompts')await t.locator('#engine:enabled').waitFor();
      const problemas=await t.evaluate(()=>{
        const p=[];
        if(document.documentElement.scrollWidth>innerWidth)p.push('rolagem lateral '+document.documentElement.scrollWidth);
        const topo=[...document.querySelector('.principal').children].map(e=>e.getBoundingClientRect());
        topo.forEach((r,i)=>{
          if(r.right>innerWidth||r.left<0)p.push('topo fora da tela '+i);
          // As margens do botão de tema já invadem 6 px no celular.
          if(i&&r.left<topo[i-1].right-7)p.push('topo sobreposto '+i);
        });
        for(const e of document.querySelectorAll('button,.principal a,.pe,.chip,.faixa a,.guia-mat,legend,h1,h2,h3')){
          if(e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')p.push('cortado: '+e.textContent.trim().slice(0,50));
        }
        return p;
      });
      const nome=(raiz?'pt':'en')+(rota==='/'?'-inicio':rota.replaceAll('/','-'))+'-'+largura;
      await t.screenshot({path:pasta+'/'+nome+'.png'});
      rel.telas.push({nome,problemas});
    }
    await t.context().close();
  }
  assert.deepEqual(rel.telas.filter(t=>t.problemas.length),[]);
  assert.deepEqual(rel.erros,[]);
  rel.aprovado=true;
  console.log(rel.casos.length+' trocas e endereços, '+rel.telas.length+' telas em quatro larguras e duas línguas.');
}finally{
  fs.writeFileSync(pasta+'/idioma.json',JSON.stringify(rel,null,2));
  await browser.close();
}
