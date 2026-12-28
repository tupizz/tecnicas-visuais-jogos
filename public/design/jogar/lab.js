import {mount,btn,t,reset} from './ui.js';
import {scene} from './cena.js';

// Keep controls mounted through every redraw, including pointer capture and reset.
export function lab(id,{goal,initial,buttons=[],ranges=[],view,change,bind,duration,hold,controls}){
  mount(id,root=>{
    const fresh=()=>structuredClone(initial);
    let state=fresh(),frame=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    root.innerHTML=`<p>${goal}</p><div class="screen"></div>
      <div class="actions">${buttons.map(([key,name],i)=>btn(key,name,i===0)).join('')}</div>
      <p role="status"></p>
      ${ranges.map(([key,name,min,max,step=1])=>`<label class="adjust"><span>${name}</span>
        <input type="range" name="${key}" min="${min}" max="${max}" step="${step}"><b></b></label>`).join('')}
      <div class="actions lower">${btn('pin',t('Guardar resultado','Keep result'))}${reset}</div>
      <p class="saved" hidden></p>`;
    const screen=root.querySelector('.screen'),status=root.querySelector('[role=status]'),saved=root.querySelector('.saved');
    const button=k=>root.querySelector('[data-act="'+k+'"]');
    function draw(animate=false,elapsed=0){
      cancelAnimationFrame(frame);
      for(const [key,,,,,unit=''] of ranges){
        const input=root.querySelector('[name="'+key+'"]');
        const text=String(state[key]).replace('.',t(',','.'))+unit;
        input.value=state[key];
        input.setAttribute('aria-valuetext',text);
        input.nextElementSibling.textContent=text;
      }
      controls?.(state,button);
      const start=performance.now()-elapsed,ms=animate&&!reduced.matches?duration?.(state)||0:0;
      const [final,why]=view(state,1);
      status.textContent=why;
      function tick(now){
        const progress=ms?Math.min(1,Math.max(0,now-start)/ms):1;
        screen.innerHTML=scene(progress===1?final:view(state,progress)[0]);
        if(progress<1)frame=requestAnimationFrame(tick);
      }
      tick(start+elapsed);
    }
    function act(key,value){
      if(key==='pin'){
        saved.textContent=t('Para comparar · ','Compare with · ')+status.textContent;
        saved.hidden=false;
        return;
      }
      if(key==='reset'){
        state=fresh();
        saved.hidden=true;
        saved.textContent='';
      }else{
        if(value!==undefined)state[key]=value;
        change?.(state,key,value);
      }
      draw(key!=='reset'&&value===undefined);
    }
    root.addEventListener('click',e=>{
      const key=e.target.dataset.act;
      if(key&&key!==hold)act(key);
    });
    let cancelHold;
    root.addEventListener('pointerdown',e=>{
      if(!e.target.closest('.hold'))cancelHold?.();
    });
    root.oninput=e=>act(e.target.name,e.target.valueAsNumber);
    if(hold)cancelHold=pressure(button(hold),ms=>{
      if(ms===null){draw();status.textContent=t('Gesto cancelado. Tente de novo.','Input cancelled. Try again.');return}
      change(state,hold,ms);
      draw(true,ms);
    },ms=>{
      if(reduced.matches)return;
      const preview={...state,holding:true};
      change(preview,hold,ms);
      cancelAnimationFrame(frame);
      const total=duration?.(preview)||1;
      screen.innerHTML=scene(view(preview,Math.min(1,ms/total))[0]);
    });
    bind?.({screen,button,act,get:()=>state,draw});
    draw();
  });
}

// Time the two input events, never count frames. Captured pointers may end outside.
function pressure(el,finish,preview){
  let active,frame;
  el.classList.add('hold');
  function begin(e,id){
    if(active)return;
    active={id,start:e.timeStamp};
    el.dataset.down='';
    const tick=now=>{
      preview(Math.max(0,Math.round(now-active.start)));
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  }
  function end(e,id){
    if(!active||e&&id!==active.id)return;
    const ms=e?Math.max(0,Math.round(e.timeStamp-active.start)):null;
    cancelAnimationFrame(frame);
    delete el.dataset.down;
    active=null;
    finish(ms);
  }
  el.onpointerdown=e=>{
    if(e.button||!e.isPrimary||active)return;
    el.setPointerCapture(e.pointerId);
    begin(e,e.pointerId);
  };
  el.onpointerup=e=>end(e,e.pointerId);
  el.onlostpointercapture=el.onpointercancel=e=>{if(e.pointerId===active?.id)end()};
  el.oncontextmenu=e=>e.preventDefault();
  el.onkeydown=e=>{
    if(e.code==='Escape')end();
    if(['Enter','Space'].includes(e.code)){
      e.preventDefault();
      if(!e.repeat)begin(e,e.code);
    }
  };
  el.onkeyup=e=>end(e,e.code);
  el.onblur=()=>end();
  window.addEventListener('blur',()=>end());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)end()});
  return ()=>end();
}
