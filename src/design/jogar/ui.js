const pt=document.documentElement.lang.startsWith('pt');
export const t=(br,en)=>pt?br:en;
export const fmt=(n,d=2)=>n.toFixed(d).replace('.',t(',','.'));
export const btn=(id,name,main=false)=>`<button type="button" data-act="${id}" ${main?'class="play"':''}>${name}</button>`;
export const reset=btn('reset',t('Reiniciar','Reset'));
export const mount=(id,setup)=>{
  for(const root of document.querySelectorAll('[data-demo="'+id+'"]')){
    setup(root);
    root.hidden=false;
  }
};
