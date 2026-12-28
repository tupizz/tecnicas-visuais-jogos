import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={source:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),browser:browser.version(),site,checks:[]};
try{
  for(const width of [1360,390])for(const lang of ['pt','en']){
    const mobile=width<500;
    const page=await browser.newPage({viewport:{width,height:844},isMobile:mobile,hasTouch:mobile});
    page.setDefaultTimeout(3000);
    const url=site+(lang==='pt'?'/pt':'')+'/design/economia';
    await page.goto(url+'#limiar');
    const section=page.locator('#limiar');
    const press=id=>section.locator('[data-act="'+id+'"]')[mobile?'tap':'click']();
    const check=async (scenario,expected)=>{
      const actual=await section.locator('[data-stock]').allTextContents();
      report.checks.push({width,lang,scenario,expected,actual});
      assert.deepEqual(actual,expected.map(String));
    };
    await check('opening',[5,6]);
    for(const n of [0,2,4]){
      await press('go');
      await check('buy',[5,n]);
    }
    const account=await section.locator('.workshop').allInnerTexts();
    assert.match(account[0],/Faz 4, entrega 4|Makes 4, ships 4/);
    assert.match(account[1],/Faz 6, entrega 4\s+Guarda 2|Makes 6, ships 4\s+Keeps 2/);
    await press('save');
    await press('go');
    await check('keep parts',[5,6]);
    await press('reset');
    await press('extra');
    await press('go');
    await check('both buy',[0,0]);
    await page.goto(url+'#saldo');
    await page.locator('#saldo [data-act="go"]').click();
    assert.equal(await page.locator('#saldo [data-stock]').innerText(),'2');
    await page.close();
  }
} finally {
  writeFileSync(dir+'/oficinas.json',JSON.stringify(report,null,2));
  await browser.close();
}
