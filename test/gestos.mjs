import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const [site,dir]=process.argv.slice(2);
fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.BRAVE});
const report={site,commit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  browser:browser.version(),command:process.argv.join(' '),simulated:['mobile viewport','touch via CDP','pointer cancellation','blur','timed keyboard events'],checks:[],errors:[]};
function check(name,actual,expected){
  report.checks.push({name,actual,expected});
  assert.deepEqual(actual,expected,name);
}
try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  p.on('pageerror',e=>report.errors.push(e.message));
  p.setDefaultTimeout(7000);
  const jump=p.locator('.hold'),signal=p.locator('.demo [role=status]');
  const go=async id=>{
    await p.goto(site+'/pt/design/'+id+'#jogar');
    await p.locator('#jogar .demo').waitFor();
  };
  const btn=id=>p.locator('[data-act="'+id+'"]');
  await go('swink-13');
  const cdp=await p.context().newCDPSession(p);
  await jump.scrollIntoViewIfNeeded();
  const {x,y}=await jump.boundingBox();
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  await touch('touchStart',[{x:x+12,y:y+14}]);
  await p.waitForTimeout(125);
  await touch('touchCancel',[]);
  check('cancel touch',/cancelado/.test(await signal.innerText()),true);
  await p.mouse.move(x+20,y+20);
  await p.mouse.down();
  await p.mouse.move(4,18);
  await p.waitForTimeout(235);
  await p.mouse.up();
  check('release outside',parseInt(await signal.innerText())>=210,true);
  await jump.focus();
  await p.keyboard.down('Space');
  await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
  await p.keyboard.up('Space');
  check('window blur',/cancelado/.test(await signal.innerText()),true);
  await p.keyboard.down('Space');
  await p.keyboard.press('Escape');
  await p.keyboard.up('Space');
  check('escape',await jump.getAttribute('data-down'),null);
  await p.keyboard.down('Space');
  await p.waitForTimeout(170);
  const position=()=>p.locator('.screen circle').last().evaluate(el=>Number(el.getAttribute('cx')));
  const before=await position();
  await p.keyboard.up('Space');
  const after=await position();
  check('release continues the jump instead of restarting at the edge',after>=before-2,true);
  await p.emulateMedia({reducedMotion:'reduce'});
  for(const [id,key,ms,expected] of [
    ['swink-13','jump',60,'2,12 m'],['swink-13','jump',240,'2,80 m'],['swink-7','gas',750,'8,00 m'],
    ['swink-4','dash',150,'3 m'],['swink-14','swing',600,'No instante certo'],['sellers-6','helm',220,'movimento']
  ]){
    await go(id);
    // Both edges in one task. Even zero animation frames must give the same result.
    await btn(key).evaluate((el,ms)=>{
      const start=performance.now();
      for(const [event,at] of [['keydown',start],['keyup',start+ms]]){
        const e=new KeyboardEvent(event,{code:'Space',bubbles:true});
        Object.defineProperty(e,'timeStamp',{value:at});
        el.dispatchEvent(e);
      }
    },ms);
    check(id+' '+ms+' ms without animation frames',(await signal.innerText()).includes(expected),true);
    await btn(key).focus();
    await p.keyboard.down('Space');
    await p.keyboard.press('Tab');
    await p.keyboard.up('Space');
    check(id+' focus loss',await btn(key).getAttribute('data-down'),null);
    await btn('reset').tap();
  }
  for(const id of ['swink-6','swink-19']){
    await go(id);
    const svg=p.locator('.screen svg'),box=await svg.boundingBox();
    const point=(x,y)=>({x:box.x+box.width*x/360,y:box.y+box.height*y/164});
    const prior=await signal.innerText();
    await touch('touchStart',[point(90,120)]);
    await touch('touchMove',[point(125,72)]);
    await touch('touchCancel',[]);
    check(id+' cancel restores input',await signal.innerText(),prior);
    await touch('touchStart',[point(90,120)]);
    await touch('touchMove',[point(125,72)]);
    await touch('touchEnd',[]);
    check(id+' draw by touch',(await signal.innerText())!==prior,true);
    await p.screenshot({path:dir+'/'+id+'-touch.png'});
    await btn('reset').tap();
    const start=point(90,120);
    await p.mouse.move(start.x,start.y);
    await p.mouse.down();
    await p.mouse.move(383,67,{steps:5});
    await p.mouse.up();
    check(id+' mouse capture',(await signal.innerText())!==prior,true);
  }
  check('page errors',report.errors,[]);
}finally{
  fs.writeFileSync(dir+'/gestos.json',JSON.stringify(report,null,2));
  await browser.close();
}
