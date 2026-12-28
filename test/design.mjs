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
  const praticas=new Set();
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
