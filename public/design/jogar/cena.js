export const blue='#84d9ff',gold='#ffda87',mint='#65e9ae',red='#ff957f',white='#eff7ff',rail='#506580';
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
export const label=(x,y,text,color=white,align='middle',size=15)=>
  `<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" fill="${color}">${text}</text>`;
export const line=(d,color=white,w=2,dash='none')=>`<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
export const dot=(x,y,r,c=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const rect=(x,y,w,h,c=rail,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
export const group=(x,y,angle,body)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`;
export const car=(x,y,angle=0,color=gold)=>group(x,y,angle,
  rect(-14,-10,28,20,'#050e19',5)+rect(-17,-8,34,16,color,5)+rect(-10,-6,16,12,'#233455',4)+
  rect(-6,-6,8,12,color)+line('M13 -5v3m0 4v3',white,3));
export const road=(y=81)=>rect(0,y-20,360,40,'#2b4058')+line(`M0 ${y}h360`,rail,2,'12 7');
export const scene=(body,h=164)=>`<svg aria-hidden="true" viewBox="0 0 360 ${h}">${body}</svg>`;
