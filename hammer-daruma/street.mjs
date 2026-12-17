import {GATE,ROUTE,ROUTE_LENGTH,TRACK_WIDTH,routeAt} from './route.mjs';
import {EAST,NORTH,UP} from './webgl.mjs';

const TAU=2*Math.PI, origin=[320,350,0],radius=1100;
export const blocks=[
 [-309,-208,126,246,'#ffcbbb'],[-58,-176,90,290,'#bbe1d6'],
 [151,-267,103,325,'#ffe5bd'],[347,-214,78,225,'#f4bcac'],
 [550,-216,110,284,'#d0d6ed'],[788,-172,115,306,'#fae1ae'],
 [984,-264,96,351,'#c3dddc']
];
function sheet(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;
 return el.getContext('2d',{alpha:false});
}
function noise(){
 let state=17;
 return ()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
}
function stripe(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function circle(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();}
export function makeAsphalt(){
 const c=sheet(1536,1536),rand=noise(),k=768/radius;
 c.translate(768,768);c.scale(k,k);c.translate(-origin[0],-origin[1]);
 stripe(c,-900,-920,2400,2500,'#9aa4aa');
 stripe(c,-460,-196,1450,68,'#f1e5cf');
 stripe(c,-460,-132,1450,5,'#fff8e6');
 stripe(c,-460,-126,1450,6,'#798683');
 for(let x=-460;x<1000;x+=31)stripe(c,x,-195,1.4,63,'#dbd1be');
 for(let i=0;i<9;i++)stripe(c,110+i*36,-111,17,54,'#fcfaf0');
 stripe(c,112,-55,306,3,'#e5ddd4');
 for(let i=0;i<12800;i++){
   const x=rand()*1750-490,y=rand()*1510-560,s=rand()*2.1;
   stripe(c,x,y,.6+s,.6+s,rand()>.46?'#d2d8cf64':'#78868c55');
 }
 const sun=c.createRadialGradient(308,282,40,308,282,450);
 sun.addColorStop(0,'#ffe9ba4c');sun.addColorStop(1,'#ffe9ba00');
 c.fillStyle=sun;c.fillRect(-250,-210,1100,1100);
 c.lineJoin='round';c.lineCap='round';c.beginPath();
 ROUTE.forEach(({x,y},i)=>i?c.lineTo(x,y):c.moveTo(x,y));
 c.strokeStyle='#7e9392';c.lineWidth=TRACK_WIDTH+8;c.stroke();
 c.strokeStyle='#f9f4df';c.lineWidth=TRACK_WIDTH+3;c.stroke();
 c.strokeStyle='#91aaa6';c.lineWidth=TRACK_WIDTH-3;c.stroke();
 c.strokeStyle='#a7bab0';c.lineWidth=TRACK_WIDTH-9;c.stroke();
 for(let s=35;s<ROUTE_LENGTH-26;s+=67){
   const p=routeAt(s);c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.dy,p.dx));
   c.beginPath();c.moveTo(-5,-8);c.lineTo(5,0);c.lineTo(-5,8);
   c.strokeStyle='#fef9e5ea';c.lineWidth=3.2;c.stroke();c.restore();
 }
 c.save();c.translate(GATE.x,GATE.y);c.rotate(Math.atan2(GATE.dy,GATE.dx));
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
   c.fillStyle=(i+j)%2?'#fff8dd':'#688781';
   c.fillRect(j*5-5,i*7.2-28.8,5,7.25);
 }
 c.restore();
 circle(c,305,489,29,'#8b999e');circle(c,305,489,26,'#a1afb4');circle(c,305,489,23,'#889ba0');
 for(let y=-12;y<=12;y+=6)for(let x=-12;x<=12;x+=6)circle(c,305+x,489+y,1.25,'#5d747c');
 return c.canvas;
}
export function makeSky(){
 const c=sheet(768,768),g=c.createLinearGradient(0,0,0,620),rand=noise();
 g.addColorStop(0,'#67b7e3');g.addColorStop(.51,'#9fd6f0');g.addColorStop(1,'#eff4e8');
 c.fillStyle=g;c.fillRect(0,0,768,768);
 for(const [x,y,r] of [[112,97,26],[614,81,49],[468,182,30],[742,222,43]]){
   c.save();c.translate(x,y);c.scale(r,r*.44);
   for(let i=0;i<9;i++)circle(c,rand()*3.4-1.7,-rand()*.6,.33+rand()*.8,'#fffcf2');
   c.restore();
 }
 return c.canvas;
}
export function makeFacade(){
 const c=sheet(512,512),rand=noise();
 stripe(c,0,0,512,512,'#faf4eb');
 for(let y=18;y<481;y+=64){
   stripe(c,0,y,512,2,'#d5d2ca');stripe(c,0,y+2,512,1,'#f8f5ec');
   for(let x=(y%128===18?0:64);x<512;x+=128)stripe(c,x,y,1.4,64,'#edebe4');
 }
 for(let i=0;i<480;i++){
   const x=rand()*512,y=rand()*512;
   stripe(c,x,y,rand()*5,1,i%2?'#88a4a011':'#fffaf933');
 }
 stripe(c,0,0,512,14,'#cbcecd');stripe(c,0,492,512,20,'#d4c9bb');
 return c.canvas;
}
export function street(d){
 const {place,rod}=d;
 place('plane',origin,[radius,0,0],[0,radius,0],UP,'#ffffff',1);
 const front=(x,y,z,w,h,col,m=0)=>place('plane',[x,y,z],[w,0,0],[0,0,-h],NORTH,col,m);
 const side=(x,y,z,dep,h,col)=>place('plane',[x,y,z],[0,dep,0],[0,0,-h],EAST,col,9);
 const flat=(x,y,z,w,h,col)=>place('plane',[x,y,z],[w,0,0],[0,h,0],UP,col);
 const rail=(a,b,r,col)=>rod(a,b,r,col);
 for(const [x,y,hw,h,col] of blocks){
   front(x,y,h/2,hw,h/2,col,9);
   side(x+hw,y-36,h/2,36,h/2,'#8a9caf');
   side(x-hw,y-38,h/2,38,h/2,'#b3a6af');
   flat(x,y-43,h,hw+7,44,'#8197a5');
   front(x,y+1,h-3,hw+5,3.8,'#bcbdba');
   front(x,y+3,9,hw,8,'#c1c4b9');
   const win=(xx,z,bright)=>{
     front(xx,y+4,z,22,25,'#f7f2de',6);
     front(xx,y+5,z,17,19,bright?'#7ca5b6':'#94b1bf',6);
     front(xx,y+6,z,1.5,19,'#e9f4ec',6);
     front(xx,y+6,z,17,1.7,'#e9f4ec',6);
     front(xx,y+7,z-24,25,3,'#e9ebdf',6);
   };
   win(x-hw*.48,h*.72,true);win(x+hw*.38,h*.72,x>185);
   if(h>285){win(x+hw*.44,h*.43,false);win(x-hw*.47,h*.41,true);}
   const shop=x-hw*.1,accent=x<110?'#439295':x<410?'#d17560':'#6888b0';
   front(shop,y+4,44,44,43,'#f7f0d8',6);
   front(shop,y+5,42,37,35,'#779caa',6);
   front(shop-8,y+6,45,1.4,31,'#e2efeb',6);
   front(shop+15,y+8,31,2.3,2.3,'#fbe0a7',6);
   place('plane',[shop,y+17,85],[47,0,0],[0,15,-7],UP,accent);
   const stripe=['#fff1de',accent];
   for(let i=0;i<7;i++)front(shop+(i-3)*13.4,y+32,76,6.75,4.4,stripe[i%2],6);
   flat(x-43,y+14,h*.54,26,12,'#dee2e0');
   front(x-43,y+25,h*.54+7,28,6,'#b4bcc7',6);
 }
 for(const [x,y,z] of [[-108,-54,79],[640,-41,82],[-37,357,62],[690,374,66],[412,-129,57]]){
   place('plane',[x+18,y+10,.65],[49,0,0],[0,27,0],UP,'#576d6f',2,.31);
   place('disc',[x,y,11],[26,0,0],[0,23,0],[0,0,10],'#ebd5b7');
   place('disc',[x,y,21],[29,0,0],[0,25,0],[0,0,2],'#fcdfb9');
   place('disc',[x,y,24],[23,0,0],[0,21,0],[0,0,1.7],'#676d5f');
   rail([x,y,22],[x+3,y,z],4.4,'#8c7762');
   for(const [a,b,c,r,col] of [[-10,2,15,24,'#5d9876'],[10,4,20,21,'#6eab78'],[0,-7,28,20,'#95be83']]){
     place('round',[x+a,y+b,z+c],[r,0,0],[0,r,0],[0,0,r],col);
   }
 }
 for(const [x,y] of [[-27,-68],[625,-64]]){
   rail([x,y,0],[x,y,174],3.8,'#849a9e');
   rail([x,y,173],[x+15,y,182],3,'#849a9e');
   front(x+19,y,180,10,3,'#fff7df',6);
 }
}
