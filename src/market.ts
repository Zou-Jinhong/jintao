import * as T from 'three'
import {bake,part,oval,lantern,dark,cream,gold,wood,red,tile} from './scenery'
const pi=Math.PI
// Paint the parade brocade at game start so the embroidery costs just one draw.
function carpet(){
 const cloth=document.createElement('canvas');cloth.width=1536;cloth.height=960
 const p=cloth.getContext('2d')!
 p.fillStyle='#a51e15';p.fillRect(0,0,1536,960)
 for(let j=0;j<960;j+=3){p.fillStyle=j%2?'#ffbc5811':'#530c0511';p.fillRect(0,j,1536,2)}
 function rosette(x:number,y:number,r:number,col:string){
   p.save();p.translate(x,y);p.scale(r,r);p.strokeStyle=col;p.lineWidth=.026
   for(const a of [.19,.48,.78,.86,1]){p.beginPath();p.arc(0,0,a,0,pi*2);p.stroke()}
   for(let i=0;i<16;i++){
     p.rotate(pi/8);p.beginPath()
     p.moveTo(0,.18);p.bezierCurveTo(-.36,.58,0,.69,0,.82);p.bezierCurveTo(0,.69,.36,.58,0,.18);p.stroke()
     p.fillStyle=col;p.beginPath();p.arc(0,.92,.035,0,pi*2);p.fill()
   }
   p.restore()
 }
 for(let i=0;i<5;i++)rosette(224+i*272,550-(i-2)**2*29,130,'#f48e39')
 for(const n of [7,17,66,76]){
   p.strokeStyle=n===17?'#56232a':'#ffca64';p.lineWidth=n===17?12:4;p.strokeRect(n,n,1536-n*2,960-n*2)
 }
 for(let i=0;i<32;i++)for(const y of [44,916]){
   p.save();p.translate(i*48+24,y);p.rotate(pi/4);p.fillStyle='#ffd977';p.fillRect(-11,-11,22,22)
   p.fillStyle='#692226';p.fillRect(-6,-6,12,12);p.restore()
 }
 for(const x of [46,1490])for(let j=1;j<19;j++)rosette(x,j*48+24,20,'#ffca64')
 const map=new T.CanvasTexture(cloth);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const mat=new T.MeshLambertMaterial({map})
 const rug=new T.Mesh(new T.PlaneGeometry(15.4,9.45),mat)
 rug.rotation.x=-pi/2;rug.position.set(0,.074,-13.38);rug.receiveShadow=true
 return rug
}
function sign(scene:T.Object3D,x:number,z:number,word:string,paint:string){
 const a=document.createElement('canvas');a.width=192;a.height=384
 const p=a.getContext('2d')!
 p.fillStyle=paint;p.fillRect(0,0,192,384)
 p.strokeStyle='#ffdd98';p.lineWidth=6;p.strokeRect(10,10,172,364);p.lineWidth=2;p.strokeRect(18,18,156,348)
 p.fillStyle='#fff0b4';p.textAlign='center';p.font='126px "KaiTi","STKaiti",serif'
 Array.from(word).forEach((s,i)=>p.fillText(s,96,157+i*151))
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(1.12,2.24),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 mesh.name=word;mesh.rotation.y=-Math.sign(x)*.46;mesh.position.set(x,2.74,z);scene.add(mesh)
}
function tree(g:T.Group,x:number,z:number,h:number){
 part(g,dark,x,h*.38,z,.34,h*.76,.35)
 for(let i=0;i<8;i++){
   const a=i*2.4,dx=Math.sin(a),dz=Math.cos(a)
   const y=h*(.74+.055*(i%4))
   part(g,wood,x+dx*.52,y-.69,z+dz*.52,.16,1.84,.17).rotation.set(.85*dz,0,-.85*dx)
   for(let j=0;j<4;j++){
     part(g,[0x576234,0x838030,0xa6a536,0xf1bb42][j],x+dx*(1+j*.22),y+j*.29,z+dz*1.36,2.46-j*.24,1.77-j*.21,2.5-j*.2,true)
   }
 }
}
function cart(g:T.Group,k:number){
 const x=9*k,z=9.85
 part(g,wood,x,.62,z,2.55,.29,1.32)
 for(const s of [-1,1]){
    part(g,dark,x,.87,z+s*.66,2.67,.26,.12)
    for(const i of [-1,1]){
      oval(g,dark,x+i*.82,.44,z+s*.69,.86,.87,.14)
      oval(g,0xc87939,x+i*.82,.44,z+s*.74,.65,.65,.14)
      oval(g,blackIron,x+i*.82,.44,z+s*.8,.25,.25,.11)
    }
 }
 for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
    const xx=x+i*.46,zz=z+j*.51-.25
    if(k<0){
      part(g,j?0xc48744:0x8c5436,xx,1.1,zz,.44,.61,.48)
      part(g,dark,xx,1.14,zz,.45,.09,.5)
    }else{
      oval(g,tile,xx,1.05,zz,.43,.51,.45)
      part(g,brass,xx,1.32,zz,.22,.13,.23)
      part(g,red,xx,1.4,zz,.25,.09,.26)
    }
 }
}
const blackIron=0x282435,brass=0xd28932
function shop(g:T.Group,sign:number,x:number,z:number,n:number){
 const silk=[0x955331,0x1a6968,0x932032,0x265368,0xbc6325][n%5]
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
   if(n===3&&sign===1){
     part(g,0xc4ddce,x-sign*2,1.18,zz,.7,.09,.13)
     part(g,gold,x-sign*1.6,1.17,zz,.13,.14,.26)
   }else if(n===2&&sign===-1){
     oval(g,0x623649,x-sign*1.85,1.35,zz,.55,.67,.55)
     part(g,brass,x-sign*1.85,1.56,zz,.49,.07,.46)
     oval(g,red,x-sign*1.85,1.71,zz,.31,.18,.31)
   }else if((n+sign)%2){
     const dye=[0xca3622,0xf5ac3f,0x216963][j%3]
     for(let r=0;r<3;r++)part(g,dye,x-sign*1.91,1.17+r*.16,zz,.89,.14,.51)
     part(g,gold,x-sign*1.91,1.4,zz,.14,.46,.53)
   }else{
     part(g,[0xe4842f,0xd84922,0xf4bc5f,0x798837][(j+n)%4],x-sign*1.91,1.26,zz,.53,.52,.56,true)
     part(g,0x693239,x-sign*1.45,1.35,zz,.38,.64,.41,true)
   }
 }
}

export function market(scene:T.Scene){
 const g=new T.Group();scene.add(g,carpet())
 const wings:T.Group[]=[]
 for(const k of [-1,1]){
   const wing=new T.Group()
   scene.add(wing);wings.push(wing)
   const labels=k<0?['香料','绢帛','酒肆','茶坊','陶坊','锦绣','胡饼','果肆']:['金银','胡饼','布庄','武具','香药','花市','彩绸','茶肆']
   ;[27.8,21.8,15.8,3.8,-2.2,-8.2,-14.2,-20.2].forEach((z,n)=>{
     const x=k*([9.5,10.4,10.1,9.75,11.3,13.6,13.7,13.7][n])
     shop(n===1||n===2?wing:g,k,x,z,n)
     if(n<=4){
       const xx=x-k*2.97
       part(n===1||n===2?wing:g,wood,xx+k*1.32,3.94,z-1.94,4.12,.15,.18)
       sign(n===1||n===2?wing:scene,xx,z-1.92,labels[n],n===2&&k<0?'#9f2421':n===3&&k>0?'#162e49':n%2?'#53312e':'#125653')
     }
   })
   // Cut away the near row while the camera looks into a side lane.
   const signs=[1,2].map(n=>wing.getObjectByName(labels[n])!)
   wing.remove(...signs)
   tree(wing,10.4*k,19.83,4.65)
   tree(wing,13.6*k,13,4.7)
   bake(wing);wing.add(...signs)
   shop(g,k,k*16.6,9.8,4)
   cart(g,k)
   for(const [x,z,h] of [[9.24,-.24,5.2],[10.1,-8,6.8],[10.4,-16.9,5.3],[7.9,28,5.6]])
      tree(g,x*k,z,h)
   for(let n=0;n<46;n++){
     const z=27.5-n*1.02
     for(let j=0;j<2;j++)part(g,[0xb89b7d,0xb59a84,0xc8b491,0xcbb18a][(n*7+j*3)%4],k*(4.42+j*1.27),.014,z,1.235,.026,.978)
     if(z> -8.55)part(g,0xa57d5f,k*3.72,.017,z,.099,.032,.99)
   }
   for(let n=0;n<5;n++)part(g,dark,k*(3.6+n*.65),.62,23,.17,2,.18).rotation.z=k*.64
   for(const y of [.45,.94])part(g,wood,k*4.95,y,23,3.68,.16,.23)
   for(const z of [25.7,17.8,1,-5.9,-18]){
     const x=k*(z<0?8.56:6.72)
     part(g,wood,x,2.5,z,.15,5,.16)
     part(g,gold,x,5.04,z,.27,.31,.27,true)
     part(g,red,x,3.32,z,1.02,2.78,.081)
     for(const j of [-1,1])part(g,gold,x,3.32+j*1.17,z+.054,1,.072,.041)
     part(g,gold,x,3.44,z+.062,.58,.58,.06).rotation.z=.78
     part(g,red,x,3.44,z+.108,.32,.32,.05).rotation.z=.78
     lantern(g,x-k*.86,4,z)
   }
   // Raised drum stands and weapon racks.
   for(const z of [-15.92,-17.31]){
     const x=k*7.19
     part(g,dark,x,.39,z,1.2,.74,1.06)
     oval(g,red,x,1.28,z,1.46,1.48,1.32)
     for(const [color,r,a] of [[gold,1.24,.36],[dark,1.13,.43],[cream,1.01,.51],[red,.38,.551]])
        oval(g,color,x,1.28,z+a,r,r,.26)
   }
 }
 for(let j=0;j<6;j++){
   const x=6.84+.13*j,z=1.65+.46*j
   part(g,wood,x,1.24,z,.083,2.45,.094).rotation.z=-.24
   oval(g,0xb6c3ce,x+.332,2.58,z,.142,.55,.14).rotation.z=-.24
   part(g,red,x+.27,2.24,z,.161,.35,.17)
 }
 for(const [c,r] of [[dark,1.43],[gold,1.34],[red,1.27],[gold,.94],[red,.88]]){
   const m=new T.Mesh(new T.CircleGeometry(r,32),new T.MeshLambertMaterial({color:c}))
   m.rotation.x=-pi/2;m.position.set(-6.23,.079+(1.44-r)*.018,15.05);m.receiveShadow=true;scene.add(m)
 }
 for(let i=-9;i<=9;i++){
    const h=4.36+i*i*.018
    part(g,dark,i*.88,h+.55,-19.45,.96,.051,.05).rotation.z=i*.041
    if(i%2===0)lantern(g,i*.88,h,-19.45)
    else part(g,i%3?0x257673:gold,i*.88,h+.18,-19.45,.39,.72,.065)
 }
 for(const k of [-1,1]){
    part(g,0xbc7544,10.94*k,2.38,-21,16,4.76,2)
    for(let j=0;j<14;j++)part(g,0xc4895a,(3.95+j*1.17)*k,5,-21,.73,.96,1.96)
    for(let i=0;i<4;i++){
       const x=(4.15+i*1.77)*k
       part(g,wood,x,2.25,-19.91,.22,4.59,.21)
       part(g,i%2?0x822532:0x175656,x,2.76,-19.72,1.38,3.18,.1)
       part(g,gold,x,2.76,-19.62,.69,.69,.09).rotation.z=.785
    }
    lantern(g,k*3.2,3.7,-19.6)
    part(g,dark,k*3.2,2.3,-20,.42,4.6,.48)
 }
 for(let j=-5;j<=5;j++){
   part(g,j%2?0x683325:wood,j*.56,2.25,-21,.53,4.45,.52)
   for(const h of [1,2.3,3.6])part(g,gold,j*.56,h,-20.72,.09,.09,.11)
 }
 for(let i=0;i<3;i++){
   part(g,red,0,5+i*1.55,-21,11-i*2,1.45,3)
   part(g,tile,0,5.85+i*1.55,-21,13-i*2,.49,4)
 }
 bake(g)
 return (x:number,z:number)=>{
   wings.forEach((wing,i)=>wing.visible=z>12.72||z<4.35||x*(i?1:-1)<5.76)
 }
}
