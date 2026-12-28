// Walk every internal comparison and chapter destination in Brave.
// External video thumbnails are blocked. The comparisons use the real local files.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,pasta]=process.argv.slice(2);
fs.mkdirSync(pasta,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const rel={site,command:process.argv.join(' '),commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  date:new Date(),browser:browser.version(),node:process.version,
  simulated:['mobile viewport, touch, reduced motion','YouTube previews blocked'],
  expected:'59 interactive comparisons, 26 distinct practices via 31 chapters per language. Images decode and divider reaches both extremes. No horizontal scroll.',
  results:[],errors:[]};
try{
  for(const root of ['','/pt']){
    const phone=!!root;
    const viewport=phone?{width:390,height:844}:{width:1360,height:900};
    const p=await browser.newPage({viewport,isMobile:phone,hasTouch:phone,reducedMotion:'reduce'});
    p.setDefaultTimeout(12000);
    p.on('pageerror',e=>rel.errors.push([p.url(),e.message]));
    p.on('response',r=>{if(r.url().startsWith(site)&&r.status()>=400)rel.errors.push([r.url(),r.status()])});
    await p.route('https://i.ytimg.com/**',r=>r.abort());
    const visit=url=>p.goto(site+url,{waitUntil:'domcontentloaded'});
    const read=async selector=>p.locator(selector).evaluateAll(as=>as.map(a=>a.getAttribute('href')));
    const measure=async url=>{
      const result=await p.evaluate(()=>({width:document.documentElement.scrollWidth,hash:location.hash,
        target:document.querySelector(':target')?.id,heading:document.querySelector('h1')?.innerText}));
      rel.results.push({url,viewport,...result});
      assert.equal(result.width,viewport.width,url);
      if(result.hash)assert.equal('#'+result.target,result.hash,url);
      return rel.results.at(-1);
    };
    await visit(root+'/#visual');
    await p.locator('.busca:enabled').waitFor();
    const links=await read('.card .mais');
    assert.equal(new Set(links).size,59);
    for(const url of links){
      await visit(url);
      const plate=p.locator('.prancha').first();
      await plate.locator('.controle [aria-pressed]').first().waitFor();
      const images=await plate.locator('img').evaluateAll(ns=>Promise.all(ns.map(async n=>{await n.decode();return n.naturalWidth})));
      assert.deepEqual(images,[960,960],url);
      const record=await measure(url);
      record.range=[];
      for(const side of [100,0]){
        await plate.locator('[data-corte="'+side+'"]')[phone?'tap':'click']();
        record.range.push(Number(await plate.locator('input').inputValue()));
      }
      assert.deepEqual(record.range,[100,0],url);
    }
    await visit(root+'/design#capitulos');
    const chapters=await read('.livro li>a:first-child');
    assert.equal(chapters.length,31);
    assert.equal(new Set(chapters).size,26);
    for(const link of new Set(chapters)){
      await visit(link);
      const record=await measure(link);
      record.parts=await p.locator('article:target [data-parte]').count();
      assert.equal(record.parts,4,link);
    }
    await p.context().close();
  }
  assert.deepEqual(rel.errors,[]);
  console.log(rel.results.length+' destinations. All images decoded, controls responded and chapter links resolved.');
}finally{
  fs.writeFileSync(pasta+'/catalogo.json',JSON.stringify(rel,null,2));
  await browser.close();
}
