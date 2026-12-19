import * as T from 'three'
import {part,oval,bake,lantern} from './scenery'
const slate=0x373143,black=0x34222b,brick=0x995440,red=0xb73623,teal=0x276262,gold=0xe6a34d
const {sin,cos,PI}=Math
function sky(){
 const c=document.createElement('canvas');c.width=1536;c.height=864
 const p=c.getContext('2d')!
 const gradient=p.createLinearGradient(0,0,0,480)
 ;['#341f3b','#ab4251','#ff8842','#ffd384','#a73f36'].forEach((s,i)=>gradient.addColorStop(i/4,s))
 p.fillStyle=gradient;p.fillRect(0,0,c.width,c.height)
 const halo=p.createRadialGradient(1050,154,50,1050,154,220)
 halo.addColorStop(0,'#ffb944c0');halo.addColorStop(1,'#ff9a3000')
 p.fillStyle=halo;p.fillRect(700,0,700,500)
 p.fillStyle='#fff4b2';p.beginPath();p.arc(1050,154,53,0,PI*2);p.fill()
 for(let i=0;i<65;i++){
   const x=770+sin(i*21.4)*784,y=122+sin(i*61)*97
   p.fillStyle=i%3?'#ffbc6a47':'#541e4145'
   p.fillRect(x,y,58+cos(i)*49,2+i%3)
 }
 for(let j=0;j<4;j++){
   p.fillStyle=['#c55445','#903648','#62273d','#3b2031'][j]
   p.beginPath();p.moveTo(0,570)
   for(let x=0;x<=1560;x+=12)p.lineTo(x,211+j*49+sin(x*.011+j)*39+sin(x*.034+j*4)*14+sin(x*.175)*4)
   p.lineTo(1560,570);p.fill()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 return map
}
// Paint the whole road once. The ruts and edge shadows stay anchored through camera moves.
function paving(){
 const c=document.createElement('canvas');c.width=1024;c.height=2048
 const p=c.getContext('2d')!
 let seed=79
 const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 p.fillStyle='#a67655';p.fillRect(0,0,1024,2048)
 for(let y=0;y<2048;y+=42)for(let x=-32+(y/42%2)*34;x<1024;x+=68){
   p.fillStyle=['#bb8762','#c69569','#cb986c','#c68d62'][Math.floor(rnd()*4)]
   p.fillRect(x,y,67,41)
   p.fillStyle='#fcd18d80';p.fillRect(x,y,67,1)
   if(rnd()>.82){
     p.strokeStyle='#97614290';p.beginPath();p.moveTo(x+23,y)
     p.lineTo(x+36,y+14);p.lineTo(x+34,y+17);p.lineTo(x+45,y+27);p.stroke()
   }
 }
 for(let i=0;i<39000;i++){
   p.fillStyle=i%2?'#62292c24':'#ffe39929';p.fillRect(rnd()*1024,rnd()*2048,1+rnd()*4,rnd()*2)
 }
 for(const k of [-1,1]){
   for(const x of [2.14,6.62])for(let j=0;j<44;j++){
     p.fillStyle=j%3?'#906449':'#a27556';p.fillRect(512+51.2*x*k-8,j*47,16,45)
   }
   for(let i=0;i<4;i++){
     p.fillStyle='#69322d26';p.fillRect(512+(3.7+i*.065)*51*k,0,3,2048)
   }
 }
 const wash=p.createLinearGradient(0,0,1024,0)
 ;['#32192cf2','#57233082','#783f2a08','#74283122','#401d30ee'].forEach((s,i)=>wash.addColorStop(i/4,s))
 p.fillStyle=wash;p.fillRect(0,0,1024,2048)
 for(let i=0;i<8;i++){
   const y=265*i
   p.fillStyle='#2c142c49';p.beginPath();p.moveTo(1024,y);p.lineTo(772+sin(i)*69,y+149)
   p.lineTo(772+sin(i)*69,y+292);p.lineTo(1024,y+144);p.fill()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const road=new T.Mesh(new T.PlaneGeometry(20,40),new T.MeshLambertMaterial({map}))
 road.rotation.x=-PI/2;road.position.set(0,-.018,-13)
 return road
}
function eaves(g:T.Group,x:number,y:number,z:number,w:number,d:number){
 for(const k of [-1,1]){
    const xx=x+k*w*.25
    part(g,slate,xx,y,z,w*.562,.28,d).rotation.z=-k*.343
    for(let j=0;j<=15;j++)part(g,0x58505b,xx,y+.17,z+(j/15-.5)*d,w*.569,.09,.105).rotation.z=-k*.343
    part(g,black,x+k*w*.507,y-.086*w,z,.22,.27,d+.14)
    for(const j of [-1,1]){
      part(g,teal,x+k*w*.25,y-.08,z+j*(d/2+.045),w*.57,.17,.16).rotation.z=-k*.343
      part(g,slate,x+k*w*.523,y-.086*w+.12,z+j*d*.5,.79,.19,.28).rotation.z=k*.38
    }
 }
 part(g,black,x,y+.093*w+.13,z,.29,.27,d+.36)
}
function gate(g:T.Group){
 for(let i=-14;i<=14;i++){
   const x=i*1.28
   const h=Math.abs(i)<3?4.22:5.21
   part(g,Math.abs(i)<3?black:0x9d6651,x,h/2,-27,1.28,h,1.91)
   if(Math.abs(i)>2)part(g,brick,x,5.49,-27,.89,.82,1.91)
 }
 for(let j=0;j<2;j++){
   const w=11.1-j*3.2,h=5.42+2.36*j
   part(g,brick,0,h,-27,w,2.41,4.1)
   part(g,black,0,h-.21,-24.87,w,.96,.19)
   for(let i=-4;i<=4;i++)part(g,red,i*(w-.39)/8,h,-24.73,.25,2.37,.24)
   part(g,gold,0,h-.84,-24.66,w+.21,.091,.125)
   eaves(g,0,h+1.43,-27,w+2,5.73)
 }
 for(const k of [-1,1]){
   lantern(g,k*2.66,3.66,-24.4)
   for(let j=0;j<3;j++)part(g,black,k*(4.18+j*.36),2.44,-24.74,.19,5.1,.25)
 }
}
export function rampart(scene:T.Scene){
 scene.background=sky();scene.add(paving())
 const g=new T.Group();scene.add(g)
 part(g,0x80523d,0,-.35,-11,64,.54,52)
 gate(g)
 for(const k of [-1,1]){
   for(let i=0;i<6;i++){
     const z=2.9-i*5.24+(k>0?.55:0),h=2.92+.73*cos(i*5+k)+((i===2&&k>0||i===4&&k<0)?2.15:0)
     const x=k*(10.64+.48*cos(i*3+k)),edge=x-k*2.37
     const plaster=[0xc38c62,0xb6794b,0xd3a374,0xad6442][(i+2+k)%4]
     part(g,plaster,x,h/2,z,4.7,h,5.03)
     part(g,0x765152,edge,.34,z,.21,.71,5.08)
     for(let j=-2;j<=2;j++){
       const zz=z+1.193*j
       part(g,black,edge-k*.095,h*.493,zz,.19,h,.14)
       if(j<2){
         part(g,black,edge-k*.056,h*.531,zz+.59,.12,h*.385,.93)
         for(let a=0;a<3;a++)part(g,i%3?0xa35935:0xe39240,edge-k*.136,h*.54,zz+.36+a*.23,.084,h*.3,.095)
       }
     }
     part(g,red,edge-k*.14,h-.28,z,.27,.3,5.27)
     part(g,gold,edge-k*.235,h-.49,z,.16,.068,5.27)
     eaves(g,x,h+.49,z,6.05,5.28)
     if((i+k+2)%3===0){
       for(const j of [-1,1]){
         part(g,black,edge-k*.82,1.19,z+j*1.95,.13,2.47,.13)
         lantern(g,edge-k*.82,1.73,z+j*1.71)
       }
       for(let n=0;n<8;n++)part(g,n%2?teal:0x814037,edge-k*.58,2.36,z-1.73+n*.5,1.42,.083,.49).rotation.z=k*.31
     }else{
       lantern(g,edge-k*.58,h-.91,z-1.42)
       const u=edge-k*.65
       part(g,black,u+k*.3,h-.32,z+1.57,1.94,.125,.14)
       const dye=i%2?red:teal
       part(g,dye,u,h-1.29,z+1.57,.89,1.85,.076)
       part(g,gold,u,h-1.26,z+1.64,.45,.45,.043).rotation.z=.785
       part(g,dye,u,h-1.26,z+1.69,.24,.24,.043).rotation.z=.785
     }
   }
   for(let i=0;i<93;i++){
     const x=(6.21+1.53*Math.abs(sin(i*71)))*k,z=3-i*.31
     part(g,i%3?brick:slate,x,.114,z,.24+i%7*.057,.22+i%4*.077,.46,true).rotation.z=i*13
   }
   for(const z of [-6.8,-17.2]){
     const x=k*7.39
     part(g,black,x,2.87,z,.13,5.78,.15)
     oval(g,gold,x,5.89,z,.23,.37,.22)
     part(g,red,x-k*.48,4.34,z,.97,2.34,.11)
     for(const j of [-1,1])part(g,gold,x-k*.48,4.34+j*.926,z+.068,.97,.084,.044)
     part(g,gold,x-k*.48,4.34,z+.073,.48,.48,.063).rotation.z=.785
   }
 }
 bake(g,false)
}
