import * as T from 'three'
import {actor} from './actors'
import {oval,bake,rim} from './scenery'
const {sin,cos,PI}=Math
// Silk ball follows a throw between two performers. Each loose end samples
// the preceding part of its path; gravity draws the strands below the ball.
export function leaders(scene:T.Scene){
 const cast=[actor('handler','',1.92),actor('handler','',1.98)]
 const ball=new T.Group(),root=new T.Group()
 root.add(ball,...cast.map(a=>a.root));scene.add(root)
 oval(ball,0xab1820,0,0,0,.51,.51,.51)
 for(let j=0;j<8;j++){
   const a=j*PI/4
   oval(ball,j%2?0xffba36:0xf73c1b,.172*cos(a),.172*sin(a),0,.214,.218,.36)
 }
 for(const s of [-1,1]){
   rim(ball,0xffda72,0,0,s*.21,.154)
   oval(ball,0x1caaa4,0,0,s*.23,.18,.18,.16)
 }
 bake(ball,false,true)
 const tails=[0xc62420,0xffbe43,0x279596].map(color=>{
   const m=new T.Mesh(new T.PlaneGeometry(1,1,1,14),new T.MeshLambertMaterial({side:T.DoubleSide,color}))
   root.add(m);m.frustumCulled=false;return m
 })
 function point(v:T.Vector3,t:number){
   const a=t*PI/2
   v.set(-2.47*cos(a),1.23+2.17*sin(a)**2,-11.15+.49*cos(t*PI))
 }
 const v=new T.Vector3()
 return (t:number,show:boolean,alarm:boolean,close:boolean)=>{
   root.visible=show&&!close
   if(!root.visible)return
   const flee=alarm?Math.min(1,t*.69):0
   cast.forEach((a,i)=>{
     const k=i?1:-1
     a.root.position.set(k*(2.96+.24*sin(t*PI)+flee*3.63),.115,-10.76+.43*cos(t*PI)+flee*2.41)
     a.pose(alarm?(i?5:4):(i?6:7),1,{t,cycle:alarm?t*2.45:t*.76,action:alarm?'idle':'guide',run:alarm,mood:alarm?'shocked':'smile'})
   })
   if(alarm)ball.position.set(-2.17+.71*flee,.397+1.31*Math.abs(cos(flee*6))*(1-flee),-10.6+1.25*flee)
   else point(ball.position,t)
   ball.rotation.set(t*3.2,t*2.1,t*5)
   tails.forEach((m,i)=>{
     const a=m.geometry.attributes.position
     for(let j=0;j<a.count;j++){
       const u=Math.floor(j/2)/14
       if(alarm)v.copy(ball.position)
       else point(v,t-.245*u)
       a.setXYZ(j,v.x+u*(i-1)*.32,Math.max(.135,v.y-.56*u+.109*u*sin(t*11-u*7+i))+(j%2)*.081,v.z+.091*i+.123*u)
     }
     a.needsUpdate=true;m.geometry.computeVertexNormals()
   })
 }
}
