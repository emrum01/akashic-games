import {CAN_BASE,canReaction} from './can-base.mjs';
import {DOG_COLS,DOG_TILE} from './dog-roster.mjs';
import {stackPose,jumpPose,stealPose} from './shiba.mjs';
import {ORBIT,DISC_HEIGHT,ITEMS,GOAL} from './engine.mjs';
import {blocks} from './street.mjs';
import {GATE,ROUTE_LENGTH,TRACK_WIDTH,edge,routeAt} from './route.mjs';
import {project,VIEW} from './camera.mjs';
const TAU=Math.PI*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const colorShift=(hex,d)=>'#'+hex.slice(1).match(/../g).map(c=>clamp(Math.round(parseInt(c,16)+d),0,255).toString(16).padStart(2,'0')).join('');
function oval(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);}
function disk(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();}
function capsule(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
function line(c,x1,y1,x2,y2,width,stroke){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}
function polygon(c,a,fill){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();}
function shadow(c,x,y,rx,ry,strength=.3){oval(c,x,y,rx,ry);c.fillStyle='rgba(15,31,20,'+strength+')';c.fill();}
function diamond(c,x,y,r,fill){polygon(c,[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],fill);}

function disc(c,color){
  const top=colorShift(color,23),bottom=colorShift(color,-49),half=DISC_HEIGHT*.5;
  const g=c.createLinearGradient(-42,0,42,0);
  g.addColorStop(0,colorShift(color,-15));g.addColorStop(.33,color);g.addColorStop(.77,colorShift(color,-7));g.addColorStop(1,bottom);
  c.beginPath();c.moveTo(-42,-half);c.bezierCurveTo(-35,-half-8,35,-half-8,42,-half);
  c.lineTo(42,half-3);c.bezierCurveTo(39,half+8,-39,half+8,-42,half-3);c.closePath();c.fillStyle=g;c.fill();
  oval(c,0,-half,42,9);c.fillStyle=top;c.fill();c.lineWidth=1.1;c.strokeStyle='#34351b55';c.stroke();
  c.beginPath();c.ellipse(-3,-half-1,32,6.2,0,Math.PI*.95,Math.PI*1.97);c.strokeStyle='#fff3c05c';c.lineWidth=1;c.stroke();
  c.beginPath();c.moveTo(-37,-2);c.quadraticCurveTo(-21,7,16,4);c.moveTo(-24,7);c.quadraticCurveTo(14,17,35,3);c.strokeStyle='#3a311a38';c.stroke();
  oval(c,0,-half,8.5,3.7);c.fillStyle='#23311668';c.fill();
}
function glyph(c,item,x,y){
  c.save();c.translate(x,y);c.strokeStyle='#183324';c.fillStyle='#183324';c.lineCap='round';c.lineJoin='round';c.lineWidth=2;
  if(item==='triple'){
    for(const a of [-.8,0,.8]){c.save();c.rotate(a);line(c,0,8,0,-8,2.5,'#183324');capsule(c,-4,-10,8,4,1,'#183324');c.restore();}
  }else if(item==='large'){
    capsule(c,-9,-8,18,8,2,'#183324');line(c,0,0,0,9,3,'#183324');
  }else polygon(c,[[2,-10],[-7,2],[-1,2],[-3,10],[7,-2],[1,-2]],'#183324');
  c.restore();
}

const groundBands=['#9aa4aa','#9ea8af','#9ba6ab','#9ea8b3','#a3aab0','#9aa7ac'];
const worldRing = (x,y,r,z=0)=>Array.from({length:49},(_,i)=>[x+Math.cos(i*TAU/48)*r,y+Math.sin(i*TAU/48)*r,z]);
const orbitRing=worldRing(0,0,ORBIT);
const scuffs=[];
for(let i=0;i<205;i++){
  const x=(i*173.3)%940-140,y=(i*151.4)%850-65;
  scuffs.push([x,y,1.5+(i%7)*.65,i%3?'#30394667':'#b9b19b33']);
}
const track=[TRACK_WIDTH*.5+3,TRACK_WIDTH*.5].map(radius=>{
  const left=[],right=[];
  for(let s=0;s<ROUTE_LENGTH;s+=12){left.push(edge(s,radius));right.push(edge(s,-radius));}
  left.push(edge(ROUTE_LENGTH,radius));right.push(edge(ROUTE_LENGTH,-radius));
  return left.concat(right.reverse());
});
const arrows=[];
for(let s=35;s<ROUTE_LENGTH-26;s+=67){
  const p=routeAt(s),point=(a,b)=>[p.x+p.dx*a-p.dy*b,p.y+p.dy*a+p.dx*b];
  arrows.push([point(-5,-9),point(5,0),point(-5,9)]);
}
function ground(c,P,w,h){
  const sky=c.createLinearGradient(0,-h,0,330);
  sky.addColorStop(0,'#7bc6e6');sky.addColorStop(.79,'#b1dfef');sky.addColorStop(1,'#f5f2e5');
  c.fillStyle=sky;c.fillRect(-w,-h,w*3,h*3);
  c.fillStyle='#9aa4aa';c.fillRect(-w,214,w*3,h*2);
  const fieldPoly=(a,col)=>polygon(c,a.map(([x,y,z=0])=>{const p=P(x,y,z);return [p.x,p.y];}),col);
  for(let i=0;i<18;i++){
    const x=-650+i*125;
    fieldPoly([[x,-950],[x+125,-950],[x+125,1650],[x,1650]],groundBands[i%groundBands.length]);
  }
  fieldPoly([[-390,-177],[1100,-177],[1100,-122],[-390,-122]],'#eddcc5');
  for(const [x,y,hw,h,color] of blocks){
    fieldPoly([[x-hw,y,0],[x+hw,y,0],[x+hw,y,h],[x-hw,y,h]],color);
    fieldPoly([[x+hw,y,0],[x+hw,y-65,0],[x+hw,y-65,h],[x+hw,y,h]],'#919fad');
    for(const q of [-hw*.45,hw*.42]){
      const a=x+q,b=h*.66;
      fieldPoly([[a-23,y+.1,b-25],[a+23,y+.1,b-25],[a+23,y+.1,b+25],[a-23,y+.1,b+25]],'#3c4b59');
      fieldPoly([[a-19,y+.2,b-20],[a+19,y+.2,b-20],[a+19,y+.2,b+20],[a-19,y+.2,b+20]],'#87aeaf');
      polyline(c,P,[[a,y+.5,b-20],[a,y+.5,b+20]],1.3,'#6b5150');
    }
    polyline(c,P,[[x-hw,y+2,h-3],[x+hw,y+2,h-3]],2.4,'#51515d');
  }
  for(const [x,y,s,col] of scuffs){
    const p=P(x,y);
    if(p.depth>165&&p.x>-35&&p.x<VIEW.width+35&&p.y>155&&p.y<VIEW.height+85)
      line(c,p.x,p.y,p.x+s*p.scale,p.y-.6,Math.min(p.scale,1.5),col);
  }
  for(let i=0;i<9;i++){const x=110+i*36;fieldPoly([[x,-111],[x+17,-111],[x+17,-57],[x,-57]],'#f7f5e7');}
  fieldPoly(track[0],'#f9f4df');fieldPoly(track[1],'#a7bab0');
  for(const a of arrows)polyline(c,P,a,2,'#fff7d5b9');
  polyline(c,P,[[GATE.x-GATE.dy*29,GATE.y+GATE.dx*29],[GATE.x+GATE.dy*29,GATE.y-GATE.dx*29]],3,'#fff4cf');
}
function polyline(c,P,list,width,stroke){
  c.beginPath();let open=false;
  for(const l of list){
    const p=P(...l);
    if(p.depth<34){open=false;continue;}
    if(open)c.lineTo(p.x,p.y);else{c.moveTo(p.x,p.y);open=true;}
  }
  c.lineWidth=width;c.strokeStyle=stroke;c.stroke();
}
function shadowAt(c,P,x,y,rx,ry,strength){
  const p=P(x,y);
  if(p.depth<34)return;
  shadow(c,p.x+3*p.scale,p.y+3*p.scale,rx*p.scale,ry*p.scale,strength);
}
function sprite(c,p,fn){
  if(p.depth<34)return;
  c.save();c.translate(p.x,p.y);c.scale(p.scale,p.scale);fn();c.restore();
}
function shiba(c,P,pages,pose){
  const tile=pages.picture(pose.variant,pose.frame);
  if(!tile)return;
  sprite(c,P(pose.x,pose.y,pose.z),()=>{
    c.translate(pose.dx,-pose.bounce);
    c.rotate(pose.angle);
    c.drawImage(tile.image,(tile.cell%DOG_COLS)*DOG_TILE,Math.floor(tile.cell/DOG_COLS)*DOG_TILE,DOG_TILE,DOG_TILE,-pose.size/2,-pose.size,pose.size,pose.size);
  });
}
function stack(c,P,t,g,pages,reduced){
  const {lift,size,dog}=stackPose(t,g.time,reduced);
  shadowAt(c,P,t.x,t.y,40,17,.42);
  for(let i=0;i<t.pieces.length;i++){
    const p=P(t.x,t.y,lift+(i+.5)*DISC_HEIGHT*size);
    sprite(c,p,()=>{c.scale(.72,size);disc(c,t.pieces[i].color);});
  }
  shiba(c,P,pages,dog);
}
function fort(c,P,g,can,reduced){
  const {sideways,back,lifted,tilt,hit}=canReaction(g,reduced);
  const {width,height,shadowX,shadowY}=CAN_BASE;
  shadowAt(c,P,GOAL.x+sideways,GOAL.y+back,shadowX,shadowY,.48);
  sprite(c,P(GOAL.x+sideways,GOAL.y+back,lifted),()=>{
    c.rotate(-tilt);
    if(can.naturalWidth){
      c.filter=g.hp===0?'saturate(.64) brightness(.72)':hit>.24?'sepia(.3) saturate(1.4)':'none';
      c.drawImage(can,-width/2,-height,width,height);
      c.filter='none';
    }else{
      capsule(c,-45,-88,90,85,9,hit>.24?'#ef946e':'#d8ad70');
      oval(c,0,-86,45,14);c.fillStyle='#d9e4dd';c.fill();
      oval(c,0,-86,40,10);c.strokeStyle='#6b9089';c.lineWidth=1.8;c.stroke();
    }
  });
}
function itemAt(it,g){
  const a=clamp((g.time-it.t)/.4,0,1);
  return {x:it.fromX+(it.x-it.fromX)*a,y:it.fromY+(it.y-it.fromY)*a};
}
function item(c,P,it,g,loc){
  const a=clamp((g.time-it.t)/.4,0,1),bob=a<1?Math.sin(a*Math.PI)*24:Math.sin(g.time*5)*4+4;
  const def=ITEMS.find(x=>x.key===it.key);
  shadowAt(c,P,loc.x,loc.y,14,5,.32);
  const p=P(loc.x,loc.y,19+bob);
  sprite(c,p,()=>{
    if(it.expires-g.time<2)c.globalAlpha=.56+.41*Math.abs(Math.sin(g.time*9));
    diamond(c,0,1,19,'#273c30');diamond(c,0,-1,17,def.color);glyph(c,it.key,0,-1);
  });
}
function dropAt(d,g){
  const age=g.time-d.time,step=(1-Math.exp(-2.4*age))/2.4;
  return {x:d.x+d.vx*step,y:d.y+d.vy*step,z:Math.max(0,155*age-195*age*age),age};
}
function drop(c,P,d,loc){
  shadowAt(c,P,loc.x,loc.y,22,7,Math.max(0,.29*(1-loc.z/85)));
  const point=P(loc.x,loc.y,loc.z);
  sprite(c,point,()=>{c.globalAlpha=1-clamp((loc.age-1.18)*1.5,0,1);c.rotate(d.angle+loc.age*5.3);c.scale(.67,.67);disc(c,d.color);});
}
function athlete(c,P,g){
  const p=g.p,base=P(p.x,p.y),phase=g.mode==='lost'?0:g.time*15;
  const moving=Math.hypot(g.target.x-p.x,g.target.y-p.y)>3;
  const swing=moving?Math.sin(phase)*6:Math.sin(p.angle)*3;
  const hands=Math.sin(p.angle)*12,torso=Math.sin(p.angle+.28)*3;
  shadowAt(c,P,p.x,p.y,22,8,.48);
  sprite(c,base,()=>{
    c.lineCap='round';
    line(c,-8,-23,-10-swing,-3,7,'#b57453');line(c,8,-23,10+swing,-3,7,'#b57453');
    line(c,-8,-21,-10-swing,-11,9,'#223a3d');line(c,8,-21,10+swing,-11,9,'#223a3d');
    line(c,-13-swing,-2,-5-swing,-2,6,'#f7ead3');line(c,7+swing,-2,15+swing,-2,6,'#f7ead3');
    line(c,-8,-36,-12+hands,-45,8,'#bd805c');line(c,8,-36,13+hands,-45,8,'#bd805c');
    capsule(c,-15+torso,-47,30,24,8,'#eeb747');
    polygon(c,[[-13+torso,-37],[-2+torso,-41],[12+torso,-39],[11+torso,-29],[-11+torso,-31]],'#d96944');
    capsule(c,-11,-26,22,7,3,'#243c3d');capsule(c,-4,-51,8,7,2,'#c08058');
    disk(c,torso,-57,10,'#503a30');capsule(c,-9+torso,-58,18,7,3,'#f7e9c6');
    oval(c,torso,-61,9,6);c.fillStyle='#b75036';c.fill();
    line(c,-12+hands,-45,-3+hands,-45,6,'#d39968');line(c,13+hands,-45,4+hands,-45,6,'#d39968');
  });
}
function athleteOutline(c,p){
  sprite(c,p,()=>{
    c.strokeStyle='#fff2b6';c.fillStyle='#223a3d86';c.lineWidth=1.6;
    c.beginPath();c.moveTo(-12,-44);c.quadraticCurveTo(-18,-36,-14,-26);
    c.lineTo(-13,-8);c.lineTo(-17,-4);c.lineTo(-4,-4);c.lineTo(0,-22);
    c.lineTo(4,-4);c.lineTo(17,-4);c.lineTo(12,-8);c.lineTo(14,-26);
    c.quadraticCurveTo(18,-36,12,-44);c.closePath();c.fill();c.stroke();
    c.beginPath();c.arc(0,-57,10,0,TAU);c.fill();c.stroke();
  });
}
function hammers(c,P,g,depths){
  const p=g.p,profile=g.buff?ITEMS.find(x=>x.key===g.buff.key):null;
  const count=profile?.blades??1,col=profile?.color??'#f7e8ad',wide=profile?.width??0;
  const heft=12+wide*.65,z=DISC_HEIGHT*.5;
  c.save();c.setLineDash([4,6]);
  polyline(c,P,orbitRing.map(([x,y])=>[p.x+x,p.y+y]),1.3,'#e1f3b373');
  c.restore();
  for(let i=0;i<count;i++){
    const a=p.angle+i*TAU/count,dx=Math.cos(a),dy=Math.sin(a);
    const x=p.x+dx*ORBIT,y=p.y+dy*ORBIT,ball=P(x,y,z);
    shadowAt(c,P,x,y,heft,5,.45);
    const trail=profile?.key==='fast'?1.68:1.04;
    for(let j=0;j<9;j++){
      const h=a-trail+j*trail/9,k=h+trail/9+.012;
      const b=P(p.x+Math.cos(h)*ORBIT,p.y+Math.sin(h)*ORBIT,z);
      const e=P(p.x+Math.cos(k)*ORBIT,p.y+Math.sin(k)*ORBIT,z);
      c.save();c.lineCap='round';c.globalAlpha=.058+j*.058;
      line(c,b.x,b.y,e.x,e.y,(2.8+j*.82+wide*.12)*ball.scale,col);
      c.restore();
    }
    const arm=P(p.x+dx*12,p.y+dy*12,43);
    line(c,arm.x,arm.y,ball.x,ball.y,2.3,'#192f29c9');
    line(c,arm.x,arm.y,ball.x,ball.y,1,'#e4e8b8c7');
    depths.push({z:ball.depth,draw:()=>sprite(c,ball,()=>{
      const ink=c.createRadialGradient(-heft*.35,-heft*.45,.9,0,0,heft);
      ink.addColorStop(0,'#fffbd5');ink.addColorStop(.38,col);ink.addColorStop(1,'#39463b');
      disk(c,0,0,heft,ink);c.lineWidth=1;c.strokeStyle='#253f31';c.stroke();
      c.beginPath();c.arc(0,0,heft*.76,3.51,4.7);c.lineWidth=1.15;c.strokeStyle='#fff8d5be';c.stroke();
    })});
  }
}
function dust(c,P,g,effects,reduced){
  if(reduced)return;
  for(const fx of effects){
    const age=g.time-fx.t,alpha=1-clamp(age/.48,0,1);
    c.save();c.globalAlpha=alpha;
    for(const [i,p] of fx.particles.entries()){
      const at=P(fx.x+p.vx*age,fx.y+p.vy*age,17+age*62);
      c.fillStyle=i%3?fx.color:'#fff5b8';c.fillRect(at.x,at.y,2+p.size*1.25,2+p.size*.85);
    }
    c.restore();
  }
}
export function render(c,camera,g,asset,can,effects,reduced,w,h){
  const P=(x,y,z=0)=>project(camera,x,y,z);
  const p=g.p,depths=[];
  ground(c,P,w,h);
  fort(c,P,g,can,reduced);
  for(const t of g.towers)depths.push({z:P(t.x,t.y).depth,draw:()=>stack(c,P,t,g,asset,reduced)});
  for(const d of g.dogs){
    const pose=jumpPose(d,g.time,reduced);
    depths.push({z:P(pose.x,pose.y).depth,draw:()=>shiba(c,P,asset,pose)});
  }
  if(g.thief){const pose=stealPose(g,reduced);depths.push({z:P(pose.x,pose.y).depth,draw:()=>shiba(c,P,asset,pose)});}
  for(const it of g.items){
    const loc=itemAt(it,g);depths.push({z:P(loc.x,loc.y).depth,draw:()=>item(c,P,it,g,loc)});
  }
  for(const d of g.drops){
    const loc=dropAt(d,g);depths.push({z:P(loc.x,loc.y).depth,draw:()=>drop(c,P,d,loc)});
  }
  hammers(c,P,g,depths);
  const athleteFoot=P(p.x,p.y);
  depths.push({z:athleteFoot.depth-.05,draw:()=>athlete(c,P,g)});
  depths.sort((a,b)=>b.z-a.z).forEach(o=>o.draw());
  if(g.towers.some(t=>{
    const foot=P(t.x,t.y);
    return athleteFoot.depth>foot.depth&&Math.abs(foot.x-athleteFoot.x)<foot.scale*31;
  }))athleteOutline(c,athleteFoot);
  dust(c,P,g,effects,reduced);
}
