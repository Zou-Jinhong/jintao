import * as T from 'three'
import {bake,part,cord,oval} from './scenery'
import {film} from './lens'
const {sin,cos}=Math
// For one line the point of view belongs to Mopan, looking straight up through
// an opening in the masonry. The open sky is painted once. Debris is in 3D.
export function aftershock(){
 const sky=new T.Scene(),eye=new T.PerspectiveCamera(40,16/9,.1,55)
 const canvas=document.createElement('canvas')
 canvas.width=1280;canvas.height=720
 const ctx=canvas.getContext('2d')!
 const grad=ctx.createLinearGradient(130,0,760,710)
 ;['#274574','#4376a5','#77a8bd','#f1ca9b'].forEach((c,i)=>grad.addColorStop(i/3,c))
 ctx.fillStyle=grad;ctx.fillRect(0,0,1280,720)
 const glow=ctx.createRadialGradient(978,108,30,978,108,420)
 glow.addColorStop(0,'#fffbe4');glow.addColorStop(.3,'#ffdeada8');glow.addColorStop(1,'#ffd28c00')
 ctx.fillStyle=glow;ctx.fillRect(0,0,1280,720)
 for(let j=0;j<10;j++){
   const x=620+sin(j*76)*705,y=378+cos(j*59)*314
   for(let i=0;i<105;i++){
     const u=sin(i*765.12+j*87),v=cos(i*5.3)
     ctx.fillStyle=i%4?'#fff7dc17':'#e8dcc528'
     ctx.fillRect(x+u*226,y+u*38+v*31+sin(u*8)*12,33+v*17,2+i%6)
   }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 sky.background=map
 sky.add(new T.HemisphereLight(0xffe2ac,0x6b5d7c,1.34))
 const light=new T.DirectionalLight(0xffd796,2.1)
 light.position.set(5,4,-4);sky.add(light)
 const masonry=new T.Group()
 for(const k of [-1,1]){
   for(let i=-7;i<=7;i++)for(let j=0;j<2;j++){
     const x=k*(5.25+1.25*j+.35*cos(i*4)),y=i*.66+j*.35
     const stone=part(masonry,[0x835044,0x744b45,0x66423d][(i+9+j)%3],x,y,1.55+.41*sin(i*7+j),1.34,.62,.85)
     stone.rotation.set(.19*sin(i),.16*k,.05*cos(i*6))
   }
   cord(masonry,0x482932,[k*6,-4,1.1],[k*3.55,.29,1.6],.185,.72)
   cord(masonry,0x75412a,[k*4.5,-1.4,1.18],[k*3.22,-.56,1.41],.083,.24)
 }
 for(let i=0;i<13;i++){
   part(masonry,0x4d2b31,i*.89-5.4,-2.96,.98,.22,1.16,.41).rotation.x=.32
   part(masonry,0x714038,i*.89-5.4,-2.57,.99,.87,.23,.42)
 }
 bake(masonry,false);sky.add(masonry)
 const bird=new T.Group()
 sky.add(bird)
 oval(bird,0x2f2631,0,0,0,.39,1.22,.39)
 oval(bird,0x6c4a43,0,.02,.064,.27,.74,.27)
 oval(bird,0x211c2e,0,.47,0,.324,.33,.32)
 cord(bird,0xf5b860,[0,.58,0],[0,.79,.02],.08,.1)
 for(const k of [-1,1])cord(bird,0x382033,[0,-.33,0],[k*.25,-.98,.08],.096,.68)
 bake(bird,false)
 const wings=[-1,1].map(k=>{
   const g=new T.Group();bird.add(g)
   oval(g,0x312435,k*.47,.018,0,1.05,.75,.185)
   for(let j=0;j<9;j++){
     const u=j/8
     const limb=oval(g,j%2?0x362736:0x423039,k*(.55+.84*u),.024-u*.039,0,.265,1.02+.57*u,.132)
     limb.rotation.z=-k*(.42+u*.58)
   }
   bake(g,false)
   return g
 })
 const dust=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffecb2}),74)
 const bit=new T.Object3D();sky.add(dust)
 return (renderer:T.WebGLRenderer,age:number,steady:boolean)=>{
   const t=steady?.95:age
   const q=1-Math.exp(-t*.49)
   bird.position.set(-2.62+q*4.31,.8+q*.81,-5.2)
   bird.rotation.z=-.79+q*.23
   wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*(.25+.61*sin(t*4.31)*Math.exp(-t*1.27)))
   for(let i=0;i<dust.count;i++){
     bit.position.set(sin(i*27)*6+.18*sin(i+t),4-((i*.693+t*.225)%8),cos(i*19)*2.6)
     bit.scale.setScalar(.007+.004*(i%4));bit.rotation.set(i,t+i,0);bit.updateMatrix();dust.setMatrixAt(i,bit.matrix)
   }
   dust.instanceMatrix.needsUpdate=true
   eye.position.set(.31*q,.12*q,9.72);eye.lookAt(.11,0,-2);eye.rotateZ(.14-.095*q)
   film(renderer,sky,eye,11,17,6,.05)
 }
}
