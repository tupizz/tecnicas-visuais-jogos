// Contrato editorial. Confira o destino específico de cada capítulo, nos dois formatos.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const destinos={
  sellers:'limiar saldo previsao pausa diagnostico alcance ciclos fila serie preco contrato tentativa',
  swink:'alcance passo previsao fila diagnostico eixo freio margem contato peso risco vetor salto destino piso terreno contato alvo gesto'
};
const ler=caminho=>fs.readFileSync(caminho,'utf8');
for(const lang of ['en','pt']){
  const raiz=lang==='en'?'':'/pt';
  const pasta='docs/design/'+lang;
  const doc=ler(pasta+'/README.md');
  const hub=ler('public'+raiz+'/design.html');
  const praticas=new Set(), leituras=new Set();
  for(const [livro,ids] of Object.entries(destinos)){
    for(const [i,id] of ids.split(' ').entries()){
      const cap=livro+'-'+(i+1);
      const linha=hub.split('id="'+cap+'"')[1]?.split('</li>')[0];
      const pagina=linha?.match(/href="([^"]+)"/)?.[1];
      assert(pagina?.endsWith('#'+id),cap+' → '+id);
      const rota=pagina.split('#')[0];
      const trecho=ler('public'+rota+'.html').split('id="'+id+'"')[1]?.split('</article>')[0];
      assert(trecho?.includes('href="'+raiz+'/design#'+cap+'"'),cap+' sem volta');
      const arq=path.basename(rota)+'.md';
      assert(doc.includes(']('+arq+'#'+id+')'),cap+' ausente no índice');
      const md=ler(pasta+'/'+arq).split('<a name="'+id+'"></a>')[1]?.split('<a name=')[0];
      assert(md?.includes('](README.md#'+cap+')'),id+' sem fonte');
      for(const parte of ['ideia','fazer','teste','limite']){
        const texto=trecho.split('data-parte="'+parte+'">')[1]?.split('</p>')[0];
        assert(texto&&md.replaceAll('\n',' ').includes(texto),id+' '+parte);
      }
      const url=raiz+'/design/'+cap;
      assert(linha.includes('href="'+url+'"'),cap+' missing chapter link');
      assert(trecho.includes('href="'+url+'"'),cap+' missing practice backlink');
      assert(doc.includes(']('+cap+'.md)')&&md.includes(']('+cap+'.md)'),cap);
      const html=ler('public'+url+'.html');
      const guia=ler(pasta+'/'+cap+'.md').replaceAll('\n',' ');
      assert(html.includes('href="'+pagina+'"')&&guia.includes(']('+arq+'#'+id+')'),cap);
      const application=html.match(/<p class="aplicacao">([^<]+)<\/p>/)?.[1];
      assert(application&&guia.includes(application),cap+' missing application');
      const play='https://tecnicas-visuais-jogos.vercel.app'+url+'#jogar';
      assert(guia.includes(']('+play+')')&&doc.includes(']('+play+')'),cap+' missing demo in docs');
      assert(linha.includes('href="'+url+'#jogar"'),cap+' missing demo in index');
      const partes=[...html.matchAll(/<p data-leitura="([^"]+)">([^<]+)<\/p>/g)];
      assert.deepEqual(partes.map(m=>m[1]),['ideia','exemplo','escolha','teste'],cap);
      for(const [,campo,texto] of partes){
        assert(guia.includes(texto),cap+' '+campo+' missing in guide');
        assert(!leituras.has(texto),cap+' repeats another chapter');
        leituras.add(texto);
      }
      const conexoes=[...html.matchAll(/class="ponte" href="([^"]+)"/g)];
      assert(conexoes.some(m=>m[1].includes(livro==='sellers'?'swink-':'sellers-')),cap);
      for(const [,outra] of conexoes){
        assert(ler('public'+outra+'.html').includes('class="ponte" href="'+url+'"'),cap+' → '+outra);
        assert(guia.includes(']('+path.basename(outra)+'.md)'),outra);
      }
      praticas.add(id);
    }
  }
  for(const nome of fs.readdirSync(pasta).filter(a=>a.endsWith('.md'))){
    const arquivo=path.join(pasta,nome);
    const texto=ler(arquivo);
    assert(!/undefined|\[object Object\]/.test(texto),nome);
    for(const [,href] of texto.matchAll(/\]\(([^)]+)\)/g)){
      if(href.startsWith('https://'))continue;
      const [p,id]=href.split('#');
      const destino=p?path.resolve(pasta,p):arquivo;
      assert(fs.existsSync(destino),href);
      if(id)assert(ler(destino).includes('<a name="'+id+'"></a>'),href);
    }
  }
  console.log(lang,praticas.size,'práticas. Capítulos, procedimentos e destinos locais conferidos.');
}
for(const [,href] of ler('README.md').matchAll(/\]\((docs\/design\/[^)]+)\)/g)){
  const [p,id]=href.split('#');
  assert(fs.existsSync(p),p);
  if(id)assert(ler(p).includes('<a name="'+id+'"></a>'),href);
}
