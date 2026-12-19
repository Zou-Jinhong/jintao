import {Gait} from './motion.ts'
import {clamp} from './physics.ts'
type P={x:number,z:number}
export function streetClear(x:number,z:number){
 const a=Math.abs(x)
 if(z< -9.6||z>=27.55)return false
 if(Math.abs(z-23)<.63)return a<2.87
 if(z>7&&z<12.63)return a<13.45&&!(a>7.23&&a<10.78&&Math.abs(z-9.85)<1.15)
 return a<(z< -3.7?7.81:6.1)
}
function clearLine(a:P,b:P){
 const steps=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.06)
 for(let i=1;i<=steps;i++){
   if(!streetClear(a.x+(b.x-a.x)*i/steps,a.z+(b.z-a.z)*i/steps))return false
 }
 return true
}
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
   if(this.trail.length>60)this.trail.shift()
   while(this.trail.length>1&&dist(this.trail[0])<.75&&clearLine(p,this.trail[1]))this.trail.shift()
   const gap=dist(hero)
   if(gap>2.12)this.catchUp=true
   if((gap<1.24||talking)&&clearLine(p,hero)){this.catchUp=false;this.trail=[]}
   const approach=gap>4?5.1:3.86
   let dest=this.trail[0]??hero
   if((talking||gap<.74)&&clearLine(p,hero)){
     const side=hero.x>2?-1:hero.x< -2?1:p.x>=hero.x?1:-1
     dest={x:clamp(hero.x+side*1.38,-13.35,13.35),z:hero.z+.12}
     if(!clearLine(hero,dest))dest={x:hero.x-side*1.38,z:hero.z}
     if(!clearLine(hero,dest))dest={x:hero.x,z:hero.z+(hero.z>9.85?-1:1)*1.26}
     if(!clearLine(hero,dest))dest=hero
   }
   const length=dist(dest)
   const move=(talking||gap<.74||this.catchUp)&&length>.09
   this.speed=move?Math.min(approach,this.speed+dt*12,length/Math.max(dt,.001)):0
   const v=Math.max(length,.001)
   this.gait.step(p,(dest.x-p.x)/v,(dest.z-p.z)/v,dt,streetClear,this.speed)
   if(!this.gait.moving&&move&&this.trail.length>1)this.trail.shift()
   if(!this.gait.moving&&talking)this.gait.face=hero.x>p.x?2:1
 }
}
