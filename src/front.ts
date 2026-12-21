import {breach,ignition} from './breach'
import type {Stand,Order} from './tactics'
import {remnants} from './props'
import {aftershock} from './aftershock'
import {path} from './story'
import {fireline} from './flames'
import {film} from './lens'
import {automaton} from './automaton'
import {rampart} from './rampart'
import {battery,effects,mounted} from './siege'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {shaft,cord,rim,oval,bake} from './scenery'
import {actor} from './actors'
const V=T.Vector3
const stone=0x926352,black=0x241c28,steel=0x49404a,brass=0xffb946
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
export function battlefield(renderer:T.WebGLRenderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,16/9,.05,100)
 rampart(scene)
 scene.fog=new T.FogExp2(0xb6583e,.027)
 const light=new T.DirectionalLight(0xffd6ae,2.15);light.position.set(-12,11,-5)
 scene.add(light,new T.HemisphereLight(0xd5d7ff,0x895872,1.88))
 const wall=new T.Group(),rubble=new T.Group()
 scene.add(wall,rubble)
 for(let i=-8;i<=8;i++){
   block(wall,i%2?stone:0x855647,i*1.32,.55,5.7,1.31,1.37,5.6)
   for(let j=0;j<8;j++){
     block(wall,[0xb48169,0xb37c59,0xa67259,0xad7256][(i*7+j+64)%4],i*1.32,1.295,3.22+j*.699,1.303,.11,.683)
   }
   if(i%3!==0){
     const x=i*1.32
     block(wall,0x593c3b,x,1.76,3.1,1.291,.844,.718)
     for(let n=0;n<3;n++){
        const widths=n===1?[.303,.65,.303]:[.633,.633]
        let dx=x-.645
        for(const w of widths){
           block(wall,[0x926454,0x955e4b,0x9d6b53,0x815248][(n+48+i+Math.round(4*dx))&3],dx+w*.5,1.495+n*.263,3.107,w,.251,.745)
           dx+=w+.014
        }
     }
     block(wall,0x725152,x,2.169,3.1,1.319,.106,.86)
     block(wall,0xb18c72,x,2.25,3.1,1.307,.079,.827)
   }
 }
 for(let i=0;i<96;i++){
   const p=block(rubble,[stone,0x825343,0x70423b,0xb5886a,0x624344][i%5],Math.sin(i*38)*9,.131+(i%4)*.111,3+(i%9)*.68,.53+.137*(i%4),.39+(i%5)*.085,.442+.119*(i%3),i%3===1)
   p.rotation.set(i,i*.7,i*.3)
   if(Math.abs(p.position.x)<2.32&&p.position.z>3.25&&p.position.z<6.6)p.position.y=-.31
 }
 for(let i=0;i<188;i++){
    const x=9*Math.sin(i*61.6),z=3+(i%17)*.193
    if(Math.abs(x)<1.93&&z>3.69)continue
    const r=.089+(i%9)*.041
    block(rubble,[0x6b443f,0x8d5a48,0xab745c][i%3],x,.258+.13*Math.sin(i*.7),z,r*1.38,r*.73,r,true).rotation.y=i*.7
 }
 // Snapped beams outside the actors' close-up.
 for(const k of [-1,1]){
   cord(rubble,0x543335,[k*2.62,.34,5.24],[k*4.81,1.28,3.52],.162,.63)
   cord(rubble,0x935738,[k*2.41,.41,5.17],[k*3.83,.764,4.33],.076,.41)
   for(let j=0;j<5;j++){
     block(rubble,0x4b3540,k*(2.42+j*.135),.49,3.81+j*.173,.62,.123,.437).rotation.set(.24,.82,.16+j*.123)
   }
 }
 remnants(rubble)
 batch(wall);batch(rubble)
 // Filled grain sacks on the parapet and a signal strip tied to a lance.
 const sacks=new T.Group(),warningFlag=new T.Group(),ties:T.Group[]=[]
 scene.add(sacks,warningFlag)
 for(const k of [-1,1])for(let n=0;n<6;n++){
   const row=n<3?0:n<5?1:2
   const x=k*(2.77+((n<3?n:n<5?n-2.5:1)-1)*.92)
   const y=1.529+row*.284,z=3.737-row*.023
   const sack=oval(sacks,[0xb88658,0xa8744a,0xcc9761][n%3],x,y,z,.94,.325,.534)
   // Flatten the weave around the packed earth, keeping rounded ends.
   sack.geometry=sack.geometry.clone()
   const a=sack.geometry.attributes.position
   const soften=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v*2),.56)*.5
   for(let i=0;i<a.count;i++)a.setXYZ(i,soften(a.getX(i)),soften(a.getY(i)),soften(a.getZ(i)))
   sack.geometry.computeVertexNormals()
   cord(sacks,0x603520,[x-.369,y+.025,z+.253],[x+.369,y+.025,z+.253],.018)
   for(let i=-3;i<=3;i++)
     cord(sacks,0xf5c888,[x+i*.101,y+.067,z+.26],[x+i*.101+.029,y-.009,z+.26],.012)
   for(const s of [-1,1]){
     cord(sacks,0x663920,[x+.31*s,y-.1,z+.228],[x+.31*s,y+.11,z+.219],.022)
     cord(sacks,0x663920,[x+.31*s,y+.11,z+.219],[x+.31*s,y+.145,z-.17],.023)
   }
 }
 bake(sacks,false)
 shaft(warningFlag,0x713021,0,1.5,0,.044,3.02)
 shaft(warningFlag,0xd59b46,0,2.85,0,.082,.32)
 shaft(warningFlag,0xbbd5db,0,3.18,0,.138,.47,.01,6)
 for(let i=0;i<3;i++)shaft(warningFlag,0xe93013,0,2.54+i*.092,0,.094,.095)
 bake(warningFlag,false,true)
 for(let i=0;i<7;i++){
   const p=new T.Group(),h=.39-i*.028
   block(p,i%2?0xbf2211:0xe13a11,.125,0,0,.26,h,.035)
   block(p,brass,.125,h*.37,.022,.26,.021,.013)
   batch(p)
   p.position.set(i?.25:0,i?-.016:2.61,0)
   ;(ties.at(-1)??warningFlag).add(p);ties.push(p)
 }
 const poles=[-6.5,-2.13,2.13,6.5].map(x=>{
   const o=new T.Group();o.position.set(x,0,-6);scene.add(o)
   shaft(o,0x81574c,0,2.15,0,.259,4.3,.734,8)
   block(o,black,0,4.2,0,.61,.31,.65)
   for(let j=0;j<8;j++){
     const a=Math.PI*j*.25
     cord(o,0xb18964,[.236*Math.cos(a),.55,.236*Math.sin(a)],[.188*Math.cos(a),3.85,.188*Math.sin(a)],.042)
   }
   for(const h of [.24,.46,.74,3.45,3.76,4.19,4.39]){
     const r=h<1?.365:.304
     shaft(o,h===4.19?brass:steel,0,h,0,r,.115,1,8)
     shaft(o,0xd3994e,0,h+.08,0,r,.039,1,8)
   }
   rim(o,brass,0,4.212,.343,.151)
   block(o,0x842823,0,4.21,.324,.145,.145,.058).rotation.z=.785
   batch(o)
   return o
 })
 const wires=[0,1,2].map(i=>{const o=block(scene,0xecce98,road(i),4.16,-6,4.3,.085,.08);return o})
 const riders=Array.from({length:15},(_,i)=>{
   const a=mounted();scene.add(a.g)
   a.g.position.x=road(i%3)+(i%5-2)*.73
   return a
 })
 const formations=breach(scene,riders),flank=ignition(scene,riders)
 const boss=mounted(true);scene.add(boss.g)
 const puppet=automaton();scene.add(puppet.g)
 const defenders=Array.from({length:18},(_,i)=>{
   const a=actor('guard',i%2?'#98281f':'#b43125',1.54)
   scene.add(a.root);a.pose(3,0)
   a.root.position.set(road(i%3)+(Math.floor(i/3)%3-1)*1.07,.05,i>8?1.4:.34)
   return a
 })
 const fireCannon=battery(scene),effectsAt=effects(scene)
 const archer=actor('archer'),survivor=actor('weary','#116461'),an=actor('an','#9f3826',2.34),chen=actor('chen','#244357',2.48)
 const companions=[actor('prince','#d9a745'),actor('mana')]
 const enemy=actor('guard','#664039',2.03)
 for(const a of [archer,survivor,an,chen,enemy,...companions]){
   a.sprite.material.color.set(0xffd6c1)
   scene.add(a.root)
 }
 const crossbow=new T.Group();scene.add(crossbow)
 block(crossbow,black,0,0,0,.18,.19,1.64)
 block(crossbow,brass,0,.04,-.5,1.45,.11,.13)
 block(crossbow,steel,0,.18,0,.27,.33,.48)
 // Gold-edged chevrons point down the threatened road, including in monochrome.
 const signal=document.createElement('canvas')
 signal.width=128;signal.height=384
 const pen=signal.getContext('2d')!
 const fade=pen.createLinearGradient(0,0,128,0)
 for(const [p,a] of [[0,1],[.04,.67],[.3,.29],[.5,.17],[.7,.29],[.96,.67],[1,1]]){
   fade.addColorStop(p,'rgba(248,55,19,'+a+')')
 }
 pen.fillStyle=fade;pen.fillRect(0,0,128,384)
 pen.fillStyle='#ffc170'
 for(const u of [1,125])pen.fillRect(u,0,2,384)
 pen.strokeStyle='#ffcc6b';pen.lineWidth=4
 for(let y=30;y<375;y+=69){
   pen.beginPath();pen.moveTo(43,y);pen.lineTo(64,y+12);pen.lineTo(85,y);pen.stroke()
 }
 const warning=new T.CanvasTexture(signal)
 warning.colorSpace=T.SRGBColorSpace
 const danger=[0,1,2].map(i=>{
   const m=new T.Mesh(new T.PlaneGeometry(3.9,12),new T.MeshBasicMaterial({map:warning,transparent:true,opacity:.65,depthWrite:false,fog:false}))
   m.position.set(road(i),.09,-4);m.rotation.x=-Math.PI/2;scene.add(m);return m
 })
 const flames=fireline(scene)
 const sparks=Array.from({length:68},(_,i)=>{
   const m=new T.Mesh(ball,new T.MeshBasicMaterial({color:i%2?0xff942a:0xffdf66,transparent:true,depthWrite:false}))
   scene.add(m);return m
 })
 const smoke=Array.from({length:33},()=>{const a=new T.Mesh(ball,new T.MeshBasicMaterial({color:0x432933,transparent:true,depthWrite:false}));scene.add(a);return a})
 const tracer=new T.Mesh(new T.CylinderGeometry(.037,.021,1,5),new T.MeshBasicMaterial({color:0xfff6bc}))
 scene.add(tracer)
 const pin=new V(),aim=new V(),eye=new V(),look=new V()
 let last=-1
 let sky:ReturnType<typeof aftershock>|undefined
 const steady=matchMedia('(prefers-reduced-motion: reduce)')
 const follow=new V(),go=new V(),from=new V()
 let prevShot='',prevLane=-1,shiftAt=0
 function render(v:{plan?:Stand,order?:Order,delay:number,stage:number,dt:number,age:number,speaker:string,clock:number,t:number,lane:number,alert:number,range:number,act:number,team:boolean,fall:boolean,wire:number,damage:number,dialog:boolean,side:boolean,fallen:boolean,retreat:number,attack:boolean,impact:number,collapse:number,burn:number,line:number,down:number,deploy:number[],loss:boolean}){
   const {stage:s,t,lane,clock,alert,range,act,team,fall,wire,damage,dialog,side,fallen}=v
   const w=Math.round(renderer.domElement.clientWidth*Math.min(devicePixelRatio,1.5,1760/renderer.domElement.clientWidth))
   if(w&&Math.abs(renderer.domElement.width-w)>1)renderer.setSize(w,Math.round(w*9/16),false)
   const {age,speaker,line}=v
   const traveling=!steady.matches
   const dolly=traveling?T.MathUtils.smoothstep(age,0,3.84):0
   const upset=v.loss&&line<=3
   if(v.loss&&line===0){
     sky??=aftershock();sky(renderer,age,!traveling);prevShot='sky'
     return {x:50,y:50}
   }
   const cutting=v.collapse>=0,broken=s>4||fall&&!cutting,duel=s===6,ending=s===7
   const sink=T.MathUtils.smoothstep(v.collapse,.44,1.45)
   sacks.visible=path.west&&!broken;sacks.position.y=-sink*1.79
   warningFlag.visible=path.east&&s===2
   if(warningFlag.visible){
     warningFlag.position.set(road(alert),1.42,3.62)
     warningFlag.rotation.z=.11*Math.cos(t*5)
     ties.forEach((f,i)=>{f.rotation.z=.133*Math.sin(t*7-i*.95);f.rotation.y=.29*Math.cos(t*6-i*.93)})
   }
   wall.visible=!broken;wall.position.y=-sink*1.79;rubble.visible=broken||sink>.58
   const ignitionAge=v.burn<1.31?-1:v.burn-1.31
   effectsAt(t,v.collapse,ignitionAge,v.retreat,ending)
   const base=broken?.38:1.38
   const mo=broken?survivor:archer
   archer.root.visible=survivor.root.visible=false
   const targetX=road(lane)
   if(prevLane!==lane||s!==last){
     from.copy(mo.root.position);shiftAt=t;prevLane=lane
     if(last!==s||dialog)from.x=targetX
   }
   const q=T.MathUtils.smoothstep(t-shiftAt,0,.36)
   const x=dialog||!traveling?targetX:T.MathUtils.lerp(from.x,targetX,q)
   const moving=!dialog&&Math.abs(x-targetX)>.03
   mo.root.visible=!duel&&(s!==4||dialog||cutting)
   mo.root.position.set(upset?-.73:dialog?-.84:x,base,upset?4.46:broken?4.31:path.west&&!dialog?4.63:4.16)
   mo.sprite.material.rotation=0
   const meeting=ending&&clock>=1.94
   const startled=s===4&&!broken&&dialog&&line===0
   const facing=meeting?5:dialog?(upset||startled?2:5):moving?(targetX<x?6:7):3
   const step=moving?1+Math.floor(q*16)%8:0
   const action=v.order==='aid'?'reach':ending?(meeting?'look':'sit'):v.loss?(line===3?'mourn':line>3?'sit':'look'):
     startled?'draw':dialog?(s===3&&line===2?'lower':speaker==='莫潘'?'heart':'idle'):
     s===3&&act>0?'draw':s===5?'brace':'idle'
   mo.pose(facing,step,{t,age,action,run:moving,
     mood:ending||upset?'grief':startled||s===2&&dialog?'shocked':s===1&&line===5?'smile':dialog&&s<4?'worry':'resolve',grief:ending||v.loss||s===3,talking:speaker==='莫潘',silent:ending&&line===7,
     amount:action==='mourn'?T.MathUtils.smoothstep(age,.06,.71)*(1-T.MathUtils.smoothstep(age,1.82,2.65)):startled?T.MathUtils.smoothstep(age,0,.36):ending||!dialog?1:undefined})
   crossbow.visible=s===5&&!dialog
   crossbow.position.set(x+.34,base+1.16,3.65+act)
   an.root.visible=!broken||v.loss
   an.root.position.set(v.loss?.68:dialog?.92:1.57,base,dialog?4.12:5.35)
   an.sprite.material.rotation=0
   const prayer=s===1&&line===0
   const gesture=s===1&&line===5?'shy':prayer?'prayer':s===1&&line===4?'heart':
     s===2&&speaker==='安铁牛'?'point':s===4&&line===1?'reach':s===3&&line===1?'reach':s===0?'lift':'idle'
   if(an.root.visible)an.pose(v.loss?2:dialog?4:3,0,{
     mood:v.loss?'grief':gesture==='shy'?'bashful':s===1&&line===4?'smile':s===2||startled?'shocked':s===3?'resolve':'worry',
     t,age,action:v.loss?'lie':dialog?gesture:'idle',talking:speaker==='安铁牛',
     grief:v.loss||s===3,closed:v.loss&&(line>3||line===3&&age>.5)||prayer&&age>.46
   })
   if(cutting){
     const reach=T.MathUtils.smoothstep(v.collapse,.04,.73)
     const land=T.MathUtils.smoothstep(v.collapse,.59,1.33)
     mo.root.position.set(-1.02-.32*sink,1.38-sink*1.05,4.16)
     mo.pose(2,0,{t,action:'cover',amount:sink,closed:sink>.32})
     mo.sprite.material.rotation=-sink*1.46
     an.root.position.set(1.04-.54*reach,1.38+.35*Math.sin(reach*Math.PI)+.76*reach-.81*land,4.46)
     an.pose(1,0,{t,action:'cover',amount:reach,closed:sink>.55})
     an.sprite.material.rotation=reach*.77+land*.39
   }
   chen.root.visible=ending&&line>=5
   if(chen.root.visible){
     const bend=T.MathUtils.smoothstep(clock,1.19,2.12)
     const steps=1+Math.floor(Math.min(clock,1.25)*13)%8
     chen.pose(1,clock<1.19?steps:0,{t,age,action:clock<1.19?'idle':'kneel',amount:bend,talking:speaker==='陈持弓',grief:true})
     chen.root.position.set(.87+Math.max(0,1.19-clock)*3.91,.38,4.35)
   }
   companions.forEach((a,i)=>{a.root.visible=team&&!duel&&!ending;a.root.position.set(i?5.87:-5.87,base,4.6);a.pose(i?1:2,0)})
   const drop=(j:number)=>wire&(1<<j)?j===alert?T.MathUtils.smoothstep(v.impact,0,.76):1:0
   poles.forEach((p,i)=>{p.visible=s<=1;p.rotation.z=-1.46*drop(Math.min(i,2));p.rotation.x=i===3?1.47*drop(2):0;if(i===3)p.rotation.z=0})
   wires.forEach((o,i)=>{o.visible=s<=1;o.position.y=4.16-3.67*drop(i);o.rotation.z=.19*Math.sin(drop(i)*Math.PI)})
   fireCannon(s===2,alert,range,v.impact)
   defenders.forEach((a,i)=>{a.root.visible=s<4&&(s!==0||v.deploy[i%3]!==undefined)
     a.root.position.z=(i>8?1.4:.34)-(v.deploy[i%3]??0)*.44})
   danger.forEach((m,i)=>{m.visible=v.plan?!!v.plan.lines[i][0]&&v.plan.lines[i][0].eta<=1:!dialog&&alert===i&&s>=1&&s<=5;m.material.opacity=.69+.19*Math.sin(t*7)})
   const swing=v.attack?v.impact:0
   const drive=Math.sin(Math.PI*swing)
   riders.forEach((r,i)=>{
      const front=s===1||s===4||s===5
      r.g.visible=(!duel||i>=9)&&s!==2&&v.retreat<5
      const withdraw=Math.max(0,v.retreat-.31)
      const advance=front&&!dialog&&!cutting?Math.min(2.36,clock*.46):0
      const lead=i===0&&front&&!dialog&&!cutting
      // Maintain ranks instead of wrapping the leading horses back through followers.
      const travel=ending?withdraw*5:lead?range*11:advance
      const pace=ending?T.MathUtils.smoothstep(withdraw,0,.32):lead?1:advance>0&&advance<2.36?.26:0
      const rank=Math.floor(i/3)
      const z=ending?-7-rank*3.45-travel:-12.4-rank*3.66+travel
      r.g.position.set(lead?road(alert):road(i%3)+.64*Math.sin(i*41),0,lead?-10+travel+(s===4?Math.min(0,7.7-travel):0):z)
      r.g.scale.setScalar(lead?1.08:.93)
      r.g.rotation.z=lead&&s===4?T.MathUtils.smoothstep(swing,.45,.81)*.85:0
      r.g.rotation.y=T.MathUtils.smoothstep(v.retreat,0,.57)*Math.PI
      r.run(travel+.32*i,t+i,pace)
   })
   formations(v.plan,v.order,lane,v.delay,base,t,v.dt,x)
   flank(v.burn,t)
   enemy.root.visible=s===3&&!dialog&&!v.plan
   enemy.root.position.set(road(alert),.08,-9+range*10);enemy.pose(0,1+Math.floor(t*9)%8)
   puppet.g.visible=s===4&&!dialog&&!cutting||s===5&&dialog||v.loss&&v.line>=4
   const charge=s===4&&!dialog&&!cutting
   puppet.g.position.set(charge?x:0,.008,charge?1.54-(8.19-Math.min(7.7,range*11))*drive:0)
   puppet.g.rotation.y=v.loss?0:Math.PI+.19*drive;puppet.pose(t,swing)
   puppet.g.rotation.z=s===5?T.MathUtils.smoothstep(v.burn,1.51,2.81)*1.47:0
   boss.g.visible=duel||s===5&&v.burn>=0
   const sweep=clock*.87
   const laps=Math.floor((sweep+Math.PI/2)/Math.PI)
   const lateral=3.75*(laps*2+(laps%2?-1:1)*Math.sin(sweep))
   const pace=duel&&!dialog&&!fallen?(side?range<1?.87:.13:Math.abs(Math.cos(sweep))):0
   boss.g.position.set(duel?side?Math.sin(Math.min(clock,3.3)*1.5)*.43:Math.sin(sweep)*3.75:0,.006,duel?side?-5+range*6.2:-3:-12)
   boss.g.rotation.y=side?0:Math.tanh(Math.cos(sweep)*4)*1.17
   boss.run(side?range*6.2:lateral,t,pace,fallen?v.down:0)
   flames(t,v.retreat>=0?v.retreat:ignitionAge,ending,ending&&v.line>=4)
   sparks.forEach((m,i)=>{
     const u=(t*(.58+i%3*.1)+i*.317)%1
     const fire=(ignitionAge>=0||v.retreat>=0)&&i<46
     if(swing>.45&&swing<.85&&i<31){
       const q=(swing-.45)*2.5
       m.position.set(x+Math.cos(i)*q*2,1.32+(i%5)*q-2*q*q,-8.9+Math.min(7.7,range*11)+Math.sin(i)*q*2)
       m.scale.set(.067,.232,.067);m.material.opacity=1-q
       return
     }
     const spread=Math.min(1,Math.max(0,ignitionAge,v.retreat)*1.4)
     m.position.set(fire?(ending?3.74:0)+Math.sin(i*27)*spread*(ending?2.4:1.31):Math.cos(i*17)*8,fire?u*4.87:u*10,fire?(ending?-13:.4)+Math.cos(i*11)*1.1:-10+i%14)
     if(fire){
       m.position.x+=u*(.59+.4*Math.sin(8*u+i))
       m.scale.setScalar(.024+.056*(1-u));m.scale.y*=2.2
       m.rotation.z=-.38+.26*Math.sin(t*4+i)
     }else{m.rotation.z=0;m.scale.set(.066,.106,.066)}
     m.material.opacity=(1-u*.8)*(ending&&v.line>=4?.25:1)
   })
   smoke.forEach((a,i)=>{
     const u=(t*.085+i*.173)%1
     a.position.set((i%2?1:-1)*(6+i%4)+u*2,u*12,-13+(i%3)*4)
     a.scale.setScalar(2+u*4);a.material.opacity=.29*(1-u)
   })
   tracer.visible=act>0&&!dialog&&!v.plan&&[3,5,6].includes(s)
   pin.set(x,base+1.33,4.2)
   aim.set(x,1.48,-9+range*10)
   if(duel)aim.set(side?0:boss.g.rotation.y>0?-.5:.5,side?2.73:2.34,0).applyEuler(boss.g.rotation).add(boss.g.position)
   tracer.position.copy(pin).lerp(aim,.5);tracer.scale.y=aim.distanceTo(pin)
   tracer.quaternion.setFromUnitVectors(new V(0,1,0),aim.clone().sub(pin).normalize())
   eye.set(0,8.8,14.15);look.set(0,.54,-1.15)
   let shot='play'
   let focal=0
   if(dialog&&!duel){
     shot='line'
     const close=speaker==='安铁牛'||speaker==='莫潘'||s===1&&line===5||startled
     const lead=close?(speaker==='莫潘'||startled?-.56:.49):0
     const distance=close?5.28:6.42
     eye.set(lead*.23,base+(close?1.91:2.56),4.16+distance-.34*dolly)
     look.set(lead,base+(close?1.05:.82),4.16)
     focal=distance
   }
   if(duel){
     shot='duel'
     eye.set(0,3.25,side?8.8:10.2);look.set(0,1.88,-2.34)
     if(dialog&&side&&!fallen){
       shot='recognize'
       eye.set(-.47,2.41,6.84-.65*dolly)
       look.set(boss.g.position.x,2.48,1.16)
       focal=5.67
     }
   }
   if(v.plan){
     shot='command';eye.set(.15*x,8.8,14.48);look.set(.06*x,-.34,-.42)
     if(traveling&&v.order==='aid'){
       shot='aid';eye.set(x+.59,base+1.89,9.63);look.set(x+.41,base+.49,4.24);focal=5.42
     }
   }
   if(charge){
     eye.set(.53,8.21,14.83);look.set(0,1.17,-2.58-drive)
     if(v.attack&&traveling){
       shot='blade'
       const z=-10+Math.min(7.7,range*11)
       eye.set(x+(x>0?-1:1)*6.18,3.4,z+7.11)
       look.set(x,1.49,z+1.14);focal=7.5
     }
   }
   if(cutting){
     shot='cut';eye.set(-.47+.31*sink,3.38,9.82+.49*sink);look.set(-.16,2.38-sink*.97,4.28)
   }
   if(upset){
     shot='loss'
     const near=line===2||line===3
     eye.set(near?.64-.36*dolly:-.75,near?1.66:2.22,near?7.98-.31*dolly:9.47)
     look.set(near?-.16:.08,near?.98:.94,4.22)
     focal=near?3.82:5.2
   }else if(v.loss){
     shot='awakening';eye.set(1.86,2.34,9);look.set(-.28,2.15,.68);focal=8.86
   }
   if(s===5&&dialog){
     if(v.burn<0){
       shot='retreatOrder';eye.set(-2.25,2.64,10.51);look.set(-.87,1.21,4.26);focal=6.25
     }else{
       const flank=traveling?T.MathUtils.smoothstep(v.burn,.23,2.32):.38
       shot='flame';eye.set(-2.11+flank*3.39,3.42+flank*.53,11.23+flank*1.69)
       look.set(.15,1.58,-.2);focal=11
       mo.root.visible=false
     }
   }
   if(ending){
     shot='evening'
     const close=traveling?T.MathUtils.smoothstep(clock,1.38,4.85):0
     eye.set(-.11+.58*close,2.12-.44*close,10.67-1.78*close)
     look.set(.06,1.02+.07*close,4.35)
     focal=6.32-1.78*close
     if(line===2){shot='retreat';eye.set(.5,4.2,8.84);look.set(2.75,2.78,-10)}
     if(line===7&&clock>2.02){
       shot='silence';eye.set(.86,1.82,7.94-.29*dolly);look.set(-.54,1.41,4.35);focal=3.65
     }
   }
   // Keep the point of interest and the camera on the same exponential clock.
   // A cut changes both together, so a quick dialogue advance cannot whip the view.
   const blend=s!==last||prevShot!==shot||!traveling?1:1-Math.exp(-v.dt*6.7)
   prevShot=shot;last=s
   go.lerp(eye,blend);follow.lerp(look,blend)
   camera.position.copy(go)
   const shake=damage+(v.burn>1.33&&v.burn<1.71?.16:0)+(cutting?.14*sink:s===2&&v.impact>0?.21*(1-v.impact):0)
   if(shake>0&&traveling)camera.position.x+=Math.sin(t*107)*shake*.52
   camera.lookAt(follow);camera.updateMatrixWorld()
   light.intensity=ending?1.1:2.04
   if(focal>0){
     const d=camera.position.distanceTo(follow)
     film(renderer,scene,camera,d-1.08,d+1.14,focal>8?6.4:3.89,1)
   }
   else if(duel)film(renderer,scene,camera,5,15.6,10,1)
   else if(ending&&v.line===2)film(renderer,scene,camera,14,23,7,1)
   else if(cutting)film(renderer,scene,camera,4,8,5,1)
   else film(renderer,scene,camera,9,26,10,1)
   const proj=aim.project(camera)
   return {x:(proj.x+1)*50,y:(1-proj.y)*50}
 }
 return {render}
}
