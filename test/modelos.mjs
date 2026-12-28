import assert from 'node:assert/strict';
import test from 'node:test';
import { pista, economia, espera } from '../src/design/modelos.js';

const base={gesto:750,freio:8,atraso:0,parede:9};
test('Pressionar, manter, frear e parar. Unidades em m e ms',()=>{
  const a=pista(base);
  for(const [t,x] of [[0,0],[250,.5],[500,2],[750,4],[1250,7],[1750,8],[5000,8]])assert.equal(a.posicao(t),x);
  assert.equal(a.tempo,1750);
  assert.equal(a.contato,false);
  assert.equal(pista({...base,gesto:0}).fim,0);
  assert.equal(pista({...base,gesto:250}).fim,1.5);
  assert.equal(pista({...base,parede:8}).contato,true);
  assert.equal(pista({...base,gesto:1500,parede:4}).tempo,750);
  assert.equal(pista({...base,parede:1}).posicao(500),1);
  assert.throws(()=>pista({...base,freio:0}),RangeError);
});
test('Atraso nas duas bordas e amostras a 30, 60 e 144 Hz',()=>{
  const a=pista({...base,freio:6,atraso:200});
  assert.equal(a.fim,9);
  assert.equal(a.posicao(200),0);
  assert.equal(a.posicao(950),4);
  assert.equal(a.tempo,1950); // 8 × 1 − 3 × 1² = 5 m após soltar
  for(const hz of [30,60,144]){
    let ultimo=0;
    for(let t=0;t<3000;t+=1000/hz){
      const x=a.posicao(t);
      assert(x>=ultimo&&x<=9);
      ultimo=x;
    }
    assert.equal(ultimo,9);
  }
});
const porto={inicial:8,producao:4,saida:4,investir:false,demora:0};
test('Saldo, chegada das máquinas e falta',()=>{
  const saldos=p=>economia({...porto,...p}).map(t=>t.saldo);
  assert.deepEqual(saldos({}),Array(12).fill(8));
  assert.deepEqual(saldos({investir:true}).slice(0,5),[2,4,0,4,2]);
  assert.deepEqual(saldos({investir:true,demora:1}).slice(0,5),[2,2,4,0,2]);
  assert.deepEqual(saldos({inicial:0,producao:0,investir:true}),Array(12).fill(0));
  assert.equal(economia({...porto,inicial:0,producao:0})[0].falta,4);
  assert.equal(economia({...porto,inicial:40,saida:0})[0].perda,4);
});
test('Conservação em cada turno, inclusive nas fronteiras',()=>{
  for(const inicial of [0,5,6,40])for(const producao of [0,1,8])for(const saida of [0,4,8])
    for(const demora of [0,1,3])for(const investir of [true,false]){
      let antes=inicial;
      for(const t of economia({inicial,producao,saida,demora,investir})){
        assert.equal(t.saldo,antes+t.entrada-t.pago-t.compra-t.perda);
        assert.equal(t.pago+t.falta,saida);
        assert(t.saldo>=0&&t.saldo<=40&&[0,6].includes(t.compra));
        antes=t.saldo;
      }
    }
});
test('Série inicial e série em qualquer posição. Enumeração de lançamentos de moeda',()=>{
  for(let n=1;n<=10;n++)for(let k=1;k<=n;k++){
    let casos=0;
    for(let i=0;i<2**n;i++)if(i.toString(2).padStart(n,'0').includes('0'.repeat(k)))casos++;
    assert.equal(espera(.5,k,n).qualquer,casos/2**n);
  }
  assert.equal(espera(.25,4,16).inicio,81/256);
  assert.equal(espera(0,16,16).qualquer,1);
  assert.equal(espera(1,1,16).qualquer,0);
  assert.equal(espera(.2,6,5).qualquer,0);
});

test('Salto livre. Soltar na subida reduz o impulso, soltar no topo não o altera',async()=>{
  const {salto}=await import('../src/design/dados.js');
  for(const [ms,altura,velocidade,alcance] of [[60,.342,2.7,2.118],[240,1.152,1.8,2.798],[600,1.8,0,3.6]]){
    const s=salto(ms);
    assert(Math.abs(s.h-altura)<1e-6);
    assert(Math.abs(s.v-velocidade)<1e-6);
    assert(Math.abs(s.x-alcance)<.001);
  }
  assert.equal(salto(1100).x,salto(600).x);
});

test('A machine cannot fund itself on the round it is bought',()=>{
  const shop={inicial:6,producao:4,saida:4,investir:true,demora:0};
  assert.equal(economia({...shop,custo:7}).at(-1).maquinas,0);
  const discounted=economia({...shop,custo:4});
  assert.deepEqual(discounted.slice(0,3).map(r=>[r.maquinas,r.saldo]),[[0,2],[1,0],[2,0]]);
});
