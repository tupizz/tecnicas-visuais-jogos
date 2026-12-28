import {l,lang} from '../textos.js';
import {economia,pista,espera} from './modelos.js';

// Free flight to a landing at launch height. Only a release during ascent cuts speed.
export function salto(ms){
  const t=Math.min(.6,ms/1000);
  const h=6*t-5*t*t;
  const v=(6-10*t)/2;
  const d=(v+Math.sqrt(v*v+20*h))/10;
  return {t,h,v,d,x:3*(t+d)};
}

const fmt=(n,d=2)=>n.toLocaleString(lang,{minimumFractionDigits:d,maximumFractionDigits:d});
const estoque=demora=>economia({inicial:6,producao:4,saida:4,investir:true,demora});
function marcos(espera){
  const turnos=estoque(espera);
  const compra=n=>turnos.map((t,i)=>t.compra?i+1:0).filter(Boolean)[n-1];
  const ativa=n=>turnos.findIndex(t=>t.maquinas>=n)+1;
  return [compra(1),ativa(1),compra(2),ativa(2)];
}
const cedo=marcos(0),tarde=marcos(2);
const seca=espera(.25,4,16);
export const tabelas={
  'sellers-2':[
    [l('Turn','Turno'),l('No extra wait','Sem espera extra'),l('Wait 2 turns','Espera de 2 turnos')],
    ...[l('Order 1','Compra da 1ª'),l('Machine 1 starts','Ativação da 1ª'),l('Order 2','Compra da 2ª'),l('Machine 2 starts','Ativação da 2ª')]
      .map((evento,i)=>[evento,cedo[i],tarde[i]])
  ],
  'sellers-9':[
    [l('4 consecutive misses in 16 tries','4 falhas seguidas em 16 tentativas'),l('First 4','Primeiras 4'),l('Anywhere','Em qualquer ponto')],
    [l('Every fourth try','A cada 4 tentativas'),'0%','0%'],
    [l('Independent draws','Sorteios independentes'),fmt(100*seca.inicio,1)+'%',fmt(100*seca.qualquer,1)+'%']
  ],
  'swink-7':[
    [l('Brake','Freio'),l('Press','Toque'),l('Braking time','Frenagem'),l('Stop','Parada')],
    ...[8,4].map(freio=>{
      const m=pista({gesto:750,atraso:0,parede:16,freio});
      return [freio+' m/s²','750 ms',fmt((m.tempo-750)/1000,1)+' s',m.fim+' m'];
    })
  ],
  'swink-13':[
    [l('Release','Soltar'),l('Height then','Altura'),l('Upward speed','Velocidade vertical'),l('Range','Alcance')],
    ...[60,240].map(ms=>{
      const {h,v,x}=salto(ms);
      return [ms+'\u00a0ms',fmt(h,3)+' m',fmt(v,1)+' m/s',fmt(x)+' m'];
    })
  ]
};
