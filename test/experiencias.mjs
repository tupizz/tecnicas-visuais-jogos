import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir,filter='']=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});

// Independent fixtures. Ranges are name=value. Plain words are actions.
const cases={
  sellers:[
    ['go go go',/5 → 5 → 5.*0 → 2 → 4/,'save go',/6 (peças|parts)/],
    ['finish',/4.*(começa no 5|starts on turn 5)/,'wait=2',/6.*(começa no 9|starts on turn 9)/],
    ['go',/6.00 m/,'ms=750 go',/8.00 m.*(duas|two)/],
    ['bend',/0.5 s/,'exit',/2 s/],
    ['narrow',/0.50 m.*(bate|hits)/,'steer=2',/0.00 m.*(passa|fits)/],
    ['layout',/3 (resgates|rescues)/,'restart=2',/4 (resgates|rescues)/],
    ['late',/12, 3/,'early',/12, 8/],
    ['repeat',/· 2/,'once land=107',/· 0/],
    ['draw',/\d+ (de|of) 100/,'fixed',/0 (de|of) 100/],
    ['late',/· -2/,'early',/· 2/],
    ['art',/1.*1.*10/,'sound',/1.*1.*1.*(início|start)/],
    ['test art copy',/✓.*2\/2/,'art copy',/2\/2.*(tempo|time).*([Aa]rte|art)/]
  ],
  swink:[
    ['posts',/4 (postes|posts)/,'rail',/faísca|spark/],
    ['delay',/10 cm.*8 cm/,'sync',/0 cm/],
    ['input',/1950.*1950/,'image',/1750.*1950/],
    ['lock=100',/1.50 m/,'lock=300',/3 m/],
    ['weak',/9.33 m/,'late',/8.00 m.*1950/],
    ['turn',/0.60 → 0.50/,'zone=0.4',/0.60 → 0.33/],
    ['exact',/8.00 m.*1.00 s/,'brake=4',/12.00 m.*2.00 s/],
    ['reveal',/1.00 s.*0.50 m/,'speed=16',/0.50 s.*0.50 m/],
    ['once',/· 1.*50 ms/,'lag=0',/· 1.*\+0 ms/],
    ['go',/4 m.*4.00 m/,'drag=4 go',/4 m.*2.00 m/],
    ['fast',/8 s · 5\/6/,'cargo=2',/8 s · 6\/6/],
    ['turn',/4.00 m.*0.00 m/,'push',/4.00 m.*2.00 m.*4.47 m\/s/],
    ['short',/60 ms.*2.12 m.*38 cm/,'long',/240 ms.*2.80 m.*30 cm/],
    ['show=300',/600 ms.*300 ms/,'show=550',/600 ms.*50 ms/],
    ['camera',/1 m.*(direita|right)/,'fixed mark',/1 m.*(marca|marker)/],
    ['go',/90 N \/ 80 N.*(rompeu|broke)/,'limit=120 snag',/110 N \/ 120 N.*(escondeu|hid)/],
    ['move',/8.00 m.*7 m/,'vary',/8 m.*(sorteio|draw)/],
    ['brake=8 go',/750 ms.*8.00 m/,'short brake=5.33 go',/500 ms.*8.00 m/],
    ['gentle',/2°.*10%/,'max=40',/2°.*5%/]
  ]
};
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={site,command:process.argv.join(' '),date:new Date(),browser:browser.version(),node:process.version,
  commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),simulated:['phone viewport and touch','reduced motion','teaching models'],pages:[],errors:[]};
const scenarios=Object.entries(cases).flatMap(([name,items])=>items.map((actions,i)=>[name+'-'+(i+1),actions]));
try{
  for(const width of [390,1360])for(const lang of ['pt','en']){
    const mobile=width===390;
    const p=await browser.newPage({viewport:{width,height:mobile?844:920},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
    p.setDefaultTimeout(4500);
    const home=site+(lang==='pt'?'/pt':'')+'/design/';
    p.on('pageerror',e=>report.errors.push([p.url(),e.message]));
    p.on('response',r=>{if(r.status()>=400)report.errors.push([r.url(),r.status()])});
    for(const [id,[first,a,second,b]] of scenarios){
      const name=[lang,width,id].join('-');
      if(!name.includes(filter))continue;
      const url=home+id+'#jogar',record={url,width,lang,checks:[]};
      report.pages.push(record);
      try{
        await p.goto(url);
        const root=p.locator('#jogar .demo');
        await root.waitFor();
        if(width===390&&lang==='en')await p.locator('button[data-tema]').evaluate(btn=>{if(document.documentElement.dataset.tema!=='claro')btn.click()});
        const text=async()=>id==='sellers-1'?(await root.innerText()).replace(/\s+/g,' '):root.locator('[role=status]').innerText();
        const run=async script=>{
          for(const command of script.split(' ')){
            const [action,value]=command.split('=');
            if(value)await root.locator('[name="'+action+'"]').fill(value);
            else {
              const btn=root.locator('[data-act="'+action+'"]');
              if(mobile)await btn.tap();
              else await btn.press('Enter');
            }
          }
        };
        const initial=await text();
        for(const [script,expected] of [[first,a],[second,b]]){
          await run(script);
          const actual=await text();
          record.checks.push({script,expected:String(expected),actual});
          assert.match(actual,expected);
          if(script===first&&id!=='sellers-1')await run('pin');
        }
        if(id!=='sellers-1')assert((await root.locator('.saved').innerText()).includes(record.checks[0].actual));
        const audit=await root.evaluate(el=>{
          const requests=performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation'));
          const size=node=>node.getBoundingClientRect();
          return {bytes:requests.reduce((a,r)=>a+r.encodedBodySize,0),assets:requests.map(r=>new URL(r.name).pathname).filter(x=>x.includes('/jogar/')),
            over:document.documentElement.scrollWidth-innerWidth,theme:document.documentElement.dataset.tema,
            scene:size(el.querySelector('.screen,.shops')).top,actions:size(el.querySelector('.actions')).bottom,
            small:[...el.querySelectorAll('input,button')].filter(n=>!n.hidden&&size(n).height<44).map(n=>n.outerHTML)};
        });
        Object.assign(record,audit);
        assert.equal(audit.over,0);
        assert.deepEqual(audit.small,[]);
        assert.deepEqual(audit.assets.filter(x=>/(sellers|swink)-\d+\.js$/.test(x)),['/design/jogar/'+id+'.js']);
        assert(audit.actions-audit.scene<720);
        await p.screenshot({path:dir+'/'+name+'.png'});
        await run('reset');
        assert.equal(await text(),initial);
        assert.equal(await root.locator('.saved:visible').count(),0);
        record.reset=true;
        if(process.env.AXE&&width===390&&lang==='en'){
          await p.addScriptTag({path:process.env.AXE});
          record.violations=await p.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])]));
          assert.deepEqual(record.violations,[]);
        }
      }catch(e){
        console.log(name,e.message.slice(0,450));report.errors.push([name,e.message]);
      }
      fs.writeFileSync(dir+'/results.json',JSON.stringify(report,null,2));
    }
    await p.close();
  }
  console.log(report.pages.length+' scenarios, '+report.errors.length+' errors');
  assert(report.pages.length>0&&!report.errors.length);
}finally{await browser.close()}
