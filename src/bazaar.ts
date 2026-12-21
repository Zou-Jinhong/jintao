import {path} from './story'
import * as T from 'three'
import {bake,part,shaft,oval,cord,dark,gold,cream,wood,red,lantern} from './scenery'
import {shadowMap} from './light'
const {PI,cos,sin}=Math

// Cut the cloth into pleats between the tie points. Each band shares the same edge.
function valance(g:T.Group,x:number,z:number,span:number,base:number,color:number){
 const node=(u:number,d:number)=>{
   const y=base-.66*sin(PI*u)+.108*cos(6*PI*u)
   const depth=.23*cos(PI*8*u)+.044*sin(PI*13*u)
   return [x+span*u,y-d*(.42+.42*sin(PI*u)),z+depth+.084*d]
 }
 for(let i=0;i<24;i++){
   const u=i/24,v=(i+1)/24
   for(const [p,q,dye] of [[0,.062,gold],[.062,.71,color],[.71,.77,cream],[.77,.94,color],[.94,1,gold]]){
     const a=node(u,p),b=node(v,p),c=node(v,q),d=node(u,q)
     const geom=new T.BufferGeometry()
     geom.setAttribute('position',new T.Float32BufferAttribute([...a,...d,...b,...b,...d,...c],3))
     geom.computeVertexNormals()
     const mesh=part(g,dye,0,0,0,1,1,1)
     mesh.geometry=geom
   }
   if(i%3===1){
     const [xx,y,zz]=node(u,1)
     oval(g,gold,xx,y-.05,zz,.098,.13,.102)
     shaft(g,red,xx,y-.195,zz,.056,.19,.65,6)
     const jewel=node(u,.4)
     part(g,cream,jewel[0],jewel[1],jewel[2]+.04,.092,.092,.078).rotation.z=PI/4
   }
 }
}
function garland(scene:T.Scene,z:number,w:number){
 const g=new T.Group();scene.add(g)
 for(let i=0;i<4;i++){
   valance(g,(i-2)*w/2,z,w/2,5.94,i===1||i===2?0xb72d2d:0x125864)
 }
 for(let i=-2;i<=2;i++){
   const x=i*w/2
   cord(g,dark,[x,4.62,z],[x,6.12,z],.021)
   oval(g,0xcb331d,x,5.86,z+.08,.365,.46,.39)
   for(let j=-1;j<=1;j+=2)oval(g,red,x+.208*j,5.934,z,.339,.311,.244)
   lantern(g,x,4.69,z)
   if(Math.abs(i)===2){
     shaft(g,wood,x,3,z,.091,6.13)
     for(const y of [2.03,4.74,5.71,6.11])shaft(g,gold,x,y,z,.13,.121)
   }
 }
 bake(g)
 return g
}
function garden(g:T.Group,x:number,z:number,seed:number){
 const s=.76+.2*cos(seed*3.7)
 shaft(g,0x78402b,x,.29*s,z,.337*s,.53*s,1.33,10)
 for(const y of [.11,.51,.582])shaft(g,y===.51?gold:0x4a2724,x,y*s,z,s*(y<.2?.37:.467),.065*s,1,10)
 shaft(g,dark,x,.594*s,z,.379*s,.053*s)
 for(let j=0;j<18;j++){
   const a=j*2.4+seed
   const dx=sin(a),dz=cos(a),h=(.32+.41*(.5+.5*cos(j*4.7)))*s
   const u=x+.29*dx*s,v=z+.29*dz*s
   const leaf=part(g,[0x34634b,0x849236,0x598546,0x788e34,0x9db550][j%5],u,.6*s+h*.44,v,.143,h,.22,true)
   leaf.rotation.set(.65*dz,0,-.65*dx)
   if(j%3)continue
   const yy=.62*s+h
   cord(g,0x41703a,[x,.58*s,z],[u,yy,v],.013)
   for(let k=0;k<5;k++)part(g,j%2?0xf6ab22:seed%2?0xffede2:0xc33723,u+.063*cos(k*1.257),yy,v+.063*sin(k*1.257),.145,.13,.127,true)
   oval(g,cream,u,yy+.061,v,.084,.078,.087)
 }
}
function sparrow(scene:T.Scene){
 const root=new T.Group(),body=new T.Group(),head=new T.Group()
 scene.add(root);root.add(body);body.add(head)
 root.position.set(-9.45,1.421,10.19);root.scale.setScalar(1.2)
 oval(body,0x92502d,0,.19,0,.401,.296,.246)
 oval(body,0xe6bf85,.087,.155,0,.239,.22,.252)
 oval(body,0x613b2e,-.21,.225,0,.34,.075,.165).rotation.z=-.23
 for(const k of [-1,1]){
   oval(body,0x573837,-.064,.221,k*.101,.307,.154,.067).rotation.z=.2
   for(let j=0;j<3;j++)part(body,0xc29a67,-.15+j*.043,.22,k*.138,.017,.082,.015).rotation.z=.69
   cord(body,0x593131,[.028,0,k*.058],[.012,.136,k*.058],.013)
   oval(head,cream,.01,.009,k*.094,.136,.144,.08)
   oval(head,0x251720,.044,.038,k*.137,.045,.046,.021)
   oval(head,0xffefd0,.055,.046,k*.148,.012,.012,.009)
 }
 head.position.set(.139,.3,0)
 oval(head,0x683221,0,.033,0,.249,.239,.251)
 oval(head,0x3d2723,.038,-.034,0,.138,.085,.199)
 cord(head,0xee9b32,[.085,.003,0],[.231,-.021,0],.051,.04)
 bake(head,false);bake(body,false)
 return (t:number)=>{
    const q=t%4.5
    const tap=q<1.6?Math.max(0,sin(PI*q*3.75)):0
    const hop=q>2.2&&q<2.55?sin((q-2.2)*PI/.35):0
    root.position.y=1.405+.127*hop;root.position.x=-9.45+.068*cos(1.4*t)
    body.rotation.z=-.49*tap+.09*sin(6*t)
    head.rotation.z=-.66*tap
    head.rotation.y=q<1.6?0:-.91*Math.max(0,sin((q-1.6)*PI*.8))
 }
}
export function bazaar(scene:T.Scene){
 const g=new T.Group();scene.add(g)
 const lines=[23.2,12.93,2,-6.2].map(z=>({z,arch:garland(scene,z,z<0?8.45:6.96)}))
 const shade=new T.MeshBasicMaterial({color:0x421a28,map:shadowMap,depthWrite:false,transparent:true,opacity:.69})
 const ground=new T.PlaneGeometry(1,1)
 for(const k of [-1,1]){
   for(const [i,z] of [27.2,24.54,20.25,18.56,13.41,6.14,1.41,-1.64,-5.84,-9.14,7.76,11.94].entries()){
     const x=k*(i>=10?13.96:z< -3.7?8.41:6.68+.24*sin(i))
     garden(g,x,z,i)
     const m=new T.Mesh(ground,shade);m.position.set(x,.051,z);m.rotation.x=-PI/2;m.scale.set(1.65,1.42,1);scene.add(m)
     for(let j=0;j<17;j++){
       const a=j*2.4,z0=z+.85*cos(a),u=x+1.24*sin(a)
       part(g,j%3?0xe59437:0xb25331,u,.05,z0,.067,.02,.16,true).rotation.y=j
     }
   }
   // Awnings shade the lane beyond each cart.
   for(const z of [6.65,12.79]){
     part(g,dark,k*13.83,2.61,z,.17,5.22,.17)
     for(const y of [.28,3.94,5.2])shaft(g,gold,k*13.83,y,z,.154,.093)
     lantern(g,k*13.57,3.86,z)
   }
 }
 for(let i=0;i<51;i++){
   const u=.17*cos(i*3.8),v=.16*sin(i*5.3)
   part(g,cream,-9.13+u,1.377-.5*(u*u+v*v),10.11+v,.049,.028,.02,true).rotation.y=i*.8
   part(g,cream,-9.51+u*3,.037,10.87+v*2,.061,.027,.029,true).rotation.y=i
 }
 bake(g)
 const peck=sparrow(scene)
 const knot=new T.Group(),ends:T.Group[]=[]
 scene.add(knot);knot.position.set(9,1.243,10.108)
 shaft(knot,0xe63316,0,0,0,.191,.076,1,12)
 for(const k of [-1,1]){
   oval(knot,0xb22113,k*.119,.016,.205,.238,.118,.087).rotation.z=k*.54
   const tail=new T.Group()
   knot.add(tail);ends.push(tail);tail.position.set(.046*k,-.007,.21)
   for(let j=0;j<6;j++){
     const v=.049*j
     part(tail,j%2?0xac180e:0xda3015,k*v*.37,-v,.027*Math.sin(j*.76),.106,.064,.027).rotation.z=k*.39
   }
   part(tail,gold,k*.081,-.219,-.003,.105,.024,.037).rotation.z=k*.39
   bake(tail,false)
 }
 oval(knot,0xf13d1b,0,0,.258,.146,.116,.073)
 bake(knot,false,true)
 return (t:number,z:number,show:boolean)=>{
   peck(t)
   knot.visible=path.east
   ends.forEach((tail,i)=>tail.rotation.z=.148*Math.sin(5*t+i)+.18*(i?1:-1))
   // Leave the camera side of the crossing open. Only the far spans frame the view.
   for(const row of lines)row.arch.visible=!show&&row.z<z+2.65
 }
}

// A short shower of cut paper on the festival beats. Each piece settles
// on the carpet and stays down when the warning drum interrupts the dance.
export function petals(scene:T.Scene){
 const pieces=new T.InstancedMesh(new T.PlaneGeometry(.095,.049),
   new T.MeshBasicMaterial({side:T.DoubleSide}),175)
 pieces.frustumCulled=false;pieces.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const o=new T.Object3D()
 for(let i=0;i<pieces.count;i++){
   pieces.setColorAt(i,new T.Color([0xffd372,0xffea9a,0xf0633a,0xfbb248,0xfef1c1][i%5]))
 }
 scene.add(pieces)
 let last=0
 return (parade:number,alarm:boolean)=>{
   pieces.visible=parade>=0
   if(!pieces.visible)return
   if(!alarm)last=parade
   for(let i=0;i<pieces.count;i++){
     const period=4.22+i%9*.184
     const s=Math.min(period,(last+i*.936)%period+(alarm?parade:0))
     const k=s/period
     const shake=Math.min(1,(1-k)*6)
     o.position.set(6.37*sin(i*37.13)+.78*sin(s*2+i),.088+(1-k)*6.86,-17.47+7.74*((i*47)%173)/173+.42*cos(s*3+i))
     o.rotation.set(-PI/2+shake*sin(i+s*5)*1.61,shake*sin(s*4+i),i+1.8*s)
     o.scale.setScalar(.69+.2*(i%4))
     o.updateMatrix();pieces.setMatrixAt(i,o.matrix)
   }
   pieces.instanceMatrix.needsUpdate=true
 }
}
