import {economia} from '../modelos.js';
import {t} from './ui.js';

export const run=(inicial,investir=true,demora=0,producao=4,saida=4)=>
  economia({inicial,investir,demora,producao,saida});

// One crate per part. A hollow bay becomes a press when the order is placed.
function bench(n,active,pending,color){
  const boxes=Array.from({length:n},(_,i)=>{
    const x=8+11*(i%10),y=60-11*Math.floor(i/10);
    return `<rect x="${x}" y="${y}" width="10" height="10" rx="1.5" fill="${color}"/>
      <path d="M${x+3} ${y}v4h4v-4" fill="#16283f" opacity=".52"/>`;
  });
  return `<svg viewBox="0 0 186 83" aria-hidden="true">
    <path d="M4 74H182" stroke="#7892ae" stroke-width="3"/>
    <path d="M8 18H117M8 43H117" stroke="#425571" stroke-dasharray="2 4"/>
    ${boxes.join('')}
    ${active||pending?`<g fill="${active?color:'#b7c4d8'}">
      <path d="M129 71V30h8v34h31V30h8v41zM126 12h53v18h-53zM147 31h11v10h-11zM139 41h27v6h-27z"/>
      <circle cx="136" cy="21" r="4" fill="#142239"/><circle cx="136" cy="21" r="2" fill="${active?'#63ff99':'#ffc23c'}"/>
      <path d="M151 16l-6 9m14-9-6 9m14-9-6 9" stroke="#142239" stroke-width="3"/>
      ${active?`<rect x="142" y="53" width="10" height="10"/><rect x="154" y="53" width="10" height="10"/>`:''}</g>`:
      '<rect x="128" y="13" width="49" height="57" rx="4" stroke="#7892ae" stroke-dasharray="4 3" fill="none"/>'}
  </svg>`;
}

export function workshop(name,start,rows,n,color='#ffda87'){
  const now=rows[n-1];
  const stock=now?.saldo??start;
  const active=now?.maquinas||0;
  const pending=rows.slice(0,n).filter(row=>row.compra).length-active;
  const bought=now?.compra;
  const total=active+pending;
  const output=now?.entrada??4;
  const gain=output-4;
  const title=total?`${total} ${total===1?t('máquina','machine'):t('máquinas','machines')}`:t('Sem máquina','No machine');
  const history=rows.slice(0,n).map(r=>r.saldo).join(' → ');
  return `<div class="workshop" style="--ink:${color}">
    <b>${name}</b>
    ${bench(stock,active,pending,color)}
    <strong><span data-stock>${stock}</span> ${stock===1?t('peça','part'):t('peças','parts')}</strong>
    <div>${title}${bought?' · −6':''}</div>
    <div>${t(`Faz ${output}, entrega 4`,`Makes ${output}, ships 4`)}</div>
    <div>${bought?t('A nova começa na próxima rodada','New machine starts next round'):t('Guarda ','Keeps ')+gain}</div>
    <div class="trail">${history||t('Início','Start')}</div>
  </div>`;
}
