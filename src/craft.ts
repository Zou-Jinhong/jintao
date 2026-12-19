import * as T from 'three'
import {part,oval,rim,shaft,cord,wood,gold,red,dark,cream} from './scenery'
const {PI,sin,cos}=Math
const ink=0x332232,brass=0xc5843f,jade=0x146063
export function cart(g:T.Group,k:number){
 const x=9*k,z=9.85
 for(let i=-2;i<=2;i++)part(g,i%2?wood:0xa7572d,x,.64,z+i*.245,2.64,.13,.23)
 for(const s of [-1,1]){
   part(g,dark,x,.52,z+s*.44,2.7,.18,.14)
   for(const h of [.774,.994])part(g,wood,x,h,z+s*.616,2.7,.143,.082)
   for(let i=-2;i<=2;i++){
     part(g,brass,x+i*.612,.913,z+s*.626,.077,.444,.097)
     part(g,ink,x+i*.612,.99,z+s*.697,.048,.05,.038)
   }
   for(const i of [-1,1]){
     const xx=x+i*.826,zz=z+s*.747
     rim(g,ink,xx,.443,zz,.424)
     rim(g,0xac5729,xx,.443,zz+s*.032,.39)
     for(let j=0;j<6;j++)part(g,wood,xx,.44,zz,.772,.048,.069).rotation.z=j*PI/6
     shaft(g,dark,xx,.44,zz,.134,.243).rotation.x=PI/2
     shaft(g,gold,xx,.44,zz+s*.123,.092,.058).rotation.x=PI/2
   }
   part(g,wood,x+1.31*s,.81,z,.097,.29,1.24)
 }
 for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
    const xx=x+i*.47,zz=z+j*.516-.258
    if(k<0){
      const dy=.04*sin(i*83+j)
      oval(g,j?0xd58f48:0xc98e5a,xx,1.003+dy,zz,.564,.72,.553)
      shaft(g,0xe2b476,xx,1.37+dy,zz,.058,.166,1.8)
      shaft(g,0x643527,xx,1.328+dy,zz,.09,.042)
      part(g,red,xx,1.141+dy,zz+.236,.162,.164,.019).rotation.z=.785
      part(g,cream,xx,1.141+dy,zz+.249,.072,.071,.017).rotation.z=.785
    }else jar(g,xx,.72,zz,i%2?.684:.753,0x3c3a4a)
 }
}
export function jar(g:T.Group,x:number,y:number,z:number,s:number,c:number){
 shaft(g,c,x,y+s*.24,z,.205*s,.476*s,1.56,12)
 shaft(g,c,x,y+s*.574,z,.321*s,.196*s,.74,12)
 shaft(g,c,x,y+s*.711,z,.24*s,.1*s,.61,12)
 shaft(g,gold,x,y+s*.641,z,.264*s,.032*s,.94,12)
 shaft(g,0x5c2925,x,y+s*.796,z,.165*s,.134*s)
 shaft(g,red,x,y+s*.905,z,.213*s,.13*s,.66)
 shaft(g,brass,x,y+.85*s,z,.22*s,.034*s)
}
export function barricade(g:T.Group,k:number){
 for(let i=0;i<5;i++){
   const x=k*(3.61+i*.66)
   for(const side of [-1,1]){
     const u=x+.075*side,z=23
     cord(g,i%2?0x773d26:0x8d5331,[u,0,z+side*.541],[u,1.382,z-side*.52],.096,.83)
     cord(g,ink,[u,1.372,z-side*.52],[u,1.48,z-side*.604],.095)
     cord(g,0x646477,[u,1.467,z-side*.604],[u,1.726,z-side*.81],.095,.021)
     for(let n=0;n<3;n++)cord(g,0xe0a561,[u,.68+n*.068,z-side*n*.054],[u,.736+n*.068,z-side*(n+.77)*.054],.111)
   }
 }
 shaft(g,dark,k*4.94,.73,23,.142,3.71).rotation.z=PI/2
 for(const i of [-1,1])shaft(g,brass,k*4.94+i*1.75,.73,23,.156,.104).rotation.z=PI/2
}
export function banners(g:T.Group,x:number,z:number,y:number,w:number,h:number,c:number){
 // Pleated silk, gilded borders, layered lozenges and a fringe in front of the pole.
 for(let n=-4;n<=4;n++){
   const u=x+n*w/9,d=z+.029*cos(n*2),dy=-.037*Math.abs(n)
   part(g,c,u,y+dy,d,w/9+.006,h,.061).rotation.y=.29*sin(n*2)
   for(const k of [-1,1])part(g,gold,u,y+dy+k*h*.422,d+.053,w/9+.002,h*.029,.032)
   part(g,brass,u,y+dy-h*.528,d,w*.06,h*.057,.036)
 }
 part(g,brass,x,y+h*.488,z,w*1.21,.085,.1)
 for(const [r,mat,depth] of [[.54,gold,.084],[.432,jade,.101],[.325,c,.12],[.166,gold,.137]]){
   part(g,mat,x,y,z+depth,w*r,w*r,.023).rotation.z=.785
 }
 for(const s of [-1,1]){
   for(const j of [-1,1]){
     part(g,cream,x+s*w*.328,y+j*w*.33,z+.114,w*.071,w*.071,.029).rotation.z=.785
     part(g,gold,x+s*w*.282,y+j*w*.59,z+.107,w*.324,.041,.039).rotation.z=.754*s*j
   }
 }
}
export function arch(g:T.Group){
 for(let i=-5;i<=5;i++){
   const x=i*.56
   part(g,i%2?0x652b22:0x7a3627,x,2.23,-21,.545,4.46,.52)
   for(let n=0;n<6;n++)part(g,brass,x,.39+n*.666,-20.7,.099,.097,.069,true)
 }
 for(const y of [.35,2.35,4.17])part(g,ink,0,y,-20.664,6.12,.145,.128)
 for(const k of [-1,1]){
    const x=k*3.24
    shaft(g,red,x,2.52,-19.96,.285,4.94,1,16)
    for(const y of [.27,.68,3.93,4.27])shaft(g,y<1?0x755558:gold,x,y,-19.96,.34,.133)
    part(g,dark,x,.219,-19.96,.91,.424,.91)
    part(g,brass,k*.527,2.293,-20.555,.47,.47,.108).rotation.z=.785
    rim(g,gold,k*.527,2.064,-20.413,.191)
    for(let n=0;n<14;n++){
       const xx=(3.94+1.17*n)*k
       for(const j of [0,1,2])part(g,j%2?0x9c694a:0xa87450,xx,.153+j*.333,-19.935,1.146,.314,.233)
    }
 }
 for(let i=0;i<2;i++){
   const y=4.74+i*2.16,w=13.5-i*3
   part(g,0x7d2f24,0,y+.6,-21,w-2.6,2.18,2.37)
   part(g,dark,0,y+.66,-19.786,w-2.41,1.22,.086)
   for(let j=-8;j<=8;j++){
     const x=(w-2.87)*j/16
     part(g,j%2?wood:red,x,y+.56,-19.68,.169,1.81,.18)
     part(g,j%2?jade:brass,x,y+1.11,-19.518,.394,.217,.463)
   }
   for(let j=-18;j<=18;j++){
     const r=w/37,xx=r*j,bend=.61*(j/18)**6
     part(g,0x303344,xx,y+1.66+bend,-21,r+.012,.198,4.8)
     part(g,0x544e59,xx,y+1.81+bend,-21,r*.46,.16,4.85)
     part(g,jade,xx,y+1.482+bend,-18.746,r+.012,.212,.21)
     part(g,gold,xx,y+1.376+bend,-18.641,r+.008,.046,.089)
   }
 }
}
export function paving(scene:T.Scene){
 const a=document.createElement('canvas');a.width=1024;a.height=2048
 const p=a.getContext('2d')!
 let seed=4147
 const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 p.fillStyle='#926746';p.fillRect(0,0,1024,2048)
 for(let y=0;y<2050;y+=44){
   for(let x=y%88?-39:0;x<1024;x+=81){
      const c=['#c9a580','#cfa67c','#cca278','#d6b18a','#ccab88'][Math.floor(rand()*5)]
      p.fillStyle=c;p.fillRect(x,y,80,43)
      p.fillStyle='#f9d2ab';p.fillRect(x+1,y+1,78,1)
      p.fillStyle='#9767458a';p.fillRect(x+79,y,1,43)
      if(rand()<.27){
        p.strokeStyle='#946e593b';p.beginPath();p.moveTo(x+8,y+43);p.lineTo(x+15,y+29);p.lineTo(x+19,y+31);p.lineTo(x+26,y+21);p.stroke()
      }
   }
 }
 for(let i=0;i<55000;i++){
   p.fillStyle=i%2?'#713f3320':'#ffffe728'
   p.fillRect(rand()*1024,rand()*2048,1+rand()*4,rand()*1.9)
 }
 for(const s of [-1,1]){
   p.fillStyle='#7b504a'
   p.fillRect(512+s*177-7,0,14,2048)
   for(let n=0;n<122;n++){
     p.fillStyle='#c5a772';p.save();p.translate(512+s*177,n*17);p.rotate(.785);p.fillRect(-4,-4,8,8);p.restore()
   }
   for(const i of [1,2,3,4,5]){p.fillStyle='#66392b16';p.fillRect(512+s*(82+i*2),0,2,2048)}
 }
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const mesh=new T.Mesh(new T.PlaneGeometry(21.6,43.2),new T.MeshLambertMaterial({map}))
 mesh.rotation.x=-PI/2;mesh.position.set(0,.007,12.95);mesh.receiveShadow=true;scene.add(mesh)
}
