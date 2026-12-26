import {estudo,sorteio,verde,gelo,ambar,rosa,azul,grau,sin,cos,PI,abs,sqrt,hypot,round,min,max,floor,decimal} from './arte.js';
const paleta=[azul,ambar,verde,rosa];
function lotes({robo,caixa,texto,borda,linha},itens,selecionado,agrupar){
  let chamadas=0,ant=-1;
  itens.forEach((cor,i)=>{
    const x=58+86*(i%8),y=80+96*floor(i/8);
    if(!agrupar||cor!==ant)chamadas++;
    const foco=agrupar||i===selecionado-1;
    caixa(x-37,y-35,74,74,foco?'#223139':'#182329');
    robo(x,y-5,foco?paleta[cor]:'#52616a',1.1);
    if(foco)linha(x-37,y+38,x+37,y+38,paleta[cor],5);
    texto(chamadas,x,y+31,foco?'white':'#809597',18,'center');
    ant=cor;
  });
  return chamadas;
}
function setores({caixa,forma,pinheiro,linha,borda,texto},x,tech){
  let n=0;
  for(let i=0;i<7;i++){
    const vis=abs(x-i)<2,ini=10+100*i,r=sorteio(1+i*223);
    if(vis)n++;
    caixa(ini,40,96,275,vis?'#264f49':'#1a222a');
    for(let j=0;j<12;j++){
      const u=ini+20+r()*53,v=94+j*18;
      if(v>150&&v<230)continue;
      if(vis&&!tech)pinheiro(u,v,.46+r()*.46,'#56a887');
      else borda(u-9,v-20,18,20,vis?verde:'#505761');
    }
    linha(ini,190,ini+96,190,vis?'#ae845c':'#383647',51);
    texto(i+1,ini+48,345,vis?verde:gelo,22,'center');
  }
  const p=58+x*100;
  forma(ambar,p-13,178,p+24,190,p-13,202);
  return n;
}
export const tempo={
  cpu:estudo('Aumente a equipe. A fila atende oito agentes por rodada. Os que ficam com o relógio aguardam a próxima.', ['Agentes',14,32,'',1],
    ({robo,caixa,texto,linha,ponto,grade},a)=>{
      grade();texto('Agora',44,46,verde);texto('Fila',44,143,ambar);
      for(let i=0;i<32;i++){
        const x=72+82*(i%8),y=87+floor(i/8)*69+(i>=8?34:0);
        caixa(x-32,y-30,64,58,i<a?'#20363b':'#111e27');
        if(i>=a)continue;
        robo(x,y,i<8?verde:ambar);
        if(i>=8){ponto(x+19,y-17,11,'#f7e6b5');linha(x+19,y-24,x+19,y-17,'#20232a');linha(x+19,y-17,x+24,y-14,'#20232a')}
      }
      return [max(0,a-8),'na fila',a<=8?'Uma rodada atende todos':Math.ceil(a/8)+' rodadas para atender todos'];
    }),
  gpu:estudo('Cada luz adiciona um cálculo a cada ponto do piso. Veja quais regiões recebem mais luz e confira o total no modelo simplificado.', ['Luzes',2,7,'',1],
    ({caixa,ponto,halo},n,b,grade)=>{
      const fontes=Array.from({length:n},(_,i)=>[76+(i*229)%600,60+i*43%247,[[1,.35,.42],[.45,1,.64],[.46,.56,1]][i%3]]);
      for(let y=0;y<360;y+=9)for(let x=0;x<720;x+=9){
        const rgb=[12,20,30];
        for(const [u,v,cor] of fontes){
          const l=195/(1+((x-u)**2+(y-v)**2)/3440);
          for(let i=0;i<3;i++)rgb[i]+=l*cor[i];
        }
        caixa(x,y,grade?7:9,grade?7:9,'rgb('+rgb.join(',')+')');
      }
      fontes.forEach(([u,v])=>{halo(u,v,47,'#ffffddbd');ponto(u,v,10,'#fffee6')});
      return [(3200*n).toLocaleString('pt-BR'),'cálculos','3.200 pontos × '+n+' luzes'];
    },{modo:'Grade'}),
  orcamento:estudo('Mude a meta de quadros por segundo. A linha marca o prazo. As barras mostram três quadros de exemplo.', ['Meta',60,120,'FPS',30,15],
    ({caixa,linha,texto},fps)=>{
      const limite=1000/fps,tempos=[11,15,24],x=120+16*limite;
      tempos.forEach((v,i)=>{
        const y=88+i*81;
        texto('Q'+(i+1),42,y+34);
        caixa(120,y,544,50,'#20303a');caixa(120,y,16*v,50,v>limite?rosa:verde);
        texto(v+' ms',125+16*v,y+34);
      });
      linha(x,60,x,331,'white',3);texto(decimal(limite)+' ms',x,43,ambar,23,'center');
      return [decimal(limite),'ms por quadro',tempos.filter(n=>n>limite).length+' acima do prazo'];
    }),
  cadencia:estudo('Os dois robôs chegam juntos. Aumente a irregularidade para ver o segundo segurar a pose e saltar à frente. Os traços marcam as entregas.', ['Irregularidade',56,92,'%'],
    ({grade,robo,linha,texto},a,b,m,t)=>{
      grade();const f=min(1,(.305+t/4)%1.12);
      for(let j=0;j<2;j++){
        const y=98+j*161,col=j?ambar:verde;
        texto(j?'Irregular':'Regular',40,y-45,col);let pos=0;
        for(let k=0;k<=12;k++){
          const p=(k+(k%2&&j?a*.01:0))/12;
          if(p<=f)pos=p;
          linha(42+p*628,y+28,42+p*628,y+52,col,6);
        }
        linha(42,y+27,670,y+27,gelo);robo(42+pos*628,y,col,1.4);
      }
      return [decimal(100+a),'ms no passo longo','Média de 100 ms nos dois · câmera lenta'];
    },{animado:true}),
  perfil:estudo('Percorra os quadros e ache o pico. As três barras da direita separam o custo simulado das tarefas em sequência.', ['Quadro',3,12,'',1],
    ({caixa,texto,borda},a)=>{
      const dados=Array.from({length:12},(_,i)=>[3+i%3,i===7?17:2+i%2,4+i*3%4]);
      dados.forEach((tempos,i)=>{
        let y=283;
        tempos.forEach((v,k)=>{y-=v*8;caixa(28+29*i,y,22,v*8,paleta[k])});
        if(i===a-1)borda(24+i*29,y-5,30,294-y,'white',3);
      });
      texto('Histórico',30,331);
      dados[a-1].forEach((n,i)=>{
        const y=62+i*97;texto(['Lógica','Carga','Desenho'][i],405,y,paleta[i]);texto(n+' ms',692,y,gelo,23,'right');
        caixa(405,y+18,280,22,'#27323d');caixa(405,y+18,16*n,22,paleta[i]);
      });
      return [dados[a-1].reduce((s,n)=>s+n),'ms','Soma das três tarefas'];
    }),
  'draw-call':estudo('Avance uma chamada por vez. Neste desenho, cada comando envia um robô. O destaque mostra qual entrou na vez.', ['Chamada',4,24,'',1],
    (d,a)=>{lotes(d,Array.from({length:24},(_,i)=>i%4),a,false);return [a,'de 24','Uma chamada por robô neste exemplo']}),
  batching:estudo('Reúna os robôs que usam o mesmo material. O número sob cada robô indica o lote enviado. Aqui as malhas são compatíveis.', ['Materiais reunidos',1,4],
    (d,a)=>{
      const itens=Array.from({length:24},(_,i)=>i%4);
      itens.sort((x,y)=>(x<a?x:5)-(y<a?y:5));
      return [lotes(d,itens,0,true),'lotes','24 robôs · 4 materiais'];
    }),
  instancing:estudo('Multiplique os pinheiros. A mesma malha ganha posição, tamanho e tom por cópia. Isole os pontos onde elas nascem.', ['Cópias',42,150,'',1],
    ({pinheiro,vale,ponto,caixa,grade,linha},n,b,origens)=>{
      if(origens)grade();else vale(true);
      const r=sorteio(43);
      const arvores=Array.from({length:n},()=>[r()*700+10,128+r()*255,r()]).sort((a,b)=>a[1]-b[1]);
      for(const [x,y,s] of arvores){
        const escala=(y-81)/121*(.65+s*.55);
        if(origens){linha(x,y,x,y-50*escala,azul);ponto(x,y,5,ambar)}
        else pinheiro(x,y,escala,'hsl('+(153+s*20)+' 43% '+(56-y/11+s*13)+'%)');
      }
      return [n,'instâncias','1 malha compartilhada'];
    },{modo:'Origens'}),
  overdraw:estudo('Aproxime os discos translúcidos. O mapa de calor conta quantas camadas passam pelo mesmo ponto, inclusive as que ficam atrás.', ['Sobreposição',64,100,'%'],
    ({c,ponto,caixa,texto},a,b,heat)=>{
      const pts=Array.from({length:7},(_,i)=>[360+(i-3)*(100-a)*.98,180+sin(i*3.8)*(100-a)*.84]);
      let pico=0;
      const mapa=['','#21506a','#278579','#63bf7b','#d8d956','#ffa33c','#ec6848','#fa3358'];
      for(let y=0;y<360;y+=5)for(let x=0;x<720;x+=5){
        const k=pts.filter(([u,v])=>(x-u)**2+(y-v)**2<78**2).length;
        pico=max(pico,k);
        if(heat&&k)caixa(x,y,5,5,mapa[k]);
      }
      if(!heat)pts.forEach(([x,y],i)=>ponto(x,y,78,paleta[i%4]+'88'));
      else for(let i=1;i<=7;i++){
        const x=360+(i-4)*56;
        caixa(x-26,278,52,9,mapa[i]);texto(i,x,320,i===pico?ambar:gelo,25,'center');
      }
      return [pico,'camadas no pico','Amostras em uma grade de 5 em 5'];
    },{modo:'Mapa de calor'}),
  'fill-rate':estudo('Dobre a largura e a altura do desenho. Conte os pontos a preencher por quadro. Aumentar a resolução pesa nos dois eixos.', ['Largura',96,240,'px',32,16],
    ({caixa},w)=>{
      const s=720/w;
      for(let j=0;j<w/2;j++)for(let i=0;i<w;i++){
        const x=s*i,y=s*j;
        const cor=y>250+25*sin(x/60)?'#112a32':y>154+37*sin(x/51)+22*cos(x/26)?'#754259':
          hypot(x-532,y-122)<67?'#fff5c8':'hsl('+(226+y*.74)%360+' 65% '+(42+y/7)+'%)';
        caixa(x,y,s>5?s-.4:s+.3,s>5?s-.4:s+.3,cor);
      }
      return [(w*w/2).toLocaleString('pt-BR'),'pixels',w+' × '+w/2+' por quadro'];
    }),
  culling:estudo('Gire a câmera. O cone mostra o campo de visão. A parede bloqueia parte dele. Desligue a oclusão para manter o que está atrás.', ['Direção',-14,60,'°',-60],
    ({grade,forma,ponto,linha,robo,caixa},a,b,sem)=>{
      grade();const o=360,h=337;
      const pt=q=>[o+670*sin(q*grau),h-670*cos(q*grau)];
      forma('#235646',o,h,...pt(a-33),...pt(a+33));
      let soma=0;
      for(let j=0;j<4;j++)for(let i=0;i<9;i++){
        const x=46+i*79,y=38+j*65;
        const ang=Math.atan2(x-o,h-y)/grau,corte=o+(x-o)*(h-191)/(h-y);
        const vis=abs(ang-a)<33&&(sem||y>=191||corte<288||corte>431);
        if(vis){robo(x,y,verde,.89);soma++}
        else{linha(x-8,y-8,x+8,y+8,'#83969b',3);linha(x+8,y-8,x-8,y+8,'#83969b',3)}
      }
      caixa(288,183,143,14,ambar);ponto(o,h,12,'white');
      return [soma,'em vista',36-soma+' descartados no modelo por centro'];
    },{modo:'Só o cone'}),
  lod:estudo('Afaste a pedra. Veja quando o contorno perde faces. A malha ampliada à direita mostra a troca sem mudar de tamanho.', ['Distância',8,32,'m',3],
    ({forma,linha,texto,grade},a)=>{
      grade();const n=a<10?32:a<22?12:6;
      for(const x of [184,536]){
        const raio=x===184?130*5/(a+2):129;
        const p=i=>[x+cos(i*2*PI/n)*raio,166+sin(i*2*PI/n)*raio];
        for(let i=0;i<n;i++){
          const u=p(i),v=p(i+1);
          forma('hsl(178 40% '+(41+22*sin(2*PI*i/n+3))+ '%)',x+raio*.27,166-raio*.13,...u,...v);
          if(x>360)linha(x+raio*.27,166-raio*.13,...u,'#173b41',2);
        }
        texto(x===184?'Vista':'Malha',x,333,gelo,23,'center');
      }
      return [n,'triângulos','Nível '+(n===32?0:n===12?1:2)];
    }),
  streaming:estudo('Atravesse o mapa. Só o setor atual e os vizinhos ficam carregados. Na borda do caminho, sobra menos um vizinho.', ['Setor',2,7,'',1],
    (d,a,b,m)=>[setores(d,a-1,m),'setores na memória','Os contornos vazios indicam áreas liberadas'],{modo:'Limites'}),
  'mip-streaming':estudo('Dê mais espaço à textura. O jogo mantém as versões menores e carrega mais detalhes quando o próximo nível cabe na memória.', ['Memória',32,344,'KiB',8,8],
    ({caixa,texto,borda},a)=>{
      let usado=0,w=16;
      for(let i=0;i<5;i++){
        const n=16*2**i,k=n*n/256,y=36+61*i;
        const cabe=usado+k<=a;
        if(cabe){usado+=k;w=n}
        caixa(391,y,295,47,cabe?'#16493f':'#263039');
        texto(n+'²',407,y+32,cabe?verde:gelo);texto(k+' KiB',669,y+32,cabe?verde:gelo,23,'right');
      }
      for(let j=0;j<w;j++)for(let i=0;i<w;i++){
        const s=304/w,d=hypot(i/w-.5,j/w-.5);
        const col=abs(d-.37)<.029||abs(d-.23)<.01||abs(i/w-.5)+abs(j/w-.5)<.18?ambar:'#185269';
        caixa(30+i*s,28+j*s,s+.4,s+.4,col);
      }
      return [usado,'KiB usados','Até '+w+' × '+w+' · 4 bytes por pixel'];
    })
};
