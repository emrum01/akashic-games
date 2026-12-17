import {canReaction} from './can-base.mjs';
import {GOAL,DISC_HEIGHT} from './engine.mjs';
const clamp=n=>Math.min(1,Math.max(0,n));
// Each row has two poses. The pauses and snaps vary by character, not per hit.
const loops=[
  [[0,0,0,0],[0,0,0,0],[0,-.035,1,-1],[1,.08,1,3],[1,.08,1,3],[1,.135,3,5],
    [1,.04,0,1],[0,0,0,0],[0,0,0,0],[0,-.10,2,-4],[0,-.065,1,-2],[0,0,0,0]],
  [[0,0,0,0],[0,.015,0,0],[0,.035,1,1],[0,.055,1,0],[1,-.045,2,-1],[1,.04,4,1],
    [1,-.04,1,-1],[1,.035,2,1],[0,.02,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],
  [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,-.08,0,-2],[1,.083,5,4],[1,.043,3,2],
    [1,.043,1,0],[0,-.065,0,-2],[1,.045,4,3],[1,0,1,0],[0,0,0,0],[0,0,0,0]]
];
const motion=[
  [[0,0,0],[.03,0,0],[-.08,2,-3],[.09,4,3],[-.04,1,-1],[0,0,0]],
  [[0,0,0],[.09,1,1],[.15,0,0],[.13,0,0],[.06,0,0],[0,0,0]],
  [[0,0,0],[0,2,0],[0,7,0],[.03,5,0],[-.023,2,0],[0,0,0]],
  [[0,0,0],[-.10,0,-2],[-.13,0,-3],[-.04,0,-1],[.04,1,2],[0,0,0]],
  [[0,0,0],[.027,0,2],[-.046,0,-2],[.042,1,2],[-.031,0,-1],[0,0,0]],
  [[0,0,0],[0,0,0],[.048,4,3],[.10,7,4],[-.06,2,-1],[0,0,0]],
  [[0,0,0],[.024,0,0],[.046,1,0],[.028,2,1],[.005,1,0],[0,0,0]]
];
function pose(t,time,reduced){
  const variant=t.dog,beat=reduced?0:(Math.floor(time*8)+t.id*7)%12;
  if(variant<3){
    const [frame,angle,bounce,dx]=loops[variant][beat];
    return {frame,variant,angle,bounce,dx};
  }
  const [angle,bounce,dx]=(beat>5?motion[variant%motion.length][beat-6]:motion[0][0]);
  return {frame:0,variant,angle,bounce,dx};
}
export function stackPose(t,time,reduced){
  const lift=reduced?0:DISC_HEIGHT*(1-clamp((time-t.impactAt)/.096))**2;
  const size=t.born&&!reduced?Math.max(.01,1-(1-clamp((time-t.born)/.23))**3):1;
  const z=lift+t.pieces.length*DISC_HEIGHT*size;
  return {lift,size,dog:{...pose(t,time,reduced),x:t.x,y:t.y,z,size:87*size}};
}
export function jumpPose(d,time,reduced){
  const u=clamp((time-d.t)/d.duration);
  const curve=Math.sin(Math.PI*u);
  const leap=d.missed?110:76;
  const endX=d.missed?GOAL.x+d.side*26:d.x+d.side*240;
  const endY=d.missed?GOAL.y+29:d.y-72;
  return {...pose(d,time,reduced),
    x:d.x+(endX-d.x)*u,y:d.y+(endY-d.y)*u,
    z:d.z*(1-u)+(d.missed?46:24)*u+(reduced?0:leap*curve),
    size:87*(d.missed?1+.22*curve:1-.93*u**3),
    angle:reduced?0:d.side*.2*curve};
}

export function stealPose(g,reduced){
  const thief=g.thief,offset=canReaction(g,reduced),side=thief.side;
  return {...pose(thief,g.time,reduced),
    x:GOAL.x+offset.sideways+side*59,y:GOAL.y+offset.back+28,z:0,size:94};
}
