// The photograph sits just above the ground; the goal/collision stays in engine.mjs.
export const CAN_BASE={width:145,height:181,hudClearance:171,shadowX:73,shadowY:45};
export function canReaction(game,reduced){
 const age=game.time-game.hurtAt,bump=Math.max(0,1-age/.48),lost=game.hp===0;
 const t=lost?Math.min(1,Math.max(0,(game.time-game.lostAt-.09)/.43)):0;
 const stolen=t*t,side=game.thief?.side??1;
 return {
   sideways:reduced?0:Math.sin(age*52)*7*bump+102*stolen*side,
   back:reduced?0:-39*stolen,
   lifted:reduced?0:12*stolen,
   tilt:reduced?0:Math.sin(age*43)*.085*bump+.21*stolen*side,
   ink:lost?'#a6a09e':bump>.24?'#ffd4c6':'#ffffff',
   hit:bump
 };
}

