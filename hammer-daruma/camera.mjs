export const VIEW = { width: 420, height: 650 };
const FOCAL=530, PITCH=.60, YAW=-Math.PI/2+.10;
const SIN=Math.sin(PITCH), COS=Math.cos(PITCH);
const FORWARD={x:Math.cos(YAW),y:Math.sin(YAW)};
const RIGHT={x:-FORWARD.y,y:FORWARD.x};
const dot=(x,y,axis)=>x*axis.x+y*axis.y;
export const lens={forward:FORWARD,right:RIGHT,pitch:PITCH,focal:FOCAL,center:348};
export function cameraTarget(p){
  // Stay over the runner's shoulder and keep the spiral ahead of them in frame.
  const lateral=.60+.14*Math.min(1,Math.max(0,(p.y-115)/105));
  const anchorX=307+(p.x-320)*lateral, anchorY=Math.max(119,248+(p.y-353)*.74);
  return {right:dot(anchorX,anchorY,RIGHT),forward:dot(anchorX,anchorY,FORWARD)-477,height:403};
}
export function advanceCamera(camera,target,dt){
  const ease=1-Math.exp(-dt*8);
  camera.right+=(target.right-camera.right)*ease;
  camera.forward+=(target.forward-camera.forward)*ease;
  camera.height+=(target.height-camera.height)*ease;
  return camera;
}
export function project(camera,x,y,z=0){
  const forward=dot(x,y,FORWARD)-camera.forward;
  const dz=z-camera.height;
  const depth=COS*forward-SIN*dz;
  const q=FOCAL/Math.max(34,depth);
  return {x:VIEW.width/2+(dot(x,y,RIGHT)-camera.right)*q,
    y:lens.center-(SIN*forward+COS*dz)*q,scale:q,depth};
}
export function screenMovement(dx,dy){
  const forward=-dy/SIN;
  return {x:dx*RIGHT.x+forward*FORWARD.x,y:dx*RIGHT.y+forward*FORWARD.y};
}
export function screenGain(camera,player){
  return Math.max(.72,Math.min(1.5,project(camera,player.x,player.y).scale));
}
export function framing(w,h){
  return 1+Math.min(.045,Math.max(0,h/VIEW.height-1)*.32);
}
