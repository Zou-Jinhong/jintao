import * as T from 'three'
import {actor} from './actors'
import {bake,cord,oval,part,rim} from './scenery'
import type {mounted} from './siege'
import type {Stand,Order} from './tactics'
const {sin,cos,PI}=Math
const ease=T.MathUtils.smoothstep
type Rider=ReturnType<typeof mounted>
const road=(i:number)=>(i-1)*4.3

export function breach(scene:T.Scene,riders:Rider[]){
 const fronts=[0,1,2].map(i=>{
   const rank=[-1,0,1].map(k=>{
     const a=actor('guard','#5d3b40',2.05)
     const shield=new T.Group()
     scene.add(a.root);a.root.add(shield)
     for(const [r,z,c] of [[.53,0,0x532531],[.503,.04,0xe49741],[.443,.06,0x26364b],[.33,.08,0x672f2a]]){
       oval(shield,c,0,.96,.2+z,r*2,r*2,.14)
     }
     rim(shield,0xffd27a,0,.96,.36,.244)
     part(shield,0xffc860,0,.96,.37,.26,.26,.07).rotation.z=.785
     cord(shield,0x93442f,[.41,.03,.16],[.58,2.07,.23],.029)
     cord(shield,0xa49c99,[.58,2.07,.23],[.63,2.53,.25],.083,.01)
     bake(shield,false,true)
     return {a,k,shield}
   })
   const shaft=new T.Mesh(new T.CylinderGeometry(.038,.016,1,6),new T.MeshBasicMaterial({color:0xffdf86}))
   scene.add(shaft)
   return {rank,shaft,rider:riders[i],z:-10,distance:0}
 })
 const medic=actor('guard','#95362b',1.89)
 scene.add(medic.root)
 const temp=new T.Vector3(),from=new T.Vector3(),axis=new T.Vector3(0,1,0)
 return (plan:Stand|undefined,order:Order|undefined,lane:number,delay:number,base:number,t:number,dt:number,x:number)=>{
   medic.root.visible=!!plan&&order==='aid'
   if(medic.root.visible){
     const f=ease(.78-delay,0,.78)
     medic.root.position.set(x+1.77-1.32*f,base,4.36+.83*f)
     medic.pose(4,1,{t,cycle:f,grief:true})
     medic.sprite.material.rotation=.23-.13*f
   }
   fronts.forEach((a,i)=>{
     const f=plan?.lines[i][0],horse=f?.kind===2
     const inShot=!!f&&!!order&&order!=='aid'&&(order==='volley'||lane===i)
     const z=f?-1.65-(f.eta-1)*2.67:-10
     const march=(z-a.z)*(1-Math.exp(-dt*8))
     if(!inShot){a.z+=march;a.distance+=Math.abs(march)}
     const u=1-delay/.57
     const recoil=inShot?sin(PI*ease(u,.58,1)):0
     const moving=Math.abs(march)>.015
     if(plan){
       const r=a.rider
       r.g.visible=horse
       if(horse){
         r.g.position.set(road(i),0,a.z-.32*recoil);r.g.rotation.set(-.105*recoil,0,0)
         r.run(a.distance,t,moving?.84:.04)
       }
     }
     for(const {a:foot,k,shield} of a.rank){
       foot.root.visible=!!f&&!horse
       if(!f||!foot.root.visible)continue
       foot.root.position.set(road(i)+k*.94,.09,a.z-.52*Math.abs(k)-.41*recoil)
       foot.sprite.material.rotation=.173*recoil
       shield.visible=f.kind===1
       foot.pose(0,moving?1+Math.floor(a.distance*4)%8:0)
     }
     a.shaft.visible=!!plan&&inShot&&u>.1&&u<.86
     if(a.shaft.visible){
       from.set(x+.2,base+1.3,3.84)
       temp.set(road(i),1.4,a.z).sub(from)
       a.shaft.position.copy(from).addScaledVector(temp,ease(u,.1,.89))
       a.shaft.scale.y=temp.length()*.32
       a.shaft.quaternion.setFromUnitVectors(axis,temp.normalize())
     }
   })
 }
}
// Two flanking riders, intersecting jets, an incendiary bolt, then ceramic fragments.
export function ignition(scene:T.Scene,riders:Rider[]){
 const iron=0x393040,brass=0xffaf49
 const lances=[-1,1].map(k=>{
   const g=new T.Group();scene.add(g)
   cord(g,iron,[0,0,0],[-k*1.74,-.11,.35],.09)
   for(let j=1;j<6;j++)cord(g,brass,[-k*j*.31,-j*.02,j*.062],[-k*(j*.31+.08),-j*.02,j*.062],.112)
   oval(g,0xad5532,0,0,0,.48,.35,.53)
   bake(g,false,true)
   return g
 })
 const oil=new T.InstancedMesh(new T.IcosahedronGeometry(1),new T.MeshLambertMaterial({color:0x251825}),108)
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshLambertMaterial(),87)
 const bolt=new T.Mesh(new T.ConeGeometry(.095,2.8,6),new T.MeshBasicMaterial({color:0xffe77f}))
 const flash=new T.PointLight(0xffc57d,0,10)
 const d=new T.Object3D(),color=new T.Color()
 scene.add(oil,shards,bolt,flash)
 oil.frustumCulled=shards.frustumCulled=false
 for(let j=0;j<shards.count;j++)shards.setColorAt(j,color.set([0xe34624,0xffdda7,0x842629,0x422935,0xe9962b][j%5]))
 return (age:number,t:number)=>{
   flash.intensity=age<0?0:Math.max(0,1-Math.abs(age-1.38)*3.7)*72
   flash.position.set(0,2.21,1.34)
   oil.visible=age>=.54&&age<1.64
   shards.visible=age>=1.32&&age<3.13
   bolt.visible=age>=.92&&age<1.36
   if(bolt.visible){
     const q=(age-.92)/.44
     bolt.position.set(6.4*(1-q),4.1-2*q,-4.1+4.2*q)
     bolt.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-6.4,-2,4.2).normalize())
   }
   lances.forEach((g,i)=>{
     g.visible=age>=0&&age<2.75
     if(!g.visible)return
     const k=i?1:-1,r=riders[3+i]
     const z=-7+7.4*ease(age,-.3,1.27)+8*ease(age,1.29,2.75)
     r.g.visible=true;r.g.position.set(k*(3.7+.43*cos(age*4)),0,z)
     r.g.rotation.set(0,k*.1,0);r.run(z,t,.96)
     g.position.copy(r.g.position);g.position.y=2.24
   })
   if(oil.visible)for(let i=0;i<oil.count;i++){
     const k=i%2?1:-1,f=(age-.55-i*.0059)/.43
     const m=lances[i%2].position
     d.position.set((m.x-k*1.72)*(1-f)+.14*sin(i*7),2.12+1.46*f*(1-f)+f*.37*sin(i*5),m.z*(1-f)+.2+.24*cos(i))
     d.scale.setScalar(f>=0&&f<=1?.073+.022*cos(i):0);d.scale.x*=2
     d.updateMatrix();oil.setMatrixAt(i,d.matrix)
   }
   if(shards.visible)for(let i=0;i<shards.count;i++){
     const a=age-1.32-(i%17)*.028
     const u=Math.max(0,a),v=i*2.4
     d.position.set(cos(v)*(.38+u*(2+i%5)),1.65+sin(i)+u*(2+i%6)-8*u*u,.22+sin(v)*u*4)
     d.rotation.set(i+u*8,u*13,i*u)
     d.scale.set(.079+.018*(i%4),.144,.045)
     if(a<0||d.position.y<0)d.scale.setScalar(0)
     d.updateMatrix();shards.setMatrixAt(i,d.matrix)
   }
   oil.instanceMatrix.needsUpdate=oil.visible;shards.instanceMatrix.needsUpdate=shards.visible
 }
}
