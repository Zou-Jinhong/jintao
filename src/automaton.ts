import * as T from 'three'
import {part,oval,bake} from './scenery'
const ink=0x241d29,iron=0x434052,teal=0x165760,gold=0xffb441,copper=0xb5632e,glaze=0xe5d7b6,light=0xffedbf,red=0xb01f1b
const {sin,PI}=Math
function joint(parent:T.Group,x:number,y:number,z:number){
 const group=new T.Group()
 parent.add(group);group.position.set(x,y,z);return group
}
function cylinder(p:T.Group,c:number,x:number,y:number,z:number,r:number,h:number){
 const m=part(p,c,x,y,z,r,h,r)
 m.geometry=new T.CylinderGeometry(1,1,1,12)
 return m
}
export function automaton(){
 const g=new T.Group(),hips=joint(g,0,1.38,0),body=joint(hips,0,0,0)
 oval(body,ink,0,.79,0,1.47,1.94,1.02)
 cylinder(body,iron,0,.21,0,.58,.46)
 cylinder(body,copper,0,.21,0,.61,.112)
 for(let j=0;j<3;j++){
   const w=1.21+j*.18,y=.55+j*.29
   oval(body,glaze,0,y,0,w,.57,1.22)
   oval(body,gold,0,y-.103,0,w+.023,.32,1.24)
 }
 for(const k of [-1,1]){
   for(let i=0;i<3;i++){
     const x=k*(.24+i*.17)
     part(body,i%2?copper:teal,x,.07-i*.049,.458,.23,.58,.11).rotation.z=.18*k
     part(body,gold,x,-.098-i*.049,.532,.15,.056,.049)
   }
   // Paired exhaust stacks with brass collars.
   cylinder(body,ink,k*.48,1.08,-.56,.148,1.46)
   cylinder(body,copper,k*.48,1.02,-.56,.17,.64)
   for(const y of [.44,1.4,1.71])cylinder(body,gold,k*.48,y,-.56,.181,.09)
   cylinder(body,iron,k*.48,1.827,-.56,.12,.055)
 }
 for(const k of [-1,1]){
   for(const [r,col,z] of [[.88,ink,.54],[.78,gold,.59],[.66,teal,.638],[.44,copper,.685],[.33,red,.71]])
     oval(body,col,0,.95,z*k,r,r,.14)
   for(let j=0;j<8;j++){
     const a=j*PI/4
     part(body,gold,.274*sin(a),.95+.274*Math.cos(a),.719*k,.074,.074,.068).rotation.z=a
   }
   part(body,light,0,.95,.79*k,.154,.154,.057).rotation.z=PI/4
 }
 // Lamellar neck guard and helmet.
 const helm=joint(body,0,1.88,.05)
 oval(helm,iron,0,0,0,.924,.96,.846)
 oval(helm,glaze,0,.228,0,1.02,.72,.956)
 cylinder(helm,teal,0,.097,0,.562,.108)
 cylinder(helm,gold,0,.048,0,.571,.048)
 cylinder(helm,copper,0,.58,0,.131,.181)
 oval(helm,red,0,.708,-.17,.245,.228,.612).rotation.x=.25
 for(const k of [-1,1]){
   oval(helm,gold,.419*k,-.126,0,.219,.435,.416)
   oval(helm,teal,.49*k,-.129,.012,.142,.28,.256)
   oval(helm,0xff3713,.163*k,-.092,.398,.205,.112,.091)
   part(helm,glaze,.274*k,-.278,.196,.176,.234,.31).rotation.z=k*.19
 }
 part(helm,copper,0,-.226,.382,.341,.283,.138).rotation.z=.785
 const limbs=[-1,1].map(k=>{
   const arm=joint(body,k*.84,1.218,0)
   oval(arm,ink,0,-.33,0,.46,.937,.52)
   for(let j=0;j<3;j++){
     oval(arm,j===1?teal:glaze,.068*k,.046-j*.151,0,.79-.095*j,.474,.96-j*.092)
     oval(arm,gold,.071*k,-.02-j*.151,0,.799-j*.095,.34,.976-j*.092)
   }
   const elbow=joint(arm,0,-.683,0)
   oval(elbow,copper,0,0,0,.49,.438,.44)
   cylinder(elbow,teal,0,-.312,0,.232,.481)
   for(const y of [-.214,-.499])cylinder(elbow,gold,0,y,0,.247,.078)
   oval(elbow,iron,0,-.658,.035,.472,.466,.494)
   for(let n=0;n<3;n++){
     oval(elbow,ink,0,-.593-n*.092,.211,.407,.141,.244)
     oval(elbow,copper,.135*k,-.589-n*.092,.23,.139,.116,.143)
   }
   oval(elbow,iron,-k*.158,-.644,.22,.186,.27,.186)
   const leg=joint(hips,k*.383,0,0)
   oval(leg,iron,0,-.296,0,.495,.879,.623)
   const knee=joint(leg,0,-.588,0)
   oval(knee,copper,0,0,0,.54,.49,.592)
   cylinder(knee,teal,0,-.331,0,.243,.554)
   oval(knee,glaze,0,-.266,.175,.451,.51,.274)
   cylinder(knee,gold,0,-.49,0,.259,.093)
   oval(knee,ink,0,-.658,.096,.667,.361,.991)
   oval(knee,copper,0,-.623,.351,.551,.231,.444)
   for(const p of [leg,knee,arm,elbow])bake(p,false)
   return {arm,elbow,leg,knee,k}
 })
 bake(helm,false);bake(body,false)
 const blade=joint(limbs[1].elbow,0,-.641,.15)
 cylinder(blade,ink,0,.303,0,.065,3.38)
 for(const y of [-1.35,-.4,.4,1.47,1.92])cylinder(blade,gold,0,y,0,.089,.099)
 part(blade,red,0,1.657,0,.169,.36,.154)
 part(blade,gold,0,1.887,0,.638,.12,.222)
 part(blade,iron,0,2.57,0,.33,1.36,.149)
 part(blade,0xf9f0db,-.155,2.57,0,.103,1.38,.163)
 const point=part(blade,glaze,0,3.41,0,.214,.34,.096)
 point.geometry=new T.CylinderGeometry(0,1,1,4)
 part(blade,gold,0,3.233,0,.332,.042,.161)
 for(const k of [-1,1]){
   part(blade,gold,.102,2.369,k*.074,.034,.817,.017)
   part(blade,gold,.102,2.805,k*.074,.072,.072,.018).rotation.z=.785
   part(blade,teal,0,1.88,k*.111,.138,.138,.034).rotation.z=.785
 }
 bake(blade,false)
 const shadow=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:ink,transparent:true,opacity:.49,depthWrite:false}))
 shadow.rotation.x=-PI/2;shadow.position.y=.03;shadow.scale.set(1.21,.79,1);g.add(shadow)
 const plume=Array.from({length:8},()=>{
   const m=new T.Mesh(new T.IcosahedronGeometry(.5),new T.MeshBasicMaterial({color:0xffe8c2,transparent:true,depthWrite:false}))
   body.add(m);return m
 })
 return {g,pose(t:number,u:number){
   const lunge=sin(u*PI),move=lunge>.001
   const strike=T.MathUtils.smoothstep(u,.23,.54)-T.MathUtils.smoothstep(u,.66,1)
   const wind=sin(T.MathUtils.smoothstep(u,0,.45)*PI)
   hips.position.y=1.38-.175*lunge+.024*sin(t*3)
   body.rotation.set(.048+.21*lunge,.49*wind-.74*strike,-.052*strike)
   helm.rotation.y=-.32*body.rotation.y
   for(const {leg,knee,k,arm,elbow} of limbs){
      const step=move?sin(u*PI*4)*k*lunge:0
      leg.rotation.x=-.12-.7*step
      knee.rotation.x=.22+.72*Math.max(0,step)
      arm.rotation.z=k*(.14+.31*lunge)
      arm.rotation.x=k===1?.52*wind-.88*strike:.57*strike
      elbow.rotation.x=-.42-.18*lunge
   }
   blade.rotation.z=-.4-1.83*strike+.73*wind
   blade.rotation.x=.5+.86*strike-.53*wind
   plume.forEach((m,i)=>{
     const v=(t*1.31+i*.125)%1
     m.position.set((i%2?1:-1)*(.48+.14*v),1.86+v*1.34,-.56-v*.39)
     m.scale.setScalar(.17+.38*v);m.material.opacity=.46*(1-v)
   })
 }}
}
