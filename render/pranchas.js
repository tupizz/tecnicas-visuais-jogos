import { novas } from '/src/oficina.js';
import { desenhar, extras } from '/src/ilustracoes.js';

async function salvar(canvas, nome) {
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .92));
  if (!blob || !(await fetch('/save/'+nome, { method: 'POST', body: blob })).ok) {
    throw new Error('Erro ao salvar '+nome);
  }
}

export async function pranchas(only) {
  const cartao = document.createElement('canvas');
  cartao.width=960; cartao.height=400;
  const ctx=cartao.getContext('2d');
  const lado = document.createElement('canvas');
  lado.width=960; lado.height=800;
  for (const id of [...novas.map(t=>t[0]), ...Object.keys(extras)]) {
    if (only && only!=='oficina' && !only.split(',').includes(id)) continue;
    for (const com of [false,true]) {
      desenhar(lado,id,com);
      await salvar(lado,id+(com?'-com':'-sem'));
      ctx.drawImage(lado,com?480:0,0,480,400);
    }
    ctx.fillStyle='#fff';ctx.fillRect(478,0,4,400);
    await salvar(cartao,id);
  }
}
