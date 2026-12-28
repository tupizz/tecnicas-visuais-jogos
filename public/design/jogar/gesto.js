// Only the drawing surface owns touch panning. Adjacent controls and text still scroll.
export function trace({screen,get,draw},update){
  let active,previous;
  screen.style.touchAction='none';
  screen.style.cursor='crosshair';
  function move(e,start=false){
    if(e.pointerId!==active)return;
    const svg=screen.querySelector('svg');
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    update(get(),point,start);
    draw();
  }
  function cancel(){
    if(active===undefined)return;
    Object.assign(get(),previous);
    active=undefined;
    draw();
  }
  screen.onpointerdown=e=>{
    if(e.button||active!==undefined)return;
    active=e.pointerId;
    previous=structuredClone(get());
    screen.setPointerCapture(active);
    move(e,true);
  };
  screen.onpointermove=e=>move(e);
  screen.onpointerup=e=>{
    if(e.pointerId!==active)return;
    move(e);
    active=undefined;
  };
  screen.onpointercancel=screen.onlostpointercapture=e=>{if(e.pointerId===active)cancel()};
  window.addEventListener('blur',cancel);
  window.addEventListener('keydown',e=>{if(e.key==='Escape')cancel()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
}
