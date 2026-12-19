import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {actor} from './actors'
import {clamp} from './physics'
const V=T.Vector3
const ochre=0xab6941,stone=0x926352,black=0x241c28,steel=0x49404a,red=0xad261d,brass=0xffb946
export const road=(i:number)=>(i-1)*4.3
const box=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(.5),mats=new Map<number,T.MeshLambertMaterial>()
function block(g:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,rounded=false){
 if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}))
 const m=new T.Mesh(rounded?ball:box,mats.get(c))
 m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
}
const lit=new T.MeshLambertMaterial({vertexColors:true})
function batch(g:T.Group){
 const all:T.BufferGeometry[]=[]
 for(const m of [...g.children]){
   if(!(m instanceof T.Mesh))continue
   m.updateMatrix()
   const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
   geo.applyMatrix4(m.matrix);geo.deleteAttribute('uv')
   const rgb=new Float32Array(geo.attributes.position.count*3)
   for(let i=0;i<rgb.length;i+=3)m.material.color.toArray(rgb,i)
   geo.setAttribute('color',new T.BufferAttribute(rgb,3))
   all.push(geo);g.remove(m)
 }
 g.add(new T.Mesh(mergeGeometries(all),lit));all.forEach(v=>v.dispose())
}
function mounted(chief=false){
 const g=new T.Group(),hide=chief?0x37202a:0x633834,plate=chief?brass:steel
 block(g,hide,0,1,0,1.1,1,2.28,true)
 block(g,plate,0,1.17,.61,1.04,.85,1.18,true)
 block(g,hide,0,1.48,.88,.53,1.06,.52).rotation.x=.36
 block(g,hide,0,1.8,1.29,.58,.62,.96,true)
 block(g,red,0,1.77,1.5,.5,.11,.5)
 block(g,plate,0,1.84,0,.88,.96,.6)
 block(g,black,0,2.54,.1,.62,.54,.5)
 block(g,plate,0,2.78,.05,.78,.27,.78)
 block(g,plate,0,2.46,.37,.49,.2,.1)
 block(g,red,0,3,-.1,.13,.39,.35)
 for(const k of [-1,1]){
   block(g,plate,k*.52,2.17,0,.39,.46,.68)
   block(g,black,k*.19,2,1.25,.14,.36,.14).rotation.z=-.3*k
   block(g,brass,k*.15,2.62,.36,.13,.055,.05)
   block(g,steel,k*.48,1.36,0,.25,.72,.3)
 }
 block(g,black,.74,2.12,0,.078,3.62,.085).rotation.z=-.18
 block(g,0xffd9a0,1.08,3.97,0,.19,.59,.12,true).rotation.z=-.18
 batch(g)
 const legs=[0,1,2,3].map(i=>block(g,hide,i%2?.29:-.29,.49,i>1?.58:-.58,.2,.98,.24))
 return {g,run:(t:number)=>{legs.forEach((p,i)=>p.rotation.x=.64*Math.sin(t+(i%2)*1.7+(i>1?3:0)))}}
}
function automaton(){
 const g=new T.Group()
 for(const k of [-1,1]){
   block(g,steel,.37*k,.83,0,.42,1.73,.61)
   block(g,black,.37*k,.24,.11,.57,.43,.88)
   block(g,0x977452,.79*k,2.16,0,.47,1.66,.51).rotation.z=k*.24
   block(g,0xd5be9c,k*.77,2.81,0,.87,.55,.88,true)
   block(g,black,k*.36,2.95,-.46,.26,1.37,.36)
 }
 block(g,steel,0,2.18,0,1.32,1.45,.89)
 block(g,brass,0,2.28,.47,.47,.47,.12).rotation.z=.78
 block(g,black,0,3.36,0,.84,.8,.8)
 block(g,0xdbba89,0,3.76,0,1,.16,.97)
 block(g,0xff3116,0,3.42,.42,.68,.14,.06)
 batch(g)
 const blade=new T.Group();blade.position.set(1,1.55,0);g.add(blade)
 block(blade,black,0,.14,0,.11,3.88,.1);block(blade,0xe5e0d0,0,2.46,0,.37,1.46,.12)
 return {g,blade}
}
export function battlefield(renderer:T.WebGLRenderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,16/9,.05,100)
 const sky=document.createElement('canvas');sky.width=960;sky.height=540
 const ctx=sky.getContext('2d')!
 const grad=ctx.createLinearGradient(0,0,0,260)
 ;['#562535','#e0572c','#ffc07b','#754039'].forEach((c,i)=>grad.addColorStop(i/3,c))
 ctx.fillStyle=grad;ctx.fillRect(0,0,960,540);ctx.fillStyle='#ffe4a2'
 ctx.beginPath();ctx.arc(675,96,40,0,Math.PI*2);ctx.fill()
 for(let j=0;j<3;j++){
   ctx.fillStyle=['#ab493d','#853236','#5f2c33'][j]
   ctx.beginPath();ctx.moveTo(0,440)
   for(let x=0;x<=980;x+=20)ctx.lineTo(x,105+j*36+Math.sin(x*.016+j)*23+Math.sin(x*.105)*9)
   ctx.lineTo(980,440);ctx.fill()
 }
 const texture=new T.CanvasTexture(sky);texture.colorSpace=T.SRGBColorSpace;scene.background=texture
 scene.fog=new T.FogExp2(0xb6583e,.034)
 const light=new T.DirectionalLight(0xffcd87,2.15);light.position.set(-12,11,-5)
 scene.add(light,new T.HemisphereLight(0xffe2c2,0x8f5163,1.76))
 const city=new T.Group(),wall=new T.Group(),rubble=new T.Group()
 scene.add(city,wall,rubble)
 block(city,0xa37758,0,-.24,-10,64,.4,51)
 for(const k of [-1,1]){
   for(let i=0;i<7;i++){
     const z=4-i*5.6,h=2.6+Math.sin(i*8+k)*1.2
     block(city,ochre,k*10.3,h/2,z,5,h,5)
     for(const j of [-1,1])block(city,steel,k*10.3+j*1.47,h+.5,z,3.56,.32,5.63).rotation.z=-j*.42
     for(let j=0;j<4;j++)block(city,black,k*7.74,h*.55,z-1.7+j,.18,.92,.55)
   }
   for(let i=0;i<24;i++)block(city,i%2?stone:ochre,k*2.16,.001,2-i*1.12,.21,.035,1.06)
   for(let j=0;j<4;j++){
     const x=k*(7.6+j*2.6),z=-10-j*4
     block(city,black,x,3.5,z,.13,7,.13)
     block(city,red,x+.56*k,5.5,z,1.12,2.55,.09)
     block(city,brass,x+.56*k,5.67,z+.06,.44,.44,.08).rotation.z=.785
   }
 }
 for(let i=0;i<3;i++){
   block(city,red,0,2+2*i,-29,10-2*i,3,5)
   block(city,black,0,3.55+2*i,-29,13-2*i,.65,6.8)
 }
 for(let i=0;i<120;i++){
   const x=Math.sin(88*i)*9,z=3-(i*17%117)*.21
   block(city,i%3?0x875b49:0xc99461,x,.005,z,.16+i%4*.09,.025,.084)
 }
 for(let i=-8;i<=8;i++){
   block(wall,i%2?stone:0x855647,i*1.32,.55,5.7,1.31,1.37,5.6)
   block(wall,0xab7860,i*1.32,1.29,5.7,1.3,.12,5.58)
   if(i%3!==0)block(wall,stone,i*1.32,1.76,3.1,1.29,1,.73)
 }
 for(let i=0;i<96;i++){
   const p=block(rubble,i%2?stone:0x684244,Math.sin(i*38)*9,.1+(i%4)*.13,3+(i%9)*.68,.9,.79,.62)
   p.rotation.set(i,i*.7,i*.3)
 }
 batch(city);batch(wall);batch(rubble)
 const poles=[-6.5,-2.13,2.13,6.5].map(x=>{
   const o=new T.Group();o.position.set(x,0,-6);scene.add(o)
   block(o,stone,0,2.15,0,.37,4.3,.42);block(o,black,0,4.2,0,.61,.31,.65)
   return o
 })
 const wires=[0,1,2].map(i=>{const o=block(scene,0xecce98,road(i),4.16,-6,4.3,.085,.08);return o})
 const riders=Array.from({length:15},(_,i)=>{
   const a=mounted();scene.add(a.g)
   a.g.position.x=road(i%3)+(i%5-2)*.73
   return a
 })
 const boss=mounted(true);scene.add(boss.g)
 const puppet=automaton();scene.add(puppet.g)
 const defenders=Array.from({length:18},(_,i)=>{
   const a=actor('guard',i%2?'#98281f':'#b43125',1.54)
   scene.add(a.root);a.pose(3,0)
   a.root.position.set(road(i%3)+(Math.floor(i/3)%3-1)*1.07,.05,i>8?1.4:.34)
   return a
 })
 const machines=[0,1,2].map(i=>{
   const g=new T.Group();scene.add(g);g.position.set(road(i),0,-9)
   block(g,black,0,1,0,1.82,.91,1.69)
   for(const k of [-1,1])block(g,brass,k*.68,.58,0,.48,1.25,1.32,true)
   block(g,steel,0,1.85,1,.63,.62,2.99).rotation.x=-.22
   block(g,black,0,2.15,2.49,.51,.51,.11);batch(g);return g
 })
 const archer=actor('archer'),survivor=actor('festival'),an=actor('guard','#9f3826',2.34),chen=actor('guard','#244357',2.48)
 const companions=[actor('prince','#d9a745'),actor('mana')]
 const enemy=actor('guard','#664039',2.03)
 for(const a of [archer,survivor,an,chen,enemy,...companions])scene.add(a.root)
 const crossbow=new T.Group();scene.add(crossbow)
 block(crossbow,black,0,0,0,.18,.19,1.64)
 block(crossbow,brass,0,.04,-.5,1.45,.11,.13)
 block(crossbow,steel,0,.18,0,.27,.33,.48)
 const danger=[0,1,2].map(i=>{
   const m=new T.Mesh(new T.PlaneGeometry(3.9,12),new T.MeshBasicMaterial({color:0xf84118,transparent:true,opacity:.34,depthWrite:false}))
   m.position.set(road(i),.09,-4);m.rotation.x=-Math.PI/2;scene.add(m);return m
 })
 const sparks=Array.from({length:68},(_,i)=>{
   const m=new T.Mesh(ball,new T.MeshBasicMaterial({color:i%2?0xff942a:0xffdf66,transparent:true}))
   scene.add(m);return m
 })
 const smoke=Array.from({length:33},()=>{const a=new T.Mesh(ball,new T.MeshBasicMaterial({color:0x432933,transparent:true,depthWrite:false}));scene.add(a);return a})
 const tracer=new T.Mesh(new T.CylinderGeometry(.037,.021,1,5),new T.MeshBasicMaterial({color:0xfff6bc}))
 scene.add(tracer)
 const pin=new V(),aim=new V(),eye=new V(),look=new V()
 let last=-1
 function render(v:{stage:number,clock:number,t:number,lane:number,alert:number,range:number,act:number,team:boolean,fall:boolean,wire:number,damage:number,dialog:boolean,side:boolean,fallen:boolean,retreat:boolean,deploy:number[],loss:boolean}){
   const {stage:s,t,lane,clock,alert,range,act,team,fall,wire,damage,dialog,side,fallen}=v
   const w=Math.round(renderer.domElement.clientWidth*Math.min(devicePixelRatio,1.5,1760/renderer.domElement.clientWidth))
   if(w&&Math.abs(renderer.domElement.width-w)>1)renderer.setSize(w,Math.round(w*9/16),false)
   const broken=s>4||fall,duel=s===6,ending=s===7
   wall.visible=!broken;rubble.visible=broken
   const base=broken?.38:1.38
   const mo=broken?survivor:archer
   archer.root.visible=survivor.root.visible=false
   const x=road(lane)
   mo.root.visible=!duel&&(s!==4||dialog)
   mo.root.position.set(dialog?-.84:x,base,broken?4.31:4.16)
   mo.pose(dialog?2:3,act>0?10:0)
   crossbow.visible=s===5&&!dialog
   crossbow.position.set(x+.34,base+1.16,3.65+act)
   an.root.visible=!broken||v.loss
   an.root.position.set(v.loss?1.72:dialog?1.04:1.57,base,dialog?4.12:5.4)
   an.sprite.material.rotation=v.loss?Math.PI*.47:0
   an.pose(dialog?1:3,0)
   chen.root.visible=ending&&clock>0;chen.pose(1,clock<2?1+Math.floor(clock*11)%8:0)
   chen.root.position.set(1.04+Math.max(0,2-clock)*2.4,.38,4.35)
   companions.forEach((a,i)=>{a.root.visible=team&&!duel&&!ending;a.root.position.set(i?4.82:-4.82,base,4.85);a.pose(i?1:2,0)})
   poles.forEach((p,i)=>{p.visible=s<=1;p.rotation.z=(i%2?1:-1)*((wire&(1<<Math.min(i,2)))?1.4:0)})
   wires.forEach((o,i)=>{o.visible=s<=1;o.position.y=(wire&(1<<i))?.69:4.16})
   machines.forEach((g,i)=>{g.visible=s===2;g.position.y=alert===i&&damage>0?.24:0})
   defenders.forEach((a,i)=>{a.root.visible=s<4&&(s!==0||v.deploy[i%3]!==undefined)
     a.root.position.z=(i>8?1.4:.34)-(v.deploy[i%3]??0)*.44})
   danger.forEach((m,i)=>{m.visible=!dialog&&alert===i&&s>=1&&s<=5;m.material.opacity=.25+.12*Math.sin(t*9)})
   riders.forEach((r,i)=>{
      const front=s===1||s===4||s===5
      r.g.visible=(!duel||i>=9)&&s!==2
      r.g.position.z=ending?-6-i*.99-clock*3:-11-(i%5)*2.27+(front&&!dialog?((clock*1.4+i)%4):0)
      if(i===0&&front&&!dialog){
        r.g.position.set(road(alert),0,-10+range*11);r.g.scale.setScalar(1.13)
      }else {r.g.position.x=road(i%3)+(i%5-2)*.73;r.g.scale.setScalar(.93)}
      r.g.rotation.y=v.retreat?Math.PI:0
      r.run(t*8+i)
   })
   enemy.root.visible=s===3&&!dialog
   enemy.root.position.set(road(alert),.08,-9+range*10);enemy.pose(0,1+Math.floor(t*9)%8)
   puppet.g.visible=s===4&&!dialog||s===5&&clock<3
   puppet.g.position.set(s===4?x:0,.08,s===4?2.35-act*11:0)
   puppet.g.rotation.y=Math.PI;puppet.blade.rotation.z=-.4-act*6.8
   puppet.g.rotation.z=s===5?Math.min(1.5,clock*.98):0
   boss.g.visible=duel||s===5&&!dialog
   boss.g.position.set(duel?side?Math.sin(clock*1.5)*.69:Math.sin(clock*.87)*3.75:0,.07,duel?side?-5+range*6.2:-3:-12)
   boss.g.rotation.y=side?0:Math.cos(clock*.87)>0?1.08:-1.08
   boss.g.rotation.z=fallen?-1.42:0
   boss.run(clock*7)
   sparks.forEach((m,i)=>{
     const u=(t*(.58+i%3*.1)+i*.317)%1
     const fire=(s===5&&clock<3||s===7&&v.retreat)&&i<34
     m.position.set(fire?Math.sin(i*27):Math.cos(i*17)*8,fire?u*5.5:u*10,fire?ending?-28:0:-10+i%14)
     m.scale.setScalar(fire?.64*(1-u):.066);m.scale.y*=fire?3:1.6;m.material.opacity=1-u*.8
   })
   smoke.forEach((a,i)=>{
     const u=(t*.085+i*.173)%1
     a.position.set((i%2?1:-1)*(6+i%4)+u*2,u*12,-13+(i%3)*4)
     a.scale.setScalar(2+u*4);a.material.opacity=.29*(1-u)
   })
   tracer.visible=act>0&&!dialog&&[3,5,6].includes(s)
   pin.set(x,base+1.33,4.2)
   aim.set(x,1.48,-9+range*10)
   if(duel)aim.set(side?0:boss.g.rotation.y>0?-.5:.5,side?2.57:2.16,0).applyEuler(boss.g.rotation).add(boss.g.position)
   tracer.position.copy(pin).lerp(aim,.5);tracer.scale.y=aim.distanceTo(pin)
   tracer.quaternion.setFromUnitVectors(new V(0,1,0),aim.clone().sub(pin).normalize())
   eye.set(0,8.8,14.15);look.set(0,1.15,-2.15)
   if(dialog&&!duel){eye.set(0,base+3.45,12.1);look.set(0,base+.97,4.37)}
   if(duel){eye.set(0,3.25,side?8.8:10.2);look.set(0,1.88,-2.34)}
   if(ending){eye.set(0,2.55,11.3);look.set(.2,1.44,4.35)}
   if(s!==last){camera.position.copy(eye);last=s}
   camera.position.lerp(eye,.17)
   if(damage>0)camera.position.x+=Math.sin(t*107)*damage*.52
   camera.lookAt(look);camera.updateMatrixWorld()
   light.intensity=ending?1.1:2.04
   renderer.render(scene,camera)
   const proj=aim.project(camera)
   return {x:(proj.x+1)*50,y:(1-proj.y)*50}
 }
 return {render}
}
