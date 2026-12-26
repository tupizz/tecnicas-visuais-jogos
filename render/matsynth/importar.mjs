// Entrada: diretórios produzidos pela CLI da revisão indicada no guia.
// O build público não precisa da CLI, de Rust nem de acesso à rede.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const base=process.argv[2];
assert(base,'Informe a pasta com os resultados do Matsynth.');
const destino=new URL('../../public/materiais/',import.meta.url);
const saida=new Map();
for(const tipo of ['piso','chuva','casca']){
  const nome=tipo==='casca'?'casca':'piso';
  const receita=readFileSync(new URL(nome+'.preset',import.meta.url),'utf8');
  for(const seed of ['17','83']){
    const id=tipo+'-'+seed;
    const texto=receita.replace('seed 17','seed '+seed).replace('wet 0',tipo==='chuva'?'wet 0.75':'wet 0');
    assert.equal(readFileSync(join(base,id+'.preset'),'utf8'),texto,id);
    for(const mapa of ['diff','nor_gl','rough','disp']){
      const arq=nome+'_'+mapa+'_512.png';
      const ler=s=>readFileSync(join(base,'png',s,arq));
      const dados=ler(id);
      assert.equal(dados.subarray(1,4).toString(),'PNG');
      assert.equal(dados.readUInt32BE(16),512);
      assert.equal(dados.readUInt32BE(20),512);
      assert.equal(dados[24],mapa==='disp'?16:8);
      if(seed==='17')assert(dados.equals(ler(id+'b')),id+' precisa ser reproduzível');
      else assert(!dados.equals(ler(tipo+'-17')),id+' precisa variar');
      saida.set(id+'-'+mapa+'.png',dados);
    }
  }
}
mkdirSync(destino,{recursive:true});
for(const [nome,dados] of saida){
  writeFileSync(new URL(nome,destino),dados);
  console.log(createHash('sha256').update(dados).digest('hex'),nome);
}
