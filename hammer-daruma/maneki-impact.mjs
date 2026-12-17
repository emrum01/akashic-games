/*
MIT License

Copyright (c) 2026 Pluh Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// WebGL adaptation: github.com/francosae/maneki-vfx @ 38e2a71403ebbf30bab5836360419b0c7c5a9a32
// addons/maneki_vfx/examples/impact_3d.vfx.json, maneki-vfx/0 (subset; no global flash, hit-stop, or distortion).
import { add, mul, EAST, NORTH, UP, rgb } from './webgl.mjs';
const palette={"core":"#fffaf0","primary":"#ff9d2e","secondary":"#ff3f1a","accent":"#ffe48a","dark":"#1c0710","smoke":"#8a7a70"};
const cue=0.085;
const shock={"start":0.095,"life":0.36,"size":{"curve":[[0,0.6],[1,4]],"ease":"expo_out"},"opacity":{"curve":[[0,1],[0.35,0.75],[1,0]]}};
const flare={"start":0.085,"life":0.13,"size":{"curve":[[0,3.6],[1,1.2]],"ease":"out"},"opacity":{"curve":[[0,1],[0.5,0.9],[1,0]]},"rotation":[0,0,14]};
const bursts=[{"id":"sparks","count":70,"start":0.128,"emit_size":[0.35,0,0],"speed":[8,22],"drag":4,"gravity":-9,"lifetime":[0.35,0.8],"size":[0.04,0.08],"stretch":0.05,"color":[[0,"$core"],[0.25,"$accent"],[0.6,"$primary"],[1,"$secondary"]],"seed":21,"alpha_over_life":[[0,0.15],[0.08,1],[0.7,1],[1,0]]},
{"id":"sparks_fast","count":26,"start":0.085,"emit_size":[0.1,0,0],"speed":[18,30],"drag":6,"gravity":-6,"lifetime":[0.15,0.3],"size":[0.05,0.09],"stretch":0.03,"color":[[0,"$core"],[0.4,"$accent"],[1,"$primary"]],"seed":24},
{"id":"embers","count":30,"start":0.1317,"emit_size":[0.2,0,0],"speed":[3,8],"drag":2.5,"gravity":-6,"lifetime":[0.5,0.85],"size":[0.05,0.09],"color":[[0,"$accent"],[0.5,"$primary"],[1,"$secondary"]],"seed":22}];

const mix=(a,b,k)=>a+(b-a)*k;
function curve(points,t,ease='linear'){
  if(ease==='out')t=1-(1-t)**2;
  if(ease==='expo_out')t=t>=1?1:1-2**(-10*t);
  for(let i=1;i<points.length;i++){
    const [a,x]=points[i-1],[b,y]=points[i];
    if(t>b)continue;
    const f=Math.max(0,(t-a)/(b-a));
    if(typeof x==='number')return mix(x,y,f);
    const A=rgb(palette[x.slice(1)]),B=rgb(palette[y.slice(1)]);
    return A.map((n,j)=>mix(n,B[j],f));
  }
  return points.at(-1)[1];
}
function samples(spec){
  let seed=spec.seed;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  return Array.from({length:spec.count},()=>{
    const az=rand()*Math.PI*2,v=rand()*2-1,r=Math.sqrt(1-v*v);
    return {dir:[Math.cos(az)*r,Math.sin(az)*r,v],
      life:mix(...spec.lifetime,rand()),v:mix(...spec.speed,rand()),size:mix(...spec.size,rand())};
  });
}
const clouds=bursts.map(spec=>({spec,stars:samples(spec)}));
export const impactDuration=Math.max(...bursts.map(s=>s.start+s.lifetime[1]))-cue;

// Anchor the original hit cue to the collision. No invented anticipatory hits.
export function impact({place,rod},e,age,right,above,reduced){
  if(reduced||age>=impactDuration||age<0)return;
  const anchor=[e.x,e.y,18],scale=24;
  const t=age+cue;
  const q=(t-shock.start)/shock.life;
  if(q>=0&&q<1){
    const radius=scale*curve(shock.size.curve,q,shock.size.ease);
    const alpha=curve(shock.opacity.curve,q);
    place('plane',[e.x,e.y,1.7],mul(EAST,radius),mul(NORTH,radius),UP,palette.accent,7,alpha);
  }
  const f=(t-flare.start)/flare.life;
  if(f>=0&&f<1){
    const half=scale*curve(flare.size.curve,f,flare.size.ease)*.85;
    for(const deg of [flare.rotation[2],flare.rotation[2]+90]){
      const a=deg*Math.PI/180;
      const axis=add(mul(right,Math.cos(a)),mul(above,Math.sin(a)));
      rod(add(anchor,mul(axis,-half)),add(anchor,mul(axis,half)),half*.105,palette.core,6,curve(flare.opacity.curve,f),'spark');
    }
  }
  for(const {spec,stars} of clouds){
    const dt=t-spec.start;
    if(dt<0)continue;
    for(const s of stars){
      const life=dt/s.life;
      if(life>=1)continue;
      const displacement=s.v*(1-Math.exp(-spec.drag*dt))/spec.drag;
      const position=add(anchor,mul(s.dir,(spec.emit_size[0]+displacement)*scale));
      position[2]+=spec.gravity*dt*dt*scale*.5;
      if(position[2]<0)continue;
      const color=curve(spec.color,life);
      const alpha=spec.alpha_over_life?curve(spec.alpha_over_life,life):Math.min(1,(1-life)*4);
      const length=spec.stretch?s.v*spec.stretch*Math.exp(-spec.drag*dt)*scale:1.4;
      rod(position,add(position,mul(s.dir,Math.max(1,length))),s.size*scale,color,6,alpha,'spark');
    }
  }
}
