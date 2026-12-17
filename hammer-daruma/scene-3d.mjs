import { DISC_HEIGHT, ITEMS, ORBIT, GOAL } from './engine.mjs';
import {CAN_BASE,canReaction} from './can-base.mjs';
import {DOG_CELLS} from './dog-roster.mjs';
import {stackPose,jumpPose,stealPose} from './shiba.mjs';
import { lens,framing } from './camera.mjs';
import { impact } from './maneki-impact.mjs';
import { device, add, mul, unit, direction, UP, EAST, NORTH } from './webgl.mjs';
import {street,makeAsphalt,makeSky,makeFacade} from './street.mjs';

const TAU=2*Math.PI;
const clamp=n=>Math.max(0,Math.min(1,n));
const right=[lens.right.x,lens.right.y,0], forward=[lens.forward.x,lens.forward.y,0];
const above=add(mul(forward,Math.sin(lens.pitch)),mul(UP,Math.cos(lens.pitch)));
const toward=add(mul(forward,-Math.cos(lens.pitch)),mul(UP,Math.sin(lens.pitch)));
const plane=(p,a,b,x,y,z=0)=>[p[0]+a[0]*x+b[0]*y,p[1]+a[1]*x+b[1]*y,p[2]+a[2]*x+b[2]*y+z];
const black='#172e40', gold='#ffb924', scarlet='#ea4839', ivory='#fff8de', skin='#e99f70';
function shadow(d,p,x,y,a=.43){
  d.place('plane',[p[0],p[1],.58],mul(right,x),mul(forward,y),UP,'#294538',2,a);
}
function ring(d,p,r,color,a=1){
  d.place('plane',p,mul(EAST,r),mul(NORTH,r),UP,color,7,a);
}
function blob(d,p,r,col,m=0){
  d.place('round',p,[r,0,0],[0,r,0],[0,0,r],col,m);
}
// A dislodged tier tumbles around its world-space axis.
function cant(v,dir,angle){
  const u=v[0]*dir[0]+v[1]*dir[1];
  return add(v,add(mul(dir,(Math.cos(angle)-1)*u+v[2]*Math.sin(angle)),mul(UP,(Math.cos(angle)-1)*v[2]-u*Math.sin(angle))));
}
function billboard(d,pose,pages){
  const {x,y,z,size,angle,dx,bounce,frame,variant}=pose;
  const tile=pages.picture(variant,frame);
  if(size<2||!tile)return;
  const base=plane([x,y,z],right,above,dx,bounce-1);
  const v=add(mul(right,Math.sin(angle)),mul(above,Math.cos(angle)));
  const h=add(mul(right,Math.cos(angle)),mul(above,-Math.sin(angle)));
  d.place('plane',add(base,mul(v,size*.50)),mul(h,size*.5),mul(v,size*.5),toward,ivory,10+tile.slot*DOG_CELLS+tile.cell);
}
function tower(d,g,t,reduced,pages){
  const {size,lift,dog}=stackPose(t,g.time,reduced);
  shadow(d,[t.x,t.y],44,36,.6);
  for(let i=0;i<t.pieces.length;i++){
    const center=[t.x,t.y,lift+(i+.5)*DISC_HEIGHT*size];
    d.place('disc',center,mul(right,30),mul(forward,30),mul(UP,(DISC_HEIGHT*.5-.38)*size),t.pieces[i].color,4);
  }
  billboard(d,dog,pages);
}

function fortress(d,g,reduced,photoReady){
  const {sideways,back,lifted,tilt,ink,hit}=canReaction(g,reduced);
  const {width,height,shadowX,shadowY}=CAN_BASE;
  const base=[GOAL.x+sideways,GOAL.y+back,lifted];
  shadow(d,[base[0],base[1],0],shadowX,shadowY,.54);
  if(hit>.05)ring(d,[GOAL.x,GOAL.y,1],54+(1-hit)*56,'#ff754a',hit*.78);
  if(!photoReady){
    const cap=(z,r,h,color,mat)=>d.place('disc',[base[0],base[1],z],mul(EAST,r),mul(NORTH,r),mul(UP,h),color,mat);
    cap(4,57,4,'#a3afac',5);
    cap(46,54,39,ink==='#ffffff'?'#d5a566':ink,0);
    cap(88,57,4,'#d7e2e0',5);
    return;
  }
  const v=add(mul(above,Math.cos(tilt)),mul(right,Math.sin(tilt)));
  const h=add(mul(right,Math.cos(tilt)),mul(above,-Math.sin(tilt)));
  d.place('plane',add(base,mul(v,height*.5)),mul(h,width*.5),mul(v,height*.5),toward,ink,3);
}
function flyingDisc(d,g,b){
  const age=g.time-b.time,step=(1-Math.exp(-2.4*age))/2.4;
  const h=Math.max(0,170*age-210*age*age);
  const p=[b.x+b.vx*step,b.y+b.vy*step,h+11],fade=1-clamp((age-.86)/.48);
  const dir=unit([b.vx,b.vy,0]),a=6.28*clamp(age/.81);
  shadow(d,p,33,25,fade*(.42-h*.005));
  d.place('disc',p,mul(cant(right,dir,a),31),mul(cant(forward,dir,a),31),mul(cant(UP,dir,a),11),b.color,4,fade);
}
function athlete(d,g){
  const p=g.p;
  const front=direction(p.angle),side=direction(p.angle+Math.PI/2);
  const origin=[p.x,p.y,0];
  const at=(r,f,z)=>plane(origin,side,front,r,f,z);
  const oval=(shape,r,f,z,sx,sy,sz,col,mat=0)=>d.place(shape,at(r,f,z),mul(side,sx),mul(front,sy),mul(UP,sz),col,mat);
  const joint=(s,e,r,col)=>{d.rod(s,e,r,col);blob(d,s,r,col);blob(d,e,r,col);};
  const jogging=Math.hypot(p.x-g.target.x,p.y-g.target.y)>4;
  const run=jogging?Math.sin(g.time*15):Math.sin(p.angle*2)*.27;
  const bob=Math.abs(run)*2;
  const tilt=3+Math.sin(p.angle)*1.4;
  shadow(d,at(0,0,0),24,20,.55);shadow(d,add(origin,[-10,17,0]),24,22,.24);
  for(const s of [-1,1]){
    const step=run*s;
    const ankle=at(s*13,-4+step*12,6+Math.max(0,step)*7);
    const knee=at(s*12,4+step*7,19+bob),hip=at(s*7,-1,30+bob);
    joint(knee,ankle,4.6,skin);joint(hip,knee,6.9,black);
    joint(ankle,add(ankle,mul(UP,4)),5,ivory);
    oval('ball',s*13,-1+step*12,ankle[2]-1,6.7,11,4.4,'#faf3d5');
    oval('ball',s*13,-1+step*12,ankle[2]-3.3,6.6,11.3,2.4,scarlet);
  }
  oval('ball',0,-2,31+bob,15,10,9,black);
  oval('body',0,-tilt,46+bob,16.3,11.2,15.8,'#257e80');
  oval('disc',0,-tilt,39+bob,15.6,11.1,3.6,'#b3524b');
  oval('disc',0,-tilt,34+bob,13.7,9.8,1.8,ivory);
  // Two braced arms and a single joined pivot wind around the actual handle.
  for(const s of [-1,1]){
    const shoulder=at(s*12,-tilt,53+bob),elbow=at(s*10,9,47+bob),wrist=at(s*3,23,43+bob);
    joint(shoulder,elbow,5.7,skin);joint(elbow,wrist,4.7,skin);
    joint(shoulder,at(s*12,2,51+bob),6.5,'#4dabad');
    joint(at(s*4,19,44+bob),wrist,4.8,ivory);
    blob(d,wrist,4.6,black);
  }
  oval('rod',0,-tilt,62+bob,6,6,7,skin);
  oval('ball',0,-tilt,72+bob,13.8,12.4,13.7,skin);
  oval('ball',0,-tilt-2.8,77+bob,14.9,12.7,11.7,'#2d2631');
  oval('disc',0,-tilt,78+bob,15.3,13.6,2.95,scarlet);
  for(const s of [-1,1]){
    blob(d,at(s*13,-tilt,70+bob),3.4,skin);
    oval('ball',s*5,11-tilt,72+bob,1.7,1.8,2.3,black);
    d.rod(at(s*3,11.5-tilt,75+bob),at(s*8,9.9-tilt,77+bob),1.3,'#2d2631');
  }
  oval('ball',0,12-tilt,68.6+bob,2.4,2,2,'#da815c');
  oval('ball',0,-tilt-13,78+bob,4,4,4,scarlet);
  for(const s of [-1,1]){
    const tail=at(s*7,-tilt-23,74+s*5+bob);
    d.rod(at(0,-tilt-13,78+bob),tail,2.4,scarlet);
  }
  return at(0,22,43+bob);
}

function hammers(d,g,pivot,reduced){
  const p=g.p,boost=ITEMS.find(x=>x.key===g.buff?.key);
  const count=boost?.blades??1,radius=14+(boost?.width??0),ink=boost?.color??'#fff8c2';
  const center=[p.x,p.y,0];
  for(let i=0;i<40;i++){
    const a=i*TAU/40;
    const point=rad=>add(add(center,mul(direction(rad),ORBIT)),UP);
    d.rod(point(a),point(a+.065),.85,ivory,6,.69);
  }
  for(let i=0;i<count;i++){
    const angle=p.angle+TAU*i/count;
    const ball=a=>add([p.x,p.y,radius+2],mul(direction(a),ORBIT));
    const head=ball(angle);
    shadow(d,head,radius*1.15,radius,.49);
    d.rod(pivot,head,1.45,'#334959',5);
    if(!reduced){
      const length=boost?.key==='fast'?1.64:1.06;
      for(let j=0;j<15;j++){
        const u=j/15;
        d.rod(ball(angle-length*u),ball(angle-length*(j+1.08)/15),radius*.67*(1-u),ink,6,.47*(1-u));
      }
    }
    const axis=mul(UP,radius);
    d.place('ball',head,mul(EAST,radius),mul(NORTH,radius),axis,'#8facc1',5);
    const band=direction(angle);
    d.place('disc',head,mul(band,radius*1.012),mul(UP,radius*1.012),mul(direction(angle+Math.PI/2),radius*.108),boost?ink:gold);
  }
}

function pickup(d,item,g,reduced){
  const u=clamp((g.time-item.t)/.4),x=item.fromX*(1-u)+u*item.x,y=item.fromY*(1-u)+u*item.y;
  const z=24+(reduced?0:u<1?42*Math.sin(u*Math.PI):3.5*Math.sin(g.time*5));
  const p=[x,y,z],profile=ITEMS.find(x=>x.key===item.key);
  const size=19*(item.expires-g.time<2&&!reduced?.88+.12*Math.sin(g.time*10):1);
  shadow(d,p,18,14,.33);
  const surface=add(p,mul(toward,5.4));
  d.place('coin',p,mul(right,size),mul(above,size),mul(toward,3.4),black);
  d.place('coin',add(p,mul(toward,3)),mul(right,size-2),mul(above,size-2),mul(toward,1.2),profile.color,6);
  const at=(x,y)=>plane(surface,right,above,x,y);
  if(item.key==='triple'){
    for(const [x,y] of [[-6,-4],[6,-4],[0,6]])blob(d,at(x,y),4.1,black,6);
  }else if(item.key==='large'){
    blob(d,at(0,0),8.7,black,6);blob(d,at(-3,4),2.2,ivory,6);
  }else{
    const pts=[[3,10],[-5,0],[5,0],[-3,-10]];
    for(let i=1;i<pts.length;i++)d.rod(at(...pts[i-1]),at(...pts[i]),2.7,black,6);
  }
}

export function make3D(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,stencil:false,preserveDrawingBuffer:false});
  if(!gl)return null;
  const d=device(gl,makeAsphalt(),makeSky(),makeFacade());
  let photoReady=false;
  return (camera,g,pages,can,effects,reduced,w,h)=>{
    d.syncDogPages(pages.resident());
    if(!photoReady&&can.naturalWidth){d.setBaseCan(can);photoReady=true;}
    street(d);
    fortress(d,g,reduced,photoReady);
    for(const t of g.towers)tower(d,g,t,reduced,pages);
    for(const dog of g.dogs){
      const pos=jumpPose(dog,g.time,reduced);
      shadow(d,[pos.x,pos.y],25,14,.22);
      billboard(d,pos,pages);
    }
    if(g.thief)billboard(d,stealPose(g,reduced),pages);
    for(const piece of g.drops)flyingDisc(d,g,piece);
    for(const item of g.items)pickup(d,item,g,reduced);
    const pivot=athlete(d,g);
    hammers(d,g,pivot,reduced);
    for(const e of effects)impact(d,e,g.time-e.t,right,above,reduced);
    d.draw(camera,w,h,framing(w,h),g.p);
  };
}
