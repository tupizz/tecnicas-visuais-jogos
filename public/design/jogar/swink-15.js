import {t} from './ui.js';
import {lab} from './lab.js';
import {line,dot,rect,group,label,gold,mint,blue,white,rail} from './cena.js';

lab('swink-15',{
  goal:t('Segure a mesma direção enquanto a câmera gira 90°. Escolha se o comando segue a câmera ou a direção de saída.',
    'Keep the same heading while the camera turns 90°. Choose whether steering follows the camera or the takeoff direction.'),
  initial:{camera:false,mark:false},
  buttons:[['camera',t('Seguir a câmera','Follow camera')],['fixed',t('Manter a direção','Keep heading')],['mark',t('Alternar marca','Toggle marker')]],
  change(s,k){if(k==='mark')s.mark=!s.mark;else s.camera=k==='camera'},
  duration:()=>1000,
  view({camera,mark},p){
    const x=camera?180+68*p:180,y=camera?111:111-68*p;
    return [rect(141,8,78,61,'#315963')+rect(140,129,80,40,rail)+line('M180 140V43',mint,2,'4 5')+
      group(54,79,90*p,line('M0 25V-25L-8 -15M0 -25L8 -15',blue,4))+label(55,137,t('Câmera','Camera'),blue)+
      (mark?dot(x,y,12,white)+dot(x,y,8,'#17304d')+line(`M${x} ${y}v-22`,white,2,'3 3'):'')+
      dot(x,y-20*Math.sin(p*Math.PI),10,gold)+label(309,29,'0,25 s'.replace(',',t(',','.'))),
      (camera?t('Desviou 1 m para a direita. A vista girou e levou o comando junto.','Drifted 1 m right. Steering turned with the view.'):
        t('Avançou 1 m até o telhado. A direção inicial foi mantida.','Moved 1 m forward onto the roof. The initial direction held.'))+
      (mark?t(' A marca mostra a posição no chão.',' The marker shows ground position.'):'')];
  }
});
