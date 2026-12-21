import * as T from 'three'
import {bake,cord,oval,part,rim} from './scenery'
const {sin,cos,PI}=Math
const gold=0xffbb44,cream=0xfff1c5
// Articulated brocade panels over the crankcase. Six pairs of brass ports
// correspond to the twelve engines, with the rear pair venting above the tail.
export function mantle(body:T.Group,c:number,shade:number,fur:number,silk:number){
 const folds:T.Group[]=[]
 for(let j=0;j<6;j++){
   const root=new T.Group()
   body.add(root);folds.push(root)
   root.position.set(0,1.42,-1.22+j*.354)
   const span=1-.044*Math.abs(j-2.5)
   root.scale.x=span
   for(const k of [-1,1]){
     const x=.855*k
     const p=new T.Group();root.add(p)
     p.position.set(x,-.17,0);p.rotation.y=k*PI/2
     for(const [color,z,r] of [[shade,0,.224],[gold,.018,.184],[0x462139,.037,.145],[silk,.054,.1]])
       oval(p,color,0,0,z,r*2,r*2,.081)
     for(let h=0;h<6;h++)part(p,cream,.121*sin(h*PI/3),.121*cos(h*PI/3),.085,.036,.036,.037,true)
     part(p,gold,0,0,.103,.089,.089,.033).rotation.z=.785
     for(let h=-1;h<2;h++){
       const u=h*.108
       oval(p,shade,u,-.31,.006,.19,.426,.11)
       oval(p,fur,u,-.314,.026,.15,.369,.115)
       cord(p,cream,[u,-.33,.086],[u-.062*k,-.58+.053*h*h,.116],.047,.06)
     }
     bake(p,false,true)
     for(let i=0;i<=8;i++){
       const a=i*.194
       const x=k*.893*cos(a),y=.635*sin(a)
       oval(root,i%2?c:shade,x,y,0,.365,.275,.469).rotation.z=k*a
       oval(root,i%2?fur:c,x*1.046,y*1.13,-.104,.145,.268,.191).rotation.z=k*a
       oval(root,gold,x*1.068,y*1.15,.101,.086,.094,.092)
     }
   }
   bake(root,false,true)
 }
 // Keep the dynamic mesh outside the static body bake.
 const streamers=new T.Group()
 body.add(streamers)
 const ribbons:T.Mesh[]=[]
 for(const k of [-1,1]){
   const mesh=new T.Mesh(new T.PlaneGeometry(1,1,2,16),new T.MeshLambertMaterial({color:silk,side:T.DoubleSide}))
   streamers.add(mesh);ribbons.push(mesh)
 }
 return (t:number,jump:number,dip:number)=>{
   folds.forEach((f,i)=>{
     const phase=t*6.283+i*.49
     f.position.y=1.37+.09*cos(phase)+.054*jump-.226*dip*i/5
     f.rotation.z=.09*sin(phase-.36)
     f.rotation.x=.096*cos(phase-1)
   })
   ribbons.forEach((mesh,i)=>{
     const a=mesh.geometry.attributes.position
     for(let j=0;j<a.count;j++){
       const u=Math.floor(j/3)/16,w=j%3-1,k=i?1:-1
       a.setXYZ(j,k*(.89+.22*u+.16*sin(t*8-5*u)*u+w*.082),1.65-.78*u+.32*u*sin(t*6-6*u)+u*jump*.58+.04*w*w,.49-2.18*u+w*.07)
     }
     a.needsUpdate=true;mesh.geometry.computeVertexNormals()
   })
 }
}
// A pair of gilded scrolling cloud motifs sweeps out from the muzzle.
export function cloud(g:T.Group,k:number,color:number){
 let last:number[]|undefined
 for(let i=0;i<=22;i++){
   const a=i*.32-.98,r=.24-i*.0094
   const p=[k*(.922+r*cos(a)),-.275+r*sin(a),.818-i*.002]
   if(last)cord(g,color,last,p,.039-i*.0012,.95)
   last=p
 }
}
export function coronet(g:T.Group,style:number,trim:number,fur:number){
 const size=[.84,1,1.13,.85,1][style]
 for(const k of [-1,1])for(let j=0;j<=3;j++){
   const x=k*(j*.138+.072),y=1.01-j*.062
   const h=(.39-j*.047)*size,a=-(.19+.31*j)*k
   oval(g,trim,x,y,.518,.182,h,.127).rotation.z=a
   oval(g,gold,x,y,.567,.132,h*.9,.089).rotation.z=a
   oval(g,j%2?fur:0xe33826,x,y,.602,.094,h*.71,.066).rotation.z=a
 }
 for(const [r,z,col] of [[.298,.728,trim],[.262,.776,gold],[.217,.803,0x123448],[.172,.834,0x148878],[.136,.856,0xa7f8e9]])
   oval(g,col,0,.775,z,2*r,2*r,.121)
 rim(g,gold,0,.775,.878,.184)
 for(let i=0;i<12;i++)oval(g,cream,.234*sin(i*PI/6),.775+.234*cos(i*PI/6),.851,.036,.038,.06)
 oval(g,0xffffff,-.051,.839,.919,.071,.057,.012)
}
