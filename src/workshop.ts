import * as T from 'three'
import {bake,cord,oval,part,rim,shaft} from './scenery'
import {film} from './lens'
import {note} from './music'
import {checkpoint,path,remember} from './story'
import {aligned,plans,solution,turn} from './mechanism'

const bronze=0xb56a2d,gilt=0xf1b64f,light=0xffdf91,ink=0x20131c,jade=0x12686b,blue=0x0e333f
const rad=Math.PI/3
function disc(g:T.Group,c:number,x:number,y:number,z:number,r:number,h:number,n=32){
 const m=shaft(g,c,x,y,z,r,h,1,n);m.rotation.x=Math.PI/2;return m
}
function gildedBow(){
 const g=new T.Group()
 // Planks, an open reckoning scroll, knots and wood shavings
 for(let i=-5;i<=5;i++){
   const y=i*1.27
   part(g,[0x603124,0x743726,0x512525][(i+6)%3],0,y,-.62,20,1.26,.42)
   for(let j=0;j<26;j++){
     const v=Math.sin(i*7+j*33)
     part(g,j%3?0x57291f:0x83422a,v*9,y+(j-13)*.046,-.404,1.64+v,.009,.008).rotation.z=.014*v
   }
 }
 for(const k of [-1,1]){
   part(g,0xdca558,k*7,2.3,-.29,2.02,5,.04)
   for(let i=0;i<8;i++){
     const x=k*(6.16+i*.24)
     part(g,0x984829,x,2.32,-.26,.012,4.6,.01)
     for(let j=0;j<12;j++){
       part(g,0x613128,x+k*.09,1.17+j*.24,-.25,.116,.021,.01).rotation.z=.3*Math.sin(i*j)
       if((j+i)%3)part(g,ink,x+k*.08,1.19+j*.24,-.24,.018,.13,.01)
     }
   }
   shaft(g,0xe5b367,k*6.08,2.3,-.13,.154,5.2)
   shaft(g,bronze,k*6.08,2.3,-.13,.09,5.62)
   for(let i=0;i<3;i++){
     const x=k*(5.47+.47*i)
     cord(g,0xaa562c,[x-k*1.4,-5,-.11],[x,-1,-.11],.053)
     cord(g,0x678893,[x,-1,-.11],[x+k*.21,-.4,-.11],.178,.018)
     for(let j=0;j<4;j++)disc(g,gilt,x-k*.04*j,-1-.114*j,-.08,.075,.105,8)
   }
 }
 // Bow stock, twin rails and bound, recurved limbs
 part(g,0x752519,0,0,-.09,1.56,11,.5)
 part(g,ink,0,0,.18,.42,11,.09)
 for(const k of [-1,1]){
   for(const d of [.23,.65,.73])part(g,d===.65?bronze:gilt,k*d,0,.216,.042,11,.09)
   const limb=[[.28,2.38],[1.56,2.5],[2.5,2.47],[3.44,2.21],[4.36,1.76],[5.2,1.44],[5.84,1.37],[6.48,1.6],[6.86,2.08]]
   for(let j=1;j<limb.length;j++){
     const [x,y]=limb[j-1],[u,v]=limb[j]
     const r=.39-.023*j
     cord(g,0x812018,[k*x,y,.07],[k*u,v,.07],r,(r-.019)/r)
     oval(g,bronze,k*x,y,.07,r*2.03,r*2.03,r*2.03)
     for(const d of [-1,0,1])cord(g,d?gilt:ink,[k*x,y+d*r*.63,.07+r],[k*u,v+d*(r-.02)*.63,r+.05],d?.029:.07)
     if(j%2===0)for(let n=0;n<4;n++){
       const a=n*.107
       cord(g,n===2?ink:bronze,[k*(x+a*(u-x)),y+a*(v-y),.07],[k*(x+(a+.065)*(u-x)),y+(a+.065)*(v-y),.07],r+.018)
     }
   }
   oval(g,gilt,6.83*k,2.04,.1,.51,.51,.54)
   cord(g,light,[k*6.81,1.98,.14],[0,-2.78,.14],.027)
   for(let i=0;i<15;i++)part(g,i%4?0x4e201b:bronze,0,-1.97-i*.21,.25,1.37,.165,.16).rotation.z=k*.082
 }
 part(g,blue,0,2.5,.34,1.82,.9,.3)
 for(let j=0;j<3;j++)disc(g,[bronze,ink,gilt][j],0,2.49,.52+.08*j,.58-j*.15,.09,8)
 disc(g,0xd72713,0,2.49,.78,.167,.09,8)
 // Mortised lacquer frame and engraved trim
 for(const k of [-1,1]){
   disc(g,bronze,k*3.14,0,.24,1.78,.32,12)
   disc(g,blue,k*3.14,0,.43,1.68,.118,12)
   part(g,gilt,0,k*1.55,.4,7.76,.11,.17)
   part(g,bronze,0,k*1.42,.45,8.14,.05,.13)
   for(let i=-9;i<=9;i++){
     part(g,0x42aaa1,i*.39,k*1.34,.56,.101,.101,.036).rotation.z=Math.PI/4
   }
 }
 part(g,blue,0,0,.255,7.8,3.08,.46)
 for(const x of [-3.14,0,3.14]){
   disc(g,ink,x,0,.508,1.51,.055,48)
   for(let n=0;n<36;n++){
     const a=n*rad/6
     part(g,n%6?bronze:light,x+1.535*Math.sin(a),1.535*Math.cos(a),.6,.038,n%6?.076:.166,.04).rotation.z=-a
   }
   for(const k of [-1,1])cord(g,light,[x+.21*k,1.81,.9],[x,1.41,.9],.081,.16)
   part(g,gilt,x,1.78,.91,.24,.24,.15).rotation.z=Math.PI/4
 }
 bake(g,false,true)
 return g
}
function wheel(offset:number){
 const g=new T.Group()
 disc(g,0x613224,0,0,.64,1.366,.18,48)
 disc(g,gilt,0,0,.74,1.322,.076,48)
 disc(g,blue,0,0,.79,1.249,.054,48)
 rim(g,bronze,0,0,.83,1.054)
 for(let j=0;j<18;j++){
   const a=j*rad/3,u=Math.sin(a),v=Math.cos(a)
   const tooth=a+offset
   part(g,j%3?bronze:gilt,Math.sin(tooth)*1.444,Math.cos(tooth)*1.444,.69,.23,.316,.21).rotation.z=-tooth
   part(g,j%3?gilt:light,Math.sin(tooth)*1.464,Math.cos(tooth)*1.464,.807,.172,.235,.032).rotation.z=-tooth
   if(j%3){
     disc(g,gilt,u*1.195,v*1.195,.847,.042,.07,8)
     continue
   }
   const x=.72*u,y=.72*v
   part(g,bronze,x,y,.874,.395,.82,.08).rotation.z=-a
   oval(g,j===0?0xcd3819:jade,x,y,.923,.358,.73,.145).rotation.z=-a
   for(const k of [-1,1]){
     const q=a+k*rad*.37
     cord(g,gilt,[x,y,.91],[.798*Math.sin(q),.798*Math.cos(q),.91],.076,.44)
     disc(g,light,Math.sin(q)*.86,Math.cos(q)*.86,.9,.062,.083,10)
   }
   disc(g,light,1.14*u,1.14*v,.91,.153,.095,12)
   disc(g,ink,1.14*u,1.14*v,.97,.11,.079,12)
 }
 disc(g,ink,0,0,.915,.501,.19,12)
 rim(g,gilt,0,0,1,.422)
 disc(g,bronze,0,0,1.042,.311,.127,8)
 disc(g,light,0,0,1.114,.224,.048,8)
 part(g,blue,0,0,1.147,.31,.069,.033).rotation.z=.54
 bake(g,false,true)
 const gem=new T.Mesh(new T.IcosahedronGeometry(.198,1),new T.MeshPhongMaterial({color:0xff4127,specular:0xffebac,shininess:12}))
 gem.position.set(0,1.14,1.047);g.add(gem)
 return {g,gem}
}
export function workshop(renderer:T.WebGLRenderer,exit:()=>void){
 const el=(id:string)=>document.getElementById(id)!
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,16/9,.1,32)
 scene.background=new T.Color(ink)
 const sun=new T.DirectionalLight(0xffe8b8,2.26),ember=new T.PointLight(0xff9941,23,9)
 sun.position.set(-6,9,6)
 scene.add(new T.HemisphereLight(0xfff1cc,0x9c94ca,1.28),sun,ember,gildedBow())
 const wheels=[-1,0,1].map(k=>{
   const item=wheel(k===0?rad/6:0)
   scene.add(item.g);item.g.position.x=k*3.14
   return item
 })
 const buttons=Array.from(el('wheels').querySelectorAll('button'))
 const steady=matchMedia('(prefers-reduced-motion: reduce)')
 let level=0,steps=0,dials:number[]=[],solved=false,t=0
 const description=()=>level?'这一回不看算帛。让手指记住，哪一格会牵动哪一格。':'在算房泡了十来天。只差这半分，弩箭就不会偏了。'
 function status(){
   solved=dials.every(aligned)
   el('benchTitle').textContent='算房 · 六分轮　'+(level+1)+' / 2　·　'+steps+' 手'
   el('complete').hidden=!solved
   el('complete').textContent=level?'收起算帛 · 回小院':'校准下一组'
   el('resetWheel').hidden=el('nextWheel').hidden=solved
   el('suggest').textContent=solved?(level?'直觉计算已习得　·　练弓更稳，望山瞄准范围增大。':'咔哒。三枚铜销同时落进了槽里。'):description()
   buttons.forEach((b,i)=>{
     b.disabled=solved
     b.classList.toggle('aligned',aligned(dials[i]))
     b.textContent=['1　左轮','2　中轮','3　右轮'][i]+(aligned(dials[i])?'　◆':'　◇')
   })
   if(solved){
     note(550,.48,.08);note(825,.54,.08,.12)
     if(level){
       path.trained=true;checkpoint(0)
       remember('莫潘 · 算房','写满整卷算帛的事，刚才手指一下就做完了。要是人的心思也有这样一道算式……')
     }
   }
 }
 function reset(){
   dials=plans[level].slice();steps=0
   wheels.forEach(({g},i)=>g.rotation.z=-rad*dials[i])
   remember('莫潘 · 算房',description());status()
 }
 function push(i:number){
   if(solved)return
   dials=turn(dials,i);steps++;note(324+64*i,.14,.07,0,94);status()
 }
 buttons.forEach((button,i)=>button.onclick=()=>push(i))
 el('shop').onclick=e=>{
   if(e.target!==el('shop'))return
   const r=el('shop').getBoundingClientRect()
   const x=(e.clientX-r.left)/r.width*2-1,y=1-(e.clientY-r.top)*2/r.height
   const i=wheels.findIndex(({g})=>{
     const p=new T.Vector3(g.position.x,0,.88).project(cam)
     return Math.hypot((x-p.x)*16/9,y-p.y)<.36
   })
   if(i>=0)push(i)
 }
 el('nextWheel').onclick=()=>{
   const moves=solution(dials)
   el('suggest').textContent='先拨'+['左','中','右'][moves[0]]+'轮。最少还需 '+moves.length+' 手。'
 }
 el('out').onclick=exit
 el('complete').onclick=()=>{if(level)exit();else{level=1;reset()}}
 el('resetWheel').onclick=reset
 return {
   start(){level=0;reset()},
   key(k:string){if(k==='Escape')exit();else if(k.toLowerCase()==='r')reset();else push(+k-1)},
   render(dt:number){
     t+=dt
     const w=Math.min(1650,Math.round(renderer.domElement.clientWidth*devicePixelRatio))
     if(w&&Math.abs(renderer.domElement.width-w)>1)renderer.setSize(w,Math.round(w*9/16),false)
     const drift=steady.matches?0:Math.sin(t*.46)
     ember.position.set(-4+.4*drift,2.9,2.1+.07*Math.sin(6*t))
     cam.position.set(drift*.41,-2.96,12.52);cam.lookAt(0,-.22,.52)
     wheels.forEach(({g,gem},i)=>{
       const error=-rad*dials[i]-g.rotation.z
       g.rotation.z+=error*(1-Math.exp(-dt*16))
       gem.material.color.set(aligned(dials[i])&&Math.abs(error)<.1?0x67fff4:0xff3720)
     })
     film(renderer,scene,cam,11.37,12.6,2.72)
   }
 }
}
