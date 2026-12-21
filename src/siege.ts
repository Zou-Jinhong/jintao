import {shadowMap} from './light'
import {hoof,legAngles,stride} from './charge'
import * as T from 'three'
import {part,oval,bake,shaft,rim,cord} from './scenery'
import {clamp} from './physics'
const ink=0x201a27,iron=0x40414d,steel=0x777589,bronze=0xaf6028,gold=0xffb330,ivory=0xffdfa0,red=0xb9271d
const {sin,cos,PI}=Math
const lane=(i:number)=>(i-1)*4.3
function pivot(parent:T.Object3D,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
function shadow(g:T.Group,w:number,h:number){
 const v=new T.Mesh(new T.PlaneGeometry(3.2,3.2),new T.MeshBasicMaterial({map:shadowMap,color:0x211122,transparent:true,opacity:.82,depthWrite:false}))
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
 shaft(rider,ivory,.826,2.865,.451,.104,.624,.012,6).rotation.z=-.114
 shaft(rider,bronze,.793,2.54,.451,.088,.166,.72,8).rotation.z=-.114
 part(rider,red,.785,2.43,.46,.166,.38,.143)
 // Saddle blankets and scale rows follow the horse, the shoulder plates follow the rider.
 const cloth=chief?0x174553:0x80292f
 for(const k of [-1,1]){
   const xx=k*.512
   oval(core,cloth,xx,1.214,-.559,.133,.96,1.067)
   oval(core,bronze,xx,1.35,-.55,.144,.736,1.044)
   oval(core,ink,xx,1.399,-.542,.154,.691,.977)
   for(let j=0;j<4;j++){
      const z=-.956+j*.232
      part(core,plate,k*.595,1.118,z,.044,.16,.16).rotation.x=.785
      part(core,cloth,k*.623,1.119,z,.023,.086,.086).rotation.x=.785
      if(chief)cord(core,red,[xx,.921,z],[k*.563,.617+.068*Math.abs(j-1.5),z-.065],.031,1.9)
   }
   oval(core,ink,k*.174,2.026,2.098,.103,.086,.102)
   oval(core,trim,k*.257,2.159,1.73,.075,.112,.112)
   cord(core,red,[k*.295,2.262,1.39],[k*.241,2.11,1.793],.027)
   if(chief){
     oval(rider,iron,k*.419,-.176,.208,.254,.58,.293)
     rim(rider,bronze,k*.546,-.416,.275,.167).rotation.y=PI/2
     cord(core,trim,[k*.318,2.227,1.412],[k*.308,2.138,1.719],.023)
     rim(core,trim,k*.273,2.012,1.842,.071).rotation.y=PI/2
     cord(core,gold,[k*.251,2.53,1.337],[k*.27,2.411,1.718],.031)
     for(let j=0;j<6;j++){
        const y=1.354+j*.133
        oval(core,j%2?ink:cloth,k*(.315-j*.028),y,1.061+j*.091,.176,.154,.319).rotation.x=.7
        oval(core,gold,k*(.382-j*.026),y,1.107+j*.091,.087,.093,.11)
     }
     for(let j=0;j<3;j++){
       const y=.785-j*.102
       oval(rider,j%2?bronze:gold,k*.508,y,.025,.415,.236,.596)
       part(rider,ivory,k*.709,y,.026,.039,.039,.337)
     }
     // Cheek guards, enameled disks and braided plume on the helmet.
     oval(rider,bronze,k*.372,1.092,.029,.124,.436,.33)
     oval(rider,ink,k*.422,1.139,.013,.098,.291,.282)
     rim(rider,gold,k*.461,1.139,.013,.135).rotation.y=PI/2
     oval(rider,0x2a9190,k*.483,1.139,.013,.066,.147,.147)
     oval(rider,ivory,k*.512,1.168,.035,.039,.036,.041)
     for(let i=0;i<3;i++){
       const u=(i-1)*.089
       oval(rider,trim,k*.427,1.474,u,.073,.044,.043)
     }
     for(let j=0;j<5;j++){
       const x=k*(.259-j*.038)
       part(rider,bronze,x,1.04,.39,.032,.116,.039).rotation.z=-k*.248
     }
   }
 }
 if(chief){
   for(let j=0;j<6;j++){
      cord(core,ink,[0,1.645+j*.137,.624+j*.087],[0,1.814+j*.146,.275+j*.097],.118,.015)
   }
   for(let j=0;j<8;j++){
      const a=j*PI*.25
      cord(rider,bronze,[.386*sin(a),1.368,.391*cos(a)],[.11*sin(a),1.708,.109*cos(a)],.016)
   }
   shaft(rider,bronze,0,1.725,0,.116,.107,.784)
   for(let j=-2;j<=2;j++){
      const x=j*.035
      cord(rider,j%2?red:0xd84117,[x,1.759,0],[x,1.988,-.257],.052,1.16)
      cord(rider,j%2?red:0xd84117,[x,1.988,-.257],[x,1.706+.049*j,-.974+j*.114],.065,.13)
   }
   cord(rider,gold,[.746,2.03,.448],[.79,2.433,.448],.05)
   for(let j=0;j<3;j++)cord(rider,red,[.795,2.452,.474],[.804,2.097-j*.116,-.16+j*.128],.045,.11)
 }
 const cape=pivot(rider,0,.898,-.344)
 // Overlapping cloth panels, with a heavier lower fold and a stepped gold hem.
 for(let j=-3;j<=3;j++){
   const x=j*.129
   let prev=[x,.068,-.021]
   const length=1.33-Math.abs(j)*.082
   for(let i=1;i<=5;i++){
     const u=i/5
     const p=[x*(1+u*.24),.068-.2*u-.591*u*u+.047*cos(j*3)*u,-.021-length*u]
     const y=p[1]-prev[1],z=p[2]-prev[2]
     const pleat=part(cape,j%2?0x8f1921:red,(x+p[0])/2,(prev[1]+p[1])/2,(prev[2]+p[2])/2,.171,.059,Math.hypot(y,z)+.034)
     pleat.rotation.x=-Math.atan2(-y,-z)
     if(chief&&Math.abs(j)===3)cord(cape,gold,[prev[0]*.98,prev[1]+.034,prev[2]],[p[0]*.98,p[1]+.034,p[2]],.015)
     prev=p
   }
   if(chief)part(cape,gold,x*1.122,prev[1]+.038,prev[2],.178,.044,.061).rotation.x=-.61
 }
 const tail=pivot(core,0,1.432,-1.13)
 oval(tail,ink,0,-.43,-.26,.304,1.24,.426).rotation.x=.52
 for(const p of [core,rider,cape,tail])bake(p,false,chief&&(p===core||p===rider))
 const legs=[0,1,2,3].map(i=>{
   const hip=pivot(core,i%2?.293:-.293,1.123,i>1?.724:-.78)
   oval(hip,hide,0,-.253,0,.34,.78,.437)
   const joint=pivot(hip,0,-.56,0)
   oval(joint,hide,0,-.239,0,.184,.697,.2)
   oval(joint,trim,0,-.381,0,.207,.109,.218)
   shaft(joint,ink,0,-.517,.039,.132,.179,.78).scale.z=.164
   shaft(joint,iron,0,-.595,.039,.133,.043,.97).scale.z=.166
   bake(hip,false);bake(joint,false);return {hip,joint}
 })
 shadow(g,.76,1.67)
 return {g,run(distance:number,t:number,motion:number,fall=0){
   const phase=distance/stride*PI*2
   core.position.y=.008+.029*motion*cos(phase*2-1.11)
   rider.position.y=1.51+.042*motion*cos(phase*2-.59)+.016*sin(2*t)-1.16*fall
   rider.position.x=fall*1.3;rider.rotation.z=-1.48*fall
   cape.rotation.x=.051*sin(4*t)+motion*(.149+.07*sin(phase*2))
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
   for(const z of [-.98,-.32,.717,1.168,2.14,2.337]){
      rim(gun,z<0?iron:gold,0,0,z,z<0?.558:z<2?.478:.533)
   }
   for(let n=0;n<12;n++){
     const a=n*PI/6;part(gun,gold,.455*sin(a),.455*cos(a),2.475,.076,.076,.053,true)
   }
   for(const k of [-1,1]){
     part(g,bronze,0,1+k*.27,1.313,1.741,.078,.136)
     for(const j of [-1,1])part(g,gold,.701*j,1+k*.27,1.392,.086,.08,.064,true)
     shaft(g,bronze,.66*k,2.057,-.899,.171,.063)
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
 const blocks=Array.from({length:27},(_,i)=>part(scene,[0xa46850,0x6d4240,0xd1946d][i%3],0,0,0,.35+i%4*.11,.19+i%5*.069,.28+i%3*.11,i%3!==0))
 const dust=Array.from({length:21},()=>{
    const d=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:0xd69c72,transparent:true,depthWrite:false}))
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
      d.scale.setScalar(.29+u*2.76);d.material.opacity=sin(u*PI)*.28
    })
 }
}
