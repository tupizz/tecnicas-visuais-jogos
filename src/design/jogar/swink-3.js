import {t} from './ui.js';
import {lab} from './lab.js';
import {car,line,dot,label,gold,mint,blue,white,rail} from './cena.js';
import {stop} from './pista.js';

lab('swink-3',{
  goal:t('O mesmo toque de 750 ms deve parar o carro a 8 m. Atrase o comando ou a imagem e descubra o que muda primeiro.',
    'The same 750 ms press should stop the car at 8 m. Delay the command or the picture and find the first difference.'),
  initial:{where:'none'},buttons:[['input',t('Atrasar comando','Delay input')],['image',t('Atrasar imagem','Delay picture')],['drop',t('Ignorar comando','Drop input')]],
  change(s,k){s.where=k},duration:()=>1950,
  view({where},p){
    const missing=where==='drop',input=where==='input'?200:0,picture=where==='image'?200:0;
    const m=stop(750,8,input),time=1950*p;
    const rows=[[t('Gesto','Press'),0],[t('Carro','Car'),m.tempo],[t('Tela','Screen'),m.tempo+picture]];
    const pic=rows.map(([name,n],i)=>{
      const y=31+i*51,start=i===2?picture:0;
      const x=missing&&i?0:i?m.posicao(time-start):0;
      return label(9,y+5,name,white,'start')+line(`M78 ${y}h154`,rail,3)+(i?car(78+19*x,y,0,i===1?gold:blue):dot(78,y,7,mint))+
        label(348,y+5,missing&&i?'×':n+' ms',i===1?gold:blue,'end');
    }).join('');
    return [pic,missing?t('O gesto chegou, mas o carro não saiu. Falta aceitar o comando.','The press arrived but the car stayed still. Check acceptance.'):
      t(`Parada a 8 m em ${m.tempo} ms. Visível em ${m.tempo+picture} ms. `,`Stopped at 8 m in ${m.tempo} ms. Visible at ${m.tempo+picture} ms. `)+
      (picture?t('Só a tela atrasou.','Only the picture was late.'):input?t('A partida e a parada atrasaram juntas.','Start and stop shifted together.'):t('Sem espera adicional.','No extra wait.'))];
  }
});
