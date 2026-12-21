import * as T from 'three'
import {loom,flower,ink,black,hair,bark,copper,gold,lemon,ivory,jade,pearl,rouge,red,cheek,skin,fair,type Acting,type Part} from './loom'
import {footAt} from './motion'
import {features} from './features'

const palette:Record<Part,number[]>={
 woman:[0x351d33,0x743247,0xa4444f,0xfca074],
 local:[0x30203a,0x554064,0x775884,0xcd9548],
 guard:[0x241924,0x383349,0x955135,0xe49558],
 handler:[0x351531,0xa62727,0xde3729,0xfedd89],
 drummer:[0x281833,0x891c26,0xd0391b,0xffb437],
 archer:[0x112e39,0x12515a,0x1b817a,0x60ccb1],
 festival:[0x133442,0x125a60,0x219883,0x88ebc3],
 weary:[0x182233,0x184048,0x226460,0x579990],
 prince:[0x652634,0xab4927,0xe18b37,0xffdf80],
 mana:[0x23182e,0x42304f,0x804358,0xd98470],
 chen:[0x181c31,0x2c4158,0x426681,0x9cbabe],
 an:[0x341c2c,0x7a2930,0xbc4431,0xf88343],
 child:[0x202039,0x294455,0x4b82a0,0xa7c7bd],
 mother:[0x451d38,0x773644,0xab5450,0xe79666],
 dancer:[0x471333,0x87224a,0xd94455,0xff8974]
}
const {sin,cos,PI,round}=Math
const ease=T.MathUtils.smoothstep
export function costume(role:Part,dye=''){
 const l=loom()
 const {oval,box,shape,stroke}=l
 const map=new T.CanvasTexture(l.canvas)
 map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.NearestFilter;map.generateMipmaps=false
 const silk=role==='festival',bow=role==='archer',prince=role==='prince',an=role==='an',chen=role==='chen'
 const dancer=role==='dancer',armor=chen||an||role==='guard',mo=silk||bow||role==='weary'
 const female=mo||dancer||role==='woman'||role==='mother'||role==='mana'
 const pigment=parseInt(dye.slice(1),16)||0
 const variant=pigment%4
 const [deep,shade,coat,trim]=pigment&&role!=='drummer'?
   [palette[role][0],(pigment&0xfefefe)>>1,pigment,0xe5ac62]:palette[role]
 let last='',armed=false
 const phase=Object.keys(palette).indexOf(role)*1.04
 function dagger(x:number,y:number,u:number,v:number){
   stroke(ink,7,x,y,u,v);stroke(0x124053,5,x,y,u,v);stroke(0x207a76,3,x,y,u,v)
   stroke(gold,3,x,y,x+.22*(u-x),y+.22*(v-y))
   const dx=(v-y)*.16,dy=(x-u)*.16
   for(const j of [.24,.4,.67,.91]){
     const a=x+(u-x)*j,b=y+(v-y)*j,s=j===.24?1:.55
     stroke(gold,2,a-dx*s,b-dy*s,a+dx*s,b+dy*s);box(pearl,a,b,2)
   }
   oval(copper,u,v,3,3);box(lemon,u-1,v-2,3,2)
   stroke(rouge,2,u,v+2,u-1,v+6)
 }
 function pose(row:number,frame:number,cue?:Acting){
   const t=Math.floor((cue?.t??0)*15)/15
   const age=cue?.age??10
   const action=cue?.action??(bow&&frame>=9?'draw':'idle')
   const dancing=dancer&&action==='dance'
   const drum=role==='drummer'&&row>=6&&frame>0
   const walking=frame>=1&&frame<=8&&!dancing&&!drum
   const running=!!cue?.run&&walking
   const mood=cue?.mood??(cue?.grief?'grief':action==='shy'?'bashful':action==='draw'||action==='brace'?'resolve':'calm')
   const blink=(t+phase)%3.91<.115||mood==='smile'&&age>.39&&age<.84||mood==='worry'&&age>1.74&&age<2.07
   const shut=!!cue?.closed||blink
   const amount=cue?.amount??ease(age,.04,.65)
   const speech=cue?.silent?2:cue?.talking&&age<2.8?[1,2,0,2,1,0,0][Math.floor(age*9)%7]:0
   const sorrow=!!cue?.grief,lie=action==='lie'
   const cycle=!walking?0:cue?.cycle??(frame-1)/8
   const key=[row,frame,cycle,t,mood,action,amount,shut,speech,sorrow,running,armed].join(':')
   if(last===key)return
   last=key
   const flip=row===1||row===4||row===6
   l.begin(flip)
   const side=row===1||row===2,back=row===3||row>=6,diag=row>=4
   const facing=side?1:diag?.69:0
   const step=cycle*2*PI
   const stride=walking?sin(step):0
   const wind=round(1.6*sin(t*3+phase)+1.55*stride)
   const breath=sin(t*2.52+phase)
   const seated=action==='kneel'||action==='sit'||action==='mourn'||action==='look'
   const kneel=seated?(action==='kneel'?amount:1):0
   const bowing=(action==='mourn'||action==='sit'||action==='lower'||action==='prayer'||action==='shy')?amount:0
   const help=action==='cover'?amount:0
   const lean=round(3*bowing+9*help+(running?6:walking?2:0)*facing+4*kneel)
   const rise=action==='laugh'?-round(4*Math.abs(sin(t*9))):walking?-round(Math.abs(cos(step))*(running?5:3)):dancing?-round(3*Math.abs(sin(t*5))):round(breath*.81)
   const hip=round(70+rise+kneel*26+help*6)
   const shoulder=hip-22+round(2*bowing+3*help)
   const react=mood==='shocked'?-3:mood==='resolve'?2:mood==='bashful'?-2:0
   const nod=cue?.talking?round(1.51*sin(age*8)*Math.exp(-age*.8)):0
   const headX=lean+round(3*bowing+help*4+react*facing)
   const headY=Math.max(32,shoulder-15+nod+round(bowing*3+help*3)+(mood==='grief'?2:0))
   const sash=round(4*sin(t*3.1+.7)+stride*4)
   if(lie){
     // The cheek rests on the ground. The arm is separate from the cuirass.
     const b=cue?.closed?0:round(breath)
     for(const k of [-1,1]){
       const dy=k*4
       stroke(ink,12,16,94+dy,34,92+dy,46,97+dy)
       stroke(bark,7,16,94+dy,34,92+dy,46,97+dy)
       box(black,44,90+dy,9,13);box(copper,43,91+dy,3,8)
     }
     shape(ink,-23,83+b,5,74+b,25,79,30,103,-23,106)
     shape(shade,-22,85+b,5,77+b,23,81,26,100,-23,104)
     for(let i=0;i<5;i++)for(let j=0;j<3;j++){
       const a=-15+i*7,h=81+j*6+b
       box(ink,a,h,7,6);box(bark,a,h+1,6,4);box(copper,a+1,h+1,4,1)
     }
     stroke(gold,2,12,78,15,100)
     stroke(ink,10,-15,94,-2,101,15,102)
     stroke(coat,6,-15,94,-2,101,15,102)
     box(gold,6,98,3,7);box(cheek,13,100,10,6);box(skin,14,100,7,3)
     features(l,'an',2,-34,90,t,shut,speech,true,.25,0,false,0,false,mood)
     stroke(rouge,3,-48,87,-51,95,-54,99)
     stroke(0x915544,2,-13,91,-9,89,-6,92)
     l.finish();map.needsUpdate=true;return
   }
   // Cloth follows the last footfall, then settles on a separate breeze.
   if(mo||chen||dancer||role==='handler'){
     for(const k of [1,-1]){
       const tip=k===1?-51:-40
       const end=shoulder+round((k===1?16:25)+sash*k-(running?17:0))
       const mid=shoulder+(running?1:9)+wind
       const span=[lean-4,shoulder,-19,shoulder+2,-30,mid,tip+5,end,tip,end-2]
       stroke(0x581634,k===1?8:5,...span);stroke(k===1?rouge:0xb1272a,k===1?6:3,...span)
       if(k===1)stroke(red,2,lean-4,shoulder-2,-19,shoulder,-30,mid-2,tip+5,end-2,tip,end-4)
       box(0xff994d,tip+4,end-3,2,4)
     }
   }
   if(role==='mana'||role==='mother')stroke(black,10,lean-11,shoulder-14,-16,shoulder+7,-22,hip+wind)
   // Heel strike and toe off use opposite halves of the cycle.
   for(const k of [-1,1]){
     const {offset,lift}=walking?footAt(cycle,k):{offset:0,lift:0}
     const ankle=round(k*(side&&walking?1:6)+offset*facing*49.55+kneel*(k>0?23:-16))
     const heel=round(104-lift*(running?13:8)-Math.max(0,offset*(back?1:-1))*(1-facing)*12)
     const knee=round(ankle*.48+lift*(running?15:11)*facing+(k>0?1:-1)*3+facing*2+kneel*(k>0?9:1))
     const bend=round(86+rise*.5-lift*5+kneel*(k>0?-4:13))
     const toe=ankle+round((facing>.3?5:k*3)*(1-kneel)+kneel*k*5)
     stroke(black,10,4*k,hip,knee,bend,ankle,heel-2)
     stroke(k<0?deep:shade,7,4*k,hip,knee,bend,ankle,heel-2)
     stroke(ink,8,knee,bend,ankle,heel-1,toe,heel)
     stroke(bark,4,knee,bend,ankle,heel-2,toe,heel-2)
     stroke(black,2,ankle-3,heel+3,toe+3,heel+3)
     box(copper,ankle-4,heel-7,8,2);box(gold,ankle-3,heel-7,4,1);box(copper,toe-1,heel-3,4)
   }
   // Skirt gores fan around the leading knee.
   const hem=round(hip+20-kneel*12),drift=round(-stride*2+wind*.6-(running?5:0))
   const spread=round((female?19:16)+Math.abs(stride)*4+8*kneel)
   for(let y=hip-4;y<=hem;y++){
     const q=(y-hip+4)/(hem-hip+4)
     const x=round(q*drift),w=round(11+(spread-11)*q)
     box(ink,x-w-1,y,w*2+3)
     if(y===hem)continue
     box(silk?0x953a2d:deep,x-w,y,2*w+1)
     for(let j=-2;j<=2;j++){
       const u=x+round(j*w*.37)
       box(silk?0xd46732:shade,u-round(w*.16),y,round(w*.29))
       box(silk?0xf9933d:coat,u-round(w*.13),y,round(w*.17))
       if(q>.26)box(silk?0xffcf67:trim,u-round(w*.13),y,1)
     }
     if(y===hem-4||y===hem-1)box(deep,x-w,y,w*2)
     if(y===hem-3||y===hem-2)box(y===hem-3?gold:copper,x-w,y,w*2)
   }
   for(let i=-2;i<=2;i++){
     const u=drift+round(i*spread*.36)
     box(gold,u-1,hem-7,3);box(lemon,u,hem-8,1,3)
   }
   if(kneel>.83)stroke(deep,4,-24,105,0,105,17,101)
   const hand=(k:number)=>{
     const start=lean+(side?k*3-2:k*11)
     let ex=start+k*(side?0:4)-stride*k*7*facing,ey=shoulder+12
     let wx=start+k*(side?1:5)-stride*k*11*facing+3*facing,wy=shoulder+22+stride*k*2*(1-facing)
     if(walking){
       ex+=stride*1.7*(1-facing)
       wx+=stride*3.4*(1-facing);wy+=cos(step)*k*2
     }
     if(running){ex-=4;wx+=8;wy-=8}
     const aim=(a:number,b:number,u:number,v:number,weight=amount)=>{
       ex+=(a-ex)*weight;ey+=(b-ey)*weight;wx+=(u-wx)*weight;wy+=(v-wy)*weight
     }
     if(seated)aim(13+k*4,shoulder+12,18+k*6,shoulder+19,1)
     if(drum){
       const high=.5-k*.5*cos((frame-1)*PI/4)
       aim(19*k,shoulder+7-high*8,(21+3*high)*k,shoulder+6-20*high,1)
       const endX=wx+k*(10-7*high),endY=wy-11-7*high
       stroke(ink,5,wx,wy,endX,endY);stroke(gold,3,wx,wy,endX,endY)
       oval(rouge,endX,endY,5,5);oval(red,endX,endY-1,3,3);box(lemon,endX-2,endY-4,3,2)
     }
     if(dancing){
       const lift=sin(t*4.7+k*1.26)
       aim(k*21,shoulder-4+lift*10,k*30,shoulder-10+lift*18,1)
       stroke(rouge,5,wx,wy,k*40,wy+6,k*48,shoulder+6+wind,k*51,hip+sash)
       stroke(0xff9865,2,wx,wy,k*40,wy+5,k*47,shoulder+5+wind,k*50,hip+sash)
     }
     if(action==='give'||action==='take'||action==='reach'||action==='cover'||action==='point'||action==='tug'){
       const contact=action==='give'||action==='take'
       const h=shoulder+(action==='point'?-6:action==='cover'?0:contact?(action==='take'?8:9):11)
       if(k===1||action!=='point')aim(lean+12+k*2,h+3+k*2,lean+(k===1?contact?28:32:19),h+(k===1?0:4))
     }
     if(action==='guide'){
       const wave=sin(t*6.28+k*.73)
       aim(lean+k*19,shoulder+wave*8,lean+k*29,shoulder-6+13*wave,1)
       stroke(rouge,4,wx,wy,wx-7*k,wy+11,wx-8*k,wy+19+wind)
       stroke(gold,1,wx,wy,wx-7*k,wy+12,wx-9*k,wy+20+wind)
     }
     if(action==='lead'&&k===1)aim(lean+17,shoulder+16,lean+24,shoulder+28,1)
     if(action==='unstring'&&k===1)aim(lean+13,shoulder+11,lean+20,shoulder+20,1)
     if(action==='tease'){
       aim(k*29,shoulder+3,k*22,headY+3+3*sin(t*12+k),amount)
       for(let j=0;j<3;j++)stroke(fair,2,wx,wy,wx+k*(3+j*3),wy-8+j*3)
     }
     if(action==='adjust'&&k===-1)aim(-27,shoulder+6,headX-23,headY+9)
     if(action==='prayer')aim(lean+10+k*4,shoulder+12,lean+21+k*2,shoulder-1)

     if(action==='heart'&&k===1)aim(lean-4,shoulder+13,lean+11,shoulder+3)
     if(action==='shy'&&k===1)aim(lean+9,shoulder+12,lean+15,shoulder-9)
     if(action==='mourn'&&k===1)aim(lean+12,shoulder+14,lean+35,shoulder+14)
     if(action==='kneel'&&k===1)aim(lean+11,shoulder+10,lean+28,shoulder+7)
     if(action==='draw'||action==='brace')aim(k>0?18:-19,shoulder+1,k>0?30:0,shoulder-2,1)
     if(action==='lift')aim(12+k*3,shoulder+14,18+3*k+Math.sin(t*31),shoulder+10+cos(t*38),1)
     const far=side&&k===-1
     const path=[start,shoulder+3,ex,ey,wx,wy]
     stroke(ink,12,...path);stroke(far?deep:shade,9,...path)
     stroke(far?shade:coat,6,start-1,shoulder+3,ex-1,ey-1,wx-1,wy-1)
     stroke(far?coat:trim,2,start-2,shoulder+3,ex-2,ey-2)
     const a=wx-ex,b=wy-ey,len=Math.hypot(a,b)||1
     const u=a/len,v=b/len
     for(const [i,c] of [[7,deep],[6,gold],[5,lemon],[4,deep],[3,copper],[2,gold]]){
       stroke(c,1,wx-u*i-v*4,wy-v*i+u*4,wx-u*i+v*4,wy-v*i-u*4)
     }
     const hx=wx+u*2,hy=wy+v*2
     oval(bark,hx,hy,4,4);oval(cheek,hx,hy,3,3);oval(skin,hx,hy-1,3,2)
     box(fair,hx-1,hy-3,3,1)
     if(k>0&&['mourn','kneel','reach','cover','take','tug'].includes(action)){
       // Open hand. The thumb separates from the palm before the fingers settle.
       const touch=action==='mourn',dy=touch?2:action==='kneel'?-2:0
       const tip=hx+(touch?6:5)
       stroke(bark,4,hx,hy+1,tip,hy+dy)
       stroke(cheek,3,hx,hy+1,tip,hy+dy)
       stroke(skin,3,hx-1,hy-1,tip+1,hy+dy-2)
       stroke(fair,2,hx-1,hy-2,tip,hy+dy-3)
       stroke(cheek,2,hx-2,hy-2,hx+1,hy-5,hx+3,hy-4)
     }
     if(armor){
       for(let i=0;i<3;i++){
         const z=start+k*i
         box(ink,z-6,shoulder+i*3,13,5)
         box(chen?0x5a7585:0x965035,z-5,shoulder+i*3+1,11,2)
         box(lemon,z-3,shoulder+i*3+1,3)
       }
     }
     if(action==='give'&&k>0){
       dagger(wx-8,wy-6,wx+19,wy-10)
       box(fair,hx-2,hy-5,4,3)
     }
     if(action==='prayer'&&k>0){
       stroke(cheek,5,hx,hy,hx-1,hy-7)
       stroke(fair,3,hx,hy,hx-1,hy-7)
     }
   }
   hand(-1)
   shape(ink,lean-13,shoulder,lean-6,shoulder-4,lean+9,shoulder-4,lean+14,shoulder+2,11,hip+1,-12,hip+1)
   shape(shade,lean-11,shoulder,lean+11,shoulder,10,hip,-10,hip)
   shape(coat,lean-8,shoulder,lean+10,shoulder,6,hip,-8,hip)
   if(armor){
     for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
       const a=lean+i*4-j*.2,b=shoulder+5+j*4
       box(deep,a-2,b,4,4);box(chen?0x5f7a85:0x96503a,a-2,b,3,3)
       box(chen?0xa3c6c9:0xf0a35b,a-2,b,2)
     }
   }else{
     for(let j=1;j<=3;j++){
       box(trim,lean+2,shoulder+4+j*4,3,1);box(gold,lean+1,shoulder+3+j*4,2,2)
     }
   }
   stroke(deep,6,lean-10,shoulder,lean+1,shoulder+9,lean+10,shoulder)
   stroke(prince?ivory:gold,3,lean-10,shoulder,lean+1,shoulder+9,lean+10,shoulder)
   stroke(mo?rouge:trim,4,lean-11,shoulder-2,lean,shoulder+3,lean+11,shoulder-2)
   stroke(mo?red:lemon,1,lean-11,shoulder-3,lean,shoulder+2,lean+11,shoulder-3)
   box(ink,-12,hip-5,25,7);box(copper,-11,hip-4,23,4);box(gold,-11,hip-4,21)
   for(let i=-9;i<=9;i+=4)box(lemon,i,hip-3,2,2)
   const clasp=round(6*facing)
   oval(deep,clasp,hip-2,5,4);oval(gold,clasp,hip-2,4,3)
   oval(0x126365,clasp,hip-2,2,2);box(pearl,clasp-1,hip-3,2)
   if((silk||prince&&armed)&&!seated)dagger(-4,hip-5,-18+wind,hip+17)
   if(bow){
     if(back||side||diag){
       const a=side?-23:17
       for(let j=-1;j<=1;j++){
         const h=a+4*j
         stroke(copper,2,h,shoulder-10+j*2,-3,hip)
         stroke(ivory,2,h,shoulder-10+j*2,h-1,shoulder-4+j*2)
       }
       stroke(ink,11,a*.76,shoulder+1,-3,hip+3)
       stroke(0x873926,8,a*.76,shoulder+1,-3,hip+3)
       stroke(copper,3,a*.76-1,shoulder,-5,hip)
       box(gold,a*.76-5,shoulder,10,3)
     }
     const rest=action==='unstring'?amount:0
     const draw=action==='draw',bx=rest?20:draw?30:side?7-stride*11:17-stride*6,by=draw?shoulder-2:shoulder+20
     const arc=[bx-6,by-29,bx-7,by-24,bx+1,by-13,bx+3,by,bx,by+14,bx-7,by+24,bx-6,by+29]
     const turn=(v:number[])=>{
       if(!rest)return v
       const u=cos(rest*1.08),s=sin(rest*1.08)
       for(let i=0;i<v.length;i+=2){
         const x=v[i]-bx,y=v[i+1]-by
         v[i]=bx+x*u-y*s;v[i+1]=by+x*s+y*u
       }
       return v
     }
     turn(arc)
     stroke(ink,5,...arc);stroke(copper,3,...arc);stroke(lemon,1,...arc)
     stroke(ivory,1,...turn([bx-6,by-28,draw?bx-29*amount:bx-9,by,bx-6,by+28]))
     if(draw)stroke(lemon,2,bx-29*amount,by,bx+10,by)
   }
   if(an&&(action==='lift'||back&&action==='idle')){
     const h=shoulder+8+round(.91*cos(t*29)),u=back?0:16
     stroke(ink,7,u-10,h+6,u+20,h-8)
     stroke(copper,4,u-10,h+6,u+20,h-8)
     stroke(gold,1,u-10,h+4,u+20,h-10)
     box(ink,u+1,h-9,10,10);box(0x53546a,u+3,h-8,7,6);box(gold,u+5,h-7,2,4)
     stroke(black,5,u+4,h-16,u+14,h-7,u+18,h-7,u+25,h+2)
     stroke(0xc18b46,2,u+4,h-16,u+14,h-7,u+18,h-7,u+25,h+2)
     stroke(ivory,1,u+4,h-16,u-4,h+3,u+25,h+2)
   }
   hand(1)
   features(l,role,row,headX,headY,t,shut||bowing>.85&&action!=='shy',speech,sorrow,bowing,wind,action==='shy',variant,action==='laugh'||action==='tease'&&amount>.52,mood)
   l.finish();map.needsUpdate=true
 }
 return {map,pose,carry(value:boolean){armed=value}}
}
