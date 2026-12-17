// The press that began on the playfield owns browser scrolling until it ends.
// Pointer capture controls the player; Touch Events also guard WebKit scrolling.
export function installPlayfieldTouchGuard(surface, canStart) {
  const doc=surface.ownerDocument, view=doc.defaultView;
  const lifetime=new AbortController(), root=doc.documentElement;
  const passive={passive:true,signal:lifetime.signal};
  const capture={...passive,capture:true};
  let touchId=null;

  function own(id){
    touchId=id;
    root.toggleAttribute('data-playfield-touch',id!==null);
  }
  function clear(){own(null);}

  view.addEventListener('touchstart',e=>{if(e.touches.length>1)clear();},capture);
  surface.addEventListener('touchstart',e=>{
    if(e.touches.length===1&&e.changedTouches.length===1&&canStart())
      own(e.changedTouches[0].identifier);
  },passive);
  surface.addEventListener('touchmove',e=>{
    // Its TouchEvent target stays the original surface, even outside the box.
    if(touchId!==null&&e.touches.length===1&&e.touches[0].identifier===touchId&&e.cancelable)
      e.preventDefault();
  },{passive:false,signal:lifetime.signal});
  function finish(e){
    if(touchId!==null&&!Array.from(e.touches).some(t=>t.identifier===touchId))clear();
  }
  view.addEventListener('touchend',finish,capture);
  view.addEventListener('touchcancel',finish,capture);
  view.addEventListener('blur',clear,{signal:lifetime.signal});
  view.addEventListener('pagehide',clear,{signal:lifetime.signal});
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)clear();},{signal:lifetime.signal});
  return ()=>{clear();lifetime.abort();};
}
