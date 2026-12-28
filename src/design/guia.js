import { pagina } from '../guia.js';
import { l } from '../textos.js';
import { titulo,rotas } from './rotas.js';
import { bancada } from './ensaios.js';

const caminho=r=>'/design/'+r.id;
const lista=rotas.map((r,i)=>`<a href="${caminho(r)}">
    <span>0${i+1}</span><strong>${r.nome}</strong><span>${r.resumo}</span><b aria-hidden="true">↗</b></a>`).join('');
export function guias(estilo){
  const inicio=`<nav class="percursos" aria-label="${l('Problems','Problemas')}">${lista}</nav>`;
  const paginas={design:pagina('design',titulo,estilo,inicio)};
  for(const r of rotas){
    const url=caminho(r).slice(1);
    paginas[url]=pagina(url,r.nome,estilo,`<p class="resumo">${r.resumo}</p>${bancada(r.lab)}`,r.lab?'design/simulador':null);
  }
  return paginas;
}
