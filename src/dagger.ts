import * as T from 'three'
import {part,shaft,rim,oval,bake,cord} from './scenery'
import {film} from './lens'
import {shadowMap} from './light'

const {sin,cos,PI}=Math
const gold=0xe3a648, light=0xffe297, dark=0x522922, brass=0xa25a2b
const teal=0x085861, ink=0x112433, enamel=0x1ab4a8, vermilion=0xae2825

function silk(){
 const canvas=document.createElement('canvas')
 canvas.width=1536;canvas.height=720
 const p=canvas.getContext('2d')!
 const bg=p.createLinearGradient(0,15,900,720)
 for(const [i,c] of ['#27152a','#702237','#46152a','#7b2c39','#441429'].entries())bg.addColorStop(i/4,c)
 p.fillStyle=bg;p.fillRect(0,0,1536,720)
 for(let j=0;j<720;j+=3){p.fillStyle=j%2?'#ffcc8b13':'#180d1b22';p.fillRect(0,j,1536,1)}
 for(let row=-1;row<9;row++)for(let col=-1;col<14;col++){
   p.save();p.translate(col*120+(row%2)*60,row*90)
   p.strokeStyle='#ed854523';p.lineWidth=1.6
   for(let j=0;j<8;j++){
     p.rotate(PI/4)
     p.beginPath();p.moveTo(0,4);p.bezierCurveTo(19,21,6,27,0,37)
     p.bezierCurveTo(-6,27,-19,21,0,4);p.stroke()
   }
   p.restore()
 }
 for(const y of [62,658]){
   p.fillStyle='#331828';p.fillRect(0,y-23,1536,46)
   p.fillStyle='#c79050'
   for(const s of [-1,1])for(const d of [18,26])p.fillRect(0,y+d*s,1536,3)
   for(let j=0;j<40;j++){
     p.save();p.translate(j*41,y);p.rotate(PI/4)
     p.lineWidth=3;p.strokeStyle='#b9824d';p.strokeRect(-8,-8,16,16);p.fillRect(-3,-3,6,6);p.restore()
   }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 return map
}

// Four bevels converge on one point. The ripples follow the blade's curve.
function blade(){
 const geo=new T.BufferGeometry(),v:number[]=[],c:number[]=[],idx:number[]=[]
 const tint=new T.Color()
 for(let j=0;j<=120;j++){
   const u=j/120,r=.242*(1-u**3.4)**.78,dy=.24*u**3
   const bands=[-1,-.79,-.21,0,.17,.76,1]
   for(const [k,h] of bands.entries()){
     const p=j*7+k
     v.push(.83-u*3.66,dy+h*r,.18+.126*(1-Math.abs(h))*(1-u**8))
     tint.setHex([0x8299aa,0x374052,0x73839c,0xecffff,0x86a5b4,0xbdced1,0xf8f5d8][k]).toArray(c,p*3)
     if(j&&k)idx.push(p-8,p-7,p,p,p-1,p-8)
   }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
 geo.setIndex(idx);geo.computeVertexNormals()
 const metal=new T.MeshPhongMaterial({vertexColors:true,shininess:38,specular:0xaaaabb})
 metal.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 steel;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n steel=position.xy;')
   shader.fragmentShader='varying vec2 steel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float x=steel.x,y=steel.y;
     float ripple=sin(y*152.+4.*sin(x*6.+y*13.)+sin(x*31.+y*5.)+1.7*sin(x*14.-y*9.));
     diffuseColor.rgb*=.94+.125*ripple;
   `)
 }
 return new T.Mesh(geo,metal)
}
function jewel(g:T.Group,x:number,y:number,z:number,r:number){
 oval(g,dark,x,y,z,r*2.15,r*2.15,.075)
 rim(g,light,x,y,z+.042,r)
 oval(g,teal,x,y,z+.051,r*1.72,r*1.72,.092)
 oval(g,enamel,x-.015,y+.02,z+.084,r*1.36,r*1.2,.048)
 oval(g,0xe7ffdb,x-r*.33,y+r*.37,z+.114,.036,.04,.014)
}
function knife(){
 const g=new T.Group()
 // Horn hilt, foil wire winding and a winged crossguard.
 oval(g,ink,1.67,0,.226,1.97,.334,.323)
 for(let j=0;j<14;j++){
   const x=1.02+j*.097,r=.157-.032*cos(j*.51)
   shaft(g,j%2?0x302535:0x4f303a,x,0,.23,r,.108,.96,12).rotation.z=PI/2
   shaft(g,j%3?brass:light,x-.038,0,.23,r+.007,.019,1,12).rotation.z=PI/2-.07
 }
 for(const x of [.949,1.061,2.22,2.278,2.365]){
   shaft(g,gold,x,0,.229,.208,.073,1,12).rotation.z=PI/2
 }
 for(const s of [-1,1]){
   cord(g,brass,[.867,0,.216],[.71,s*.466,.21],.138,.47)
   cord(g,light,[.87,0,.31],[.68,s*.48,.254],.035,.61)
   oval(g,gold,.675,s*.466,.204,.228,.117,.148)
   oval(g,light,.582,s*.45,.214,.092,.115,.087)
   for(let i=0;i<4;i++)oval(g,light,.839-i*.022,s*(.199+i*.054),.33-i*.012,.048,.061,.038)
 }
 part(g,gold,.88,0,.325,.324,.324,.066).rotation.z=.785
 jewel(g,.88,0,.394,.112)
 oval(g,gold,2.515,0,.23,.535,.441,.424)
 jewel(g,2.526,0,.428,.135)
 rim(g,gold,2.833,0,.235,.104)
 for(let j=0;j<2;j++){
   const chain=[[2.91,0,.23],[3.11,-.02*j,.15],[3.26,-.143-.05*j,.12],[3.286,-.42-.047*j,.118],[3.141,-.679,.117]]
   for(let i=1;i<chain.length;i++)cord(g,j?brass:vermilion,chain[i-1],chain[i],.031)
 }
 oval(g,gold,3.12,-.706,.121,.143,.17,.17)
 for(let i=-4;i<=4;i++)cord(g,i%2?0xcb3020:0xfe6333,[3.11,-.767,.12],[2.67+i*.041,-1.23+i*.029,.105],.027,1.3)
 bake(g,false,true)
 const bevel=blade(),reverse=bevel.clone()
 reverse.scale.z=-1;reverse.position.z=.36
 g.add(bevel,reverse)
 return g
}
function scabbard(){
 const g=new T.Group()
 for(let i=0;i<32;i++){
   const u=i/32,x=.947-3.704*u,y=.2*u**3,r=.285*(1-.39*u**3)
   const trim=i===0||i===2||i===5||i===24||i===27||i>28
   const m=shaft(g,trim?gold:i%2?0x10464a:0x124c50,x,y,.193,r,.124,1,12)
   m.rotation.z=PI/2-.16*u*u;m.scale.z*=.64
   if(trim)shaft(g,brass,x-.03,y,.193,r+.003,.025,1,12).rotation.z=m.rotation.z
 }
 for(const s of [-1,1]){
   for(let j=0;j<20;j++){
     const y=(i:number)=>.2*(i/32)**3+s*.193
     cord(g,gold,[.47-j*.115,y(j+4),.331],[.47-(j+1)*.115,y(j+5),.331],.013)
   }
 }
 for(let j=0;j<5;j++){
   const x=.125-.434*j,y=.2*((.94-x)/3.71)**3
   part(g,brass,x,y,.39,.231,.231,.025).rotation.z=.785
   part(g,ink,x,y,.412,.18,.18,.016).rotation.z=.785
   jewel(g,x,y,.417,.071)
   for(const k of [-1,1])oval(g,light,x+k*.165,y,.418,.066,.039,.04)
 }
 oval(g,light,-2.738,.19,.207,.278,.35,.263)
 jewel(g,-2.62,.165,.393,.059)
 for(const x of [.46,-1.99]){
   const y=x<0?-.119:-.205
   oval(g,brass,x,y,.251,.128,.167,.101)
   rim(g,light,x,y-.109,.271,.082)
 }
 bake(g,false,true)
 return g
}
export function counter(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,16/9,.1,35)
 const fill=new T.HemisphereLight(0xffebd0,0xaca1bf,1.48)
 const key=new T.DirectionalLight(0xffe0ac,2.12)
 const cloth=new T.Mesh(new T.PlaneGeometry(14,6.55),new T.MeshLambertMaterial({map:silk()}))
 scene.add(cloth,key,fill)
 const casework=new T.Group()
 const steel=knife(),sheath=scabbard()
 scene.add(casework,steel,sheath)
 steel.position.set(-.08,.58,0);steel.rotation.z=.15
 sheath.position.set(.25,-.38,0);sheath.rotation.z=.127
 function shade(x:number,y:number,w:number,h:number,angle:number){
   const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
     color:0x0b0713,transparent:true,depthWrite:false,map:shadowMap,opacity:.94}))
   m.position.set(x,y,.018);m.rotation.z=angle;scene.add(m)
 }
 for(const [x,y,a] of [[0,.49,.15],[-.66,-.48,.127]]){
   for(let i=-2;i<=2;i++)shade(x+i*.918,y+i*.918*a,2.65,.98,a)
 }
 for(const s of [-1,1]){
   for(let j=0;j<4;j++){
     const x=s*(3.37+.44*j)
     part(casework,j%2?0x253344:0x743d2e,x,0,.087,.427,8,.078)
     part(casework,brass,x-s*.2,0,.143,.032,8,.018)
   }
   for(let j=0;j<9;j++)part(casework,gold,s*3.37,j*.404-1.33,.15,.113,.113,.029).rotation.z=.785
 }
 casework.position.z=-.16
 for(let j=0;j<13;j++){
   const x=-3.43+.42*cos(j*2.4)+j%3*.175,y=1.29+.47*sin(j*2.4),z=.26+j*.041
   shaft(casework,j%2?brass:gold,x,y,z,.22,.045,1,16).rotation.x=PI/2
   rim(casework,light,x,y,z+.022,.19)
   part(casework,dark,x,y,z+.025,.112,.112,.018).rotation.z=j
   shade(x+.04,y-.04,.71,.66,0)
 }
 bake(casework,false,true)
 cloth.position.set(0,0,-.05)
 const glimmer=new T.PointLight(0xffb463,5,6)
 scene.add(glimmer)
 return (renderer:T.WebGLRenderer,t:number)=>{
   const p=sin(t*.85)
   key.position.set(-3+3*p,4,6)
   glimmer.position.set(3.6,1.6,1.66+.22*sin(10*t))
   camera.position.set(.48*p,-2.64+.28*cos(t*.7),8.14)
   camera.lookAt(0,-.51,0)
   film(renderer,scene,camera,7.75,8.83,2.45)
 }
}

export function displayDagger(){
 const stand=new T.Group(),wood=new T.Group(),steel=knife(),sheath=scabbard()
 stand.add(wood,steel,sheath)
 steel.position.set(-.2,1.82,-.36)
 sheath.position.set(.74,.92,.106)
 for(const x of [-1.27,1.24]){
    part(wood,ink,x,.99,-.408,.186,1.92,.241)
    part(wood,dark,x,.134,0,.344,.252,1.704)
    for(const y of [.236,.465,1.26,1.87])part(wood,gold,x,y,-.408,.213,.065,.261)
    for(const [z,y] of [[-.114,1.48],[.33,.58]]){
      part(wood,ink,x,y,z,.172,.148,2*(z+.47))
      part(wood,brass,x,y+.09,z*2+.44,.179,.261,.122)
      part(wood,light,x,y+.225,z*2+.44,.168,.056,.115)
    }
 }
 part(wood,dark,0,.328,-.416,2.46,.193,.19)
 part(wood,gold,0,.353,-.31,2.42,.029,.014)
 bake(wood,false,true)
 stand.scale.setScalar(.855)
 return stand
}
