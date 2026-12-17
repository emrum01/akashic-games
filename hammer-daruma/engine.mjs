import {dogFor} from './dog-roster.mjs';
import {FORT,ROUTE_LENGTH,routeAt} from './route.mjs';

export const MARCH={initial:102,max:157,acceleration:.75,spawn:1.83,minSpawn:1.10};
export const FIELD={w:640,h:700,minX:98,maxX:542,minY:25,maxY:476};
export const ORBIT=96,REVOLUTION_SECONDS=.64,DISC_HEIGHT=23;
export const GOAL=FORT;
export const COLORS=['#f7bf38','#ff6655','#66d3cf','#8587f5','#fb8ab0','#a5dd55','#36a1f0'];
export const ITEMS=[
  {key:'triple',label:'ハンマー3本',color:'#d9a8fa',duration:5.3,blades:3,speed:1,width:0},
  {key:'large',label:'巨大ハンマー',color:'#ffc46b',duration:6.2,blades:1,speed:1,width:13},
  {key:'fast',label:'高速回転',color:'#bdf34b',duration:6,blades:1,speed:1.65,width:0}
];
const TAU=Math.PI*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const wrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
function wave(g,progress,born=0){
  const id=++g.serial;
  const lengths=[3,3,2,4,3,2,5,4,2,4,3,5];
  const total=Math.min(8,lengths[(id-1)%lengths.length]+Math.floor((id-1)/12));
  const pieces=Array.from({length:total},(_,i)=>({id:id+':'+i,color:COLORS[(i+id*3-3)%COLORS.length]}));
  const {x,y}=routeAt(progress);
  g.towers.push({id,dog:dogFor(id,g.roster),progress,x,y,born,total,pieces,impactAt:-100});
}
export function newGame(mode='intro',roster=0){
  const p={x:378,y:353,angle:-1.64};
  const g={mode,roster,time:0,score:0,cleared:0,p,target:{x:p.x,y:p.y},serial:0,towers:[],
    nextSpawn:MARCH.spawn,items:[],buff:null,nextItem:0,drops:[],dogs:[],events:[],
    hp:GOAL.hp,hurtAt:-100,lostAt:null,thief:null};
  wave(g,ROUTE_LENGTH*.43);wave(g,ROUTE_LENGTH*.30);wave(g,ROUTE_LENGTH*.13);
  return g;
}
export function move(g,x,y){
  g.target.x=clamp(x,FIELD.minX,FIELD.maxX);
  g.target.y=clamp(y,FIELD.minY,FIELD.maxY);
}
export function stop(g){move(g,g.p.x,g.p.y);}

// Remove the tower before beginning the jump. Only a missed stack carries damage;
// no hammer or score collision ever targets a Shiba.
function launch(g,t,missed){
  g.dogs.push({id:t.id,dog:t.dog,x:t.x,y:t.y,side:t.x<GOAL.x?-1:1,z:t.pieces.length*DISC_HEIGHT,
    t:g.time,missed,duration:missed?.62:.69});
  if(missed)g.events.push({type:'breach',id:t.id});
  else{g.cleared++;g.events.push({type:'clear',id:t.id});}
}
function departures(g){
  for(let i=g.dogs.length-1;i>=0;i--){
    const dog=g.dogs[i];
    if(g.time<dog.t+dog.duration)continue;
    g.dogs.splice(i,1);
    if(!dog.missed)continue;
    g.hp--;g.hurtAt=g.time;
    g.events.push({type:'attack',id:dog.id,hp:g.hp});
    if(g.hp===0){
      g.mode='lost';g.lostAt=g.time;g.thief=dog;
      g.events.push({type:'lost'});
      return;
    }
  }
}
function hit(g,t,a){
  const piece=t.pieces.shift();
  const push={x:-Math.sin(a),y:Math.cos(a)};
  t.impactAt=g.time;
  g.score++;
  g.drops.push({x:t.x,y:t.y,angle:a,vx:push.x*370,vy:push.y*370,color:piece.color,time:g.time});
  g.events.push({type:'hit',id:piece.id,x:t.x,y:t.y,score:g.score,color:piece.color,push});
  if(g.score%5===0){
    const def=ITEMS[g.nextItem++%ITEMS.length];
    const tangent=routeAt(t.progress);
    const x=clamp(t.x-tangent.dy*60,FIELD.minX,FIELD.maxX);
    const y=clamp(t.y+tangent.dx*60,FIELD.minY,FIELD.maxY);
    g.items.push({key:def.key,x,y,fromX:t.x,fromY:t.y,t:g.time,expires:g.time+7});
    g.events.push({type:'drop',key:def.key});
  }
}
function pickups(g){
  for(let i=g.items.length-1;i>=0;i--){
    const it=g.items[i];
    if(g.time>=it.expires){g.items.splice(i,1);continue;}
    if(g.time-it.t<.32||Math.hypot(g.p.x-it.x,g.p.y-it.y)>40)continue;
    g.items.splice(i,1);
    const def=ITEMS.find(a=>a.key===it.key);
    g.buff={key:def.key,expires:g.time+def.duration};
    g.events.push({type:'pickup',key:it.key});
  }
}
function tick(g,dt){
  const p=g.p;
  if(g.buff&&g.time>=g.buff.expires)g.buff=null;
  const profile=g.buff?ITEMS.find(a=>a.key===g.buff.key):null;
  const vx=g.target.x-p.x,vy=g.target.y-p.y;
  const dist=Math.hypot(vx,vy),step=Math.min(dist,dt*505);
  if(dist>.001){
    const x=p.x+vx*step/dist,y=p.y+vy*step/dist;
    const dx=x-GOAL.x,dy=y-GOAL.y;
    const r=Math.hypot(dx/98,dy/60);
    p.x=r<1?GOAL.x+dx/Math.max(r,.01):x;
    p.y=r<1?GOAL.y+dy/Math.max(r,.01):y;
  }
  const delta=dt*TAU/REVOLUTION_SECONDS*(profile?.speed??1);
  p.angle=wrap(p.angle+delta);
  const speed=Math.min(MARCH.max,MARCH.initial+g.time*MARCH.acceleration);
  if(g.time>=g.nextSpawn){
    wave(g,0,g.time);
    g.nextSpawn=g.time+Math.max(MARCH.minSpawn,MARCH.spawn-g.time*.012);
  }
  for(let i=g.towers.length-1;i>=0;i--){
    const t=g.towers[i];
    t.progress=Math.min(ROUTE_LENGTH,t.progress+dt*speed);
    const at=routeAt(t.progress);
    t.x=at.x;t.y=at.y;
    if(t.progress>=ROUTE_LENGTH){
      g.towers.splice(i,1);launch(g,t,true);continue;
    }
    if((!t.born||g.time-t.born>.23)&&g.time-t.impactAt>=.135){
      const dx=t.x-p.x,dy=t.y-p.y;
      const reach=42+(profile?.width??0),count=profile?.blades??1;
      // Fixed substeps place the hammer at most 13 units apart per sample.
      for(let b=0;b<count;b++){
        const a=p.angle+b*TAU/count;
        if(Math.hypot(dx-Math.cos(a)*ORBIT,dy-Math.sin(a)*ORBIT)>reach)continue;
        hit(g,t,a);
        if(!t.pieces.length){g.towers.splice(i,1);launch(g,t,false);}
        break;
      }
    }
  }
  pickups(g);departures(g);
  g.drops=g.drops.filter(d=>g.time-d.time<1.35);
}
export function update(g,seconds){
  if(g.mode==='paused')return;
  const dt=clamp(seconds,0,1/30);
  const n=Math.max(1,Math.ceil(dt*120));
  for(let i=0;i<n;i++){
    g.time+=dt/n;
    if(g.mode==='intro')g.p.angle=wrap(g.p.angle+dt/n*TAU/REVOLUTION_SECONDS);
    if(g.mode==='playing'&&dt>0)tick(g,dt/n);
  }
}
