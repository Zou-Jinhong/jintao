import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {actor} from './actors'
const pi=Math.PI
const dark=0x492432,wood=0x914127,red=0xc3321d,gold=0xffb744,tile=0x36343e,cream=0xffe5ae
const cube=new T.BoxGeometry(),sphere=new T.IcosahedronGeometry(.5,0)
const materials=new Map<number,T.MeshLambertMaterial>()
function part(parent:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,round=false){
 if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
 const m=new T.Mesh(round?sphere:cube,materials.get(c))
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);m.castShadow=m.receiveShadow=true
 return m
}
// Bake each rigid element into a vertex-coloured mesh to keep draw calls low.
const paint=new T.MeshLambertMaterial({vertexColors:true})
function bake(group:T.Group){
 const shapes:T.BufferGeometry[]=[]
 for(const o of [...group.children]){
   if(!(o instanceof T.Mesh))continue
   o.updateMatrix()
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   g.applyMatrix4(o.matrix);g.deleteAttribute('uv')
   const n=g.attributes.position.count,colors=new Float32Array(3*n)
   for(let i=0;i<n;i++)o.material.color.toArray(colors,i*3)
   g.setAttribute('color',new T.BufferAttribute(colors,3));shapes.push(g);group.remove(o)
 }
 const mesh=new T.Mesh(mergeGeometries(shapes),paint)
 mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
 for(const s of shapes)s.dispose()
}
function lantern(g:T.Group,x:number,y:number,z:number){
 part(g,dark,x,y+.53,z,.04,.56,.04)
 part(g,red,x,y,z,.55,.67,.55,true)
 for(const k of [-1,1])part(g,gold,x,y+k*.26,z,.32,.065,.32)
 part(g,0xec5223,x,y-.45,z,.08,.34,.08)
}
function shop(g:T.Group,sign:number,x:number,z:number,n:number){
 const silk=[0x19666a,0xb73b28,0xb26125,0x3a566d][n%4]
 part(g,0xce884f,x+sign*2.4,2.05,z,4.7,4.1,5.8)
 for(const t of [-1,0,1]){
   part(g,dark,x+sign*.09,2,z+t*2.83,.26,4.1,.23)
   if(t!==0)lantern(g,x-sign*.66,3.18,z+t*2.32)
 }
 for(let j=0;j<2;j++){
   const u=x+sign*(1.1+j*2.8)
   const a=part(g,tile,u,4.41,z,3.7,.34,6.2);a.rotation.z=sign*(j?-.42:.42)
   for(let i=0;i<21;i++)part(g,0x514951,u,4.64,z-3+i*.3,3.71,.115,.1).rotation.z=a.rotation.z
 }
 for(let i=0;i<15;i++)part(g,wood,x,1.65,z-2.1+i*.3,.19,2.92,.25)
 part(g,wood,x-sign*.48,3.62,z,.34,.24,6.1)
 for(let i=0;i<9;i++){
   const zz=z-1.92+i*.48
   part(g,i%4===0?cream:silk,x-sign*.98,2.65,zz,2.42,.11,.49).rotation.z=.29*sign
   part(g,i%4===0?cream:silk,x-sign*2.13,2.22,zz,.1,.31,.49)
 }
 for(const k of [-1,1])part(g,wood,x-sign*2,.99,z+k*2,.13,2.3,.13)
 part(g,wood,x-sign*1.75,.52,z,1,1,4)
 part(g,dark,x-sign*1.75,1,z,1.25,.12,4.25)
 for(let j=0;j<6;j++){
   const zz=z-1.45+j*.57
   if(n===2&&sign===1){
     part(g,0xc4ddce,x-sign*2,1.15,zz,.69,.09,.13)
     part(g,gold,x-sign*1.6,1.17,zz,.13,.14,.26)
   }else{
     part(g,[0xe4842f,0xd84922,0xf4bc5f,0x798837][(j+n)%4],x-sign*1.91,1.26,zz,.53,.52,.56,true)
     part(g,0x693239,x-sign*1.45,1.35,zz,.38,.64,.41,true)
   }
 }
}
function lion(c:number){
 const root=new T.Group(),head=new T.Group()
 root.add(head)
 part(root,c,0,1.47,0,1.63,1.37,2.25,true)
 for(let i=0;i<5;i++)part(root,i%2?gold:c,0,1.55,-.84+i*.39,1.54,1.11,.25)
 part(root,dark,0,1.97,-.82,.38,.58,.36)
 part(root,gold,0,2.2,-.82,.49,.11,.48)
 part(head,c,0,0,0,1.99,1.62,1.44,true)
 for(let i=0;i<12;i++){
   const a=i*pi/6
   part(head,i%2?c:gold,.87*Math.cos(a),.67*Math.sin(a),.1,.58,.52,.54,true)
 }
 const eyes:T.Mesh[]=[]
 for(const k of [-1,1]){
    part(head,cream,k*.42,.15,.59,.73,.7,.39,true)
    part(head,dark,k*.42,.15,.73,.5,.55,.26,true)
    part(head,gold,k*.45,.53,.73,.74,.18,.24).rotation.z=.32*k
    part(head,gold,k*.84,.72,.02,.25,.53,.21).rotation.z=-.48*k
 }
 part(head,red,0,-.29,.77,.88,.29,.33,true)
 part(head,dark,0,-.53,.61,1.12,.33,.37)
 part(head,cream,0,-.45,.78,.97,.12,.12)
 part(head,gold,0,.6,.63,.26,.25,.18,true)
 bake(head);bake(root)
 for(const k of [-1,1])eyes.push(part(head,cream,k*.42,.2,.87,.22,.23,.09,true))
 const legs=[-1,1,-1,1].map((k,i)=>{
   const leg=new T.Group();root.add(leg);leg.position.set(k*.52,1.28,i<2?.61:-.61)
   part(leg,c,0,-.55,0,.43,1.18,.49)
   part(leg,gold,0,-.91,0,.52,.16,.56)
   part(leg,dark,0,-1.12,.09,.51,.29,.68)
   bake(leg);return leg
 })
 const steam=part(root,0xffe0a4,0,2.3,-.85,.35,.35,.35,true)
 return {root,dance(t:number,panic:boolean){
    const s=Math.sin(t)
    root.position.y=.075*Math.abs(s)+Math.max(0,s-.72)*(panic?1.8:1.1)
    head.position.set(0,1.98+s*.29,.86);head.rotation.z=.17*Math.cos(t*.5);head.rotation.x=s*.23
    legs.forEach((l,i)=>l.rotation.x=(i===0||i===3?1:-1)*s*.54)
    for(const eye of eyes)eye.material=materials.get(panic&&s>-.6?red:cream)!
    const u=t/9%1;steam.position.y=2.3+u*1.2;steam.scale.setScalar(.52*(1-u))
 }}
}
export function district(sand:T.Texture){
 const scene=new T.Scene(),street=new T.Group()
 scene.background=new T.Color(0xf3c791);scene.fog=new T.FogExp2(0xffd296,.026)
 const light=new T.DirectionalLight(0xffe2ad,2.65)
 light.position.set(-14,20,9);light.castShadow=true
 Object.assign(light.shadow.camera,{left:-25,right:25,top:25,bottom:-25,far:62})
 light.shadow.mapSize.set(2048,2048);light.shadow.bias=-.00035;light.shadow.normalBias=.025
 scene.add(street,light,new T.HemisphereLight(0xffefef,0xbba0ae,1.65))
 const ground=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({map:sand}))
 ground.rotation.x=-pi/2;ground.receiveShadow=true;scene.add(ground)
 for(const k of [-1,1]){
   for(let n=0;n<7;n++)shop(street,k,k*(n>=4?10.8:7),14-n*6,n)
   for(let n=0;n<32;n++)part(street,n%3?0xba916d:0xc99f71,k*3.34,.018,16-1.18*n,1.42,.03,1.13)
   for(let n=0;n<3;n++)part(street,dark,k*(3.5+n*.62),.61,12,.14,1.92,.16).rotation.z=k*.65
   part(street,wood,k*4,.67,12,2.1,.18,.22)
   for(let n=0;n<3;n++){
     const z=11-n*7
     part(street,wood,k*4.13,2.25,z,.13,4.5,.13)
     part(street,red,k*4.1,2.91,z,.8,1.7,.1)
     part(street,gold,k*4.1,2.83,z+.06,.46,.46,.07).rotation.z=.78
   }
 }
 for(const z of [10,3,-19]){
    for(let i=-5;i<=5;i++){
      const h=4.18+i*i*.03
      part(street,dark,i*.89,h+.55,z,.96,.051,.05).rotation.z=i*.065
      if(i%2===0)lantern(street,i*.89,h,z)
      else part(street,i<0?0x257673:gold,i*.89,h+.18,z,.39,.72,.065)
    }
 }
 for(const k of [-1,1])part(street,0xbc7544,8*k,2.38,-21,10,4.76,2)
 for(let j=-5;j<=5;j++){
   part(street,j%2?0x683325:wood,j*.56,2.25,-21,.53,4.45,.52)
   for(const h of [1,2.3,3.6])part(street,gold,j*.56,h,-20.72,.09,.09,.11)
 }
 for(const k of [-1,1]){
   lantern(street,k*3.2,3.7,-19.6)
   part(street,dark,k*3.2,2.3,-20,.42,4.6,.48)
 }
 for(let i=0;i<3;i++){
   part(street,red,0,5+i*1.55,-21,11-i*2,1.45,3)
   part(street,tile,0,5.85+i*1.55,-21,13-i*2,.49,4)
 }
 part(street,red,0,.047,-13,13,.07,8.7)
 for(const k of [-1,1])part(street,gold,0,.087,-13+k*4.1,13,.02,.12)
 bake(street)
 const hero=actor('festival'),prince=actor('prince','#edab46',2.38)
 scene.add(hero.root,prince.root)
 const mana=actor('mana')
 scene.add(mana.root);mana.root.position.set(-1.45,.09,-17.4);mana.pose(2,0)
 const people=Array.from({length:38},(_,i)=>{
    const a=actor(i===0?'dancer':i%9===1?'guard':i%3===0?'woman':'local',[0x86405d,0x256055,0x3e5774,0xbb5727,0xa23527,0x744234].map(c=>'#'+c.toString(16))[i%6],1.79+i%5*.083)
    scene.add(a.root)
    return a
 })
 const lions=[0x137471,red,0xffc329,0xffe8bb,0x262330].map(lion)
 for(const l of lions)scene.add(l.root)
 const thread=new T.Mesh(new T.CylinderGeometry(.043,.043,1,6),new T.MeshBasicMaterial({color:0xffed94,depthTest:false,transparent:true}))
 thread.renderOrder=5
 for(const a of [hero,prince]){
    a.sprite.material.depthTest=false;a.sprite.material.transparent=true
    a.sprite.renderOrder=4
 }
 scene.add(thread)
 function animate(t:number,parade:number,flight:number,alarm:boolean,gate:boolean){
   mana.root.visible=gate
   const runningAway=alarm&&!gate&&flight<0
   ground.material.color.set(gate?0xc49797:0xffffff)
   const running=flight>=0
   light.color.set(alarm?0xff9661:0xffe2ad)
   scene.fog!.color.set(alarm?0x9c5749:0xffd296)
   people.forEach((a,i)=>{
     const k=i%2?1:-1,seed=i*17.43
     const patrol=i%4===2
     const speed=.45+(i%7)*.066
     const u=t*speed+seed
     let z=14.4-(i*7%38)*.83+(patrol?Math.sin(u)*1.6:0)
     let x=k*((14.4-(i*7%38)*.83< -8.5?6.43:1.45)+(Math.sin(seed)+1)*1.14)
     let direction=patrol?(Math.cos(u)>0?0:3):(k<0?2:1)
     let frame=patrol&&Math.abs(Math.cos(u))>.12?1+Math.floor((z+22)*4)%8:0
     if(i===0){x=-3.25;z=7.75;direction=Math.floor(t*3)%4;frame=1+Math.floor(t*9)%8}
     if(running||runningAway){
       const velocity=4+i%5*.67
       z=(((running?flight:parade)*velocity+i*11)%36)-17
       x=Math.sin(seed+t*.91)*3.78;direction=0;frame=1+Math.floor((z+17)*3.5)%8
     }
     if(gate){z=-18.9+(i%10)*.97;x=k*(2.25+Math.abs(Math.sin(seed))*3.55);direction=3;frame=0}
     a.root.position.set(x,.08,z)
     a.pose(direction,frame)
     if(i===0&&!running&&!gate)a.root.position.y+=Math.abs(Math.sin(t*4))*.31
   })
   lions.forEach((l,i)=>{
     l.root.visible=!gate
     const u=parade>=0?parade:0
     const d=i-2
     const step=alarm?u*11+i:u*2*pi
     l.root.position.x=d*2.54+(alarm?Math.sin(step*.27)*.69:Math.sin(u*2)*.24)
     l.root.position.z=-17.6+Math.min(4.35,u*.95)-Math.abs(d)*.8+(alarm?Math.sin(step*.38)*1.27:0)+(running?Math.min(4,flight*1.3):0)
     l.root.rotation.y=alarm?Math.sin(step*.24)*1.1:-d*.14
     l.dance(step,alarm)
   })
   thread.visible=running
   if(running){
     const d=prince.root.position.clone().sub(hero.root.position)
     thread.material.color.set(d.length()>2.55?0xff5031:0xffed94)
     thread.position.copy(hero.root.position).addScaledVector(d,.5);thread.position.y+=1.18
     thread.scale.y=d.length();thread.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
   }
 }
 return {scene,animate,hero,prince}
}
