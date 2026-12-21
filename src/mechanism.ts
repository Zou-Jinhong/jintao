// Each press advances one mark and drives only the immediate neighbours back.
export function turn(dials:number[],which:number){
 return dials.map((v,i)=>v+(i===which?1:Math.abs(which-i)===1?-1:0))
}
export const aligned=(v:number)=>v%6===0
export const plans=[[0,0,1],[5,3,5]]
export function solution(dials:number[]){
 let best:number[]|undefined
 for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++){
   if(!aligned(dials[0]+a-b)||!aligned(dials[1]-a+b-c)||!aligned(dials[2]-b+c))continue
   if(!best||best.length>a+b+c)best=[...Array(a).fill(0),...Array(b).fill(1),...Array(c).fill(2)]
 }
 return best!
}
