import {DOG_COLS,DOG_ROWS,DOG_TILE,DOG_SLOTS,dogPage,dogCell,dogFile} from './dog-roster.mjs';

// One page at startup; the remainder follow actual towers and the next spawn.
export function createDogPages(redraw,makeImage=()=>new Image(),now=()=>performance.now()){
 const slots=Array.from({length:DOG_SLOTS},(_,slot)=>({slot,page:-1,image:null,ready:null,attempt:0,next:0,used:0,started:0}));
 const byPage=page=>slots.find(o=>o.page===page);
 const erase=rec=>{
   const old=rec.image;
   if(old){old.onload=old.onerror=null;old.src='';}
   Object.assign(rec,{page:-1,image:null,ready:null,attempt:0,next:0,used:0,started:0});
 };
 const boot=0;
 function request(rec){
   const image=rec.image=makeImage(),page=rec.page;rec.started=now();
   image.onload=()=>{
      if(rec.image!==image)return;
      if(image.naturalWidth!==DOG_TILE*DOG_COLS||image.naturalHeight!==DOG_TILE*DOG_ROWS){
        image.onerror();return;
      }
      rec.ready=image;redraw();
    };
   image.onerror=()=>{
      if(rec.image!==image)return;
      rec.image=null;
      rec.next=now()+Math.min(8000,800*2**Math.min(rec.attempt-1,4));redraw();
    };
   const n=rec.attempt++;
   image.src=dogFile(page)+(n?'?reload='+n:'');
 }
 function sync(visible,next=[]){
   const stamp=now(),want=[boot];
   for(const id of [...visible,...next]){
     const page=dogPage(id);
     if(want.length>=DOG_SLOTS)break;
     if(!want.includes(page))want.push(page);
   }
   for(const rec of slots){
     if(!rec.image||rec.ready)continue;
     if(!want.includes(rec.page))erase(rec);
     else if(stamp-rec.started>16000){
       const slow=rec.image;slow.onerror();slow.onload=slow.onerror=null;slow.src='';
     }
   }
   let loading=slots.filter(o=>o.image&&!o.ready).length;
   for(const page of want){
     let rec=byPage(page);
     if(!rec){
       rec=slots.find(o=>o.page<0)??slots.filter(o=>!want.includes(o.page)).sort((a,b)=>a.used-b.used)[0];
       if(!rec)continue;
       if(rec.image&&!rec.ready)loading--;
       erase(rec);rec.page=page;
     }
     rec.used=stamp;
     if(!rec.image&&rec.next<=stamp&&loading<2){request(rec);loading++;}
   }
 }
 const picture=(id,frame)=>{
   const rec=byPage(dogPage(id));
   return rec?.ready?{slot:rec.slot,cell:dogCell(id,frame),image:rec.ready}:null;
 };
 const resident=()=>slots.filter(o=>o.ready).map(({slot,ready:image})=>({slot,image}));
 sync([]);
 return {sync,picture,resident};
}

