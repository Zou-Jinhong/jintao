import {shadowMap} from './light'
import * as T from 'three'
import {bake,part,oval,rim,cord} from './scenery'
const black=0x190f20,lip=0xd42718,gold=0xffb328,bone=0xfff5d7,brass=0xbb641c
const colours=[
 [0x008485,0x84f5cb,0x07494e],[0xd92014,0xffc177,0x6c182a],[0xffbd10,0xfff4ab,0xcb4a10],
 [0xfff9e8,0xffffff,0x74809a],[0x212339,0x858699,0x100f20]
]
const {sin,cos,PI}=Math
function pivot(g:T.Group,x=0,y=0,z=0){
 const p=new T.Group();g.add(p);p.position.set(x,y,z);return p
}
export function lion(index:number){
 const [c,fur,shade]=colours[index]
 const trim=[0x0f5055,0xffe7ab,0x8a241d,0x275578,0xdc3022][index]
 const silk=[0xc82228,0x1d656d,0x0a6060,0xb22a32,0xc9913d][index]
 const crest=[.11,.17,.255,.094,.165][index]
 const root=new T.Group(),body=pivot(root),head=pivot(body),chin=pivot(head,0,-.39,.36)
 const shadow=new T.Mesh(new T.PlaneGeometry(3.2,3.2),new T.MeshBasicMaterial({map:shadowMap,color:0x27091b,transparent:true,opacity:.76,depthWrite:false}))
 shadow.rotation.x=-PI/2;shadow.position.y=.13;root.add(shadow)
 // Overlapping, brocade-edged folds over the engine.
 oval(body,shade,0,1.22,-.18,1.44,1.16,2.4)
 for(let n=0;n<5;n++){
   const z=-1.02+n*.37,y=1.31+.13*cos(n*1.5)
   oval(body,gold,0,y,z-.07,1.58,1.24,.55)
   oval(body,c,0,y,z,1.62,1.27,.6)
   for(const k of [-1,1]){
     oval(body,fur,k*.7,y-.25,z,.27,.51,.47)
     part(body,trim,k*.81,y-.16,z,.046,.236,.236).rotation.x=.76
     part(body,gold,k*.84,y-.16,z,.032,.117,.117).rotation.x=.76
     cord(body,fur,[k*.671,y-.39,z],[k*.772,y-.697,z-.184],.088,.076)
     cord(body,trim,[k*.658,y-.37,z+.096],[k*.711,y-.657,z+.115],.073,.072)
   }
 }
 const tail=pivot(body,0,1.52,-1.17)
 part(tail,brass,0,.18,0,.22,.56,.23)
 oval(tail,gold,0,.4,0,.39,.16,.41)
 oval(tail,fur,0,.63,-.1,.58,.62,.62)
 oval(head,c,0,0,0,2.03,1.68,1.43)
 // Rounded rosettes at ear level and a scalloped silk mane.
 for(let j=0;j<20;j++){
   const a=j*PI/10,x=.95*sin(a),y=.79*cos(a)
   oval(head,shade,x,y,-.04,.56,.55,.54)
   oval(head,j%2?fur:c,x,y,.14,.48,.47,.47)
   part(head,gold,x,y,.37,.11,.11,.09,true)
 }
 const ears=[-1,1].map(k=>{
   const ear=pivot(head,.81*k,.54,0)
   for(const [paint,r,z] of [[shade,.74,.05],[fur,.66,.12],[lip,.49,.19],[gold,.26,.26]]){
     oval(ear,paint,.12*k,.07,z,r,r*.96,.24)
   }
   rim(ear,gold,.12*k,.07,.251,.257)
   for(let j=0;j<6;j++){
     const a=j*PI/3
     oval(ear,trim,.12*k+.119*sin(a),.07+.119*cos(a),.327,.105,.123,.055)
   }
   oval(ear,bone,.12*k,.07,.378,.094,.089,.036)
   bake(ear,false);return ear
 })
 const eyes=pivot(head,0,.15,0),brows=pivot(head),spark=pivot(head)
 // Each semicircular shutter pivots behind the eye rim. The eyeball keeps its size.
 const lids=[-1,1].map(s=>{
   const lid=pivot(head,0,.15,.785)
   for(const k of [-1,1]){
     const x=.47*k
     const shell=part(lid,trim,x,0,0,.381,.381,.336)
     shell.geometry=new T.SphereGeometry(1,20,8,0,2*PI,s>0?0:PI/2,PI/2)
     for(let j=-6;j<=6;j++){
       const a=j*.218
       oval(lid,gold,x+.367*sin(a),s*.019,.332*cos(a),.093,.054,.045)
     }
   }
   bake(lid,false,true)
   return lid
 })
 for(const k of [-1,1]){
   const x=.47*k
   for(const [paint,r,z] of [[shade,.93,.57],[gold,.84,.66],[black,.74,.73],[bone,.67,.78],[black,.51,.84],[brass,.36,.88],[black,.3,.92]]){
     oval(eyes,paint,x,0,z,r,r,.215)
   }
   oval(spark,0xffffff,x-.072,.225,1.039,.146,.156,.04)
   oval(eyes,bone,x+.09,-.09,1.027,.062,.063,.03)
   // Fiercer upward sweeps on black and red, softer arcs on white and jade.
   const cant=[.078,.194,.138,.035,.228][index]
   for(let i=0;i<8;i++){
     const a=i*.22-.77
     const yy=.55+.131*cos(a*2)+a*cant
     oval(brows,trim,x+k*a*.518,yy-.055,.817,.255,.18,.209)
     oval(brows,fur,x+k*a*.531,yy+.048,.841,.269,.23,.247).rotation.z=k*(cant-a*.57)
     cord(brows,i%2?bone:fur,[x+k*a*.534,yy+.065,.937],[x+k*(a*.588+.109),yy+.196,.861],.066,.041)
   }
   for(let j=0;j<9;j++){
     const a=j*.318+.31
     const u=x+k*.412*cos(a),v=-.397*sin(a)
     part(eyes,j%2?gold:bone,u,v,.774,.061,.06,.048,true)
   }
   // Paired flares sweep back along each cheek.
   for(let n=0;n<6;n++){
     const y=.159-n*.152,r=1.03-n*.031
     cord(head,n%2?fur:trim,[k*r,y,.313],[k*(r+.244),y-.189,-.108],.139,.059)
     cord(head,fur,[k*(r+.033),y,.394],[k*(r+.279),y-.256,.199],.103,.066)
   }
   for(const [paint,r,z] of [[fur,.49,.57],[lip,.36,.65],[gold,.23,.7],[shade,.115,.76]]){
     oval(head,paint,.87*k,-.29,z,r,r,.18)
   }
   rim(head,gold,.87*k,-.29,.736,.149)
   for(let i=0;i<4;i++)oval(head,fur,k*(.95-i*.077),-.4-i*.104,.4,.23,.415,.38).rotation.z=-k*.41
 }
 // Forehead mirror and silk pompom.
 for(const [paint,r,z] of [[lip,.56,.64],[gold,.42,.73],[0x1d5360,.31,.79],[0x99f1ea,.21,.84]])
   oval(head,paint,0,.58,z,r,r,.15)
 rim(head,gold,0,.58,.816,.179)
 for(let j=0;j<10;j++){
   const a=j*PI/5
   part(head,bone,.155*sin(a),.58+.155*cos(a),.865,.04,.04,.046,true)
 }
 for(const k of [-1,1]){
   for(let j=0;j<3;j++){
     const a=k*(.23+.25*j)
     const b=crest*(1-j*.31)
     const m=oval(head,k>0&&j===0?gold:trim,a*.623,.867+b*.49,.22,.221,.42+b,.221)
     m.rotation.z=-a*.85
     oval(head,fur,a*.692,1.01+b*.74,.213,.168,.199,.184)
   }
 }
 oval(head,lip,0,.948,.22,.44,.43,.47)
 for(let i=0;i<8;i++)part(head,i%2?gold:lip,.2*cos(i*PI/4),.948+.19*sin(i*PI/4),.31,.23,.21,.24,true)
 oval(head,black,0,-.47,.64,1.49,.64,.61)
 oval(head,lip,0,-.34,.85,1.54,.25,.48)
 for(let n=-3;n<=3;n++)oval(head,bone,n*.169,-.472+.012*n*n,1,.18,.18,.14)
 for(const k of [-1,1]){
   oval(head,fur,k*.37,-.259,1,.81,.24,.26).rotation.z=k*.18
   oval(head,lip,k*.129,-.119,1.087,.41,.274,.23)
   oval(head,black,k*.157,-.095,1.179,.156,.095,.059).rotation.z=k*.32
   for(let j=0;j<3;j++){
     const y=-.257-j*.035
     cord(head,j===0?gold:bone,[k*.431,y,1.073],[k*.863,y+.028-j*.045,1.04],.045,.15)
   }
   // Lacquered lip, ivory fangs.
   cord(head,bone,[k*.555,-.37,1.052],[k*.526,-.596,1.049],.077,.142)
 }
 oval(chin,lip,0,-.202,.426,1.54,.285,.949)
 oval(chin,black,0,-.137,.458,1.33,.17,.74)
 oval(chin,0xff6867,0,-.087,.63,.72,.12,.42)
 const beard=pivot(chin,0,-.25,.79)
 for(let i=-5;i<=5;i++){
   const len=[.63,.52,.675,.74,.58][index]-.053*Math.abs(i)
   oval(beard,fur,i*.12,-.034-len*.34,-i*i*.008,.16,len,.176).rotation.z=i*.047
   part(chin,gold,i*.12,-.25,.864-i*i*.008,.112,.115,.09,true)
   cord(beard,i%2?fur:bone,[i*.118,-.07,.053-i*i*.008],[i*.143,-.069-len*.917,-.044-i*i*.008],.052,.048)
 }
 const tassels=[-1,1].map(k=>{
    const tab=pivot(head,k*.914,-.414,.253)
    cord(tab,gold,[0,0,0],[0,-.24,0],.03)
    oval(tab,gold,0,-.23,0,.129,.137,.129)
    oval(tab,silk,0,-.313,0,.164,.178,.153)
    cord(tab,silk,[0,-.34,0],[k*.051,-.689,0],.051,1.71)
    cord(tab,gold,[k*.04,-.595,0],[k*.046,-.63,0],.084)
    bake(tab,false);return tab
 })
 for(const p of [body,head,chin,beard,brows,eyes,tail])bake(p,false,p===head||p===eyes)
 // The glints change colour with the alarm, independently of the coat.
 const glint=new T.MeshBasicMaterial({color:0xffffff})
 for(const m of spark.children as T.Mesh[]){m.material=glint;m.castShadow=false}
 const legs=[-1,1,-1,1].map((k,i)=>{
   const leg=pivot(body,k*.5,1.16,i<2?.47:-.82)
   oval(leg,c,0,-.29,0,.56,.84,.61)
   oval(leg,gold,0,-.59,0,.557,.17,.56)
   oval(leg,shade,0,-.72,0,.43,.28,.412)
   oval(leg,fur,0,-.85,0,.57,.26,.55)
   oval(leg,c,0,-.966,.1,.58,.35,.72)
   for(let j=-1;j<=1;j++)oval(leg,bone,j*.147,-1.013,.37,.145,.142,.19)
   bake(leg,false);return leg
 })
 const steam=Array.from({length:4},()=>{
   const puff=new T.Sprite(new T.SpriteMaterial({map:shadowMap,color:bone,transparent:true,depthWrite:false}))
   body.add(puff);return puff
 })
 return {root,dance(time:number,panic:boolean){
    // The centre lion leads. Each pair answers a fraction of a beat later.
    const answer=[.23,.08,0,.135,.31][index]
    const t=panic?time*(1.22+index*.18)+index*.35:time-answer
    const cycle=(t+2)%2
    const pulse=sin(2*PI*t),flutter=sin(4*PI*t),jump=Math.max(0,1-((cycle-1.39)/.295)**2)
    const dip=Math.max(0,1-Math.abs(cycle-.966)*4)+.65*Math.max(0,1-Math.abs(cycle-1.74)*6)
    const lift=jump*(panic?.65:.44)
    body.position.y=.103+lift
    body.rotation.z=panic?.18*sin(8*t):.027*pulse
    shadow.scale.set(1.02-lift*.38,1.34-lift*.41,1)
    head.position.set(.092*pulse,1.89+.085*flutter+lift*.33-dip*.41,.73+dip*.22)
    head.rotation.set(-.18+.1*pulse+dip*.32-lift*.39, .29*sin(PI*t+index*.65),.14*cos(PI*t+index*.56)+(panic?.24*flutter:0))
    chin.rotation.x=.04+.34*(1+cos(4*PI*t))+.1*jump
    brows.position.y=.043*flutter+.057*jump
    const shut=1-T.MathUtils.smoothstep(Math.abs(cycle-.61),.028,.153)
    lids.forEach((lid,j)=>{
       lid.visible=shut>.01
       lid.rotation.x=(j?-1:1)*(1-shut)*1.48
    })
    beard.rotation.x=-chin.rotation.x*.52+.16*sin(4*PI*t-.63)+.14*jump
    beard.rotation.z=-.17*cos(PI*t+index*.56-.45)
    spark.visible=shut<.15;glint.color.set(panic?0xff2313:0xffffff)
    ears.forEach((ear,i)=>ear.rotation.z=(i===0?1:-1)*(.18+.29*flutter))
    tassels.forEach((p,j)=>p.rotation.set(.34*cos(2*PI*t+.69),0,(j?1:-1)*(.18+.37*jump)+.16*pulse))
    tail.rotation.set(.28*pulse,0,.55*cos(2*PI*t+.8))
    legs.forEach((l,i)=>{
       const stride=sin(2*PI*t+(i<2?0:.48))*(i===0||i===3?1:-1)
       l.rotation.x=stride*.38+jump*(i<2?-.57:.45)
       l.position.y=1.16+Math.max(0,stride)*.126
    })
    steam.forEach((a,i)=>{
       const u=(t*1.18+i/4+1)%1
       a.position.set(.19*sin(t*4)+u*.46,2.29+u*1.46,-1.3-u*.51)
       a.scale.setScalar(.19+u*.88)
       a.material.opacity=(panic?.77:.43)*(1-u)
    })
 }}
}
