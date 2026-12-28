// Acceptance from a running local build. Use the same Brave and axe settings as design-navegador.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={site,command:process.argv.join(' '),commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  browser:browser.version(),node:process.version,date:new Date(),simulated:['touch and mobile viewport','reduced motion'],
  expected:'Each search retains its quick practice and opens an individual chapter in the chosen language. Cross-links return. No overflow or axe violations.',
  pages:[],checks:[],errors:[]};
function check(name,actual,expected){
  report.checks.push({name,actual,expected});
  assert.deepEqual(actual,expected,name);
}
try{
  for(const root of ['','/pt']){
    const pt=!!root;
    const view=pt?{width:390,height:844}:{width:1360,height:900};
    const p=await browser.newPage({viewport:view,isMobile:pt,hasTouch:pt,reducedMotion:'reduce'});
    p.setDefaultTimeout(15000);
    p.on('pageerror',e=>report.errors.push([p.url(),e.message]));
    p.on('response',r=>{if(r.status()>=400)report.errors.push([r.url(),r.status()])});
    const click=sel=>p.locator(sel)[pt?'tap':'click']();
    const home=site+root+'/';
    const input=p.locator('.busca:enabled');
    const screen=id=>p.screenshot({path:dir+'/'+(pt?'pt':'en')+'-'+id+'.png'});
    await p.goto(home);
    await input.waitFor();
    const bytes=await p.evaluate(()=>performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((n,r)=>n+r.encodedBodySize,0));
    report.pages.push({home,bytes});
    await screen('home');
    for(const [author,total] of [['Sellers',12],['Swink',19]]){
      for(let i=1;i<=total;i++){
        const id=author.toLowerCase()+'-'+i;
        const query=author+(pt?' capítulo ':' chapter ')+i;
        const path=root+'/design/'+id;
        await input.fill(query);
        check(query,await p.locator('.cards article:visible').count(),1);
        const link='.cards a[href="'+path+'"]';
        if(pt)await click(link);
        else await p.locator(link).press('Enter');
        await p.waitForURL(site+path);
        const heading=await p.locator('h1').innerText();
        const record={path,view,heading};
        report.pages.push(record);
        check(path+' content',await p.locator('[data-leitura]:visible').count(),4);
        if(process.env.AXE){
          await p.addScriptTag({path:process.env.AXE});
          record.violations=await p.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
          check(path+' axe',record.violations,[]);
        }
        if(i===2||i===13||i===9||i===7)await screen(id);
        for(const width of [view.width,320,768]){
          await p.setViewportSize({...view,width});
          check(path+' width '+width,await p.evaluate(()=>document.documentElement.scrollWidth),width);
        }
        await p.setViewportSize(view);
        await click('[data-volta]');
        await input.waitFor();
        check(path+' return',await input.inputValue(),query);
        check(path+' focus',await p.locator(link).evaluate(a=>a===document.activeElement),true);
      }
    }
    await input.fill('ADSR');
    await click('#filtros summary');
    await p.selectOption('#tipo','practice');
    await click('.cards a[href="'+root+'/design/swink-7"]');
    await p.waitForURL(home+'design/swink-7');
    await p.goBack();
    await input.waitFor();
    check('ADSR filter',await p.locator('#tipo').inputValue(),'practice');
    if(!await p.locator('#tipo').isVisible())await click('#filtros summary');
    await p.selectOption('#tipo','book');
    await input.fill(pt?'capítulo 13':'chapter 13');
    check('number only',await p.locator('.aprofundar a:visible').allTextContents(),[pt?'Ler Swink 13 →':'Read Swink 13 →']);
    await input.fill('Swink 13');
    await click('#ler-swink-13');
    await p.waitForURL(home+'design/swink-13');
    await click('[data-volta]');
    await input.waitFor();
    check('book filter',await p.locator('#tipo').inputValue(),'book');
    await p.goto(home+'design#capitulos');
    const search=p.locator('.procurar input');
    await search.fill(pt?'ciclo de equilíbrio':'balancing loop');
    await click('#sellers-2 .ler');
    await click('[data-volta]');
    await search.waitFor();
    check('index return',await search.inputValue(),pt?'ciclo de equilíbrio':'balancing loop');
    await click('#sellers-2 .ler');
    await p.locator('.ponte').first().click();
    await click('.ponte[href="'+root+'/design/sellers-2"]');
    await click('.idioma');
    await p.waitForURL(site+(pt?'':'/pt')+'/design/sellers-2');
    check('language',await p.locator('html').getAttribute('lang'),pt?'en':'pt-BR');
    await click('.leitura a[href$="/design/economia#ensaio"]');
    await p.locator('#inicial').fill('6');
    await p.locator('#demora').fill('2');
    await click('.registros summary');
    const ledger=await p.locator('.historico tbody tr').evaluateAll(rows=>rows.slice(0,9).map(row=>
      [Number(row.cells[2].textContent),Number(row.cells[6].textContent)]));
    check('two-turn wait, active machines and purchase cost',ledger,[[0,6],[0,0],[0,0],[1,0],[1,0],[1,6],[1,0],[1,0],[2,6]]);
    await click('.leituras-lab a[href$="/design/sellers-2"]');
    await p.locator('.leitura').waitFor();
    check('ledger backlink',new URL(p.url()).pathname,(pt?'':'/pt')+'/design/sellers-2');
    await p.close();
  }
  check('errors',report.errors,[]);
  report.ok=true;
}finally{
  fs.writeFileSync(dir+'/capitulos.json',JSON.stringify(report,null,2));
  await browser.close();
}
console.log(report.pages.length,'pages',report.checks.length,'checks');
