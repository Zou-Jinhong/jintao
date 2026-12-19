import {hoof,legAngles,stride} from './charge'
import * as T from 'three'
import {part,oval,bake} from './scenery'
import {clamp} from './physics'
const ink=0x201a27,iron=0x40414d,steel=0x777589,bronze=0xaf6028,gold=0xffb330,ivory=0xffdfa0,red=0xb9271d
const {sin,cos,PI}=Math
const lane=(i:number)=>(i-1)*4.3
function pivot(parent:T.Object3D,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
function shadow(g:T.Group,w:number,h:number){
 const v=new T.Mesh(new T.CircleGeometry(1,18),new T.MeshBasicMaterial({color:0x291528,transparent:true,opacity:.48,depthWrite:false}))
 v.rotation.x=-PI/2;v.position.y=.045;v.scale.set(w,h,1);g.add(v)
}
export function mounted(chief=false){
 const g=new T.Group(),core=pivot(g),rider=pivot(core,0,1.51,-.13)
 const hide=chief?0x3d2130:0x724337,plate=chief?gold:steel,trim=chief?ivory:bronze
 oval(core,hide,0,1.15,0,1,1.05,2.56)
 oval(core,hide,0,1.27,-.78,1.08,1.08,1.18)
 oval(core,hide,0,1.29,.68,1.01,1.19,1.19)
 oval(core,hide,0,1.85,.97,.68,1.61,.85).rotation.x=.53
 oval(core,ink,0,1.97,.74,.41,1.66,.59).rotation.x=.58
 oval(core,hide,0,2.29,1.49,.65,.76,1.1).rotation.x=.57
 oval(core,ink,0,2,1.91,.51,.49,.54)
 oval(core,red,0,2.11,1.777,.58,.535,.12).rotation.x=.46
 oval(core,plate,0,2.48,1.53,.62,.35,.94).rotation.x=.59
 oval(core,red,0,1.47,-.18,1.22,.62,1.5)
 oval(core,ink,0,1.56,-.17,1.14,.53,1.28)
 for(const k of [-1,1]){
   oval(core,hide,k*.21,2.716,1.23,.148,.417,.167).rotation.z=-k*.33
   oval(core,ink,k*.29,2.34,1.56,.1,.13,.158)
   oval(core,ivory,k*.33,2.37,1.57,.048,.052,.07)
   part(core,red,k*.304,2.296,1.38,.043,.61,.068).rotation.x=-.47
   part(core,bronze,k*.334,2.06,1.08,.046,.049,1.3).rotation.x=.19
   for(let j=0;j<4;j++){
     part(core,plate,k*.522,1.39-j*.107,.65,.092,.128,.55)
     part(core,trim,k*.578,1.37-j*.107,.67,.025,.041,.5)
   }
   part(rider,iron,k*.415,-.046,.035,.217,.93,.38).rotation.x=-.33
   part(rider,ink,k*.434,-.487,.29,.25,.198,.483)
   part(rider,trim,k*.434,-.56,.29,.28,.1,.39)
   oval(rider,plate,k*.444,.837,0,.46,.42,.66)
   part(rider,trim,k*.477,.777,0,.39,.076,.597)
   oval(rider,iron,k*.474,.557,.21,.251,.574,.284).rotation.x=-.61
   oval(rider,bronze,k*.475,.365,.403,.23,.234,.22)
   part(rider,plate,k*.31,1.058,.045,.146,.467,.46)
 }
 for(let i=0;i<5;i++){
   const y=.15+i*.153
   oval(rider,plate,0,y,0,.953-i*.038,.36,.72)
   part(rider,trim,0,y,.35,.53,.037,.031)
 }
 part(rider,ink,0,.33,0,1,.143,.73)
 part(rider,gold,0,.33,.401,.169,.17,.075).rotation.z=.785
 oval(rider,ink,0,1.21,0,.744,.804,.72)
 oval(rider,plate,0,1.43,0,.814,.557,.82)
 oval(rider,trim,0,1.32,0,.898,.117,.871)
 part(rider,chief?0xe5a267:ink,0,1.206,.337,.51,.134,.05)
 for(const k of [-1,1]){
   part(rider,ink,k*.134,1.228,.375,.176,.036,.05).rotation.z=.185*k
   part(rider,0x5c2d13,k*.134,1.184,.382,.066,.074,.046)
   part(rider,ivory,k*.145,1.194,.413,.027,.026,.017)
 }
 oval(rider,plate,0,1.034,.312,.555,.228,.235)
 part(rider,trim,0,1.248,.397,.071,.4,.052)
 part(rider,red,0,1.494,.393,.163,.163,.052).rotation.z=.785
 oval(rider,red,0,1.816,-.195,.22,.29,.73).rotation.x=.39
 part(rider,ink,.59,.68,.451,.069,3.84,.077).rotation.z=-.114
 oval(rider,ivory,.826,2.865,.451,.2,.62,.13).rotation.z=-.114
 part(rider,red,.785,2.43,.46,.166,.38,.143)
 const cape=pivot(rider,0,.898,-.344)
 for(let i=0;i<5;i++)part(cape,i%2?0x841a22:red,(i-2)*.171,-.283,-.5,.175,.1,1.24-Math.abs(i-2)*.086).rotation.x=-.46
 const tail=pivot(core,0,1.432,-1.13)
 oval(tail,ink,0,-.43,-.26,.304,1.24,.426).rotation.x=.52
 for(const p of [core,rider,cape,tail])bake(p,false)
 const legs=[0,1,2,3].map(i=>{
   const hip=pivot(core,i%2?.293:-.293,1.123,i>1?.724:-.78)
   oval(hip,hide,0,-.253,0,.34,.78,.437)
   const joint=pivot(hip,0,-.56,0)
   oval(joint,hide,0,-.239,0,.184,.697,.2)
   oval(joint,trim,0,-.381,0,.207,.109,.218)
   part(joint,ink,0,-.516,.039,.238,.2,.308)
   bake(hip,false);bake(joint,false);return {hip,joint}
 })
 shadow(g,.76,1.67)
 return {g,run(distance:number,t:number,motion:number,fall=0){
   const phase=distance/stride*PI*2
   core.position.y=.008+.029*motion*cos(phase*2-1.11)
   rider.position.y=1.51+.042*motion*cos(phase*2-.59)+.016*sin(2*t)-1.16*fall
   rider.position.x=fall*1.3;rider.rotation.z=-1.48*fall
   cape.rotation.x=.07*sin(4*t)+motion*(.29+.1*sin(phase*2))
   tail.rotation.z=.19*sin(t*2.8)+.092*sin(phase)
   legs.forEach(({hip,joint},i)=>{
     const step=hoof(distance,i,motion)
     const angles=legAngles(hip.position.y+core.position.y,step.z,step.lift,i>1)
     hip.rotation.x=angles.hip;joint.rotation.x=angles.knee
   })
 }}
}
export function battery(scene:T.Scene){
 const machines=[0,1,2].map(i=>{
   const g=pivot(scene,lane(i),0,-9)
   part(g,iron,0,1.04,0,1.82,.91,2.56)
   for(const k of [-1,1]){
     for(const j of [-1,1]){
       const x=k*.95,z=j*.733
       for(const [c,s,d] of [[ink,1,.33],[bronze,.93,.35],[iron,.77,.37],[gold,.25,.445]])oval(g,c,x,.674,z,d,1.36*s,1.36*s)
       for(let a=0;a<6;a++)part(g,bronze,x,.674,z,.393,1.1,.066).rotation.x=a*PI/6
     }
     part(g,bronze,k*.708,1.477,0,.17,.53,2.48)
     part(g,ink,k*.662,1.87,-.902,.268,1.34,.267)
     part(g,gold,k*.662,2.5,-.902,.306,.108,.3)
   }
   for(let j=-2;j<=2;j++)part(g,bronze,.215*j,1.06,1.297,.098,.594,.112)
   const gun=pivot(g,0,1.84,0)
   gun.rotation.x=-.206
   for(const [z,r,d,c] of [[.54,.47,3.39,iron],[-.66,.56,1,bronze],[.4,.501,.217,bronze],[1.77,.49,.182,bronze],[2.244,.537,.416,bronze],[2.46,.376,.033,ink]]){
     const barrel=part(gun,c,0,0,z,r,r,d)
     barrel.geometry=new T.CylinderGeometry(1,1,1,16).rotateX(PI/2)
   }
   bake(gun,false);bake(g,false);shadow(g,1.38,1.96)
   return {g,gun}
 })
 const shot=new T.Mesh(new T.SphereGeometry(.193,12,9),new T.MeshBasicMaterial({color:0xffde96}))
 const flash=new T.PointLight(0xff8027,0,8)
 scene.add(shot,flash)
 const rubble=Array.from({length:40},(_,i)=>part(scene,[0xec7938,0x674041,0x9e5d46,0xfac467][i%4],0,0,0,.1,.1,.1,true))
 return (active:boolean,i:number,r:number,impact:number)=>{
   const u=clamp((r-.693)/.307,0,1),x=lane(i)
   machines.forEach(({g,gun},j)=>{
     g.visible=active
     const recoil=i===j?Math.max(0,1-Math.abs(u-.13)*6):0
     gun.position.z=-recoil*.71;g.position.z=-9-recoil*.183
   })
   shot.visible=active&&u>0&&impact===0&&u<1
   shot.position.set(x,2.35-.41*u+9.4*u*(1-u),-6.51+9.65*u)
   flash.visible=active&&u>0
   flash.position.copy(shot.position);flash.position.y+=.53
   flash.intensity=impact?75*(1-impact)**3:4+35*Math.max(0,1-u*4)
   rubble.forEach((p,j)=>{
     const f=impact||u*3
     p.visible=active&&u>0&&f<1
     if(!p.visible)return
     const radius=f*(.88+j%7*.52)
     p.position.set(x+cos(j*7)*radius,2.19+f*(3+j%6)-7*f*f,(impact?3.1:-6.5)+sin(j*7)*radius)
     p.scale.setScalar((.15+.064*(j%5))*(1-f*.73));p.rotation.set(j*f,3*f,f*9)
   })
 }
}
export function effects(scene:T.Scene){
 const mast=pivot(scene,3.85,.05,-13)
 part(mast,ink,0,3.34,0,.108,6.68,.108)
 part(mast,gold,0,6.36,0,2.64,.112,.115)
 oval(mast,gold,0,6.86,0,.24,.7,.22)
 for(const k of [-1,1])for(let i=0;i<3;i++)oval(mast,ink,k*(.9+i*.12),5.42,.07,.2,1.74-i*.33,.22)
 bake(mast,false)
 const cloth=document.createElement('canvas');cloth.width=192;cloth.height=320
 const p=cloth.getContext('2d')!
 p.fillStyle='#491932';p.fillRect(0,0,192,320)
 p.strokeStyle='#eabe7b';p.lineWidth=7;p.strokeRect(9,9,174,302)
 p.fillStyle='#fad28c'
 const shape=[28,77,85,104,136,86,125,119,174,148,141,162,115,153,141,184,92,180,57,232,49,183,23,192,54,142]
 p.beginPath();for(let i=0;i<shape.length;i+=2)p.lineTo(shape[i],shape[i+1]);p.fill()
 p.fillStyle='#291b24';p.fillRect(101,124,17,7)
 const map=new T.CanvasTexture(cloth);map.colorSpace=T.SRGBColorSpace
 const geo=new T.PlaneGeometry(1.87,3.28,6,10)
 const banner=new T.Mesh(geo,new T.MeshBasicMaterial({map,side:T.DoubleSide}));mast.add(banner);banner.position.y=4.67
 const light=new T.PointLight(0xff8137,0,11);scene.add(light)
 const blocks=Array.from({length:27},(_,i)=>part(scene,[0xa46850,0x6d4240,0xd1946d][i%3],0,0,0,.77,.53,.59))
 const dust=Array.from({length:21},()=>{
    const d=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xd69c72,transparent:true,depthWrite:false}))
    scene.add(d);return d
 })
 return (t:number,collapse:number,burn:number,retreat:number,end:boolean)=>{
    mast.visible=end
    mast.rotation.z=.047*sin(t*1.4)-T.MathUtils.smoothstep(retreat,.24,1.9)*1.56
    if(end){
      const attr=geo.attributes.position
      for(let i=0;i<attr.count;i++)attr.setZ(i,.17*sin(t*3+i%7+.28*Math.floor(i/7)))
      attr.needsUpdate=true
    }
    const camp=retreat>=0
    const fire=camp?retreat:burn
    light.visible=fire>=0;light.position.set(camp?3.71:0,1.43,camp?-13:1)
    light.intensity=fire<0?0:(31+9*sin(t*15))*Math.min(1,fire*2)
    blocks.forEach((b,i)=>{
      const u=collapse-.2-(i%6)*.073
      b.visible=collapse>=0&&u>=0&&u<1.6
      if(!b.visible)return
      b.position.set((i%9-4)*1.12+u*sin(i*5)*2,1.73+u*(i%4)-4.9*u*u,3.14+u*cos(i)*2.9)
      b.rotation.set(i*u,u*5,u*3)
    })
    dust.forEach((d,i)=>{
      const u=(collapse-.47-(i%7)*.085)/1.61
      d.visible=collapse>=0&&u>0&&u<1
      if(!d.visible)return
      d.position.set(sin(i*7)*4.6,1.13+u*(1.8+i%4),3.43+1.89*cos(i*3))
      d.scale.setScalar(.29+u*2.76);d.material.opacity=sin(u*PI)*.47
    })
 }
}
