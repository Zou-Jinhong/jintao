// Positive z is the direction of travel in the horse's local frame.
// The stance hoof moves backward at ground speed. The return stroke lifts it.
export const stride=2.38
export function hoof(distance:number,index:number,motion:number){
 const cycle=distance/stride+(index%2)*.5+(index>1?.49:0)
 const phase=cycle-Math.floor(cycle)
 const stance=.354
 const u=Math.max(0,(phase-stance)/(1-stance))
 const z=motion*stride*(phase<stance?stance/2-phase:stance*(u*u*(3-2*u)-.5))
 const lift=motion*(index>1?.34:.268)*Math.sin(Math.PI*u)**2
 return {z,lift}
}
export function legAngles(height:number,z:number,lift:number,front:boolean){
 const h=height-.106-lift
 const a=.56,b=.516
 const bend=Math.max(-1,Math.min(1,(z*z+h*h-a*a-b*b)/(2*a*b)))
 const knee=(front?1:-1)*Math.acos(bend)
 const hip=Math.atan2(-z,h)-Math.atan2(b*Math.sin(knee),a+b*Math.cos(knee))
 return {hip,knee}
}
