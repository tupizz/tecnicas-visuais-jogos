import {estudo,sorteio,verde,gelo,ambar,rosa,azul,grau,sin,cos,PI,hypot,abs,min,max,floor,round,decimal} from './arte.js';

export const mundo={
  recursao:estudo('Aumente os níveis. Cada ponta se divide em duas. Mude o ângulo para abrir a copa.', ['Níveis',8,10,'',2],
    ({c,linha,oval,ponto,vale,grade},n,ang,estrutura)=>{
      if(estrutura)grade();else vale();
      const r=sorteio(71);
      function galho(x,y,d,comp,k,codigo){
        const ramo=sorteio(codigo*701);
        const u=x+cos(d)*comp,v=y+sin(d)*comp;
        const esp=1+20*.65**k;
        linha(x,y,u,v,estrutura?verde:'#281530',esp);
        if(!estrutura)linha(x+esp*.27,y,u+esp*.22,v,'#ba62555e',esp*.25);
        if(k+1===n){
          if(estrutura)ponto(u,v,3,ambar);
          else for(let j=0;j<12;j++){
            const a=r()*PI*2,t=r()*18;
            oval(u+t*cos(a),v+t*sin(a),3+r()*5,2+r()*2,['#ae375f','#e04973','#ff89a0','#ffb1b1','#ffe0b2'][floor(r()*5)],a);
          }
          return;
        }
        for(const sinal of [-1,1])galho(u,v,d+sinal*ang*grau*(.68+.58*ramo()),comp*(.68+ramo()*.11),k+1,codigo*2+(sinal>0?1:0));
      }
      c.lineCap='round';
      c.save();c.translate(334,0);c.scale(1.25,1);
      galho(0,311,-1.61,76,0,1);c.restore();
      if(!estrutura){
        for(let i=0;i<185;i++)oval(337+(r()-.5)*419,306+r()*53,3.3,1.4,i%3?'#cc506e':'#ffbfba',-r());
        for(let i=0;i<60;i++)oval(360+(r()-.5)*449,130+r()*158,3,1.4,'#ffe0ca',r()*3);
      }
      return [2**n-1,'galhos',2**(n-1)+' pontas'];
    },{extra:['Abertura',28,48,'°',10],modo:'Estrutura'}),
  semente:estudo('Escolha outra semente. Ao voltar ao mesmo número, a linha dos morros e cada árvore reaparecem no mesmo lugar.', ['Semente',7,30,'',1],
    ({caixa,grad,ponto,forma,pinheiro},n)=>{
      const r=sorteio(n);
      caixa(0,0,720,360,grad(0,230,'#4264a1','#87b9c8','#ffdeb4'));ponto(527,109,47,'#fff7ca');
      let total=0;
      for(let j=0;j<4;j++){
        const cor=['#626791','#3d6078','#195665','#10373b'][j];
        let y=208;
        for(let x=0;x<720;x+=72){
          const h=61+63*j+r()*98;
          forma(cor,x,y,x+72,h,x+72,360,x,360);
          if(j>0)for(let k=0;k<8;k++){
            const p=r(); if(p<.34)continue;
            pinheiro(x+72*p,y+(h-y)*p+3,.15+j*r()*.41,cor);total++;
          }
          y=h;
        }
      }
      return [total,'árvores','Mesma sequência ao repetir a semente'];
    }),
  wfc:estudo('Escolha a primeira peça. Cada saída exige uma entrada na peça seguinte. Os traços mostram os encaixes que ainda cabem.', ['Peça inicial',1,3,'',1],
    ({caixa,borda,linha,oval,texto,grade},a)=>{
      grade();
      // Bits N, L, S, O. Domínios das peças permitidas e propagação de restrições.
      const pecas=[3,6,12,9,5,10],w=6,h=3;
      const cel=Array.from({length:w*h},(_,i)=>i===7?[5,10,3]:i===8?[5,10]:pecas);
      cel[6]=[ [0,10,5,3][a] ];
      let mudou=true;
      while(mudou){
        mudou=false;
        for(let i=0;i<cel.length;i++)for(const [j,bit,out] of [[i-w,1,4],[i+1,2,8],[i+w,4,1],[i-1,8,2]]){
          if(!cel[j]||abs(i%w-j%w)>1)continue;
          const validas=cel[j].filter(q=>cel[i].some(p=>!!(p&bit)===!!(q&out)));
          if(validas.length!==cel[j].length){cel[j]=validas;mudou=true}
        }
      }
      cel.forEach((op,i)=>{
        const x=91+i%6*108,y=72+floor(i/6)*108;
        caixa(x-50,y-50,100,100,i===6?'#115443':op.length===6?'#1a2630':'#604120');
        if(i===6)borda(x-50,y-50,100,100,verde,4);
        op.forEach((p,k)=>{
          const u=op.length===1?x:x+(k%3-1)*30,v=op.length===1?y:y+(floor(k/3)-.5)*37;
          for(let j=0;j<4;j++)if((1<<j)&p)linha(u,v,u+sin(j*PI/2)*(op.length===1?50:12),v-cos(j*PI/2)*(op.length===1?50:12),i===6?verde:gelo,op.length===1?13:5);
        });
      });
      return [cel.reduce((s,o)=>s+6-o.length,0),'opções excluídas',['','Saídas para os lados','Saídas para cima e para baixo','Curva para cima e à direita'][a]];
    }),
  atratores:estudo('Desloque a nuvem de pontos. Cada extremidade cresce na direção média dos pontos próximos que ainda estão livres.', ['Centro da copa',41,79,'%',21],
    ({grade,linha,ponto,oval},a)=>{
      grade();const r=sorteio(),pts=[],nos=[[360,340]];
      for(let i=0;i<170;i++){
        const t=r()*6.28,d=Math.sqrt(r());
        pts.push([a*7.2+151*d*cos(t),126+108*d*sin(t)]);
      }
      for(let k=0;k<46;k++){
        const vetores=new Map();
        for(const [x,y] of pts){
          let menor=Infinity,alvo;
          for(const p of nos){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<menor){menor=d;alvo=p}}
          if(menor<18**2)continue;
          const v=vetores.get(alvo)||[0,0],m=Math.sqrt(menor);
          v[0]+=(x-alvo[0])/m;v[1]+=(y-alvo[1])/m;vetores.set(alvo,v);
        }
        if(!vetores.size)break;
        for(const [[x,y],[dx,dy]] of vetores){
          const m=hypot(dx,dy)||1,u=x+11*dx/m,v=y+11*dy/m;
          linha(x,y,u,v,verde,max(2,10-k/3));nos.push([u,v]);
        }
      }
      for(const p of pts)ponto(...p,3,ambar);
      return [nos.length-1,'trechos','170 pontos de atração'];
    }),
  particulas:estudo('Aumente a vida das faíscas e veja até onde chegam antes de apagar. A gravidade curva cada trajetória.', ['Emissão',36,96,'/s',6,3],
    ({caixa,grad,oval,halo,ponto},n,vida,_,t)=>{
      caixa(0,0,720,360,grad(0,360,'#081322','#42253d'));
      oval(360,319,147,15,'#0c1221');halo(360,288,108,'#ff723885');
      const r=sorteio();
      for(let i=0;i<n*vida/10;i++){
        const v=(t+i/n)%(vida/10),x=360+(r()-.5)*286*v,y=312-(200+r()*207)*v+161*v*v;
        const raio=2+r()*3;
        if(y>=321)continue;
        if(i%3===0)halo(x,y,20,'#f8794555');
        oval(x,y,raio,6,v<.5?'#fff6ac':v<1?'#ffa555':rosa,x>360?.5:-.5);
      }
      return [Math.ceil(n*vida/10),'faíscas no ciclo','Vida máxima de '+decimal(vida/10)+' s'];
    },{extra:['Vida em décimos',12,20,'',3],animado:true}),
  deformacao:estudo('Aumente a rajada. O deslocamento cresce da raiz à ponta e chega mais tarde às touceiras da direita.', ['Vento',48,100,'%'],
    ({c,vale,grade,ponto,linha},a,b,malha,t)=>{
      if(malha)grade();else vale(true);
      const r=sorteio(3);
      for(let i=0;i<(malha?22:1150);i++){
        const x=malha?25+i*31:r()*780-33,y=malha?288:213+i*.138+sin(x/124)*26;
        const h=malha?148:45+r()*55;
        const d=(sin(4*t-x*.012)*.5+.5)*a*h/140;
        let u=x,v=y;
        for(let k=1;k<=6;k++){
          const f=k/6,xx=x+d*f*f,yy=y-h*f+d*.27*f*f;
          segmento(u,v,xx,yy,f);u=xx;v=yy;
        }
        function segmento(x,y,u,v,f){
          linha(x,y,u,v,malha?verde:'hsl('+(88+30*r())+' 52% '+(12+32*f+14*r())+'%)',malha?3:7-5*f);
          if(malha)ponto(x,y,f===1/6?5:3,f===1/6?ambar:gelo);
        }
      }
      return [a,'% de vento','Raízes fixas · sem deslocamento na base'];
    },{modo:'Vértices',animado:true}),
  quaternion:estudo('Percorra o arco entre as duas orientações. A nave cruza o zero pelo caminho curto. Compare com a leitura direta dos graus.', ['Interpolação',32,100,'%'],
    ({c,grade,linha,ponto,forma,texto},a,b,longo)=>{
      grade();
      const ang=longo?300-240*a/100:300+120*a/100;
      for(let j=0;j<360;j+=3){
        const v=j*grau;
        ponto(360+139*sin(v),180-139*cos(v),3,(j<=60||j>=300)!==longo?verde:'#5b646d');
      }
      c.save();c.translate(360,180);c.rotate(ang*grau);
      linha(0,0,0,-139,verde);forma(azul,0,-95,69,69,0,42,-69,69);forma(gelo,0,-95,0,42,-69,69);
      forma('#102036',0,-39,15,13,-15,13);c.restore();
      texto('300°',150,113);texto('60°',510,113);
      return [decimal(ang%360),'°',longo?'Ângulo linear · 240°':'Arco curto · 120° em torno de um eixo'];
    },{modo:'Giro longo'}),
  passo:estudo('Troque a frequência da física. Cada ponto marca uma atualização no salto de um segundo. A curva contínua serve de referência.', ['Física',12,60,'Hz',8],
    ({grade,ponto,linha,robo},a)=>{
      grade();
      for(let i=0;i<=200;i++)ponto(55+3*i,241-187*4*i*(200-i)/40000,1.8,'#466581');
      let y=241,v=748;
      for(let i=0;i<=a;i++){
        const x=55+600*i/a;
        if(i<a){ponto(x,y,5,ambar);v-=1496/a;y-=v/a}
        else robo(x,y-17);
      }
      linha(0,241,720,241,gelo);
      return [decimal(1000/a),'ms por passo','Euler semi-implícito · sem colisão com o chão'];
    }),
  interpolacao:estudo('Passe o tempo devagar. O robô de cima salta de pose em pose. O de baixo percorre o espaço entre as duas últimas, com um passo de atraso.', ['Tempo',46,100,'%'],
    ({grade,linha,robo,texto,ponto},a)=>{
      grade();
      for(let j=0;j<2;j++){
        const y=115+j*160;
        texto(j?'Interpolado':'Só física',32,y-54,j?verde:ambar);
        linha(44,y+22,675,y+22);
        for(let i=0;i<=8;i++)ponto(44+78*i,y+22,6,gelo);
        robo(44+78*(j?max(0,8*a/100-1):floor(8*a/100)),y,j?verde:ambar,1.65);
      }
      return [floor(8*a/100),'passos concluídos','8 passos no trajeto'];
    }),
  transicao:estudo('Misture a pose em pé com a de corrida. As articulações intermediárias seguram os pés e as mãos entre os dois extremos.', ['Corrida',42,100,'%'],
    ({linha,ponto,grade,oval,texto},a)=>{
      grade();
      function pose(x,f,cor){
        const y=214+16*f,u=x+43*f,v=y-85+18*f;
        oval(x,310,84,8,'#25313d');
        for(const s of [-1,1]){
          const ang=s*f*1.05-.2;
          const m=x+51*sin(ang),n=y+51*cos(ang);
          const tom=s===1?cor:cor+'79';
          linha(x,y,m,n,tom,18);linha(m,n,m+47*sin(ang+.52+f*.44),n+47*cos(ang+.52+f*.44),tom,15);
          const p=u-48*sin(ang+.3),q=v+50*cos(ang);
          linha(u,v,p,q,tom,15);linha(p,q,p-36*f,q+36*(1-f),tom,13);
        }
        linha(x,y,u,v,cor,32);ponto(u-11*f,v-36,24,cor);
      }
      pose(108,0,gelo);pose(354,a/100,verde);pose(614,1,ambar);
      texto('A',108,52,gelo,28,'center');texto('A + B',356,52,verde,28,'center');texto('B',614,52,ambar,28,'center');
      return [100-a,'% em pé',a+'% em corrida'];
    })
};
