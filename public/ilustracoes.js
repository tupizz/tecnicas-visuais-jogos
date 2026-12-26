// O renderizador e o comparador animado usam a mesma prancha em coordenadas de 480 × 400.
// Nenhum quadro depende do anterior. Assim dá para pausar, voltar e repetir a comparação.
export const extras = {
  asfalto: 'Relevo no asfalto', musgo: 'Musgo na pedra', vela: 'Marca na vela',
  telhas: 'Cor por telha', madeira: 'Madeira sob a pintura', papel: 'Papel contra a luz',
  espelho: 'Reflexo da cabana', rede: 'Cáusticas no leito', polen: 'Pólen no ar',
  petalas: 'Pétalas ao vento', respingos: 'Gotas e névoa', halo: 'Bloom na lâmpada',
};
export const rotulos = {
  pcss: ['filtro fixo', 'PCSS'], fluxo: ['fluxo reto', 'mapa de fluxo'],
  carpas: ['corpo rígido', 'nado'], vento: ['sem vento', 'rajada'],
  colonizacao: ['pontos', 'ramos'], fractal: ['um nível', 'vários níveis'],
  gramatica: ['volume', 'regras'], gtao: ['sem oclusão', 'com oclusão'],
  desgaste: ['tinta nova', 'desgaste'], madeira: ['tinta nova', 'desgaste'],
  veios: ['lisa', 'com veios'], vidro: ['sem reflexo', 'com reflexo'],
};
export const animados = ['vento','polen','petalas','respingos','carpas','refracao','fluxo','bioluz','rede','grao'];

const { sin, cos, PI, exp, abs, floor } = Math;
const tau = PI*2;
const onda = x => .5+.5*sin(x);
function sorteio(seed) {
  return () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
}

export function desenhar(canvas, id, com, tempo = 0) {
  const c = canvas.getContext('2d');
  const escala = canvas.width/480;
  c.setTransform(escala,0,0,escala,0,0);
  c.save();
  c.lineJoin = c.lineCap = 'round';
  const rnd = sorteio(2849);
  const rect = (x,y,w,h,cor) => {c.fillStyle=cor; c.fillRect(x,y,w,h)};
  function oval(x,y,w,h,cor,angulo=0) {
    c.beginPath(); c.ellipse(x,y,w,h,angulo,0,tau); c.fillStyle=cor; c.fill();
  }
  function curva(path,cor,largura=0) {
    const p = typeof path==='string' ? new Path2D(path) : path;
    if (largura) { c.lineWidth=largura; c.strokeStyle=cor; c.stroke(p); }
    else { c.fillStyle=cor; c.fill(p); }
  }
  function linha(coords,cor,largura=0) {
    const p=new Path2D();
    for(let i=0;i<coords.length;i+=2) p.lineTo(coords[i],coords[i+1]);
    curva(p,cor,largura);
  }
  function grad(g,cores) {
    cores.forEach((cor,i)=>g.addColorStop(i/(cores.length-1),cor));
    return g;
  }
  const faixa=(y,h,...cores)=>grad(c.createLinearGradient(0,y,0,y+h),cores);
  const radial=(x,y,r,...cores)=>grad(c.createRadialGradient(x,y,0,x,y,r),cores);
  function brilho(x,y,r,cor) {oval(x,y,r,r,radial(x,y,r,cor,cor.slice(0,7)+'00'))}
  function camada(desenho, filtro) {
    const outro=document.createElement('canvas');
    outro.width=canvas.width; outro.height=canvas.height;
    desenho(outro);
    c.save(); c.resetTransform(); c.filter=filtro; c.drawImage(outro,0,0); c.restore();
  }
  function pinheiro(x,y,h,cor) {
    rect(x-h*.023,y-h,h*.046,h,cor);
    for(let i=0;i<5;i++){
      const w=h*(.085+i*.028), topo=y-h+i*h*.145;
      linha([x,topo,x-w,topo+h*.31,x,topo+h*.28,x+w,topo+h*.31],cor);
    }
  }
  function horizonte(bruma=false) {
    rect(0,0,480,400,faixa(0,240,'#5288b3','#b3d6da','#ffdf9f'));
    brilho(345,103,82,'#fff3b9cc');
    oval(345,103,26,26,'#fffad6');
    for(let j=0;j<4;j++){
      const p=[-2,405];
      for(let i=-2;i<490;i+=4){
        const y=120+j*34+30*sin(i*.014+j*2)+11*cos(i*.035+j*4)+rnd()*6;
        p.push(i,y);
      }
      p.push(494,405);
      linha(p,['#687c98','#4f6a80','#314f62','#244750'][j]);
      if(bruma)rect(0,0,480,400,'rgba(255,235,198,'+(.45-.108*j)+')');
    }
  }
  function gramado() {
    horizonte(true);
    for(let i=0;i<50;i++)pinheiro(i*11,194-70*i/50,20+rnd()*52,'#254e49');
    const base=y=>id==='raiz'&&!com?'#c6bb64':faixa(y,245,'#567033','#253f22');
    curva('M0 183 Q218 158 480 98 V400 H0Z',base(135));
    const gr=sorteio(955);
    // O ângulo é aplicado em torno do pé de cada lâmina.
    for(let fila=0;fila<23;fila++){
      const d=fila/22;
      const esc=.28+1.03*d;
      for(let k=0;k<95;k++){
        const x=k*6-46+gr()*6, y=187-.17*x+330*d+gr()*10;
        const seco=gr()>.83 && id==='variacao' && com;
        const tom=gr(), variacao=id==='variacao'&&!com?0:17*sin(x*.032+fila*.7)+tom*14;
        const h=(47+gr()*33)*esc, largura=(2.5+gr()*4)*esc;
        const vento=id==='vento'&&com ? Math.pow(onda(tempo*2.2-x*.022-fila*.13+1),3) : 0;
        const a=(gr()-.46)*.58+vento*.97+(seco?.32:0);
        const px=x+h*sin(a), py=y-h*cos(a), meio=x+sin(a)*h*.24;
        const cor=seco?'#ffc979':'hsl('+(79+variacao)+' 55% '+(53+tom*17)+'%)';
        const raiz=id==='raiz'&&!com?'#91ab48':(seco?'#895324':'#233f20');
        c.fillStyle=faixa(py,y-py,cor,raiz);
        c.beginPath(); c.moveTo(x-largura,y);
        c.quadraticCurveTo(meio-largura,y-h*.47,px,py);
        c.quadraticCurveTo(meio+largura,y-h*.46,x+largura,y); c.fill();
      }
    }
  }
  function paisagem() {
    horizonte(id==='bruma'&&com);
    if(id==='nuvens'&&com) {
      for(const [x,y,r] of [[50,82,60],[199,124,32],[450,55,55],[280,41,27]]){
        const g=faixa(y-r,r*1.3,'#fff9d9','#fff3df','#adaabe');
        oval(x,y,r*2,r*.3,g);
        for(let i=0;i<42;i++){
          const dx=(rnd()-.5)*r*3.6;
          const raio=(.2+rnd()*.82)*r*exp(-dx*dx/(r*r*2));
          oval(x+dx,y-raio*.42,raio,raio*.71,g);
        }
      }
    }
    rect(0,250,480,160,faixa(250,150,'#a8ab5a','#477047'));
    curva('M140 412 Q340 280 240 250 Q415 299 387 412Z','#edc592');
    for(let i=0;i<10;i++){
      const x=52+i*22,y=390-14*i,h=90-i*8;
      rect(x,y-h,h/8,h,'#473335');rect(x,y-h,h/23,h,'#986a43');
      if(i)linhaCerca(x,y,h);
    }
    function linhaCerca(x,y,h) {linha([x,y-h*.8,x-22,y+14-(h+8)*.8],'#633e32',h*.07)}
    if(id==='dispersao'&&com){
      for(let i=0;i<67;i++){
        const d=rnd(),y=258+d*158,x=i%2?rnd()*(220-98*d):420+rnd()*62;
        for(let j=0;j<9;j++){
          const h=(8+d*28)*(.45+rnd()),w=sin(j*7)*h*.7;
          linha([x-4,y,x+w,y-h,x+5,y],j%2?'#30503b':'#78923f');
          if(j%5===0)oval(x+w,y-h,2+d*3,2+d*2,i%3?'#fff3c7':'#ffa453');
        }
      }
    }
    if(id==='recorte'){
      if(!com)rect(47,32,390,294,'#283d35');
      curva('M62 308 Q190 111 393 76','#49352a',9);
      for(let i=0;i<13;i++){
        const v=i/13, x=62+256*v+75*v*v,y=308-394*v+162*v*v;
        for(const lado of [-1,1]){
          c.save(); c.translate(x,y); c.rotate(lado<0?-1.66+v*.45:.38+v*.95);
          c.scale(1.2-v*.48,.92-v*.3);
          curva('M0 0 Q37 -43 104 -22 Q46 19 0 0',faixa(-33,40,'#d7df71','#69a44c','#155837'));
          curva('M0 0 Q43 -18 100 -22','#edf38a99',1.6); c.restore();
        }
      }
    }
  }
  function asfalto() {
    rect(0,0,480,400,faixa(0,400,'#494a52','#68696c','#898584'));
    linha([154,0,172,0,81,400,27,400],'#f7bc51');
    for(let i=0;i<16000;i++){
      const x=rnd()*480,y=rnd()*400;
      oval(x,y,.2+rnd()*1.8,.3+rnd()*.94,i%3?'#16161e4a':'#dddac352');
    }
    function fissura(pts,w) {
      if(com){
        const borda=pts.map((v,i)=>i%2?v+w*.46:v);
        linha(borda,'#d2c0ab',w*1.24);
        linha(pts,'#312f31',w*1.26);
        linha(pts.map((v,i)=>i%2?v-w*.2:v),'#141824',w*.71);
      }else linha(pts,'#383637',w*.4);
    }
    fissura([-10,115,72,146,88,170,163,190,201,218,260,207,321,244,343,273,402,268,485,314],16);
    fissura([201,218,199,254,153,299,113,313,85,355,23,372],8);
    fissura([343,273,345,328,388,385,385,408],6);
    fissura([260,207,294,171,311,139,380,116,423,81,455,72],6);
  }
  function musgo() {
    rect(0,0,480,400,'#443c42');
    const fendas=[];
    for(let j=0;j<4;j++){
      let x=-60-rnd()*83;
      while(x<480){
        const largura=105+floor(rnd()*98),y=j*106-14;
        const a=9+rnd()*17,b=9+rnd()*17;
        linha([x,y+19,x+a,y,x+largura-b,y,x+largura-7,y+22,x+largura-14,y+88,x+largura-b,y+101,x+a,y+98,x-3,y+82],faixa(y,95,'#b9a380','#8d7768','#675962'));
        linha([x,y+19,x+a,y,x+largura-b,y,x+largura-47,y+16,x+34,y+12],'#e3c394');
        linha([x+largura-14,y+88,x+largura-b,y+101,x+a,y+98,x+45,y+75],'#453c44a3');
        fendas.push([x,y,largura]); x+=largura;
      }
    }
    const pontos=sorteio(902);
    if(com)for(const [x,y,w] of fendas) {
      const densidade=pontos();
      for(let i=0;i<160;i++){
        const u=pontos(),v=pontos(),r=1+pontos()*7,vertical=i%2;
        const dx=vertical?x+v*15-8:x+u*w*densidade;
        const dy=vertical?y+u*102*densidade:y+v*22-14;
        oval(dx,dy,r*1.3,r,['#284535','#536632','#7f9b41','#3a5b2b'][i%4]);
        if(i%2===0)oval(dx-1,dy-r*.66,r*.7,r*.35,'#b4c757a6');
      }
    }
  }
  function pedra() {
    horizonte(true);
    const p=[-10,410,-10,172];
    for(let i=0;i<=30;i++){
      const x=i*17, y=165+.19*x+sin(x*.019)*18;
      p.push(x,y+(com?(rnd()-.5)*65:0));
    }
    linha([...p,500,410],faixa(155,245,'#efbb89','#815051','#352e46'));
    for(let i=2;i<p.length-2;i+=2){
      const x=p[i],y=p[i+1],xx=p[i+2],yy=p[i+3];
      linha([x,y,xx,yy,x+26,405,x-12,405],i%6?'#50284247':'#ffdb9b39');
      linha([x,y,xx,yy,xx-7,yy+13,x-4,y+28],'#ffe2ae84');
    }
  }
  function madeira() {
    const pintura=id!=='veios', pau=id!=='desgaste';
    rect(0,0,480,400,'#35232a');
    for(let j=0;j<5;j++){
      const y=j*81;
      rect(0,y,480,78,faixa(y,80,'#cc8850','#a45b33','#673726'));
      if(id!=='veios'||com)for(let i=0;i<36;i++){
        const p=[], dy=i*2.1;
        for(let x=-4;x<488;x+=4) {
          const dx=x-120-j%3*99;
          p.push(x,y+dy+Math.sin(dy*.05)*(sin(x*.05+j+dy*.1)*2+3*cos(x*.04+j)+
            Math.sign(dy-35)*exp(-dx*dx/2700)*exp(-abs(dy-35)/12)*16));
        }
        linha(p,i%2?'#431c1da3':'#ffd5916b',rnd()*2+.45);
      }
      if(id!=='veios'||com)oval(120+j%3*99,y+35,17,5,'#6f3021');
    }
    if(!pintura)return;
    const risco=sorteio(881);
    const paint=new Path2D(); paint.rect(0,0,480,400);
    if(com){
      for(let i=0;i<60;i++){
        const x=rnd()*480,y=i<32?floor(rnd()*6)*81:198+(rnd()-.5)*90;
        const cx=i>=32?300+(rnd()-.5)*195:x;
        const r=4+rnd()*13;
        for(let j=0;j<=15;j++){
          const a=j/15*tau,rr=r*(.5+rnd()*.6);
          paint[j?'lineTo':'moveTo'](cx+rr*cos(a)*(pau?2:1),y+rr*sin(a)*.72);
        }
        paint.closePath();
        if(!pau)brilho(cx,y,r*1.5,i%2?'#f98e36':'#602c23');
      }
    }
    c.fillStyle=faixa(0,400,'#40908f','#165b64','#103c4a');c.fill(paint,'evenodd');
    for(let i=1;i<5;i++)rect(0,i*81-2,480,4,'#2a242997');
    for(let i=0;i<240;i++)rect(risco()*480,risco()*400,2+risco()*69,.9,'#fffacb22');
    rect(229,140,122,113,'#131d26');
    rect(233,141,114,105,faixa(140,109,'#cee5da','#617470','#344447'));
    for(const x of [245,333])for(const y of [150,235])oval(x,y,4,4,'#26262a');
    rect(261,169,152,32,faixa(169,32,'#342d2e','#bcc9b5','#555650','#392e28'));
    if(!pau&&com)for(let i=0;i<230;i++){
      const x=225+rnd()*126,y=rnd()>.52?244+rnd()*13:145+rnd()*105;
      oval(x,y,rnd()*5,rnd()*3,i%3?'#612613a8':'#e08a43af');
    }
  }
  function telhas() {
    rect(0,0,480,400,'#381e26');
    for(let j=0;j<7;j++)for(let i=-1;i<8;i++){
      const x=i*71+j%2*35,y=j*67-58;
      const tom=com?rnd()*29-12:0;
      c.save();c.translate(x,y);
      curva('M0 0H68V63Q34 95 0 63Z',faixa(0,78,'#532331','hsl('+(12+tom*.35)+' 59% '+(48+tom)+'%)','hsl('+(15+tom*.5)+' 69% '+(58+tom)+'%)'));
      curva('M5 5V61Q34 85 64 61','#ffc28f99',2.4);c.restore();
    }
  }

  function cabine() {
    if(id==='foco'&&com)camada(a=>desenhar(a,'estrada',false),'blur('+escala*6+'px)');
    else {
      horizonte(true);
      rect(0,215,480,185,faixa(215,185,'#8e9443','#454a32'));
      linha([84,218,112,218,314,410,-120,410],'#60545b');
      linha([96,221,98,221,113,410,102,410],'#ffd18a');
      for(let i=0;i<8;i++)pinheiro(135+i*52,234,77+rnd()*115,'#244646');
      for(let i=0;i<6;i++){
        const x=48-i*8,y=184-i*21;
        rect(x,y,4,40+i*24,'#493739');
        rect(x-10,y,24,4,'#483532');
      }
      if(id==='estrada')return;
    }
    // Fachada e lateral têm o mesmo vidro, vistos de ângulos diferentes.
    rect(174,37,206,380,faixa(37,363,'#713334','#913333','#662932'));
    rect(189,93,176,240,'#12364999');
    linha([380,37,453,79,453,408,380,408],'#5f2534');
    linha([395,104,443,131,443,326,395,332],'#23465499');
    rect(160,28,227,18,'#d94732');
    linha([387,28,464,71,464,85,387,46],'#aa382e');
    rect(188,52,177,31,'#ffdda0');
    rect(177,90,11,320,'#d6553a');
    rect(367,92,11,317,'#bf4733');
    rect(237,119,92,156,faixa(120,155,'#f4d996','#ada487','#625955'));
    rect(244,128,78,35,'#233440');
    rect(250,134,64,20,'#81b299');
    for(let i=0;i<12;i++)rect(263+i%3*17,179+floor(i/3)*15,12,10,'#30323a');
    curva('M243 236 C139 376 294 333 267 269','#131f2d',5);
    curva('M223 158 Q196 197 223 234','#15212a',18);
    for(let j of [155,234])oval(226,j,18,14,'#202330');
    rect(181,330,197,14,'#b53b32');
    if(id==='vidro'&&com){
      rect(189,93,176,237,faixa(100,240,'#b9e8ff66','#d4fafb08','#a6def454'));
      linha([189,225,290,93,329,93,189,281],'#ecfaff43');
      linha([395,104,443,131,443,326,395,332],faixa(109,220,'#b3e4ff','#ffe6b4','#718da5'));
      linha([395,253,427,212,443,224,443,326,395,332],'#435674b6');
    }
    if(id==='polen'&&com)for(let i=0;i<90;i++){
      const x=(rnd()*480+tempo*(8+rnd()*12))%510-15,y=rnd()*390+6*sin(tempo*2+i);
      brilhoPolen(x,y,1+rnd()*3);
    }
    function brilhoPolen(x,y,r){brilho(x,y,r*3,'#fff2b5aa');oval(x,y,r,r,'#fff7d2')}
  }
  function luz() {
    rect(0,0,480,400,faixa(0,400,'#101226','#314157','#ad6252'));
    oval(75,112,184,205,'#161a2d');
    for(let i=0;i<19;i++)pinheiro(i*28,411,rnd()*179+73,'#151727');
    rect(240,0,9,88,'#0c1018');
    curva('M240 80Q292 10 348 80L392 125H197Z','#0c111d');
    rect(225,123,138,155,'#181823');
    const acesa=id!=='emissao'||com;
    const vidro=acesa?faixa(126,146,'#ff9633','#fffdd8','#ffb44d'):'#5e4542';
    if(id==='halo'&&com)brilho(294,196,205,'#ff932bd9');
    if(id==='halation'&&com){
      c.shadowBlur=14*escala; c.shadowColor='#ff2a00';
      for(let j=0;j<5;j++)rect(236,134,116,129,'#ff5425');
      c.shadowBlur=0;
    }
    rect(236,134,116,129,vidro);
    for(let x=250;x<=340;x+=43)rect(x,134,4,129,id==='halation'&&com?'#a03319':'#512820');
    for(let i=0;i<13;i++)rect(236,137+10*i,116,1.6,'#57241c37');
    rect(211,269,166,17,'#170f1b');
    rect(281,283,25,119,'#211928');
    if(id==='halo'&&com){c.globalCompositeOperation='lighter';brilho(294,202,157,'#ff952cb2')}
    if(id==='flare'&&com){
      c.globalCompositeOperation='lighter';
      for(const [x,r,col] of [[428,16,'#ed6a373d'],[186,22,'#46bfaa91'],[112,46,'#8094f85c'],[87,13,'#ffbd6291'],[44,74,'#fac3833e']]){
        oval(x,200,r,r,radial(x,200,r,col,col.slice(0,7)+'13',col));
      }
      brilhoLente();
    }
    function brilhoLente(){rect(0,198,480,2,'#ffd3ac48')}
  }
  function arvore() {
    rect(0,0,480,400,faixa(0,400,'#618599','#fad0bb','#ffe5ba'));
    oval(354,107,63,63,'#fff6d5');
    curva('M0 310 Q180 205 290 300 T480 259V400H0Z','#66476083');
    curva('M0 355Q275 309 480 365V400H0Z','#392a3c');
    const tinta='#362133';
    if(id==='fractal'){
      function ramo(x,y,ang,h,n){
        const xx=x+sin(ang)*h,yy=y-cos(ang)*h;
        linha([x,y,xx,yy],tinta,h*.15);
        if(n<(com?6:1)){
          ramo(xx,yy,ang-.47-rnd()*.2,h*.717,n+1);
          ramo(xx,yy,ang+.35+rnd()*.4,h*.75,n+1);
        }
      }
      ramo(240,350,0,98,0);return;
    }
    const pontos=[];
    for(let i=0;i<340;i++){
      const a=rnd()*tau,r=Math.sqrt(rnd());
      pontos.push({x:241+203*r*cos(a),y:143+117*r*sin(a)});
    }
    const nos=[{x:239,y:346},{x:228,y:254,pai:0}];
    for(let k=0;k<38;k++){
      const alvos=new Map();
      for(const p of pontos){
        if(p.visto)continue;
        let menor=67**2, perto;
        nos.forEach((n,i)=>{
          const d=(p.x-n.x)**2+(p.y-n.y)**2;
          if(d<menor){menor=d;perto=i}
        });
        if(menor<15**2){p.visto=true;continue}
        if(perto===undefined)continue;
        const v=alvos.get(perto)||{x:0,y:0};
        v.x+=(p.x-nos[perto].x)/Math.sqrt(menor);
        v.y+=(p.y-nos[perto].y)/Math.sqrt(menor);
        alvos.set(perto,v);
      }
      for(const [pai,v] of alvos){
        const d=Math.hypot(v.x,v.y)||1;
        nos.push({x:nos[pai].x+12*v.x/d,y:nos[pai].y+12*v.y/d,pai});
      }
    }
    for(const n of nos.slice(1).reverse()){
      const p=nos[n.pai];
      p.folhas=(p.folhas||0)+(n.folhas||1);
      if(com||id==='petalas'||n.pai===0)linha([p.x,p.y,n.x,n.y],tinta,2.25*Math.sqrt(n.folhas||1));
    }
    for(const p of pontos){
      oval(p.x,p.y,3.4,3.4,'#fff5e2');
      if(id==='petalas'&&com&&p.y>147)oval((p.x+tempo*14+13*sin(p.y+tempo))%480,(p.y+tempo*(8+p.x%32))%420-10,6,2.7,'#ee6080',p.x+tempo*3);
    }
  }
  function templo() {
    horizonte(true);
    rect(0,320,480,80,faixa(320,80,'#9e836b','#50353a'));
    if(!com){rect(112,88,256,244,faixa(88,244,'#b65d43','#602835'));return}
    for(let i=0;i<3;i++){
      const w=161-34*i, y=320-i*91;
      rect(240-w,y-76,w*2,76,'#532535');
      for(let j=0;j<5;j++){
        const x=240-w+2*w*j/4;
        if(j!==4)rect(x+6,y-54,w*.5-12,44,faixa(y-54,44,'#ffbb73','#f0954a'));
        rect(x-4,y-65,8,65,'#bf3d29');
        rect(x-9,y-4,18,8,'#382732');
        for(let k=1;k<4&&j<4;k++)rect(x+w*k/8,y-54,2,44,'#9c4833');
      }
      c.save();c.translate(240,y-73);c.scale(w/150,1);
      curva('M-206 -23 Q-131 7 -81 -46 L81 -46 Q131 7 206 -23 L183 1 Q0 22 -183 1Z',faixa(-46,61,'#495559','#243545','#152136'));
      curva('M-192 -7 Q0 22 192 -7','#ed9859',4);c.restore();
    }
    rect(228,8,24,13,'#302535');rect(238,18,4,30,'#332938');
    for(let i=0;i<4;i++)rect(66-12*i,321+11*i,348+24*i,9,'#cc9673');
  }
  function sombra() {
    rect(0,0,480,400,faixa(0,400,'#c58a6c','#ffd39d'));
    for(let i=-10;i<11;i++){
      linha([0,i*80,480,i*80+175],'#632e3421',2);
      linha([0,i*80,480,i*80-165],'#632e3421',2);
    }
    if(id==='pcss'){
      c.save(); c.globalAlpha=.032;
      for(let j=0;j<40;j++){
        const a=j*2.4,r=Math.sqrt(j/40),x=r*cos(a),y=r*sin(a);
        const inicio=com?1:9,fim=com?35:9;
        linha([102+x*inicio,294+y*inicio,373+x*fim,103+y*fim,416+x*fim,123+y*fim,137+x*inicio,312+y*inicio],'#282144');
      }
      c.restore();
      for(const [x,y] of [[109,303]]){
        rect(x-21,y-204,42,207,grad(c.createLinearGradient(x-21,0,x+21,0),['#673630','#d97242','#713134']));
        oval(x,y,21,7,'#9f4735');oval(x,y-204,21,7,'#ffd08a');
        rect(x-29,y-195,58,14,'#462431');
      }
    }else{
      for(const [x,y,w,h] of [[215,191,92,120],[329,265,96,180],[162,292,85,92],[252,343,57,53]]){
        if(com){
          c.save();c.translate(x,y);c.scale(1,.55);
          oval(0,0,w*1.7,w*1.7,radial(0,0,w*1.7,'#290f22fb','#39152bc4','#36192900'));
          c.restore();
        }
        linha([x-w,y-h,x,y-h+w*.45,x,y+w*.45,x-w,y],'#cb6853');
        linha([x+w,y-h,x,y-h+w*.45,x,y+w*.45,x+w,y],'#81404a');
        linha([x-w,y-h,x,y-h-w*.45,x+w,y-h,x,y-h+w*.45],'#ffd79f');
        if(com){
          const g=faixa(y-h*.2,h*.65,'#1e132900','#29182e85');
          linha([x-w,y-h*.55,x,y-h*.55+w*.45,x+w,y-h*.55,x+w,y,x,y+w*.45,x-w,y],g);
        }
      }
    }
  }

  function rio() {
    horizonte(true);
    for(let i=0;i<34;i++){
      const x=i*16;
      if(x<144||x>318)pinheiro(x,194,42+rnd()*128,'#193c3b');
    }
    function casa(){
      rect(167,112,133,81,'#994d36');
      for(let y=120;y<190;y+=10)rect(167,y,133,3,'#602f2b');
      linha([148,122,233,48,318,122],'#4a3035');
      linha([141,121,233,42,325,121],'#152633',13);
      rect(215,135,35,58,'#36212b');
      for(const x of [177,261]){
        rect(x,134,28,31,'#ffb83f');rect(x+12,134,4,31,'#703732');rect(x,148,28,4,'#703732');
        brilho(x+14,150,38,'#ffbd566e');
      }
      rect(0,186,480,9,'#223537');
    }
    casa();
    rect(0,195,480,205,faixa(195,205,'#468c98','#175768','#123b51'));
    if(id!=='espelho'||com){
      c.save();c.translate(0,390);c.scale(1,-1);c.globalAlpha=.6;
      casa();c.restore();
    }
    for(let i=0;i<90;i++)rect(rnd()*480,198+rnd()*205,5+rnd()*41,1.3,'#99dedf47');
    if(id==='respingos'){
      curva('M62 184H166L125 328H-15Z',faixa(189,142,'#a6d4dc','#468b99','#b4e5e6'));
      for(let i=0;i<34;i++){
        const x=88*rnd(), y=(rnd()*138+tempo*135)%138;
        linha([70+x-y*.43,187+y,67+x-y*.43,200+y],'#ffffff78',rnd()*3);
      }
      oval(66,328,109,14,'#93d8df');
      if(com)for(let i=0;i<130;i++){
        const t=(rnd()+tempo*(.5+rnd()))%1,x=76+(rnd()-.3)*251*t;
        if(i%3)oval(x,326-4*t*(1-t)*(21+rnd()*73),2.6,3,'#effffdda');
        else brilho(x,321-t*117,17+53*t,'#eaffff85');
      }
      return;
    }
    const fluxo=(id==='fluxo'&&com)||id==='espelho';
    const trajeto=(x,y)=>{
      const dir=x<280?-1:1;
      return x+(fluxo?dir*83*exp(-((y-312)**2)/2460)*exp(-abs(x-280)/104):0)+4*sin(y*.06);
    };
    for(let i=0;i<183;i++){
      const x=rnd()*480, y=198+(rnd()*213+tempo*51)%213, f=6+rnd()*15;
      linha([trajeto(x,y),y,trajeto(x,y+f*.5),y+f*.5,trajeto(x,y+f),y+f],i%4?'#c4faff89':'#75decf70',rnd()*2+.8);
    }
    oval(279,326,77,21,'#0e303d');
    linha([208,321,233,270,294,256,331,282,345,321,302,330,233,327],'#453740');
    linha([208,321,233,270,294,256,278,295],'#967968');
    linha([233,270,294,256,331,282,278,295],'#c4a079');
    linha([208,321,249,331,302,332,345,322],'#b4f7ee',3);
  }
  function barco() {
    rect(0,0,480,400,faixa(0,400,'#141734','#3a5375','#bb7977','#073447'));
    oval(352,66,28,28,'#fff1cd');
    linha([0,145,93,112,145,174,324,177,401,129,450,141,480,109,480,400,0,400],'#282844');
    rect(0,206,480,194,faixa(206,194,'#324e65','#11273f','#061b31'));
    for(let i=0;i<215;i++)rect(rnd()*480,210+rnd()*196,6+rnd()*43,1.6,'#96dce533');
    linha([110,193,399,185,358,258,156,258],'#171427');
    linha([110,193,201,203,399,185],'#b87444',6);
    rect(245,25,7,180,'#231f2a');
    curva('M240 29 Q130 94 110 173 Q173 169 240 184Z',faixa(32,158,'#eaac70','#7e4250'));
    curva('M261 49 Q367 113 382 165 Q292 152 261 168Z','#e49661');
    if(id==='vela'&&com) {
      linha([200,82,214,118,235,127,215,136,203,162,190,135,162,126,190,116],'#732831');
      oval(202,126,8,8,'#ffce86');
    }
    const aceso=id==='bioluz'&&com;
    for(let i=0;i<215;i++){
      const a=(rnd()+tempo*.28)%1,x=391-415*a,y=250+a*(16+rnd()*58)+8*sin(x*.04-tempo*4);
      c.globalAlpha=1-a;
      if(aceso)brilho(x,y,11,'#00ffe6be');
      oval(x,y,rnd()*14,1+rnd()*2,aceso?'#a8fff9':'#7394a8');
    }
  }
  function lago() {
    rect(0,0,480,400,faixa(0,400,'#197877','#0e535e','#092e40'));
    const desvio=y=>id==='refracao'&&com?6*sin(y*.17+tempo*2)+5*cos(y*.09+tempo*3):0;
    for(let i=0;i<150;i++){
      const x=480*rnd(),y=400*rnd(),r=4+rnd()*26;
      oval(x+desvio(y),y,r,r*.72,i%3?'#113d4d59':'#76bfad4c');
    }
    if(id==='refracao'){
      for(let j=0;j<4;j++)for(let y=0;y<400;y++){
        const x=24+104*j+y*.174+desvio(y);
        rect(x,y,50,1.1,y%70<4?'#153943':'#8a9e8f');
        rect(x,y,5,1.1,'#c7d6ae');
      }
      for(let i=0;i<32;i++)rect(480*rnd(),400*rnd(),50,1.8,'#c2ffeb7a');
      curva('M0 0H480V32Q390 64 217 28T0 51Z','#57464a');return;
    }
    if(id==='rede'&&com){
      for(let j=-2;j<9;j++)for(let k=-2;k<9;k++){
        const p=[];
        for(let a=0;a<7;a++){
          const x=k*94+(j%2)*47+54*cos(PI/6+a*PI/3),y=j*81+54*sin(PI/6+a*PI/3);
          p.push(x+17*sin(y*.04+tempo),y+17*sin(x*.05+tempo*1.3));
        }
        linha(p,'#8bfede42',9); linha(p,'#b5ffdc99',3);
      }
    }
    if(id!=='carpas')return;
    for(let j=0;j<2;j++){
      const a=tempo*.54+PI*j+.22;
      c.save();c.translate(240+118*cos(a),200+94*sin(a));c.rotate(Math.atan2(94*cos(a),-118*sin(a)));
      const balanco=i=>com?sin(tempo*6-i*.075+j)*i*i*.00165:0;
      const cor=j?'#ffb632':'#ffe9be';
      // Primeiro a silhueta contínua, depois as manchas e os olhos.
      for(let camada=0;camada<2;camada++)for(let i=100;i>=-72;i--){
        const x=-i,y=balanco(i+72)*.44;
        const w=i>68?4+(i-68)*.55:Math.sqrt(1-(i/73)**2)*(22-i*.18);
        if(!camada&&i===-20){
          oval(x-8,y-26,19,10,'#ffcc8bdc',.65);oval(x-8,y+26,19,10,'#ffcc8bdc',-.65);
        }
        if(!camada){oval(x,y,4,w,cor);continue}
        if(i<60&&cos(i*.115+j)>.03)oval(x,y+sin(i*.036)*7,5,w*.69,'#f05225');
        if(i===-53)for(const z of [-1,1]){
          oval(x-3,y+z*20,5,5,'#2a1f27');oval(x-2,y+z*20,1.6,1.6,'#fff5cd');
        }
      }
      c.restore();
    }
  }
  function grao(){
    const pixels=c.getImageData(0,0,canvas.width,canvas.height);
    const ruido=sorteio(7+floor(tempo*12));
    for(let i=0;i<pixels.data.length;i+=4){
      const v=92*(ruido()-.5);
      for(let k=0;k<3;k++)pixels.data[i+k]+=v;
    }
    c.putImageData(pixels,0,0);
  }

  if(['raiz','variacao','vento'].includes(id))gramado();
  else if(['dispersao','nuvens','bruma','recorte'].includes(id))paisagem();
  else if(id==='deslocamento')pedra();
  else if(['veios','desgaste','madeira'].includes(id))madeira();
  else if(id==='telhas')telhas();
  else if(['vidro','foco','polen','estrada','grao','blur','cor'].includes(id)){
    if(id==='blur'&&com)camada(a=>desenhar(a,'foco',false),'blur('+escala*5+'px)');
    else cabine();
    if(id==='grao'&&com)grao();
    if(id==='cor'&&com){
      c.globalCompositeOperation='overlay';
      rect(0,0,480,400,faixa(0,400,'#ffa450dd','#ffb67399','#226eb3de'));
    }
  }
  else if(['flare','emissao','halation','halo'].includes(id))luz();
  else if(['colonizacao','fractal','petalas'].includes(id))arvore();
  else if(id==='gramatica')templo();
  else if(['gtao','pcss'].includes(id))sombra();
  else if(['fluxo','espelho','respingos'].includes(id))rio();
  else if(id==='bioluz'||id==='vela')barco();
  else if(id==='asfalto')asfalto();
  else if(id==='musgo')musgo();
  else if(['carpas','rede','refracao'].includes(id))lago();
  else if(id==='papel') {
    desenhar(canvas,'emissao',false);
    rect(236,134,116,129,com?radial(294,196,89,'#fffcb6','#f49b42','#d3472b'):'#d8b282');
    for(let i=0;i<14;i++)rect(236,138+i*9,116,2,'#48253196');
    for(const x of [260,324])rect(x,134,6,130,'#482531');
  } else throw new Error('Ilustração ausente para '+id);
  c.restore();
}
