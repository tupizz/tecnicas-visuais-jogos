// Render small previews with the actual drawing functions. Run after a local build.
import fs from 'node:fs';
import {termos} from '../src/textos.js';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE||'playwright-core');
const origin=process.argv[2]||'http://127.0.0.1:8790';
if(!['localhost','127.0.0.1'].includes(new URL(origin).hostname))throw Error('Use the local site.');
const browser=await chromium.launch({executablePath:process.env.BRAVE});
try{
  const page=await browser.newPage({reducedMotion:'reduce'});
  await page.goto(origin+'/');
  const dir=new URL('../public/thumb/lab/',import.meta.url);
  fs.mkdirSync(dir,{recursive:true});
  for(const {area,id} of termos){
    const bytes=await page.evaluate(async({area,id})=>{
      const {ferramentas}=await import('/lab/arte.js');
      const modulo=await import('/lab/'+area+'.js');
      const m=modulo[area][id];
      const tela=document.createElement('canvas');
      tela.width=720;tela.height=360;
      const ctx=tela.getContext('2d');
      ctx.fillStyle='#0b131c';ctx.fillRect(0,0,720,360);
      // Axis labels belong on the full diagram, where a reader can make them out.
      ctx.fillText=()=>{};
      m.desenhar(ferramentas(ctx),m.eixo[1],m.extra?.[1],!!m.iniciarModo,0);
      const thumbnail=document.createElement('canvas');
      thumbnail.width=240;thumbnail.height=120;
      const c=thumbnail.getContext('2d');
      c.imageSmoothingQuality='high';
      c.drawImage(tela,0,0,240,120);
      return thumbnail.toDataURL('image/webp',.85).split(',')[1];
    },{area,id});
    fs.writeFileSync(new URL(id+'.webp',dir),Buffer.from(bytes,'base64'));
  }
  console.log(termos.length+' previews');
}finally{await browser.close()}
