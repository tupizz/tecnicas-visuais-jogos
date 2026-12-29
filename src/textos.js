// English is the default. IDIOMA=pt builds the Portuguese pages under /pt.
export const idioma=process.env.IDIOMA==='pt'?'pt':'en';
export const l=(en,pt)=>idioma==='pt'?pt:en;
export const lang=l('en','pt-BR');
// Portuguese lives in src/ and English in src/en/, in modules with the same names and exports.
const ler=nome=>import(l('./en/','./')+nome+'.js');
export const {TECNICAS,CATEGORIAS,PESOS,ids,SITUACOES,GENEROS,EXTRAS}=await ler('content');
export const {DETALHES}=await ler('details');
export const {oficina,exercicios}=await ler('oficina');
export const {fontes}=await ler('fontes');
export const {cenas,reelURL,tempo,ocorrencias}=await ler('cenas');
export const {extras,rotulos,animados}=await ler('ilustracoes');
export const {areas,termos,bibliografia}=await ler('engenharia');
export const {situacoes,modos,engines,plataformas}=await ler('roteiros');
export const {LIVRO_PADROES,PARTES_PADROES,PADROES,PADROES_MAP}=await ler('livros-padroes');
export const {LIVRO_ENGINE,PARTES_ENGINE,ENGINE,ENGINE_MAP}=await ler('livros-engine');
export const {LIVRO_UX,PARTES_UX,CAPS_UX,MAP_UX}=await ler('livros-ux');
export const {LIVRO_TEORIA,PARTES_TEORIA,CAPS_TEORIA,MAP_TEORIA}=await ler('livros-teoria');
export const {LIVRO_NARRATIVA,PARTES_NARRATIVA,CAPS_NARRATIVA,MAP_NARRATIVA}=await ler('livros-narrativa');
export const {LIVRO_ESCRITA,PARTES_ESCRITA,CAPS_ESCRITA,MAP_ESCRITA}=await ler('livros-escrita');
export const {LIVRO_STORYTELLING,PARTES_STORYTELLING,CAPS_STORYTELLING,MAP_STORYTELLING}=await ler('livros-storytelling');
// The search answers in both languages, so each page also carries the names used in the other one.
const outra=nome=>import(l('./','./en/')+nome+'.js');
const {ids:nomes}=await outra('content');
const {termos:verbetes}=await outra('engenharia');
export const outraFicha=id=>[nomes[id][2],nomes[id][3]].join(' ');
export const outrosUsos=id=>nomes[id][4].replace(/<[^>]+>/g,'').replaceAll('"','');
export const outroTermo=id=>{const t=verbetes.find(v=>v.id===id);return {nome:t.pt+' '+t.en,busca:t.busca}};
