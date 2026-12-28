import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={site,command:process.argv.join(' '),commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  browser:browser.version(),simulated:['mobile viewport','JavaScript disabled'],pages:[]};
try{
  for(const root of ['/pt','']){
    const pt=!!root;
    const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:pt?390:1360,height:900},isMobile:pt});
    await p.goto(site+root+'/design#capitulos');
    const hrefs=await p.locator('.livro a[href$="#jogar"]').evaluateAll(links=>links.map(a=>a.href));
    assert.equal(new Set(hrefs).size,31);
    for(const url of hrefs){
      const id=url.split('/').pop().split('#')[0];
      await p.goto(url);
      const record={url,title:await p.locator('h1').innerText(),idea:await p.locator('[data-leitura=ideia]').innerText(),
        application:await p.locator('.aplicacao').innerText(),example:await p.locator('[data-leitura=exemplo]').innerText()};
      report.pages.push(record);
      assert.equal(await p.locator('[data-leitura]:visible').count(),4);
      assert.equal(await p.locator('#jogar:target noscript p:visible').count(),1);
      assert.equal(await p.locator('#jogar button:visible').count(),0);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),pt?390:1360);
      const doc=fs.readFileSync('docs/design/'+(pt?'pt':'en')+'/'+id+'.md','utf8').replaceAll('\n',' ');
      for(const key of ['title','idea','application','example'])assert(doc.includes(record[key]),url+' '+key);
      if(['sellers-1','sellers-12','swink-3','swink-13'].includes(id)){
        await p.evaluate(()=>scrollTo(0,0));
        await p.screenshot({path:dir+'/static-'+(pt?'pt-':'en-')+id+'.png',fullPage:true});
      }
    }
    await p.goto(site+root+'/design/economia#limiar');
    await p.locator('#limiar summary').click();
    assert.equal(await p.locator('#limiar [data-parte]:visible').count(),4);
    await p.close();
  }
}finally{
  fs.writeFileSync(dir+'/leitura.json',JSON.stringify(report,null,2));
  await browser.close();
}
