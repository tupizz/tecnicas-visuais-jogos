import assert from 'node:assert/strict';

export async function descobrir(p,base,evidencias,captura){
  const ir=path=>p.goto(base+path,{waitUntil:'domcontentloaded'});
  const campo=p.locator('.busca');
  const primeiro=async()=>p.locator('.card:visible').first().getAttribute('id');
  const selecionar=async(selector)=>p.locator(selector).tap();
  const conferir=async()=>{
    const antes=await p.locator('#texto').textContent();
    await selecionar('.cop');
    await p.getByText('Prompt copiado.',{exact:true}).waitFor();
    assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),antes);
    return antes;
  };
  assert((await campo.boundingBox()).y<240);
  for(const [sigla,id] of [['AA','aa'],['AO','ao'],['UV','splat'],['GI','gi'],['PBR','pbr']]){
    await campo.fill(sigla);
    assert(await p.locator('#t-'+id).isVisible(),sigla);
    if(sigla==='AO')assert.equal(await p.locator('.acertos a:visible').first().getAttribute('href'),'/glossario#ssao');
  }
  for(const [q,id,link] of [
    ['adicionar vento ao capim mantendo as raízes fixas','vento','vento'],
    ['reduzir travamento em floresta densa','instancia','floresta'],
    ['piso piscando ao andar','aa','piso']
  ]){
    await campo.fill(q);
    assert.equal(await primeiro(),'t-'+id,q);
    assert.equal(await p.locator('.convite').getAttribute('href'),'/prompts#'+link,q);
  }
  assert.equal(await p.locator('.acertos a:visible').first().getAttribute('href'),'/glossario#z-fighting');
  await captura(p,'busca');
  await selecionar('.convite');
  await p.waitForURL(base+'/prompts#piso');
  const piso=await conferir();
  assert(piso.includes('z-fighting')&&piso.includes('mipmaps'));
  await selecionar('[data-exemplo="floresta"]');
  const mata=await conferir();
  assert(mata.includes('percentil 95')&&mata.includes('CPU e GPU'));
  await selecionar('[data-exemplo="vento"]');
  await p.selectOption('#engine','godot');
  await p.selectOption('#plataforma','android');
  const pedidos=[];
  p.on('request',r=>pedidos.push(r.url()));
  const cena='Trilha <norte> a sudoeste da torre';
  await p.fill('#cena',cena);
  const vento=await conferir();
  assert(vento.includes('Godot')&&vento.includes('Android')&&vento.includes('peso zero')&&vento.includes(cena));
  assert(!p.url().includes('Trilha')&&!pedidos.length);
  assert.equal(p.url(),base+'/prompts#vento&engine=godot&plataforma=android');
  await captura(p,'prompt');
  await selecionar('input[value=corrigir]');
  const erro=await conferir();
  assert(erro!==vento&&erro.includes('escorregar'));
  await p.reload();
  assert.equal(await p.inputValue('#cena'),'');
  assert.equal(await p.inputValue('#engine'),'godot');
  assert.equal(await p.inputValue('#plataforma'),'android');
  assert((await p.locator('#texto').innerText()).includes('escorregar'));
  // Apenas a recusa é simulada. Os casos anteriores usam a área de transferência do navegador.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('negado')}}}));
  await selecionar('.cop');
  await p.getByText('Cópia bloqueada.',{exact:false}).waitFor();
  assert.equal(await p.evaluate(()=>getSelection().toString()),await p.locator('#texto').textContent());
  await captura(p,'copia-manual');
  evidencias.cenarios.push('3 buscas leigas, prompts de ação, cópia real no toque, opções na URL, cena local sem rede e recusa simulada');
  await ir('/glossario');
  for(const [q,id] of [['CPU','cpu'],['draw calls','draw-call'],['oclusao','gtao'],['z fighting','z-fighting'],['orçamento de quadro','orcamento'],['colisao','colisao'],['timestep','passo'],['pooling','pool'],['navmesh','navmesh']]){
    await campo.fill(q);
    assert(await p.locator('#'+id).isVisible(),q);
  }
  await campo.fill('piso piscando');
  await selecionar('#z-fighting summary');
  assert(await p.locator('#z-fighting .conceito').isVisible());
  await selecionar('#z-fighting a[href="/t/decal"]');
  await p.waitForURL(base+'/t/decal');
  await selecionar('[data-volta]');
  await p.waitForURL(base+'/glossario#q=piso+piscando');
  assert(await p.locator('#z-fighting .conceito').isVisible());
  await ir('/glossario#z-fighting');
  await p.locator('#z-fighting .conceito').waitFor();
  await captura(p,'termo');
  await selecionar('#z-fighting a[href="/prompts#piso"]');
  await p.waitForURL(base+'/prompts#piso');
  await ir('/');
  await p.selectOption('#objetivo','s12');
  assert.equal(await p.locator('.card:visible').count(),3);
  await p.selectOption('#custo','1');
  assert(await p.locator('#t-vento').isVisible());
  await selecionar('#limpar');
  await campo.fill('sombra');
  await p.selectOption('#area','l');
  const url=p.url();
  const alvo=p.locator('#t-pcss .mais');
  await alvo.scrollIntoViewIfNeeded();
  const y=await p.evaluate(()=>scrollY);
  assert(y>100);
  await alvo.tap();
  await p.waitForURL(base+'/t/pcss');
  await selecionar('[data-volta]');
  await p.waitForURL(url);
  await p.waitForFunction(altura=>Math.abs(scrollY-altura)<8,y);
  assert.equal(await campo.inputValue(),'sombra');
  assert.equal(await p.inputValue('#area'),'l');
  await selecionar('#limpar');
  assert.equal(await p.locator('.card:visible').count(),59);
  evidencias.cenarios.push('Termo por nome, sigla, relato, acento e âncora. Volta à definição aberta e à busca por sombra com filtro e posição restaurados.');
}
