import {clamp} from './physics.ts'
export function binding(code:string,key:string){
 if(/^Key[WASDER]$/.test(code))return code.slice(3).toLowerCase()
 if(code==='Space')return ' '
 if(code.startsWith('Shift'))return 'Shift'
 return key.length===1?key.toLowerCase():key
}
export const strideLength=2.08
// Return the longitudinal offset in world units. During stance the offset
// cancels root displacement. The foot comes forward only while off the ground.
export function footAt(cycle:number,side:number){
 const p=(cycle+(side<0?.5:0))%1
 const span=.4
 if(p>=.3&&p<=.7)return {offset:(.5-p)*strideLength,lift:0}
 const q=(p<.3?p+.3:p-.7)/(1-span)
 const arc=Math.sin(q*Math.PI)
 return {offset:-Math.cos(q*Math.PI)*span*.5*strideLength,lift:arc*arc}
}
export class Gait{
 face=3
 distance=0
 moving=false
 reset(){this.distance=0;this.face=3;this.moving=false}
 get cycle(){return this.distance/strideLength%1}
 get frame(){return this.moving?1+Math.floor(this.cycle*8):0}
 step(pos:{x:number,z:number},dx:number,dz:number,dt:number,clear:(x:number,z:number)=>boolean,rate=4.5){
   const mag=Math.hypot(dx,dz)
   if(mag<.13){this.moving=false;return}
   const d=clamp(dt,0,.16)*rate/Math.max(1,mag)
   const x=pos.x,z=pos.z,n=Math.ceil(d*mag/.05)||1
   for(let i=0;i<n;i++){
     if(clear(pos.x+dx*d/n,pos.z))pos.x+=dx*d/n
     if(clear(pos.x,pos.z+dz*d/n))pos.z+=dz*d/n
   }
   const a=pos.x-x,b=pos.z-z,l=Math.hypot(a,b)
   this.moving=l>.00001
   this.distance+=l
   if(this.moving){
     // Face along actual travel, including motion along a wall.
     if(Math.abs(a)<Math.abs(b)*.4142)this.face=b<0?3:0
     else if(Math.abs(b)<Math.abs(a)*.4142)this.face=a<0?1:2
     else this.face=(b<0?6:4)+(a>0?1:0)
   }
 }
}
