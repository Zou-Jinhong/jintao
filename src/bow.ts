import * as T from 'three'
const V=T.Vector3
/** Camera-local horn bow, wrapped grip and nocked arrow. */
export function makeBow(camera:T.PerspectiveCamera){
 const group=new T.Group(),arrow=new T.Group()
 camera.add(group);group.add(arrow)
 const wood=0x78351d,horn=0x392026,gold=0xf3ae47,binding=0xb72c1c
 function limb(a:T.Vector3,b:T.Vector3,r:number,s:number,c:number,parent=group){
   const mesh=new T.Mesh(new T.CylinderGeometry(s,r,a.distanceTo(b),8),new T.MeshLambertMaterial({color:c}))
   mesh.position.addVectors(a,b).multiplyScalar(.5)
   mesh.quaternion.setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize())
   parent.add(mesh)
 }
 const p=[new V(-.39,-.42,-.99),new V(-.27,-.18,-1),new V(-.24,-.08,-1.01),
 new V(-.247,.02,-.95),new V(-.27,.1,-.83),new V(-.31,.155,-.76),new V(-.326,.218,-.81)]
 const radii=[.012,.024,.025,.02,.014,.01,.005]
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],r=radii[i-1],s=radii[i]
   limb(a,b,r,s,i===2||i>4?horn:wood)
   const wrap=(t:number,len:number,col:number)=>{
     const width=T.MathUtils.lerp(r,s,t)+.0016
     limb(a.clone().lerp(b,t),a.clone().lerp(b,t+len),width,width,col)
   }
   if(i===2)for(let j=0;j<11;j++)wrap(j/11,.083,j%4===0?gold:binding)
   else {wrap(.07,.06,gold);wrap(.15,.13,binding);wrap(.3,.03,gold)}
 }
 const tip=p.at(-1)!
 limb(tip,new V(-.065,-.12,-.11),.001,.0006,0xf6ca8e)
 limb(new V(-.23,-.23,-.38),new V(-.176,-.051,-1.26),.012,.008,0x81462a,arrow)
 limb(new V(-.176,-.051,-1.26),new V(-.162,-.032,-1.35),.023,0,0x33303a,arrow)
 return (held:number,aiming:boolean,seconds:number)=>{
    group.visible=aiming&&held>.17
    group.position.set(.005*Math.sin(seconds*3),.006*Math.cos(seconds*3.67)-Math.max(0,.38-held)*1.4,0)
    arrow.position.z=Math.min(held,1.2)*.054
 }
}

