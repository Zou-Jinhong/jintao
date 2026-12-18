export const clamp=(x:number,min:number,max:number)=>Math.min(max,Math.max(min,x))
export const lanes=[0,-3.5,3.5,0,3.5,-3.5]
export const mass=.035, gravity=9.81, plane=-4.97
export type Point={x:number,y:number,z:number}
export function power(seconds:number){return seconds>=1.2?35:seconds>=.6?30:25}
export function rings(distance:number){return clamp(5-Math.floor(distance/.17),0,5)}
// Integrate relative airflow at 240 Hz. Sweep to the face of the target
// instead of testing a single sample, so fast arrows cannot skip a ring.
export function flight(p:Point,tx:number,ty:number,speed:number,wind:number){
 let {x,y,z}=p
 const dx=tx-x,dy=ty-y,dz=plane-z,scale=speed/Math.hypot(dx,dy,dz)
 let vx=dx*scale,vy=dy*scale,vz=dz*scale
 const dt=1/240, path=[p]
 for(let i=0;i<400&&z>plane&&y>0;i++){
   const drag=.00012*Math.hypot(vx-wind,vy,vz)/mass
   // Crosswinds act on the broad side of the fletching.
   vx+=(wind*10-vx)*drag*dt;vy-=(gravity+vy*drag)*dt;vz-=vz*drag*dt
   const t=Math.min(dt,(plane-z)/vz,vy<0?-y/vy:Infinity)
   x+=vx*t;y+=vy*t;z+=vz*t
   path.push({x,y,z})
   if(t<dt)break
 }
 return path
}
const walls=[
 [-12,-5.12,-8,-.56],[5.9,12,-8,-3.75],[6.9,12,3.45,8],
 [-6.9,-4.65,-.75,.96],[6.3,9,-3.65,-2.15],[3.94,6.88,-1.08,.27],
 [-9.5,-6.6,3.32,4.67],[-6.78,-5.25,2.32,3.73],[6.55,8.2,.27,1.83],[-4.08,-1.54,3.3,4.7],
 ...[-3.5,0,3.5].map(x=>[x-1.22,x+1.22,-6.6,-4.55]),
 ...[-5,5].map(x=>[x-.4,x+.4,-5.5,-4.5])
]
export function clear(x:number,z:number){
 return Math.abs(x)<9.45&&z<7.6&&z>-7.3&&!walls.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)
}
export function atLine(x:number,z:number){return Math.abs(x)<1.38&&Math.abs(z-5.45)<.61}

