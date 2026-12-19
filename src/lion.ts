import * as T from 'three'
import {bake,part,oval} from './scenery'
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
 const root=new T.Group(),body=pivot(root),head=pivot(body),chin=pivot(head,0,-.39,.36)
 const shadow=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x390d1d,transparent:true,opacity:.47,depthWrite:false}))
 shadow.rotation.x=-PI/2;shadow.position.y=.13;root.add(shadow)
 // Overlapping, brocade-edged folds over the engine.
 oval(body,shade,0,1.22,-.18,1.44,1.16,2.4)
 for(let n=0;n<5;n++){
   const z=-1.02+n*.37,y=1.31+.13*cos(n*1.5)
   oval(body,gold,0,y,z-.07,1.58,1.24,.55)
   oval(body,c,0,y,z,1.62,1.27,.6)
   for(const k of [-1,1]){
     oval(body,fur,k*.7,y-.25,z,.27,.51,.47)
     part(body,lip,k*.807,y-.16,z,.04,.18,.18).rotation.x=.76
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
   bake(ear,false);return ear
 })
 const eyes=pivot(head,0,.15,0),brows=pivot(head),spark=pivot(head)
 for(const k of [-1,1]){
   const x=.47*k
   for(const [paint,r,z] of [[shade,.93,.57],[gold,.84,.66],[black,.74,.73],[bone,.67,.78],[black,.51,.84],[brass,.36,.88],[black,.3,.92]]){
     oval(eyes,paint,x,0,z,r,r,.215)
   }
   oval(spark,0xffffff,x-.072,.225,1.039,.146,.156,.04)
   oval(eyes,bone,x+.09,-.09,1.027,.062,.063,.03)
   for(let i=0;i<6;i++){
     const a=i*.38-.76
     oval(brows,fur,x+k*a*.49,.54+.15*cos(a*2)+a*.07,.81,.28,.244,.255)
   }
   for(const [paint,r,z] of [[fur,.49,.57],[lip,.36,.65],[gold,.23,.7],[shade,.115,.76]]){
     oval(head,paint,.87*k,-.29,z,r,r,.18)
   }
   for(let i=0;i<4;i++)oval(head,fur,k*(.95-i*.077),-.4-i*.104,.4,.23,.415,.38).rotation.z=-k*.41
 }
 // Forehead mirror and silk pompom.
 for(const [paint,r,z] of [[lip,.56,.64],[gold,.42,.73],[0x1d5360,.31,.79],[0x99f1ea,.21,.84]])
   oval(head,paint,0,.58,z,r,r,.15)
 oval(head,lip,0,.948,.22,.44,.43,.47)
 for(let i=0;i<8;i++)part(head,i%2?gold:lip,.2*cos(i*PI/4),.948+.19*sin(i*PI/4),.31,.23,.21,.24,true)
 oval(head,black,0,-.47,.64,1.49,.64,.61)
 oval(head,lip,0,-.34,.85,1.54,.25,.48)
 for(let n=-3;n<=3;n++)oval(head,bone,n*.169,-.472+.012*n*n,1,.18,.18,.14)
 for(const k of [-1,1]){
   oval(head,fur,k*.37,-.259,1,.81,.24,.26).rotation.z=k*.18
   oval(head,lip,k*.129,-.119,1.087,.41,.274,.23)
   oval(head,black,k*.157,-.095,1.179,.156,.095,.059).rotation.z=k*.32
 }
 oval(chin,lip,0,-.202,.426,1.54,.285,.949)
 oval(chin,black,0,-.137,.458,1.33,.17,.74)
 oval(chin,0xff6867,0,-.087,.63,.72,.12,.42)
 for(let i=-5;i<=5;i++){
   const len=.54-.061*Math.abs(i)
   oval(chin,fur,i*.12,-.284-len*.34,.79-i*i*.008,.16,len,.176).rotation.z=i*.047
   part(chin,gold,i*.12,-.25,.864-i*i*.008,.112,.115,.09,true)
 }
 for(const p of [body,head,chin,brows,eyes,tail])bake(p,false)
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
 const steam=Array.from({length:3},()=>{const a=part(body,bone,0,0,0,1,1,1,true);a.castShadow=false;return a})
 return {root,dance(time:number,panic:boolean){
    const t=panic?time*(1.22+index*.18)+index*.35:time
    const cycle=(t+2-.055*Math.abs(index-2))%2
    const pulse=sin(2*PI*t),flutter=sin(4*PI*t),jump=Math.max(0,1-((cycle-1.39)/.295)**2)
    const dip=Math.max(0,1-Math.abs(cycle-.966)*4)+.65*Math.max(0,1-Math.abs(cycle-1.74)*6)
    const lift=jump*(panic?.65:.44)
    body.position.y=.103+lift
    body.rotation.z=panic?.18*sin(8*t):.027*pulse
    shadow.scale.set(1.02-lift*.38,1.34-lift*.41,1)
    head.position.set(.092*pulse,1.89+.085*flutter+lift*.33-dip*.41,.73+dip*.22)
    head.rotation.set(-.18+.1*pulse+dip*.32-lift*.39, .21*sin(PI*t+index*.65),.12*cos(PI*t)+(panic?.24*flutter:0))
    chin.rotation.x=.04+.34*(1+cos(4*PI*t))+.1*jump
    brows.position.y=.043*flutter+.057*jump
    eyes.scale.y=Math.min(1,.12+Math.abs(cycle-.59)*12)
    spark.visible=eyes.scale.y>.9;glint.color.set(panic?0xff2313:0xffffff)
    ears.forEach((ear,i)=>ear.rotation.z=(i===0?1:-1)*(.18+.29*flutter))
    tail.rotation.set(.28*pulse,0,.55*cos(2*PI*t+.8))
    legs.forEach((l,i)=>{
       const stride=sin(2*PI*t+(i<2?0:.48))*(i===0||i===3?1:-1)
       l.rotation.x=stride*.38+jump*(i<2?-.57:.45)
       l.position.y=1.16+Math.max(0,stride)*.126
    })
    steam.forEach((a,i)=>{
       const u=(t*1.34+i/3)%1
       a.position.set(.16*sin(t*4)+u*.41,2.31+u*1.27,-1.3-u*.5);a.scale.setScalar((.26+.12*sin(u*PI))*(1-u))
    })
 }}
}
