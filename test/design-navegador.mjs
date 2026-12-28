// Brave real. Tela, toque, perda de foco e redução de movimento podem ser simulados.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,pasta]=process.argv.slice(2);
assert(site&&pasta,'Informe a URL e o diretório de evidências.');
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const rel={site,data:new Date(),versao:git('rev-parse','HEAD'),alteracoes:git('status','--short'),
  so:[os.platform(),os.release(),os.arch()],node:process.version,navegador:browser.version(),
  comando:'node test/design-navegador.mjs '+site+' '+pasta,
  simulado:['Toque e dimensões de celular no Brave','Evento blur e cancelamento de ponteiro','Preferência de movimento'],
  cenarios:[],telas:[],erros:[],acessibilidade:[],rede:[]};
function conferir(caso,obtido,esperado){
  rel.cenarios.push({caso,obtido,esperado});
  assert.deepEqual(obtido,esperado,caso);
}
async function abrir(width,reduce=false){
  const mobile=width<=768;
  const p=await browser.newPage({viewport:{width,height:mobile?844:900},hasTouch:mobile,isMobile:mobile,
    reducedMotion:reduce?'reduce':'no-preference'});
  p.setDefaultTimeout(15000);
  p.on('pageerror',e=>rel.erros.push(e.message));
  p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)rel.erros.push(r.url())});
  p.on('request',r=>{
    if(!r.url().startsWith(site+'/')&&r.url().startsWith('http'))rel.rede.push({pagina:p.url(),destino:r.url(),tipo:r.resourceType()});
  });
  return p;
}
async function tela(p,nome){
  await p.waitForFunction(()=>document.readyState==='complete');
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true)))));
  const info=await p.evaluate(()=>({
    largura:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,
    cortes:[...document.querySelectorAll('button,h1,h2,h3,label,.medidas strong')].filter(el=>el.offsetParent&&el.scrollWidth>el.clientWidth+1).map(el=>el.textContent),
    bytes:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((s,v)=>s+v.encodedBodySize,0),
    fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
    dcl:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd
  }));
  rel.telas.push({nome,...info});
  assert(!info.overflow,nome);
  assert.deepEqual(info.cortes,[],nome);
  await p.screenshot({path:pasta+'/'+nome+'.png'});
}
const valores=p=>p.locator('.medidas strong').allTextContents();
const preencher=async(p,id,n)=>p.locator('#'+id).fill(String(n));
async function fluxo(width){
  const p=await abrir(width,width<500);
  const mobile=width<500;
  const acao=sel=>p.locator(sel)[mobile?'tap':'click']();
  const tipo=mobile?'toque':'teclado';
  await p.goto(site+'/');
  await p.locator('.busca:enabled').waitFor();
  conferir(tipo+' · página inicial sem módulos do guia',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.includes('/design/')).length),0);
  if(mobile)await acao('[aria-controls=menu]');
  await acao('[data-page=design]');
  await p.waitForURL(site+'/design');
  await acao('.livros [href="#capitulos"]');
  await p.locator('.procurar input').fill('Swink 13');
  conferir(tipo+' · busca específica',await p.locator('.livro li:visible').count(),1);
  await acao('#swink-13 a:first-child');
  await p.waitForURL(site+'/design/controle#salto');
  conferir('protocolo de salto',await p.locator('#salto').getByText('Maddy Thorson',{exact:false}).count(),1);
  await acao('[data-volta]');
  await p.waitForURL(site+'/design#q=Swink+13');
  conferir('voltar à busca de capítulo',await p.locator('.procurar input').inputValue(),'Swink 13');
  await p.locator('.procurar input').fill('Sellers capítulo 9');
  await acao('#sellers-9 a:first-child');
  await p.waitForURL(site+'/design/sorte#serie');
  await acao('[data-idioma=pt]');
  await p.waitForURL(site+'/pt/design/sorte#serie');
  conferir('idioma e destino',await p.locator('#serie h2').innerText(),'Conte as sequências que alguém pode enfrentar');
  await p.goto(site+'/pt/');
  await p.locator('.busca').fill('input delay');
  await acao('.cards [href="/pt/design/atraso#ensaio"]');
  await p.locator('#segurar').waitFor();
  await acao('[data-volta]');
  await p.waitForURL(site+'/pt/#q=input+delay');
  conferir('voltar à busca geral',await p.locator('.busca').inputValue(),'input delay');
  await p.locator('.busca').fill('Swink 15');
  await acao('.cards [href="/pt/design/controle#piso"]');
  await acao('#piso a[href="/pt/t/sombra"]');
  await acao('.contexto a[href="/pt/design/controle#piso"]');
  await p.waitForURL(site+'/pt/design/controle#piso');
  await p.goto(site+'/pt/design/atraso');
  await p.locator('#repetir').waitFor();
  const base=await valores(p);
  conferir(tipo+' · pista 750 ms',base,['8 m 1.750 ms','9 m 1.750 ms']);
  await acao('#sinal');
  conferir('sem marca, mesmo resultado',await valores(p),base);
  conferir('marca removida',await p.locator('.marca:visible').count(),0);
  await preencher(p,'atraso',200);
  await acao('#repetir');
  await p.waitForFunction(()=>document.querySelector('.medidas').textContent.includes('1.950'));
  conferir('atraso nas duas bordas',await valores(p),['8 m 1.750 ms','9 m 1.950 ms']);
  await preencher(p,'parede',16);
  await preencher(p,'freio',4);
  conferir('12 m sem barreira', (await valores(p))[1],'12 m 2.950 ms');
  await acao('#zerar');
  const segurar=p.locator('#segurar');
  if(mobile){
    await segurar.tap();
    assert(Number(await p.inputValue('#gesto'))<750);
    await p.locator('#segurar').dispatchEvent('pointerdown',{pointerId:1,button:0,isPrimary:false});
    await acao('#zerar');
    await acao('#repetir');
    conferir('movimento reduzido mostra o fim',await p.locator('.veiculo').first().getAttribute('transform'),'translate(306 0)');
  }else{
    await segurar.focus();
    await p.keyboard.down('Space');
    await p.waitForTimeout(200);
    await p.keyboard.down('Space');
    await p.waitForTimeout(80);
    await p.keyboard.up('Space');
    conferir('soltar apaga a instrução de soltar',
      (await p.locator('.medidas').textContent()).includes('Solte para frear'),false);
    const duracao=Number(await p.inputValue('#gesto'));
    conferir('tecla repetida mantém o gesto',duracao>=200&&duracao<=1500,true);
    await acao('#zerar');
    await p.keyboard.press('Shift+Tab');
    conferir('foco visível após Tab',await p.evaluate(()=>document.activeElement.matches(':focus-visible')),true);
    await segurar.focus();
    await p.keyboard.down('Enter');
    await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
    await p.keyboard.up('Enter');
    conferir('perda de foco cancela o gesto',await valores(p),base);
    await segurar.hover();
    await p.mouse.down();
    await segurar.dispatchEvent('pointercancel',{pointerId:1});
    await p.mouse.up();
    conferir('cancelamento de ponteiro',await valores(p),base);
    await acao('#repetir');
    await acao('#zerar');
    await p.waitForTimeout(100);
    conferir('restauração interrompe a repetição',await p.locator('.veiculo').first().getAttribute('transform'),'translate(306 0)');
  }
  await preencher(p,'gesto',0);
  conferir('sem gesto',await valores(p),['0 m 0 ms','0 m 0 ms']);
  await acao('#zerar');
  conferir('restaurar pista',await valores(p),base);
  await p.goto(site+'/pt/design/economia');
  await p.locator('#investir').waitFor();
  conferir('compras ativas',await valores(p),['8','40','0','4']);
  await preencher(p,'demora',1);
  await acao('.registros summary');
  conferir('atraso de um turno',await p.locator('tbody td:last-child').allTextContents().then(a=>a.slice(0,4)),['2','2','4','0']);
  await acao('#investir');
  conferir('poupança sem compras',await valores(p),['8','8','0','0']);
  await preencher(p,'inicial',0);
  await preencher(p,'producao',0);
  conferir('bloqueio sem produção',await valores(p),['0','0','48','0']);
  await acao('#zerar');
  conferir('restaurar oficina',await valores(p),['8','40','0','4']);
  await p.goto(site+'/pt/design/sorte');
  await p.locator('#intervalo').waitFor();
  conferir('início e partida inteira',await valores(p),['0%','31,64%','0%','90,41%']);
  await preencher(p,'intervalo',1);
  conferir('prêmio certo',await valores(p),Array(4).fill('0%'));
  await acao('#zerar');
  await preencher(p,'sequencia',16);
  const probs=await valores(p);
  conferir('série do tamanho da partida',probs[1],probs[3]);
  await acao('#zerar');
  conferir('restaurar sorte',await valores(p),['0%','31,64%','0%','90,41%']);
  await p.context().close();
}
try{
  for(const w of [1360,390])await fluxo(w);
  for(const width of [320,390,768,1360]){
    const p=await abrir(width,true);
    for(const lang of ['en','pt']){
      const prefixo=lang==='en'?'':'/pt';
      for(const rota of ['','/atraso','/controle#salto','/impacto','/economia','/sorte','/teste','#swink']){
        const nome=[lang,width,rota.replace(/\W/g,'')||'inicio'].join('-');
        await p.goto(site+prefixo+'/design'+rota);
        if(lang==='pt')await p.click('button[data-tema]');
        assert.equal(p.url(),site+prefixo+'/design'+rota);
        if(rota.includes('#'))await p.locator(':target').evaluate(el=>el.scrollIntoView());
        assert.equal(await p.evaluate(()=>document.documentElement.dataset.tema==='claro'),lang==='pt');
        await tela(p,nome);
        if(process.env.AXE&&[320,1360].includes(width)){
          await p.addScriptTag({path:process.env.AXE});
          const achados=await p.evaluate(async()=>(await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
          rel.acessibilidade.push({nome,achados});
        }
        if(lang==='pt')await p.click('button[data-tema]');
      }
    }
    await p.context().close();
  }
  assert.deepEqual(rel.acessibilidade.filter(a=>a.achados.length),[]);
  assert.deepEqual(rel.erros,[]);
  // A ficha antiga de sombras pode carregar a miniatura do vídeo quando entra na tela.
  assert.deepEqual(rel.rede.filter(r=>!(r.pagina===site+'/pt/t/sombra'&&r.tipo==='image'&&
    new URL(r.destino).hostname==='i.ytimg.com')),[]);
  rel.aprovado=true;
  console.log(rel.cenarios.length+' cenários, '+rel.telas.length+' telas, '+rel.acessibilidade.length+' varreduras axe.');
}finally{
  fs.writeFileSync(pasta+'/design.json',JSON.stringify(rel,null,2));
  await browser.close();
}
