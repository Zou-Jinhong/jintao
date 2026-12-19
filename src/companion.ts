import {Gait} from './motion.ts'
import {clamp} from './physics.ts'
type P={x:number,z:number}
export const streetClear=(x:number,z:number)=>Math.abs(x)<(z>11.45&&z<12.55?2.86:4.04)&&z>=-9.6&&z<16
// Use a delayed trail. A small turn or tap by the player need not move the companion.
export class Companion{
 gait=new Gait()
 private trail:P[]=[]
 private catchUp=false
 private speed=0
 reset(){this.trail=[];this.gait.reset();this.speed=0;this.catchUp=false}
 follow(p:P,hero:P,dt:number,talking=false){
   const dist=(q:P)=>Math.hypot(p.x-q.x,p.z-q.z)
   const tail=this.trail.at(-1)
   if(!tail||Math.hypot(tail.x-hero.x,tail.z-hero.z)>.52)this.trail.push({x:hero.x,z:hero.z})
   if(this.trail.length>20)this.trail.shift()
   while(this.trail.length>1&&dist(this.trail[0])<.75)this.trail.shift()
   const gap=dist(hero)
   if(gap>2.12)this.catchUp=true
   if(gap<1.24||talking){this.catchUp=false;this.trail=[]}
   const approach=gap>4?5.1:3.86
   let dest=this.trail[0]??hero
   if(talking||gap<.74){
     const side=hero.x>2?-1:hero.x< -2?1:p.x>=hero.x?1:-1
     dest={x:clamp(hero.x+side*1.38,-3.8,3.8),z:hero.z+.12}
     if(!streetClear(dest.x,dest.z))dest.x=hero.x-side*1.38
   }
   const length=dist(dest)
   const move=(talking||gap<.74||this.catchUp)&&length>.09
   this.speed=move?Math.min(approach,this.speed+dt*12,length/Math.max(dt,.001)):0
   const v=Math.max(length,.001)
   this.gait.step(p,(dest.x-p.x)/v,(dest.z-p.z)/v,dt,streetClear,this.speed)
   if(!this.gait.moving&&move&&Math.abs(p.x)>2.8)this.gait.step(p,-Math.sign(p.x),0,dt,streetClear,this.speed)
   if(!this.gait.moving&&talking)this.gait.face=hero.x>p.x?2:1
 }
}
