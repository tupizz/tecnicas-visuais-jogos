import {t,fmt} from './ui.js';
import {lab} from './lab.js';
import {line,times,label,gold,blue,rail} from './cena.js';
import {drive,stop} from './pista.js';

lab('swink-7',{
  goal:t('Segure para acelerar. Solte e acompanhe a queda da velocidade até a parada. A linha vertical marca a soltura.',
    'Hold to accelerate. Release and watch speed fall until you stop. The vertical line marks release.'),
  initial:{ms:0,brake:8},hold:'gas',
  buttons:[['gas',t('Acelerar','Accelerate')],['exact','750 ms']],
  ranges:[['brake',t('Freio','Brake'),4,12,1,' m/s²']],
  change(s,k,v){if(k!=='brake')s.ms=k==='gas'?v:750},
  duration:s=>Math.min(3000,stop(s.ms,s.brake).tempo),
  view({ms,brake},p){
    const m=stop(ms,brake),speed=Math.min(ms*.016,8),tmax=Math.max(m.tempo,1),x=n=>23+302*n/tmax;
    const path=times(71,i=>{
      const n=tmax*i*p/70,v=n<ms?Math.min(n*.016,8):Math.max(0,speed-brake*(n-ms)/1000);
      return (i?'L':'M')+x(n)+' '+(72-6*v);
    });
    return [line('M23 13V72H333',rail)+line(path,blue,3)+(ms<=tmax?line(`M${x(ms)} 13V72`,gold):'')+
      label(344,16,'m/s',blue,'end',12)+drive(m,p,8,112),
      !ms?t('Parta do repouso. A velocidade máxima é 8 m/s.','Start from rest. Top speed is 8 m/s.'):
      `${ms} ms · ${fmt(m.fim)} m. `+(m.contato?t('O muro a 16 m interrompe o movimento.','The wall at 16 m stops motion.'):
        t(`Ao soltar, ${fmt(speed,1)} m/s. Levou mais ${fmt(speed/brake)} s para parar.`,`At release, ${fmt(speed,1)} m/s. Another ${fmt(speed/brake)} s to stop.`))];
  }
});
