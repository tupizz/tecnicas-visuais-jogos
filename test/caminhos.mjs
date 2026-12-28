import assert from 'node:assert/strict';
import { l } from '../src/textos.js';

export async function descobrir(p,site,evidencias,captura){
  const raiz=l('','/pt'), base=site+raiz;
  const ir=path=>p.goto(base+path,{waitUntil:'domcontentloaded'});
  const campo=p.locator('.busca');
  const primeiro=async()=>p.locator('.card:visible').first().getAttribute('id');
  const selecionar=async(selector)=>p.locator(selector).tap();
  const conferir=async()=>{
    await p.locator('.cop:enabled').waitFor();
    const antes=await p.locator('#texto').textContent();
    await selecionar('.cop');
    await p.getByText(l('Prompt copied.','Prompt copiado.'),{exact:true}).waitFor();
    assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),antes);
    return antes;
  };
  assert((await campo.boundingBox()).y<240);
  for(const [sigla,id] of [['AA','aa'],['AO','ao'],['UV','splat'],['GI','gi'],['PBR','pbr']]){
    await campo.fill(sigla);
    assert(await p.locator('#t-'+id).isVisible(),sigla);
    if(sigla==='AO')assert.equal(await p.locator('[data-termo]:visible a').first().getAttribute('href'),raiz+'/glossario#ssao');
  }
  // Relatos nas duas línguas chegam à mesma ficha, qualquer que seja a língua da página.
  for(const [q,id,link] of [
    ['add wind to the grass while keeping the roots fixed','vento','vento'],
    ['reduce stuttering in a dense forest','instancia','floresta'],
    ['floor flickering when walking','aa','piso'],
    ['adicionar vento ao capim mantendo as raízes fixas','vento','vento'],
    ['reduzir travamento em floresta densa','instancia','floresta'],
    ['piso piscando ao andar','aa','piso']
  ]){
    await campo.fill(q);
    assert.equal(await primeiro(),'t-'+id,q);
    assert.equal(await p.locator('.convite').getAttribute('href'),raiz+'/prompts#'+link,q);
  }
  assert.equal(await p.locator('[data-termo]:visible a').first().getAttribute('href'),raiz+'/glossario#z-fighting');
  await captura(p,'busca');
  await selecionar('.convite');
  await p.waitForURL(base+'/prompts#piso');
  const piso=await conferir();
  assert(piso.includes('z-fighting')&&piso.includes('mipmaps'));
  await selecionar('[data-exemplo="floresta"]');
  const mata=await conferir();
  assert(mata.includes(l('95th percentile','percentil 95'))&&mata.includes(l('CPU and GPU','CPU e GPU')));
  await selecionar('[data-exemplo="vento"]');
  await p.selectOption('#engine','godot');
  await p.selectOption('#plataforma','android');
  const pedidos=[];
  p.on('request',r=>pedidos.push(r.url()));
  const cena='Trilha <norte> a sudoeste da torre';
  await p.fill('#cena',cena);
  const vento=await conferir();
  assert(vento.includes('Godot')&&vento.includes('Android')&&vento.includes(l('zero weight','peso zero'))&&vento.includes(cena));
  assert(!p.url().includes('Trilha')&&!pedidos.length);
  assert.equal(p.url(),base+'/prompts#vento&engine=godot&plataforma=android');
  await captura(p,'prompt');
  await selecionar('input[value=corrigir]');
  const erro=await conferir();
  assert(erro!==vento&&erro.includes(l('slips','escorregar')));
  await p.reload();
  assert.equal(await p.inputValue('#cena'),'');
  assert.equal(await p.inputValue('#engine'),'godot');
  assert.equal(await p.inputValue('#plataforma'),'android');
  assert((await p.locator('#texto').innerText()).includes(l('slips','escorregar')));
  // Apenas a recusa é simulada. Os casos anteriores usam a área de transferência do navegador.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('negado')}}}));
  await selecionar('.cop');
  await p.getByText(l('Copy blocked.','Cópia bloqueada.'),{exact:false}).waitFor();
  assert.equal(await p.evaluate(()=>getSelection().toString()),await p.locator('#texto').textContent());
  await captura(p,'copia-manual');
  evidencias.cenarios.push('3 buscas leigas, prompts de ação, cópia real no toque, opções na URL, cena local sem rede e recusa simulada');
  // Reproduz a chegada tardia dos roteiros, mantendo o módulo real do site.
  await ir('/');
  let liberar;
  const espera=new Promise(resolve=>{liberar=resolve});
  await p.route('**/roteiros.js',async route=>{await espera;await route.continue()},{times:1});
  await p.goto(base+'/prompts#pulo&engine=unity',{waitUntil:'commit'});
  try{
    await p.locator('#engine').waitFor();
    for(const controle of ['#engine','#plataforma','#cena','#assunto','.cop','[value=adicionar]']){
      assert(await p.locator(controle).isDisabled(),controle+' disponível antes da prévia');
    }
  }finally{liberar()}
  await p.locator('#engine:enabled').waitFor();
  assert.equal(await p.inputValue('#engine'),'unity');
  await p.selectOption('#engine','three');
  assert((await conferir()).includes('Three.js'));
  evidencias.cenarios.push('Carga tardia simulada, controles liberados com prévia pronta e troca de engine preservada');
  await ir('/glossario');
  for(const [q,id] of [['CPU','cpu'],['draw calls','draw-call'],['oclusao','gtao'],['z fighting','z-fighting'],['orçamento de quadro','orcamento'],['colisao','colisao'],['timestep','passo'],['pooling','pool'],['navmesh','navmesh'],['frame budget','orcamento'],['jump changes with fps','passo']]){
    await campo.fill(q);
    assert(await p.locator('#'+id).isVisible(),q);
  }
  await campo.fill('piso piscando');
  await selecionar('#z-fighting summary');
  assert(await p.locator('#z-fighting .conceito').isVisible());
  await selecionar('#z-fighting a[href="'+raiz+'/t/decal"]');
  await p.waitForURL(base+'/t/decal');
  await selecionar('[data-volta]');
  await p.waitForURL(base+'/glossario#q=piso+piscando');
  await p.locator('#z-fighting .conceito').waitFor({state:'visible'});
  await ir('/glossario#z-fighting');
  await p.locator('#z-fighting .conceito').waitFor();
  await captura(p,'termo');
  await selecionar('#z-fighting a[href="'+raiz+'/prompts#piso"]');
  await p.waitForURL(base+'/prompts#piso');
  await ir('/');
  await selecionar('#filtros summary');
  await p.selectOption('#objetivo','s12');
  assert.equal(await p.locator('.card:visible').count(),3);
  await p.selectOption('#custo','1');
  assert(await p.locator('#t-vento').isVisible());
  await selecionar('#filtros summary');
  await selecionar('#limpar');
  await campo.fill(l('shadow','sombra'));
  await selecionar('#filtros summary');
  await p.selectOption('#area','l');
  await selecionar('#filtros summary');
  const url=p.url();
  // The first two compact rows fit a full phone screen. Exercise a shorter viewport, too.
  const original=p.viewportSize();
  await p.setViewportSize({...original,height:390});
  const alvo=p.locator('#t-pcss .mais');
  await alvo.scrollIntoViewIfNeeded();
  const y=await p.evaluate(()=>scrollY);
  assert(y>100);
  await alvo.tap();
  await p.waitForURL(base+'/t/pcss');
  await selecionar('[data-volta]');
  await p.waitForURL(url);
  await p.waitForFunction(altura=>Math.abs(scrollY-altura)<8,y);
  assert.equal(await campo.inputValue(),l('shadow','sombra'));
  assert.equal(await p.inputValue('#area'),'l');
  await p.setViewportSize(original);
  await selecionar('#limpar');
  assert.equal(await p.locator('.card:visible').count(),59);
  evidencias.cenarios.push('Termo por nome, sigla, relato, acento e âncora. Volta à definição aberta e à busca por sombra com filtro e posição restaurados.');
}
