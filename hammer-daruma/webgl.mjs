// WebGL 2, Z-up. Match camera.mjs exactly instead of deriving a second aiming direction.
import { lens,project,VIEW } from './camera.mjs';
import {DOG_COLS,DOG_ROWS,DOG_TILE,DOG_CELLS,DOG_SLOTS} from './dog-roster.mjs';
const TAU = Math.PI * 2;
export const UP=[0,0,1], EAST=[1,0,0], NORTH=[0,1,0];
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
export const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const unit=a=>mul(a,1/(Math.hypot(...a)||1));
export const direction=a=>[Math.cos(a),Math.sin(a),0];
const colors=new Map();
export function rgb(color){
  if(typeof color!=='string')return color;
  if(!colors.has(color))colors.set(color,[1,3,5].map(i=>parseInt(color.substring(i,i+2),16)/255));
  return colors.get(color);
}

const vertex=`#version 300 es
layout(location=0) in vec3 pt;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 axisX;
layout(location=3) in vec3 axisY;
layout(location=4) in vec3 axisZ;
layout(location=5) in vec3 center;
layout(location=6) in vec4 color;
layout(location=7) in float kind;
uniform vec3 camera;
uniform vec4 lens;
uniform vec4 axes;
out vec3 local;
out vec3 normal;
out vec3 view;
out vec4 tint;
out float dist;
flat out int material;
void main(){
  vec3 p=center+mat3(axisX,axisY,axisZ)*pt;
  vec2 f=axes.xy, r=vec2(-f.y,f.x);
  vec3 d=p-vec3(camera.x*r+camera.y*f,camera.z);
  float u=dot(d.xy,r), v=dot(d.xy,f);
  float z=axes.z*v-axes.w*d.z;
  float y=axes.w*v+axes.z*d.z;
  dist=z;
  gl_Position=vec4(lens.x*u,lens.y*y-lens.z*z,1.003*z-12.018,z);
  normal=mat3(axisX/dot(axisX,axisX),axisY/dot(axisY,axisY),axisZ/dot(axisZ,axisZ))*norm;
  local=pt; view=-d; material=int(kind); tint=color;
  if(material==8)gl_Position=vec4(pt.xy,.99999,1.);
}`;

const fragment=`#version 300 es
precision highp float;
in vec3 local;
in vec3 normal;
in vec3 view;
in vec4 tint;
in float dist;
flat in int material;
uniform mediump sampler2DArray shibaAtlas;
uniform sampler2D turf;
uniform sampler2D backdrop;
uniform sampler2D stand;
uniform sampler2D baseCan;
uniform vec4 player;
out vec4 result;
void main(){
  if(material==8){result=texture(backdrop,vec2(local.x*.5+.5,.5-local.y*.5));return;}
  vec3 base=tint.rgb;
  float alpha=tint.a;
  vec3 n=normalize(normal);
  vec3 eye=normalize(view);
  // When circling behind the stack, open a small stippled window onto the runner.
  bool shiba=material>=10&&material<10+${DOG_SLOTS*DOG_CELLS};
  if((shiba||material==4)&&dist<player.w){
    vec2 delta=(gl_FragCoord.xy-player.xy)/(player.z*vec2(33.,54.));
    float fade=1.-smoothstep(.58,1.,dot(delta,delta));
    float grid=fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)));
    if(grid<.71*fade)discard;
  }
  if(material==1){
    base=texture(turf,local.xy*.5+.5).rgb;
  }else if(material==9){
    base=texture(stand,local.xy*.5+.5).rgb*tint.rgb;
  }else if(material==2){
    float edge=dot(local.xy,local.xy);
    alpha*=1.-smoothstep(.16,1.,edge);
  }else if(material==3){
    vec4 photo=texture(baseCan,vec2(.5+local.x*.5,.5-local.y*.5));
    if(photo.a<.34)discard;
    base=photo.rgb*tint.rgb;
  }else if(shiba){
    int layer=(material-10)/${DOG_CELLS};
    int frame=(material-10)%${DOG_CELLS};
    vec2 localUV=vec2(.5+local.x*.5,.5-local.y*.5);
    vec2 cell=vec2(float(frame%${DOG_COLS}),float(frame/${DOG_COLS}));
    vec2 uv=(cell+mix(vec2(.004),vec2(.996),localUV))/vec2(float(${DOG_COLS}),float(${DOG_ROWS}));
    vec4 photo=texture(shibaAtlas,vec3(uv,float(layer)));
    if(photo.a<.37)discard;
    base=photo.rgb;
  }else if(material==4){
    // Turned, lacquered wood: hairline and grain run around the circumference.
    float v=local.z+.039*sin(4.*local.y+local.z*3.0)+.01*cos(8.*local.x);
    float band=1.-smoothstep(.015,.032,abs(abs(local.z)-.65));
    base+=vec3(.13,.10,.07)*band+.015*sin(v*31.)+.009*sin(v*40.);
    base*=.78+.22*smoothstep(-1.,-.68,local.z);
  }else if(material==7){
    float d=length(local.xy);
    alpha*=smoothstep(.87,.94,d)*(1.-smoothstep(.97,1.,d));
  }
  if(material==0||material==4||material==5){
    vec3 sun=normalize(vec3(-.76,-.31,.89));
    vec3 halfway=normalize(sun+eye);
    float lit=clamp(dot(n,sun)*.65+.47,0.,1.);
    float spec=pow(max(0.,dot(halfway,n)),material==5?22.:43.);
    float edge=pow(1.-clamp(dot(eye,n),0.,1.),3.);
    vec3 shade=vec3(.58,.63,.75)+lit*vec3(.50,.45,.31)+.055*n.z;
    if(material==5){
      vec3 reflected=reflect(-eye,n);
      base=mix(base*vec3(.25,.31,.48),base*1.2+vec3(.1),smoothstep(.05,.28,reflected.z));
      base+=.35*pow(max(0.,1.-abs(reflected.z-.55)),12.);
    }
    base=base*shade+spec*(material==5?.5:(material==0?.09:.24))+edge*.10;
  }
  if(material!=6)base=mix(base,vec3(.75,.91,.95),.56*smoothstep(660.,2200.,dist));
  result=vec4(base,alpha);
}`;

function lathe(profile,sides){
  const data=[],indices=[];
  for(let j=0;j<profile.length;j++){
    const [radius,z,rn,zn]=profile[j];
    for(let i=0;i<sides;i++){
      const a=TAU*i/sides,c=Math.cos(a),s=Math.sin(a);
      data.push(radius*c,radius*s,z,rn*c,rn*s,zn);
      if(!j)continue;
      const p=(j-1)*sides+i,q=(j-1)*sides+(i+1)%sides;
      indices.push(p,q,p+sides,p+sides,q,q+sides);
    }
  }
  return {data,indices};
}
function sphere(rings,segs){
  return lathe(Array.from({length:rings+1},(_,i)=>{
    const a=i*Math.PI/rings-Math.PI/2,c=Math.cos(a),s=Math.sin(a);
    return [c,s,c,s];
  }),segs);
}
function meshes(){
  const edge=[[0,-1,0,-1],[.92,-1,0,-1],[.979,-.955,.62,-.79],[1,-.82,1,-.04],
    [1,.81,1,.04],[.98,.945,.62,.79],[.923,1,0,1],[0,1,0,1]];
  return {
    plane:{data:[-1,-1,0,0,0,1,1,-1,0,0,0,1,1,1,0,0,0,1,-1,1,0,0,0,1],indices:[0,1,2,0,2,3]},
    ball:sphere(10,16),round:sphere(6,9),disc:lathe(edge,40),
    body:lathe([[0,-1,0,-1],[.65,-1,0,-1],[.82,-.9,.75,-.66],[.96,-.7,.95,-.3],
      [.998,-.47,1,-.1],[1,-.18,1,.01],[.96,.16,.98,.19],[.89,.47,.93,.34],[.8,.69,.83,.56],
      [.65,.86,.58,.81],[.48,.95,.32,.95],[.26,.995,.12,1],[0,1,0,1]],40),
    rod:lathe([[0,-1,0,-1],[1,-1,1,0],[1,1,1,0],[0,1,0,1]],10),
    coin:lathe(edge,8),cone:lathe([[0,-1,0,-1],[1,-1,.89,.45],[.012,1,.89,.45]],20),spark:lathe([[.02,-1,1,-.2],[1,0,1,0],[.02,1,1,.2]],4)
  };
}

function compile(gl,type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  return shader;
}
function makeProgram(gl){
  const program=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=compile(gl,type,src);gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  return program;
}

const STRIDE=17;
function batch(gl,geo){
  const vao=gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geo.data),gl.STATIC_DRAW);
  const index=gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(geo.indices),gl.STATIC_DRAW);
  for(let loc=0;loc<2;loc++){
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,loc*12);
  }
  const instances=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,instances);
  let offset=0;
  [3,3,3,3,4,1].forEach((n,i)=>{
    gl.enableVertexAttribArray(i+2);
    gl.vertexAttribPointer(i+2,n,gl.FLOAT,false,STRIDE*4,offset);
    gl.vertexAttribDivisor(i+2,1);offset+=n*4;
  });
  let attributes=new Float32Array(STRIDE*64);
  let count=0;
  return {
    push(p,x,y,z,c,alpha,material){
      if((count+1)*STRIDE>attributes.length){
        const larger=new Float32Array(attributes.length*2);larger.set(attributes);attributes=larger;
      }
      const i=count++*STRIDE;
      attributes.set(x,i);attributes.set(y,i+3);attributes.set(z,i+6);
      attributes.set(p,i+9);attributes.set(rgb(c),i+12);
      attributes[i+15]=alpha;attributes[i+16]=material;
    },
    draw(){
      if(count===0)return;
      gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,instances);
      gl.bufferData(gl.ARRAY_BUFFER,attributes,gl.DYNAMIC_DRAW,0,count*STRIDE);
      gl.drawElementsInstanced(gl.TRIANGLES,geo.indices.length,gl.UNSIGNED_SHORT,0,count);
      count=0;
    }
  };
}

export function device(gl,fieldImage,skyImage,seatImage){
  const program=makeProgram(gl),uniform=s=>gl.getUniformLocation(program,s);
  const axes=uniform('axes'),cameraPos=uniform('camera'),viewport=uniform('lens'),runner=uniform('player');
  const {forward,pitch,focal,center}=lens;
  gl.uniform4f(axes,forward.x,forward.y,Math.cos(pitch),Math.sin(pitch));
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  function texture(id,name){
    const t=gl.createTexture();
    gl.uniform1i(uniform(name),id);
    return img=>{
      gl.activeTexture(gl.TEXTURE0+id);gl.bindTexture(gl.TEXTURE_2D,t);
      if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([227,41,22,255]));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
    };
  }
  const dogTexture=gl.createTexture(),w=DOG_COLS*DOG_TILE,h=DOG_ROWS*DOG_TILE;
  gl.uniform1i(uniform('shibaAtlas'),0);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,dogTexture);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,w,h,DOG_SLOTS);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const images=Array(DOG_SLOTS).fill(null);
  function syncDogPages(pages){
    for(let slot=0;slot<DOG_SLOTS;slot++){
      const next=pages.find(p=>p.slot===slot)?.image??null;
      if(images[slot]===next)continue;
      images[slot]=next;
      if(next){
        gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,dogTexture);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,slot,w,h,1,gl.RGBA,gl.UNSIGNED_BYTE,next);
      }
    }
  }
  const setBaseCan=texture(4,'baseCan');setBaseCan();
  texture(1,'turf')(fieldImage);texture(2,'backdrop')(skyImage);texture(3,'stand')(seatImage);
  const shapes=meshes();
  const opaque={},transparent={};
  for(const [key,shape] of Object.entries(shapes)){
    opaque[key]=batch(gl,shape);transparent[key]=batch(gl,shape);
  }
  const solid=Object.values(opaque),alpha=Object.values(transparent);
  const place=(name,p,x,y,z,c,material=0,a=1)=>{
    if(a<=.005)return;
    const list=a<1||material===2||material===7?transparent:opaque;
    list[name].push(p,x,y,z,c,a,material);
  };
  function rod(start,end,width,color,mat=0,opacity=1,shape='rod'){
    const half=mul(add(end,mul(start,-1)),.5);
    if(Math.hypot(...half)<.001||width<.001)return;
    const i=unit(cross(half,Math.abs(half[1])+.001<Math.abs(half[2])?NORTH:UP));
    const j=unit(cross(half,i));
    place(shape,add(start,half),mul(i,width),mul(j,width),half,color,mat,opacity);
  }
  function draw(camera,w,h,zoom,p){
    const body=project(camera,p.x,p.y,43);
    const k=gl.drawingBufferWidth*zoom/w;
    gl.uniform4f(runner,gl.drawingBufferWidth*.5+(body.x-VIEW.width/2)*k,
      gl.drawingBufferHeight*.5-(body.y-VIEW.height/2)*k,body.scale*k,body.depth-20);
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(cameraPos,camera.right,camera.forward,camera.height);
    gl.uniform4f(viewport,2*focal*zoom/w,2*focal*zoom/h,2*(center-VIEW.height/2)*zoom/h,0);
    place('plane',[0,0,0],EAST,NORTH,UP,'#ffffff',8);
    for(const list of solid)list.draw();
    gl.depthMask(false);gl.enable(gl.BLEND);
    for(const list of alpha)list.draw();
    gl.disable(gl.BLEND);gl.depthMask(true);
    gl.bindVertexArray(null);
  }
  return {place,rod,draw,syncDogPages,setBaseCan};
}
