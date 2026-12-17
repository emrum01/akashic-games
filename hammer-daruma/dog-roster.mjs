export const DOG_COUNT=100,DOG_TILE=160,DOG_COLS=4,DOG_ROWS=3;
export const DOG_CELLS=DOG_COLS*DOG_ROWS, DOG_SLOTS=4, DOG_PAGE_COUNT=9;
const first=[3,9,21,33,45,57,69,81,93];
export const dogPage=id=>id<9?0:1+Math.floor((id-9)/DOG_CELLS);
export const dogCell=(id,frame)=>id<3?2*id+frame:id<9?id+3:(id-9)%DOG_CELLS;
export const dogFile=index=>'./dogs-'+String(index).padStart(2,'0')+'.webp';
export function dogFor(tower,play=0){
 const turn=(tower-1)%DOG_COUNT;
 if(turn<3)return turn;
 const group=(play+Math.floor((tower-1)/DOG_COUNT))%DOG_PAGE_COUNT;
 // Keep the three light starters. Each new match continues from another page.
 return 3+(first[group]-3+turn-3)%97;
}

