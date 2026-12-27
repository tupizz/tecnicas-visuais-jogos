// Visualizador independente para mapas já preparados. A CLI não roda no navegador.
const l=(en,br)=>document.documentElement.lang==='pt-BR'?br:en;
const painel=document.querySelector('#amostra');
const um=s=>painel.querySelector(s);
const tela=um('canvas');
const ctx=tela.getContext('2d',{alpha:false});
const luz=um('#luz');
const play=um('#girar');
const status=um('[role=status]');
const reduzir=matchMedia('(prefers-reduced-motion: reduce)');
const inicio={tipo:'piso',seed:'17',mapa:'final',escala:'1'};
const estado={...inicio};
const controles=[...painel.querySelectorAll('button[data-chave]')];
const nomes={piso:l('Dry floor','Piso seco'),chuva:l('Wet floor','Piso molhado'),casca:l('Bark','Casca')};
const mapas={
  final:l('Turn the light. The normal changes the direction of the highlight and the roughness controls how wide the reflection is.','Gire a luz. A normal muda a direção do brilho e a rugosidade controla a largura do reflexo.'),
  diff:l('Base color in sRGB. The patches that stay still under the light are already in the color.','Cor base em sRGB. As manchas que ficam paradas sob a luz já estão na cor.'),
  nor_gl:l('OpenGL normal. Red marks the slope along X and green along Y. Blue points outward.','Normal OpenGL. Vermelho marca a inclinação em X e verde em Y. Azul aponta para fora.'),
  rough:l('Roughness. The dark parts concentrate the reflection. Compare the dry floor with the wet one.','Rugosidade. As partes escuras concentram o reflexo. Compare o piso seco com o molhado.'),
  disp:l('Relative height. White is the highest point of this sample. Each recipe has its own scale.','Altura relativa. Branco é o ponto mais alto desta amostra. Cada receita tem sua própria escala.')
};
const lado=512;
const base=document.createElement('canvas');
base.width=base.height=lado;
const trabalho=base.getContext('2d',{willReadFrequently:true,alpha:false});
const pixels=trabalho.createImageData(lado,lado);
const linear=Float32Array.from({length:256},(_,i)=>{
  const s=i/255;
  return s<=.04045?s/12.92:((s+.055)/1.055)**2.4;
});
const srgb=Uint8ClampedArray.from({length:4096},(_,i)=>{
  const s=i/4095;
  return 255*(s<.0031308?s*12.92:1.055*s**(1/2.4)-.055);
});
let textura;
let amostra='',cache=new Map(),requisicao,visivel=false,rodando=false,quadro,ultimo=0;
const id=()=>estado.tipo+'-'+estado.seed;
const arquivo=k=>'/materiais/'+id()+'-'+k+'.png';
const atual=()=>estado.mapa==='final'?['diff','nor_gl','rough']:[estado.mapa];
const pronto=()=>amostra===id()&&atual().every(k=>cache.has(k));

// Pré-filtre os mapas uma vez por escala. A fonte de luz cobre o mosaico
// inteiro, para que o reflexo não seja copiado junto com cada pedra.
function distribuir(n){
  if(textura?.n===n)return;
  textura={n};
  for(const k of atual()){
    if(n<=1){textura[k]=cache.get(k).data;continue}
    trabalho.putImageData(cache.get(k),0,0);
    trabalho.imageSmoothingQuality='high';
    const passo=lado/n;
    trabalho.drawImage(base,0,0,passo,passo);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      if(i||j)trabalho.drawImage(base,0,0,passo,passo,i*passo,j*passo,passo,passo);
    }
    textura[k]=trabalho.getImageData(0,0,lado,lado).data;
  }
}

// Aproximação de uma placa dielétrica, vista de frente. Luz a 28°
// em relação ao centro, ambiente constante e reflexo de uma fonte larga. O mapa de
// altura fica separado para não aplicar duas vezes a mesma inclinação.
function iluminar(){
  const azimute=Number(luz.value)*Math.PI/180;
  const x=.36*Math.cos(azimute),y=.36*Math.sin(azimute),z=.36*Math.tan(28*Math.PI/180);
  const {diff:cor,nor_gl:normal,rough:rugosidade}=textura;
  const saida=pixels.data;
  for(let i=0;i<saida.length;i+=4){
    const dx=x+.5-((i/4)%lado+.5)/lado,dy=y-.5+(Math.floor(i/(lado*4))+.5)/lado;
    const inv=1/Math.sqrt(dx*dx+dy*dy+z*z);
    const nx=normal[i]/127.5-1,ny=normal[i+1]/127.5-1,nz=normal[i+2]/127.5-1;
    const incidencia=(nx*dx+ny*dy+nz*z)*inv;
    const difusa=.29+1.24*Math.max(0,incidencia);
    const alinhamento=Math.min(1,Math.max(0,(incidencia+nz)/Math.sqrt(2+2*z*inv)));
    const largura=.009+.48*(rugosidade[i]/255)**2;
    const pico=largura/(largura+1-alinhamento);
    const reflexo=incidencia>0 ? .019*pico*pico/largura:0;
    for(let k=0;k<3;k++){
      const v=linear[cor[i+k]]*difusa+reflexo;
      saida[i+k]=srgb[Math.min(4095,Math.round(4095*v))];
    }
    saida[i+3]=255;
  }
  trabalho.putImageData(pixels,0,0);
}
function pintar(){
  if(!pronto())return;
  const n=Number(estado.escala);
  const final=estado.mapa==='final';
  if(final){distribuir(n);iluminar()}
  else trabalho.putImageData(cache.get(estado.mapa),0,0);
  if(n<1)ctx.drawImage(base,128,128,256,256,0,0,lado,lado);
  else if(final)ctx.drawImage(base,0,0);
  else for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    ctx.drawImage(base,i*lado/n,j*lado/n,lado/n,lado/n);
  }
  um('#graus').textContent=luz.value+'°';
  um('#direcao').style.transform='rotate(-'+luz.value+'deg)';
  tela.setAttribute('aria-label',nomes[estado.tipo]+l(', seed ',', semente ')+estado.seed+'. '+mapas[estado.mapa]);
}
function atualizar(){
  const final=estado.mapa==='final';
  for(const b of controles)b.setAttribute('aria-pressed',estado[b.dataset.chave]===b.value);
  um('#largura').textContent=(Number(estado.escala)*(estado.tipo==='casca'?1:2)).toLocaleString(l('en-US','pt-BR'))+' m';
  um('#repare').textContent=mapas[estado.mapa];
  play.textContent=rodando?l('Pause','Pausar'):l('Turn light','Girar luz');
  play.disabled=luz.disabled=!final;
  um('#graus').textContent=luz.value+'°';
  um('#orientacao').hidden=!final;
  um('#png').hidden=final;
  if(final)um('#png').removeAttribute('href');
  else um('#png').href=arquivo(estado.mapa);
}
function mover(t){
  if(!rodando||document.hidden||!visivel)return;
  if(t-ultimo>=50){
    luz.value=(Number(luz.value)+2)%360;
    pintar();ultimo=t;
  }
  quadro=requestAnimationFrame(mover);
}
function animar(valor){
  cancelAnimationFrame(quadro);rodando=valor;atualizar();
  if(valor&&visivel&&!document.hidden)quadro=requestAnimationFrame(mover);
}
function limpar(){
  requisicao?.abort();cache.clear();textura=undefined;
}
async function baixar(){
  if(!visivel||document.hidden)return;
  if(amostra!==id()){limpar();amostra=id()}
  requisicao?.abort();
  const {signal}=requisicao=new AbortController();
  um('#tentar').hidden=true;
  tela.removeAttribute('aria-busy');
  if(pronto()){status.textContent='';pintar();return}
  status.textContent=l('Loading maps…','Carregando mapas…');
  ctx.clearRect(0,0,lado,lado);
  tela.setAttribute('aria-busy','true');
  try{
    await Promise.all(atual().filter(k=>!cache.has(k)).map(async k=>{
      const resposta=await fetch(arquivo(k),{signal});
      if(!resposta.ok)throw Error();
      const img=await createImageBitmap(await resposta.blob(),{colorSpaceConversion:'none'});
      try{
        if(signal.aborted)return;
        trabalho.drawImage(img,0,0);
        cache.set(k,trabalho.getImageData(0,0,lado,lado));
      }finally{img.close()}
    }));
    if(signal.aborted)return;
    pintar();status.textContent='';
  }catch{
    if(!signal.aborted){
      status.textContent=l('The maps could not be loaded.','Falha ao carregar os mapas.');
      um('#tentar').hidden=false;
    }
  }finally{if(!signal.aborted)tela.removeAttribute('aria-busy')}
}
function escolher(b){
  estado[b.dataset.chave]=b.value;
  if(estado.mapa!=='final')animar(false);
  atualizar();baixar();
}
for(const b of controles)b.addEventListener('click',()=>escolher(b));
um('#tentar').addEventListener('click',baixar);
play.addEventListener('click',()=>animar(!rodando));
luz.addEventListener('input',()=>{animar(false);pintar()});
um('#reiniciar').addEventListener('click',()=>{
  Object.assign(estado,inicio);luz.value=luz.defaultValue;
  animar(false);baixar();
});
reduzir.addEventListener('change',()=>{if(reduzir.matches)animar(false)});
function sincronizar(){
  if(visivel&&!document.hidden)baixar();
  else{animar(false);limpar()}
}
new IntersectionObserver(([item])=>{visivel=item.isIntersecting;sincronizar()}).observe(painel);
document.addEventListener('visibilitychange',sincronizar);
window.addEventListener('pagehide',()=>{animar(false);limpar()});
window.addEventListener('pageshow',e=>{if(e.persisted)sincronizar()});
atualizar();
