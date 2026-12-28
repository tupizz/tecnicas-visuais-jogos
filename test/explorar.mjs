// Acceptance through the served site, including all 31 chapter queries.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={site,command:process.argv.join(' '),commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  changes:execFileSync('git',['status','--short'],{encoding:'utf8'}),browser:browser.version(),node:process.version,
  simulated:['mobile viewport, touch and reduced motion in Brave'],cases:[],errors:[],axe:[],measurements:[]};
function check(test,actual,expected){
  report.cases.push({test,actual,expected});
  assert.deepEqual(actual,expected,test);
}
try{
  for(const width of [1440,390])for(const root of ['','/pt']){
    const phone=width<500;
    const p=await browser.newPage({viewport:{width,height:phone?844:900},isMobile:phone,hasTouch:phone,reducedMotion:'reduce'});
    p.setDefaultTimeout(15000);
    p.on('pageerror',e=>report.errors.push(e.message));
    const go=async path=>{await p.goto(site+root+path);await p.locator('.busca:enabled').waitFor()};
    const hit=selector=>p.locator(selector)[phone?'tap':'click']();
    const search=p.locator('.busca');
    const rows=p.locator('.cards>[data-kind]:visible');
    const label=(root?'pt':'en')+'-'+width;
    const screen=async name=>{
      const id=label+'-'+name;
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:dir+'/'+id+'.png'});
      check(id+' width',await p.evaluate(()=>document.documentElement.scrollWidth),width);
      if(process.env.AXE){
        await p.addScriptTag({path:process.env.AXE});
        const violations=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
        report.axe.push({id,violations});
      }
    };
    await go('/');
    await screen('home');
    check('no demo runtime on opening',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>/\/(lab|design)\//.test(r.name)).length),0);
    report.measurements.push({label,...await p.evaluate(()=>({
      fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
      resources:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(r=>r.name.startsWith(location.origin)).map(r=>[new URL(r.name).pathname,r.encodedBodySize])
    }))});
    for(const [q,target] of [
      ['economia','design/economia#ensaio'],['infinite money','design/economia#ensaio'],
      ['dinheiro infinito','design/economia#ensaio'],['the character takes too long to stop','design/atraso#ensaio'],
      ['o personagem demora a parar','design/atraso#ensaio'],['jagged shadows','t/sombra'],
      ['a sombra está serrilhada','t/sombra'],['sombra','t/sombra'],['shadow','t/sombra'],
      ['Swink 13','design/controle#salto'],['Game Feel','design#swink'],['Sellers','design#sellers'],
      ['Sellers capítulo 9','design/sorte#serie'],['jump feels wrong','design/controle#salto'],
      ['O salto não alcança a plataforma','design/controle#salto'],
      ['My jump is too short','design/controle#salto'],
      ['Advanced Game Design','design#sellers'],
      ['The forest stutters','t/instancia'],
      ['o jogo trava na floresta','t/instancia'],
      ['GPU','glossario#gpu'],['Matsynth','matsynth']
    ]){
      await search.fill(q);
      check(label+' '+q,await rows.first().locator('a').first().getAttribute('href'),root+'/'+target);
      check(q+' absence',await p.getByText(/Nenhuma técnica visual|No matching graphics|Sem resultados|No results/i).count(),0);
    }
    const chapters=await p.locator('[data-kind=practice]').count();
    check(label+' practices',chapters,26);
    for(const [author,ids] of Object.entries({
      Sellers:'limiar saldo previsao pausa diagnostico alcance ciclos fila serie preco contrato tentativa',
      Swink:'alcance passo previsao fila diagnostico eixo freio margem contato peso risco vetor salto destino piso terreno contato alvo gesto'
    }))for(const [index,id] of ids.split(' ').entries()){
      const q=author+' '+(index+1);
      await search.fill(q);
      check(label+' '+q+' count',await rows.count(),1);
      check(q+' link',(await rows.first().locator('a').first().getAttribute('href')).split('#')[1],id);
    }
    await search.fill('zzxxyyzz');
    check(label+' empty',await rows.count(),0);
    check(label+' global message',await p.locator('#vazio').isVisible(),true);
    await screen('empty');
    await hit('#limpar');
    await p.keyboard.press('/');
    check('slash',await search.evaluate(e=>document.activeElement===e),true);
    await search.fill(root?'economia':'economy');
    await hit('#filtros summary');
    await p.selectOption('#area','l');
    check('zero in filter',await rows.count(),0);
    check('no global absence',await p.locator('#vazio').isVisible(),false);
    await hit('[data-remove=area]');
    check('query retained',await search.inputValue(),root?'economia':'economy');
    await screen('economy');
    check('filters no longer cover results',await p.locator('#filtros').evaluate(e=>e.open),false);
    await rows.first().locator('a').first()[phone?'tap':'click']();
    await p.locator('#investir').waitFor();
    await hit('#investir');
    check('interactive',await p.locator('.medidas strong').allTextContents(),['8','8','0','0']);
    await hit('#zerar');
    await hit('[data-volta]');
    await search.waitFor();
    await search.fill('Swink 13');
    await search.press('Enter');
    await p.waitForURL(site+root+'/design/controle#salto');
    await screen('practice');
    await p.goBack();
    await search.waitFor();
    check('browser back',await search.inputValue(),'Swink 13');
    await hit('#limpar');
    await hit('.problemas a:nth-child(4)');
    check('shadow shortcut',await rows.first().locator('a').getAttribute('href'),root+'/t/sombra');
    await p.goBack();
    await p.locator('.problemas').waitFor();
    await hit('.problemas a:nth-child(6)');
    check('forest shortcut',await rows.first().locator('a').getAttribute('href'),root+'/t/instancia');
    await hit('#limpar');
    if(phone)await hit('[aria-controls=menu]');
    await hit('[data-page=lab]');
    check('all demos',await rows.count(),65);
    await screen('lab');
    check('lab images',await p.locator('img.amostra').evaluateAll(async imgs=>{
      for(const img of imgs){img.loading='eager';await img.decode()}
      return imgs.length;
    }),61);
    await hit('button[data-tema]');
    await screen('light');
    for(const [path,count] of [['visual',59],['engenharia',61],['laboratorio',65]]){
      await go('/#'+path);
      check(path+' links',await rows.count(),count);
      check(path+' starts at search',await search.evaluate(e=>e.getBoundingClientRect().top>=0),true);
      if(path==='visual')await screen(path);
    }
    await p.context().close();
  }
  assert.deepEqual(report.errors,[]);
  assert.deepEqual(report.axe.filter(s=>s.violations.length),[]);
  console.log(report.cases.length+' checks and '+report.axe.length+' axe scans.');
}finally{
  fs.writeFileSync(dir+'/explorar.json',JSON.stringify(report,null,2));
  await browser.close();
}
