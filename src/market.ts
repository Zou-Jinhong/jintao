import {mat,merchant,produce} from './props'
import {paving,barricade,cart,banners,arch,jar} from './craft'
import * as T from 'three'
import {bake,part,oval,lantern,cord,shaft,rim,dark,cream,gold,wood,red,tile} from './scenery'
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
   const dye=i%4===0?cream:silk
   part(g,dye,x-sign*2.13,2.22,zz,.1,.31,.49)
   oval(g,dye,x-sign*2.13,2.079,zz,.116,.312,.469)
   part(g,gold,x-sign*2.194,2.244,zz,.045,.044,.48)
   if(i%2===0)shaft(g,gold,x-sign*2.14,1.865,zz,.042,.17,.53,6)
 }
 for(const k of [-1,1]){
   shaft(g,wood,x-sign*2,1.142,z+k*2,.088,2.314)
   for(const y of [.23,.339,1.96,2.19])shaft(g,0xc18034,x-sign*2,y,z+k*2,.108,.068)
   for(const j of [0,1,2,3]){
     const xx=x+sign*(.47+j*1.212)
     part(g,dark,xx,1.66,z+k*2.93,.923,1.53,.128)
     for(let a=-2;a<=2;a++)part(g,0xb76535,xx+a*.15,1.66,z+k*3.016,.05,1.47,.081)
     for(let a=-1;a<=1;a++)part(g,0xae5532,xx,1.66+a*.43,z+k*3.046,.938,.068,.063)
   }
   for(const h of [.17,.42])part(g,tile,x+sign*2.44,h,z+k*2.952,4.68,.238,.154)
   part(g,red,x+sign*2.43,3.24,z+k*2.952,4.73,.19,.23)
   part(g,gold,x+sign*2.43,3.1,z+k*2.952,4.73,.062,.2)
 }
 part(g,wood,x-sign*1.75,.52,z,1,1,4)
 part(g,dark,x-sign*1.75,1,z,1.25,.12,4.25)
 for(const y of [.19,.83])part(g,0xc88643,x-sign*2.275,y,z,.118,.058,4.07)
 for(let j=-2;j<=2;j++){
   part(g,dark,x-sign*2.284,.5,z+j*.79,.13,.69,.077)
   part(g,gold,x-sign*2.355,.68,z+j*.79,.049,.072,.074,true)
 }
 for(let j=0;j<6;j++){
   const zz=z-1.45+j*.57
   if(n===3&&sign===1){
     if(j>=3)continue
     const angle=.19*Math.sin(j*9)
     part(g,0xc4ddce,x-sign*2,1.18,zz,.7,.09,.13).rotation.y=angle
     part(g,gold,x-sign*1.6,1.17,zz,.13,.14,.26)
     part(g,0x48222d,x-sign*1.37,1.17,zz,.32,.11,.115)
     oval(g,gold,x-sign*1.19,1.17,zz,.104,.134,.128)
   }else if(n===2&&sign===-1){
     jar(g,x-sign*1.78,1.06,zz,j%2?.776:.888,j%2?0x60344a:0x237575)
     shaft(g,cream,x-sign*2.21,1.141,zz,.067,.163,1.5,10)
   }else if((n+sign)%2){
     const dye=[0xca3622,0xf5ac3f,0x216963][j%3]
     for(let r=0;r<3;r++)part(g,dye,x-sign*1.91,1.17+r*.16,zz,.89,.14,.51)
     part(g,gold,x-sign*1.91,1.4,zz,.14,.46,.53)
     for(let row=0;row<3;row++){
       const u=1.156+row*.16
       part(g,dark,x-sign*2.362,u,zz,.021,.032,.466)
       for(let j=-1;j<=1;j++)part(g,cream,x-sign*2.368,u+.048,zz+j*.166,.032,.039,.039).rotation.x=.785
     }
   }else{
     produce(g,x-sign*1.96,1.062,zz,j+n,n===1&&sign>0||n===6&&sign<0)
   }
 }
}

export function market(scene:T.Scene){
 const g=new T.Group();scene.add(g,carpet());paving(scene)
 const calculator=merchant(scene)
 mat(g,-6.23,15.05)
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
   barricade(g,k)
   for(const z of [25.7,17.8,1,-5.9,-18]){
     const x=k*(z<0?8.56:6.72)
     part(g,wood,x,2.5,z,.15,5,.16)
     part(g,gold,x,5.04,z,.27,.31,.27,true)
     banners(g,x,z+.094,3.37,.938,2.62,z===1?0x174b57:red)
     lantern(g,x-k*.86,4,z)
   }
   // Raised drum stands and weapon racks.
   for(const z of [-15.92,-17.31]){
     const x=k*7.19
     part(g,dark,x,.39,z,1.2,.74,1.06)
     oval(g,red,x,1.28,z,1.46,1.48,1.32)
     rim(g,dark,x,1.28,z+.398,.63)
     for(let i=0;i<20;i++)part(g,gold,x+.58*Math.sin(i*.31416),1.28+.58*Math.cos(i*.31416),z+.504,.083,.083,.079,true)
     for(const k of [-1,1])cord(g,wood,[x+k*.48,.82,z+.642],[x-k*.384,1.685,z+.691],.034)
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
       banners(g,x,-19.72,2.76,1.38,3.18,i%2?0x822532:0x175656)
    }
    lantern(g,k*3.2,3.7,-19.6)
    part(g,dark,k*3.2,2.3,-20,.42,4.6,.48)
 }
 arch(g)
 bake(g)
 return (x:number,z:number,age:number,active:boolean)=>{
   calculator(age,active)
   wings.forEach((wing,i)=>wing.visible=z>12.72||z<4.35||x*(i?1:-1)<5.76)
 }
}
