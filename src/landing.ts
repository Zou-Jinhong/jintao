import * as T from 'three'
import {bake,cord,lantern,oval,part,shaft} from './scenery'
const dark=0x401f2a,post=0x812e24,rust=0xa3502e,brass=0xe49943
const {sin,cos}=Math
// Screen leaves and reflected window light in the hall at the foot of the stairs.
export function landing(){
 const room=new T.Scene(),g=new T.Group()
 const sun=new T.DirectionalLight(0xffdeb3,2.13)
 sun.position.set(-6,8,5)
 room.background=new T.Color(0x543333)
 room.add(g,sun,new T.HemisphereLight(0xffe6bc,0x92525d,1.51))
 for(let i=0;i<34;i++){
   const z=-1.5+.32*i
   part(g,[0xa15438,0x975035,0xa45838,0x8d402e][i%4],.55,.012,z,15,.086,.318)
   for(let j=0;j<8;j++)part(g,j%2?0x884029:0xb16141,5.9*sin(i*6.3+j*4),.056,z+.135*cos(i*3.9+j*7.8),1.7+.95*sin(i+j),.001,.007)
 }
 // Woven border across the landing.
 part(g,0x802334,.55,.061,4.02,14,.008,1.68)
 for(const side of [-1,1]){
   const z=4.02+side*.79
   for(const d of [0,.18])part(g,brass,.55,.066,z-side*d,14,.002,.016)
   for(let i=-25;i<=25;i++){
     const x=i*.245
     part(g,0xe59247,x,.067,z-side*.09,.091,.003,.091).rotation.y=.785
     part(g,dark,x,.069,z-side*.09,.054,.002,.054).rotation.y=.785
   }
 }
 for(let i=0;i<16;i++){
   const z=3.07-.32*i,h=.213+i*.171
   part(g,dark,.55,h-.092,z,2.22,.184,.33)
   part(g,rust,.55,h-.029,z,2.27,.058,.354)
   part(g,brass,.55,h-.057,z+.18,2.28,.012,.009)
   part(g,0x922b26,.55,h+.005,z,1.29,.013,.351)
   part(g,0x6b2326,.55,h-.08,z+.185,1.29,.17,.012)
   for(const s of [-1,1]){
     part(g,0xeaaa55,.55+s*.579,h+.011,z,.028,.008,.35)
     if(i%2===0){
       const x=.55+s*1.068
       shaft(g,post,x,h+.392,z,.062,.841)
       for(const d of [.1,.72])shaft(g,brass,x,h+d,z,.074,.042)
     }
   }
 }
 part(g,0x461c25,.55,2,-2.01,16,6,.12)
 for(const s of [-1,1]){
   const x=.55+s*1.07
   cord(g,post,[x,1.05,3.17],[x,3.78,-1.94],.075)
   shaft(g,dark,x,.59,3.12,.096,1.18)
   for(const y of [.16,.93,1.16])shaft(g,brass,x,y,3.12,.11,.057)
   oval(g,0xedb657,x,1.29,3.12,.195,.254,.195)
   const cx=.55+s*3.34
   part(g,0x225053,cx,1.65,.53,4.43,4.7,.13)
   // A rising sun and a flowering branch cross the seams of the folding screen.
   shaft(g,0xf3ad60,cx-s*.34,1.88,.63,.675,.03,1,48).rotation.x=Math.PI/2
   for(let j=0;j<8;j++){
     const bx=cx+s*(2-j*.44),by=.29+j*.28+.16*sin(j*1.8)
     const nx=bx-s*.44,ny=.29+(j+1)*.28+.16*sin((j+1)*1.8)
     cord(g,dark,[bx,by,.72],[nx,ny,.72],.085-j*.009,.86)
     const k=j%2?1:-1,tip=[nx-s*.37,ny+k*.48,.74]
     cord(g,dark,[nx,ny,.72],tip,.028,.26)
     for(let a=0;a<10;a++){
       const u=tip[0]+.238*cos(a*2.37),v=tip[1]+.182*sin(a*4.93)
       oval(g,a%3?0xec6660:0xffd69b,u,v,.78,.14,.125,.04)
       oval(g,brass,u,v,.808,.047,.048,.012)
     }
   }
   for(let j=-2;j<=2;j++){
     const u=cx+.91*j
     part(g,dark,u,1.56,.85,.073,3.53,.092)
     for(const k of [-1,1])part(g,brass,u+.041*k,1.56,.86,.009,3.52,.072)
   }
   for(const y of [.34,2.92]){
     part(g,dark,cx,y,.86,4.51,.15,.14)
     part(g,brass,cx,y+.052,.94,4.51,.014,.014)
   }
   for(const k of [1.39,4.82]){
     const u=.55+s*k
     shaft(g,post,u,2,1.28,.168,4)
     for(const y of [.19,.32,2.82,2.97])shaft(g,brass,u,y,1.28,.191,.065)
   }
   lantern(g,.55+s*2.08,2.34,1.54)
   const u=.55+s*3.96
   part(g,dark,u,.69,1.52,1.42,.094,.7)
   for(const k of [-1,1])part(g,post,u+k*.61,.34,1.52,.086,.69,.48)
   oval(g,0x1e8283,u,.98,1.54,.45,.52,.45)
   shaft(g,0x63ae97,u,1.24,1.54,.096,.21)
   shaft(g,brass,u,1.35,1.54,.12,.044)
   for(let j=-3;j<=3;j++){
     const a=u+j*.134,h=1.82+.27*cos(j*2.25+s)
     cord(g,0x466146,[u,1.31,1.54],[a,h,1.54],.014)
     oval(g,0x499364,(a+u)*.5+.058,(1.31+h)*.5,1.55,.083,.206,.034).rotation.z=-.84
     for(let p=0;p<5;p++){
       const f=p*1.257+j
       oval(g,j%2?0xfd8367:0xffecd4,a+.075*cos(f),h+.075*sin(f),1.56,.125,.112,.058)
     }
     oval(g,brass,a,h,1.6,.091,.094,.062)
   }
 }
 bake(g,false,true)
 return room
}
