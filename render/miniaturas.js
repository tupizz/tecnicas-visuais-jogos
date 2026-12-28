// Regenerate only when scene stills or comparison plates change. Requires libwebp's cwebp.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cenas, TECNICAS } from '../src/textos.js';

const cwd=fileURLToPath(new URL('../public/',import.meta.url));
mkdirSync(cwd+'thumb',{recursive:true});
function reduzir(id,largura){
  execFileSync('cwebp',['-quiet','-q','82','-resize',String(largura),'0','img/'+id+'.jpg','-o','thumb/'+id+'.webp'],{cwd});
}
for(const [id] of TECNICAS)reduzir(id,640);
for(const id of new Set([...cenas.map(c=>c.capa),'vento','sombra']))reduzir(id+'-com',480);
