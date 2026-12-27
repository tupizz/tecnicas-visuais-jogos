// Todas as cenas compartilham a mesma prancheta de 720 × 360 unidades.
export const {sin,cos,PI,abs,floor,round,sqrt,max,min,hypot}=Math;
export const verde='#33f79d',gelo='#cae9f3',ambar='#ffbe68',rosa='#ff7789',azul='#70b7ff';
export const grau=PI/180;
export const limitar=(x,a=0,b=1)=>min(b,max(a,x));
export const pt=globalThis.document?.documentElement.lang==='pt-BR';
export const l=(en,br)=>pt?br:en;
export const decimal=n=>Number(n.toFixed(2)).toLocaleString(l('en-US','pt-BR'));
export function sorteio(seed=23){
  return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
}
export function estudo(dica,eixo,desenhar,opcoes={}){
  return {dica,eixo,desenhar,...opcoes};
}
export function ferramentas(c,traduzir=t=>t){
  const caixa=(x,y,w,h,cor)=>{c.fillStyle=cor;c.fillRect(x,y,w,h)};
  const borda=(x,y,w,h,cor=gelo,t=2)=>{c.strokeStyle=cor;c.lineWidth=t;c.strokeRect(x,y,w,h)};
  const oval=(x,y,w,h,cor,rad=0)=>{
    c.beginPath();c.ellipse(x,y,w,h,rad,0,2*PI);c.fillStyle=cor;c.fill();
  };
  const ponto=(x,y,r,cor)=>oval(x,y,r,r,cor);
  function forma(cor,...pts){
    c.beginPath();
    for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.closePath();c.fillStyle=cor;c.fill();
  }
  function linha(x,y,u,v,cor=gelo,t=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=t;c.strokeStyle=cor;c.stroke();
  }
  function seta(x,y,u,v,cor=gelo,t=3){
    linha(x,y,u,v,cor,t);
    const a=Math.atan2(v-y,u-x);
    forma(cor,u,v,u-14*cos(a-.48),v-14*sin(a-.48),u-14*cos(a+.48),v-14*sin(a+.48));
  }
  function texto(txt,x,y,cor=gelo,t=24,alinhamento='left'){
    c.font='600 '+t+'px ui-monospace, Menlo, monospace';
    c.fillStyle=cor;c.textAlign=alinhamento;c.fillText(traduzir(txt),x,y);
  }
  function grad(y,h,...cores){
    const g=c.createLinearGradient(0,y,0,y+h);
    cores.forEach((v,i)=>g.addColorStop(i/(cores.length-1),v));return g;
  }
  function halo(x,y,r,cor){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,cor);g.addColorStop(1,cor.slice(0,7)+'00');
    caixa(x-r,y-r,r*2,r*2,g);
  }
  function grade(cor='#1e2c32',passo=36){
    for(let x=0;x<=720;x+=passo)linha(x,0,x,360,cor,1);
    for(let y=0;y<=360;y+=passo)linha(0,y,720,y,cor,1);
  }
  function pinheiro(x,y,s=1,cor='#247971'){
    caixa(x-3*s,y-21*s,6*s,22*s,'#774432');
    for(let i=0;i<3;i++){
      const a=(22-4*i)*s,b=y-(11+i*14)*s;
      forma(cor,x-a,b,x,b-39*s,x+a,b);
      forma('#03183248',x,b,x,b-39*s,x+a,b);
    }
  }
  function vale(noite=false){
    const r=sorteio(4);
    caixa(0,0,720,360,noite?grad(0,280,'#081630','#485289','#e49387'):grad(0,250,'#796499','#f79284','#ffdda5'));
    if(noite)for(let i=0;i<100;i++)ponto(r()*720,r()*160,r()*1.3,'#ffeebd');
    halo(553,103,109,noite?'#e2e8ff69':'#ffd09d');
    ponto(553,103,40,noite?'#fffbe3':'#fff6ce');
    for(let k=0;k<3;k++){
      const cor=['#9257798c','#643e63','#372944'][k];
      for(let j=-1;j<8;j++){
        const x=j*110+r()*70,y=127+r()*96+k*35;
        forma(cor,x-210,340,x-60,y+35,x-47,y+36,x,y,x+45,y+41,x+53,y+39,x+194,340);
      }
    }
    caixa(0,267,720,93,grad(267,93,'#c06679','#422e56'));
    for(let i=0;i<140;i++){
      const y=267+92*r();
      caixa(553+(r()-.5)*(y-190),y,r()*33,1.3,'#ffcf9184');
    }
    for(let j=0;j<2;j++)for(let i=0;i<35;i++){
      const x=r()*200,y=270+42*r();
      pinheiro(j?720-x:x,y,(1-x/212)*r()*1.4+.2,'#221c38');
    }
    forma('#191630',0,268,132,315,306,299,433,307,597,332,720,285,720,360,0,360);
  }
  function robo(x,y,cor=verde,s=1){
    c.save();c.translate(x,y);c.scale(s,s);
    oval(0,18,23,6,'#05091088');
    caixa(-12,9,8,10,cor);caixa(5,9,8,10,cor);
    caixa(-15,-8,30,19,cor);caixa(-19,-23,38,21,cor);
    caixa(-13,-18,26,11,'#0a1924');caixa(-7,-15,4,5,'white');caixa(3,-15,4,5,'white');
    caixa(-21,-3,5,11,cor);caixa(16,-3,5,11,cor);c.restore();
  }
  return {c,caixa,borda,oval,ponto,forma,linha,seta,texto,grad,halo,grade,pinheiro,vale,robo};
}
