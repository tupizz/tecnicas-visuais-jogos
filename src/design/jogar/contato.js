import {rect,times,label,white} from './cena.js';

export function cues(n,rows){
  return rows.map(([name,ticks,color],i)=>{
    const y=33+i*47;
    return label(12,y+5,name,white,'start',14)+times(n,j=>rect(110+j*235/n,y-12,235/n-4,24,ticks.includes(j)?color:'#2a405a'));
  }).join('');
}
