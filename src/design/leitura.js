import { l, ids, termos } from '../textos.js';
import { rota } from './rotas.js';
import { livros, capitulos, fontes } from './livros.js';
import { praticas } from './praticas.js';

export { livros, capitulos, fontes };
export const sobre=l(
  'The questions, experiments and thresholds are ours. The numbers point to chapters in the first editions. For Game Feel we follow the printed contents in Google Books. The publisher’s listing uses a different outline.',
  'As perguntas, experiências e medidas de referência são propostas do guia. Os números indicam capítulos das primeiras edições. Para Game Feel, seguimos o índice impresso no Google Livros. A ficha da editora traz outra divisão.'
);
export const porRota=id=>praticas.filter(p=>p.rota===id);
export const porLivro=id=>capitulos.filter(c=>c.livro.id===id);
export const porId=id=>{
  const p=praticas.find(p=>p.id===id);
  if(!p)throw new Error('Prática ausente: '+id);
  return p;
};
export const leitura=p=>capitulos.filter(c=>c.alvo===p.id||p.extras.includes(c.id));
export const cap=c=>c.livro.autor.split(' ').at(-1)+' '+c.numero;
export const partes=[
  ['ideia',l('From the reading','Da leitura')],
  ['fazer',l('Try it','Experimente')],
  ['teste',l('Check','Confira')],
  ['limite',l('Watch for','Atenção')]
];
export const referencia=l('Related work','Outras fontes');
export const seguir=l('Next question','Próxima pergunta');
export const capitulosTitulo=l('Find a chapter','Buscar um capítulo');
export const indice=l('Printed contents','Índice impresso');
export const nomeLab={
  pista:l('Braking track','Pista de frenagem'),
  economia:l('Workshop ledger','Saldo da oficina'),
  sorte:l('Prize intervals','Intervalo entre prêmios')
};
export function nomeLink(link){
  const [base,id]=link.split('#');
  if(base.startsWith('design/'))return id==='ensaio'?nomeLab[rota(base.split('/')[1]).lab]:porId(id).nome;
  if(base.startsWith('t/'))return ids[base.slice(2)][2];
  if(base==='glossario')return termos.find(t=>t.id===id).pt;
  if(base==='matsynth')return 'Matsynth';
  if(base==='prompts')return 'Prompt · '+(id==='pulo'?l('Jump','Salto'):'Checkpoint');
  throw new Error('Destino desconhecido: '+link);
}
export function relacionadas(link){
  return praticas.filter(p=>p.ligacoes.includes(link)).map(p=>
    `<a href="/design/${p.rota}#${p.id}">${p.nome} ↗</a>`).join(' ');
}
export function chaves(r){
  return capitulos.filter(c=>porId(c.alvo).rota===r.id).map(c=>cap(c).toLowerCase()+'#'+c.alvo).join('|');
}
