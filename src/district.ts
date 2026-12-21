import {bazaar,petals} from './bazaar'
import {skylight} from './light'
import * as T from 'three'
import {actor} from './actors'
import {leaders} from './leaders'
import {lion} from './lion'
import {market} from './market'
const pi=Math.PI
export function district(sand:T.Texture){
 const scene=new T.Scene()
 scene.background=new T.Color(0xf3c791);scene.fog=new T.FogExp2(0xffd296,.026)
 const light=new T.DirectionalLight(0xffe2ad,2.65)
 light.position.set(-23,32,14);light.castShadow=true
 Object.assign(light.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:89})
 light.shadow.mapSize.set(2048,2048);light.shadow.bias=-.00035;light.shadow.normalBias=.025
 scene.add(light,new T.HemisphereLight(0xd8e2ff,0x987e98,1.47))
 const ground=new T.Mesh(new T.PlaneGeometry(74,78),new T.MeshLambertMaterial({map:sand}))
 ground.rotation.x=-pi/2;ground.receiveShadow=true;scene.add(ground)
 const reveal=market(scene),marketLife=bazaar(scene),flutter=petals(scene)
 const rays=skylight(scene,[[-3.47,19,5.43,11],[1,9,5.3,10],[-4,-2,5,11],[2.8,-13,5.65,10],[-7,-14,3.6,10]])
 const hero=actor('festival'),prince=actor('prince','#edab46',2.38)
 scene.add(hero.root,prince.root)
 const mana=actor('mana')
 scene.add(mana.root);mana.root.position.set(-1.45,.09,-17.4);mana.pose(2,0)
 const people=Array.from({length:48},(_,i)=>{
    const a=actor(i===0?'dancer':i<=2?'drummer':i<5||i%9===1?'guard':i%3===0?'woman':'local',['#86405d','#256055','#3e5774','#bb5727','#a23527','#744234','#844334'][i%7],1.79+i%5*.083)
    a.sprite.material.transparent=true;a.sprite.material.alphaTest=.08
    scene.add(a.root)
    return a
 })
 const guide=leaders(scene)
 const lions=[0,1,2,3,4].map(lion)
 for(const l of lions)scene.add(l.root)
 const thread=new T.Mesh(new T.CylinderGeometry(.043,.043,1,6),new T.MeshBasicMaterial({color:0xffed94,depthTest:false,transparent:true}))
 thread.renderOrder=5
 for(const a of [hero,prince]){
    a.sprite.material.depthFunc=T.AlwaysDepth;a.sprite.material.transparent=true
    a.sprite.renderOrder=4
 }
 scene.add(thread)
 function animate(t:number,parade:number,flight:number,alarm:boolean,gate:boolean,close:boolean,price:number,detail=false){
   rays.visible=!alarm&&!gate
   mana.root.visible=gate
   reveal(hero.root.position.x,hero.root.position.z,price,price>=0)
   const runningAway=alarm&&!gate&&flight<0
   ground.material.color.set(gate?0xc49797:0xffffff)
   const running=flight>=0
   light.color.set(alarm?0xff9661:0xffe2ad)
   scene.fog!.color.set(alarm?0x9c5749:0xffd296)
   const show=parade>=0&&!gate
   marketLife(t,hero.root.position.z,show||gate)
   flutter(parade,alarm)
   people.forEach((a,i)=>{
     const k=i%2?1:-1,seed=i*17.43
     const patrol=i%4===2
     const speed=.45+(i%7)*.066
     const u=t*speed+seed
     let z=26.2-((i-5)*17%43)*.799+(patrol?Math.sin(u)*1.6:0)
     let x=k*(patrol?2.72+.43*Math.sin(seed):4.39+Math.sin(seed)*1.15)
     let direction=patrol?(Math.cos(u)>0?0:3):(k<0?2:1)
     let frame=patrol&&Math.abs(Math.cos(u))>.12?1+Math.floor((z+22)*3.84)%8:0
     if(!patrol&&Math.sin(u)>.72)direction=3
     if(i===0){x=-6.23;z=15.05;direction=[0,5,2,7,3,6,1,4][Math.floor(t*5)%8];frame=1+Math.floor(t*9)%8}
     if(i>0&&i<=2){
       x=k*7.69;z=-14.49;direction=k>0?6:7
       frame=1+(Math.floor((show?parade:t*.45)*8)+(i-1)*4)%8
     }
     if(i===3||i===4){x=k*8.45;z=-16;direction=k>0?1:2;frame=0}
     if(i>=43){x=k*(7.92+i%3*.58);z=-9.56-i%5*.965;direction=k>0?1:2;frame=0}
     if(i>=5&&i<43){
       if(Math.abs(z-23)<1.38)x=k*1.91
       if(k<0&&Math.abs(z-15.3)<2.25)x=patrol?-1.82:-3.02
       if(k>0&&Math.abs(z-4.6)<2.04)x=patrol?1.74:3.11
       if(i===8||i===11){x=k*12.52;z=8.52;direction=k>0?1:2;frame=0}
     }
     if(running||runningAway){
       const velocity=4+i%5*.67
       z=(((running?flight:parade)*velocity+i*11)%42)-17
       x=Math.sin(seed+t*.48)*5.67;direction=0;frame=1+Math.floor((z+17)*3.5)%8
       if(show)x=k*(3.6+Math.abs(x))
     }
     if(gate){
       // Stagger the waiting families along the carpet. Keep the meeting clear.
       const row=Math.floor(i/6),column=Math.floor(i/2)%3
       z=-18.7+row*1.68+Math.sin(seed)*.23
       x=k*(2.85+column*1.31+(row%2)*.53)+.12*Math.cos(seed)
       direction=column===0&&row<2?(k<0?7:6):3;frame=0
     }
     a.root.visible=(!show||i>0&&i<=4||i>=43||runningAway&&i<14)&&(!gate||i<30)
     if(!a.root.visible)return
     // Keep each pedestrian on its own clock, even when passing under the party.
     const gap=(p:T.Vector3)=>Math.hypot(p.x-x,(p.z-z)*.66)
     const separation=Math.min(gap(hero.root.position),gap(prince.root.position))
     const nearby=close&&z>hero.root.position.z-1.6
     const center=(hero.root.position.x+prince.root.position.x)*.5
     const between=close&&z>hero.root.position.z-4.2&&Math.abs(x-center)<1.48
     const hidden=price>=0||between||nearby&&(separation<2.37||z>hero.root.position.z+1.02)
     if(hidden&&i!==0){a.root.visible=false;return}
     a.sprite.material.opacity=show||gate||i===0&&!running||close?1:T.MathUtils.smoothstep(separation,.28,1.28)
     a.root.position.set(x,.08,z)
     a.sprite.material.color.set(alarm?0xffdecc:0xf5f3ef)
     const idle=frame===0&&!gate&&i>=5&&i%9!==1&&(t+seed)%(3.1+.22*(i%5))<.16
     if(i===0&&!running&&!gate&&!runningAway)a.pose(direction,frame,{t,action:'dance'})
     else a.pose(direction,idle?9:frame)
     if(i===0&&!running&&!gate&&!runningAway)a.root.position.y+=Math.abs(Math.sin(t*4))*.23
   })
   guide(parade,show,alarm,detail)
   lions.forEach((l,i)=>{
     l.root.visible=!gate
     const u=alarm?5.3+(running?flight+1.95:parade):Math.max(parade,0)
     const d=i-2
     const step=u*(5+i*.32)+i
     const flourish=show&&!alarm?Math.max(0,Math.sin((parade-1.82)*pi/2.1))*Number(parade<4):0
     l.root.position.x=d*2.74+(alarm?Math.sin(step*.67)*.79:Math.sin(u*2)*.16)
     l.root.position.z=-17.22+Math.min(4.38,u*1.14)-Math.abs(d)*.78+(alarm?Math.sin(step*.78)*1.49:0)+(running?Math.min(4,flight*1.3):0)
     l.root.rotation.y=alarm?Math.sin(step*.54)*1.13:-d*.135
     l.root.position.z+=flourish*(i===2?.85:-.39)
     l.root.rotation.y+=flourish*(i===2?-.57:-d*.175)
     if(show&&!alarm){
       const answer=Math.max(0,Math.sin((u-4.02-Math.abs(d)*.18)*pi/2.33))*(u<7?1:0)
       const turn=Math.sin(u*1.57-Math.abs(d)*.44)
       l.root.rotation.y+=turn*(i===2?.25:.37)-answer*d*.47
       l.root.position.x+=.23*turn
       l.root.position.z+=answer*(i===2?-.86:Math.abs(d)*.69)
     }
     l.dance(show||running?u:t*.32,alarm)
   })
   thread.visible=running
   if(running){
     const d=prince.root.position.clone().sub(hero.root.position)
     thread.material.color.set(d.length()>2.55?0xff5031:0xffed94)
     thread.position.copy(hero.root.position).addScaledVector(d,.5);thread.position.y+=1.18
     thread.scale.y=d.length();thread.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
   }
 }
 return {scene,animate,hero,prince,mana}
}
