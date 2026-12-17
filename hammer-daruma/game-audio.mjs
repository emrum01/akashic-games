const tone={
  hit:[236,86,.11],
  pickup:[470,970,.16],
  clear:[430,710,.21],
  attack:[175,64,.28],
  lost:[150,52,.28],
};

export function createGameAudio(enabled,Audio=globalThis.AudioContext??globalThis.webkitAudioContext){
  let context,master,buffer,cues;
  let loading=false;
  let lastHit=-Infinity;
  function unlock(){
    if(!enabled||!Audio)return;
    try{
      if(!context){
        context=new Audio();
        master=context.createGain();
        master.connect(context.destination);
      }
      if(context.state!=='running')context.resume().catch(()=>{});
      if(loading)return;
      loading=true;
      import('./sound-bank.mjs').then(async mix=>{
        const bytes=Uint8Array.from(atob(mix.bank),c=>c.charCodeAt(0));
        buffer=await context.decodeAudioData(bytes.buffer);
        cues=mix.cues;
      }).catch(()=>{/* The original synth is available if decoding is unsupported. */});
    }catch{/* Audio is optional. */}
  }
  function setEnabled(next){
    enabled=next;
    if(master)master.gain.setValueAtTime(next?1:0,context.currentTime);
    if(next)unlock();
  }
  function play(type){
    if(!enabled||context?.state!=='running')return;
    const params=tone[type];
    if(!params)return;
    const now=context.currentTime;
    if(type==='hit'){
      if(now-lastHit<.065)return;
      lastHit=now;
    }
    const cue=cues?.[type];
    const gain=context.createGain();
    if(buffer&&cue){
      const source=context.createBufferSource();
      source.buffer=buffer;
      gain.gain.value=.56;
      source.connect(gain).connect(master);
      source.start(now,cue[0],cue[1]);
      return;
    }
    const o=context.createOscillator();
    const [start,end,len]=params;
    o.type=type==='hit'?'triangle':'sine';
    o.frequency.setValueAtTime(start,now);
    o.frequency.exponentialRampToValueAtTime(end,now+len*.78);
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.exponentialRampToValueAtTime(type==='hit'?.105:.115,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+len);
    o.connect(gain).connect(master);
    o.start(now);
    o.stop(now+len);
  }
  return {unlock,setEnabled,play};
}

// A final attack and a loss are queued by the same collision, not two sounds.
export function eventSound(event){
  return event.type==='attack'&&event.hp===0?null:event.type;
}
