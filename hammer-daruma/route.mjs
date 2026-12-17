export const FORT={x:320,y:166,scale:.72,hp:3};
export const TRACK_WIDTH=62;
const ENTRY_ANGLE=-1.15,GOAL_ANGLE=Math.PI*2.5, STOPS=360;
const initialRadius=282,innerRadius=82,aspect=.92;

function spiral(u){
  const a=ENTRY_ANGLE+(GOAL_ANGLE-ENTRY_ANGLE)*u;
  const radius=initialRadius+(innerRadius-initialRadius)*u;
  return {x:FORT.x+Math.cos(a)*radius,y:FORT.y+Math.sin(a)*radius*aspect};
}
let total=0, last=spiral(0);
const curve=[Object.freeze({...last,s:0})];
for(let j=1;j<=STOPS;j++){
  const p=spiral(j/STOPS);
  total+=Math.hypot(p.x-last.x,p.y-last.y);
  curve.push(Object.freeze({...p,s:total}));last=p;
}
export const ROUTE_LENGTH=total;
export const ROUTE=Object.freeze(curve);
export function routeAt(distance){
  const s=Math.min(ROUTE_LENGTH,Math.max(0,distance));
  let lo=0,hi=curve.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(curve[m].s<s)lo=m;else hi=m;}
  const a=curve[lo],b=curve[hi], span=b.s-a.s, t=(s-a.s)/span;
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,dx:(b.x-a.x)/span,dy:(b.y-a.y)/span};
}
export const GATE=Object.freeze(routeAt(ROUTE_LENGTH));

export function edge(distance,offset){
  const p=routeAt(distance);
  return [p.x-p.dy*offset,p.y+p.dx*offset];
}

