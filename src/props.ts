import * as T from 'three'
import {part,oval,shaft,cord,bake,wood,dark,gold,cream,red} from './scenery'

const {cos,sin,PI}=Math
const willow=0xc7803f,clay=0x794131,green=0x688039,leaf=0xb8b344,blue=0x234955

// Short staves, turned rim, staggered binding, then two layers of produce.
function hamper(g:T.Group,x:number,y:number,z:number,r:number){
 shaft(g,clay,x,y+r*.41,z,r*.76,r*.8,1.28,12)
 for(let i=0;i<12;i++){
   const a=i*PI/6,u=cos(a)*r,v=sin(a)*r
   cord(g,i%2?0xa95b30:willow,[x+u*.77,y+.03,z+v*.77],[x+u*.967,y+r*.81,z+v*.967],.058*r)
 }
 for(const h of [.19,.62,.81]){
   shaft(g,h===.62?0x793929:willow,x,y+r*h,z,r*(.84+h*.24),r*.091,1,12)
 }
 shaft(g,dark,x,y+r*.83,z,r*.93,r*.04,1,12)
}
export function produce(g:T.Group,x:number,y:number,z:number,kind:number,bread=false){
 const r=.284
 hamper(g,x,y,z,r)
 const fruit=[0xf49a33,0xcb391f,0x94a537,0xd77122][kind%4]
 for(let i=0;i<8;i++){
   const h=y+r*(i>=6?1.23:.95),u=i<6?.171:.074
   const a=x+u*cos(i*PI/3),b=z+u*sin(i*PI/3)
   if(bread){
     part(g,0xf4a751,a,h,b,.263,.158,.213,true)
     part(g,0xc47738,a,h+.044,b,.119,.019,.055).rotation.y=.65
   }else{
     part(g,fruit,a,h,b,.213,.223,.231,true)
     if(i%2)part(g,0xffc269,a-.022,h+.075,b+.03,.052,.024,.058,true)
     part(g,i%2?leaf:green,a+.043,h+.094,b,.115,.032,.074,true).rotation.z=.47
   }
 }
}
function blossoms(g:T.Group,x:number,y:number,z:number,n:number){
 for(let i=0;i<n;i++){
   const dx=.19*sin(i*2.4),dz=.15*cos(i*2.4),h=.41+.15*sin(i*4.5)
   cord(g,green,[x,y,z],[x+dx,y+h,z+dz],.019,.46)
   part(g,i%2?leaf:green,x+dx*.91,y+.53*h,z+dz*.73,.32,.075,.153,true).rotation.z=i%2?-.63:.48
   for(let j=0;j<5;j++){
     const a=j*2*PI/5
     part(g,[0xf9675b,0xffce64,cream,0xeb383c][i%4],x+dx+.077*sin(a),y+h+.053*cos(a),z+dz,.139,.118,.133,true)
   }
   part(g,gold,x+dx,y+h,z+dz+.057,.094,.094,.094,true)
 }
}
// Leaves are windrows near the raised paving, not a uniform noise layer.
export function garden(scene:T.Scene){
 const g=new T.Group();scene.add(g)
 const puddle=new T.Mesh(new T.CircleGeometry(.55,36),new T.MeshPhongMaterial({color:0x328483,shininess:38}))
 puddle.rotation.x=-PI/2;puddle.position.set(-5.46,.74,.26);scene.add(puddle)
 const glint=new T.Mesh(new T.RingGeometry(.39,.407,30),new T.MeshBasicMaterial({color:0xcdffe5,transparent:true}))
 glint.rotation.x=-PI/2;glint.position.set(-5.46,.752,.26);scene.add(glint)
 const basin=[0x633d39,0xa56851,0xc8936c,0x78433c]
 for(const [i,h] of [.12,.24,.41,.62].entries())shaft(g,basin[i],-5.46,h,.26,i===3?.67:.53,.21,1.04,12)
 for(let j=0;j<16;j++){
   const a=j*PI/8
   part(g,basin[(j+1)%4],-5.46+.64*cos(a),.74,.26,.185,.133,.25).rotation.y=-a
 }
 cord(g,0x616c38,[-6.45,.04,-.21],[-6.45,1.57,-.21],.115)
 cord(g,0x98a052,[-6.58,1.48,-.24],[-5.62,1.28,.15],.094)
 cord(g,0xb8dcc5,[-5.62,1.26,.15],[-5.58,.75,.17],.016,.64)
 for(const [x,y,z] of [[-4.96,.05,.72],[-5.97,.05,1.08],[5.94,.04,-.72],[6.27,.04,.12],[-8,.05,3.68]]){
   hamper(g,x,y,z,.327);blossoms(g,x,y+.283,z,6)
 }
 // Stone footlights beyond the shooting line.
 for(const k of [-1,1]){
   const x=k*5.05,z=-4.96
   shaft(g,0x736061,x,.23,z,.41,.42,.86,8)
   shaft(g,0xbb8563,x,.58,z,.272,.37,.94,8)
   shaft(g,0x704946,x,.84,z,.441,.17,1,8)
   shaft(g,0xffbc56,x,1.14,z,.288,.48,1,8)
   for(let j=0;j<6;j++)shaft(g,dark,x+.29*cos(j*PI/3),1.13,z+.29*sin(j*PI/3),.032,.52)
   shaft(g,0x42313a,x,1.52,z,.557,.35,.28,8)
   oval(g,gold,x,1.79,z,.162,.204,.162)
 }
 for(let i=0;i<398;i++){
   const k=i%3===0?1:-1,x=k*(5.64+sin(7.3*i)*2.28+sin(i*21.3)*1.34),z=cos(i*6.9)*3.35+sin(i*1.77)*1.95
   const c=k<0?[0xa63938,0xffb29e,0xec7264,0xe8896e]:[0xad6d1e,0xffc256,0xf49937,0xdd5731]
   part(g,c[i%4],x,.037+.006*(i%4),z,.065,.012,.13,true).rotation.y=i*4.26
 }
 // A small chime hung from the peach bough.
 const chime=new T.Group()
 scene.add(chime);chime.position.set(-4.66,3.58,.36)
 shaft(chime,dark,0,-.413,0,.014,.87)
 shaft(chime,0xaa5e2e,0,-.94,0,.179,.28,.41,8)
 shaft(chime,gold,0,-1.07,0,.204,.067,1,8)
 oval(chime,0x275563,0,-1.15,0,.134,.131,.136)
 part(chime,red,0,-1.45,0,.142,.542,.031);part(chime,gold,0,-1.66,0,.145,.052,.034)
 bake(chime,false,true);bake(g)
 return (time:number)=>{
   const u=time*.92%1
   glint.scale.setScalar(u);glint.material.opacity=.83*(1-u)
   chime.rotation.z=.106*sin(time*1.84)+.055*sin(time*3.72)
 }
}

// A merchant's calculating machine. The three wheels are mounted on one
// spindle, and its silk ticket is drawn in when the price is struck.
export function merchant(scene:T.Scene){
 const root=new T.Group(),frame=new T.Group()
 root.position.set(7.92,1.067,4.99)
 root.scale.setScalar(.88)
 root.rotation.y=-.74;scene.add(root);root.add(frame)
 for(const k of [-1,1]){
   part(frame,wood,k*.48,.31,0,.111,.608,.592)
   part(frame,gold,k*.48,.607,0,.146,.065,.62)
   part(frame,blue,k*.478,.32,.313,.116,.473,.04)
   for(const h of [.12,.51])part(frame,gold,k*.478,h,.346,.078,.078,.054,true)
 }
 part(frame,dark,0,.064,0,1.13,.121,.748)
 part(frame,blue,0,.17,.29,.88,.11,.141)
 part(frame,clay,0,.258,-.232,.94,.43,.11)
 part(frame,gold,0,.521,-.24,1.032,.058,.149)
 shaft(frame,willow,0,.468,.05,.052,1.34).rotation.z=PI/2
 const wheels=[-1,0,1].map((k,index)=>{
   const wheel=new T.Group();root.add(wheel)
   wheel.position.set(k*.281,.468,.05)
   shaft(wheel,blue,0,0,0,.238,.23,1,16).rotation.z=PI/2
   for(const s of [-1,1])shaft(wheel,gold,s*.104,0,0,.252,.027,1,16).rotation.z=PI/2
   for(let n=0;n<16;n++){
     const a=n*PI/8,v=cos(a),u=sin(a)
     part(wheel,n%4===index?red:cream,0,u*.239,v*.239,n%4===index?.139:.07,.05,.03).rotation.x=-a
     for(const s of [-1,1])part(wheel,willow,.124*s,u*.26,v*.26,.042,.066,.059).rotation.x=-a
   }
   bake(wheel,false,true);return wheel
 })
 const ribbon=new T.Group();root.add(ribbon);ribbon.position.set(0,.21,.328)
 part(ribbon,cream,0,-.243,.099,.354,.495,.026).rotation.x=-.38
 for(let i=0;i<6;i++)for(let j=-1;j<=1;j++)
   part(ribbon,i===5?red:dark,j*.094,-.06-i*.066,.042+i*.026,.06,.019,.013).rotation.z=.39*sin(i*3+j)
 bake(ribbon,false)
 part(frame,wood,.642,.33,.057,.074,.339,.067)
 shaft(frame,red,.66,.173,.061,.062,.232).rotation.z=PI/2
 bake(frame,false,true)
 return (age:number,active:boolean)=>{
   const u=active?T.MathUtils.smoothstep(age,.18,1.54):0
   wheels.forEach((wheel,i)=>wheel.rotation.x=u*PI*(i+2)+i)
   ribbon.scale.y=1-u*.79
 }
}
export function mat(g:T.Group,x:number,z:number){
 for(let i=0;i<24;i++){
   const a=i*PI/12,u=cos(a),v=sin(a)
   part(g,gold,x+1.107*u,.105,z+1.107*v,.093,.008,.101).rotation.y=PI/4-a
   if(i%2)continue
   oval(g,0xe37332,x+.54*u,.102,z+.54*v,.21,.018,.6).rotation.y=PI/2-a
   oval(g,0xa32021,x+.54*u,.109,z+.54*v,.107,.018,.45).rotation.y=PI/2-a
   part(g,cream,x+.846*u,.105,z+.846*v,.062,.012,.062,true)
 }
}
// Iron and broken pottery half buried in the dust at the breach.
export function remnants(g:T.Group){
 for(const k of [-1,1]){
   const x=k*2.04
   shaft(g,blue,x,.476,4.11,.272,.192,.78,8)
   shaft(g,0x925337,x,.414,4.11,.31,.082,.97,8)
   oval(g,0x41404a,x,.555,4.11,.445,.321,.45)
   part(g,red,x,.751,4.11,.087,.208,.088,true).rotation.z=-k*.31
   cord(g,clay,[x,.27,3.47],[x+k*.82,1.17,3.03],.066)
   cord(g,0xb99172,[x+k*.82,1.17,3.03],[x+k*1.03,1.41,2.934],.139,.04)
   for(let i=0;i<28;i++){
     const z=3.16+sin(i*39)*.72
     const u=x*(.5+.46*cos(i*37))
     part(g,[0x5e4140,0xae7764,0x70413f,0x72554f][i%4],u,.292+.026*(i%3),z,.3,.137,.241,true).rotation.y=i
   }
 }
 for(let i=0;i<62;i++){
   const x=2.5*cos(i*16.35),z=4.37+sin(i*9.3)*.71
   if(Math.abs(x)<1.48&&z>4.08)continue
   part(g,i%3?0xce8f61:0xf3aa71,x,.377,z,.104,.043,.13,true).rotation.y=i
 }
}
