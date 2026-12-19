import {clamp} from './physics.ts'
export function binding(code:string,key:string){
 if(/^Key[WASDER]$/.test(code))return code.slice(3).toLowerCase()
 if(code==='Space')return ' '
 if(code.startsWith('Shift'))return 'Shift'
 return key.length===1?key.toLowerCase():key
}
export class Gait{
 face=3
 distance=0
 moving=false
 reset(){this.distance=0;this.face=3;this.moving=false}
 get frame(){return this.moving?1+Math.floor(this.distance*8/2.08)%8:0}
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
