import {type Mood,type Loom,type Part,ink,black,hair,bark,copper,gold,lemon,ivory,jade,pearl,rouge,red,cheek,skin,fair,blush,flower} from './loom'

export function features(l:Loom,role:Part,row:number,x:number,y:number,t:number,shut:boolean,speech:number,
                         sorrow:boolean,lower:number,wind:number,shy:boolean,variant=0,playful=false,mood:Mood='calm'){
 const startle=mood==='shocked',warm=mood==='smile',firm=mood==='resolve'
 const down=mood==='grief'||mood==='worry'
 shy=shy||mood==='bashful'
 const {oval,box,stroke,shape}=l
 const prince=role==='prince',an=role==='an',chen=role==='chen',child=role==='child'
 const mo=role==='festival'||role==='weary'||role==='archer',dance=role==='dancer'
 const common=role==='woman'||role==='mother'
 const woman=mo||dance||common||role==='mana'
 const back=row===3||row>=6,profile=row===1||row===2,angle=row>=4
 const dir=profile?1:angle?.62:0
 const center=x+Math.round(6*dir)
 const fall=Math.round(3*lower)
 const shine=prince?0xa35b41:an?0x925539:0x784047
 const base=prince?0x452233:hair
 const lock=woman||prince
 const flip=back?-1:1
 // The hair silhouette extends below the jaw behind the ear.
 oval(black,x,y-4,18,17);oval(ink,x-1,y-6,17,15)
 oval(base,x-1,y-6,16,14);oval(shine,x-4,y-11,11,7)
 if(lock)shape(black,x-16,y-5,x+6,y-7,x+9,y+13,x-14,y+15,x-19,y+10)
 if(back){
   oval(ink,x-1,y+3,16,11)
   if(angle){oval(cheek,x+14,y+3,3,6);box(skin,x+15,y+1,2,4)}
   for(let i=0;i<5;i++){
     const b=x-14+i*6
     stroke(i===1?shine:bark,2,b,y-6,b+1,y+2,x-4+i*2,y+10)
   }
   stroke(black,3,x-13,y+6,x-7,y+11,x+5,y+12,x+12,y+6)
   if(woman){
     stroke(copper,2,x-15,y+3,x-8,y+9,x,y+11,x+10,y+8,x+15,y+2)
     box(gold,x-3,y+9,6,3);box(red,x-1,y+10,3,3)
   }
 }else{
   const f=center,d=y+fall
   const end=f+(profile?12:angle?13:14)
   const low=d+14
   const jaw=f+(profile?4:angle?2:0)
   shape(ink,f-15,d-10,end-2,d-10,end+2,d-2,end+2,d+6,jaw+4,low+1,jaw-4,low+1,f-14,d+8)
   shape(cheek,f-14,d-10,end-2,d-9,end+1,d-3,end+1,d+6,jaw+3,low,jaw-4,low,f-13,d+8)
   shape(skin,f-11,d-9,end-2,d-9,end,d-3,end,d+6,jaw+3,low-1,jaw-3,low-1,f-9,d+7)
   shape(fair,f-5,d-6,end-1,d-6,end,d+4,jaw+4,d+10,jaw-3,d+10,f-6,d+5)
   const nose=profile?end:angle?f+6:f
   box(cheek,nose,d+4,2,1)
   if(profile){box(skin,nose,d+2,2,3);box(fair,nose+1,d+3,2)}
   else box(0xffedc0,nose,d+2,1,2)
   const eyes=profile?[f+6]:angle?[f-4,f+10]:[f-7,f+7]
   for(const e of eyes){
     const iris=an?0x379bbe:mo?0x196769:prince?0x96622e:0x664142
     const s=e<f?-1:1
     const ex=e+(profile?1:0),ey=d+(down||shy?1:startle?-1:0)
     const far=angle&&s>0
     const width=far?2:3
     const brow=ey-4-(startle?2:0)-(speech===2?1:0)
     stroke(firm?ink:shine,firm||!woman?2:1,ex-s*width,brow+(firm?2:down?-2:0),ex+s,brow-1,ex+s*width,brow+(firm?-2:down?1:0))
     if(playful&&child||warm&&shut){
       stroke(ink,2,ex-width,ey+1,ex,ey-1,ex+width,ey+1)
     }else if(shut){
       stroke(ink,2,ex-width,ey,ex-1,ey+1,ex+width,ey)
       box(cheek,ex-2,ey+2,4)
     }else{
       box(0xffe9c6,ex-width,ey-1,width*2+1,5)
       const glance=shy?-1:down&&Math.sin(t*2)>.22?-1:profile||angle?1:Math.round(.78*Math.sin(t*1.4))
       const a=ex-2+glance
       box(ink,a,ey-1,far?3:4,5)
       box(iris,a,ey+2,far?3:4,2)
       box(black,a+1,ey,2,3)
       stroke(black,2,ex-width,ey-1,ex-1,ey-2,ex+width,ey-2)
       if(woman)box(ink,ex-width-1,ey-3,2,2)
       box(ivory,a,ey-1,2,2)
       if(!far)box(an?0xa4edff:mo?pearl:gold,a+2,ey+3)
       if(startle){
         box(0xfff2d7,ex-width,ey-1,2*width+1,6)
         oval(ink,ex,ey+1,far?1:2,2);box(iris,ex-1,ey+2,3);box(ivory,ex-1,ey,2)
         stroke(ink,1,ex-width,ey+5,ex,ey+6,ex+width,ey+5)
       }
       if(down||firm||shy){
         box(skin,ex-width-1,ey-3,width*2+3,3)
         stroke(ink,2,ex-s*width,ey+(firm?2:0),ex+s*width,ey+(firm?-1:1))
       }
       if(warm)stroke(cheek,2,ex-width,ey+4,ex,ey+3,ex+width,ey+4)
       if(mood==='grief'&&!shut){
         box(0xc9ece4,ex-2,ey+4,4)
         box(0xfff7dc,ex+s,ey+4,1,2)
       }
     }
     if(woman||shy||child)box(shy?0xe46650:blush,ex-width-1,ey+5,width+2,1)
     if(shy)for(let i=-2;i<3;i+=2)box(blush,ex+i,ey+6,1,2)
     if(role==='weary'){
       stroke(0x974242,1,ex-6,d+6,ex-3,d+8)
       box(copper,ex-4,d+9,1,2)
       if(sorrow&&!shut){
         box(0xf2fee8,ex-2,ey+4,4)
         box(0xc2e5dd,ex-2,ey+5,1,2+Math.floor((t*.58%1)*3))
       }
     }
   }
   const lip=jaw+(profile?4:angle?2:0)
   box(0x873835,lip-2,d+9,4,1+speech)
   if(speech>0)box(0xf58068,lip-1,d+9+speech,2)
   if(woman)box(0xdf7357,lip-1,d+10+speech,2)
   if(warm||shy){
     stroke(0x973330,1,lip-4,d+8,lip-2,d+10,lip+2,d+10,lip+4,d+8)
     if(speech>0)box(ivory,lip-2,d+9,5)
   }else if(startle){
     oval(0x742337,lip,d+10,2,1+Math.max(1,speech))
     box(0xe8776b,lip-1,d+11,3)
   }else if(firm){
     stroke(ink,1,lip-4,d+10,lip-2,d+9,lip+3,d+9)
     if(speech>0)box(ivory,lip-2,d+10,5)
   }else if(down){
     stroke(0x83343a,1,lip-3,d+10,lip-1,d+9,lip+2,d+9,lip+3,d+10)
   }
   if(playful){
     stroke(ink,2,lip-5,d+7,lip-3,d+9,lip+3,d+9,lip+5,d+7)
     box(rouge,lip-3,d+9,7,3)
     box(child?ivory:0xfa7769,lip-2,d+9,5,child?1:4)
     if(prince)box(blush,lip,d+10,1,2)
   }
   if(chen){
     stroke(0x8f4d3e,2,lip-1,d+7,lip-5,d+8)
     stroke(0x9f5243,1,f-10,d+2,f-7,d+6)
   }
   if(woman&&!profile&&role!=='mother'){
     box(rouge,nose-1,d-7,3,2);box(red,nose,d-5)
   }
   // Sideburns, forelock and a pierced gold ear cuff.
   const ear=x+(profile?-4:angle?-9:-14)
   oval(cheek,ear-1,y+4,3,4);box(skin,ear-3,y+2,3,4);box(0xb15a49,ear-2,y+4,2)
   if(lock){
     shape(ink,x-17,y-10,x+2,y-10,ear-3,y+2,ear-5,y+12,x-15,y+9)
     stroke(base,4,x-11,y-11,ear-4,y-3,ear-6,y+6)
     stroke(shine,1,x-11,y-8,ear-6,y-4,ear-7,y)
     stroke(ink,2,ear+3,y-7,ear+1,y-1,ear+3,y+6)
     if(woman){
       box(gold,ear-2,y+7,2,4);oval(copper,ear-1,y+12,2,3)
       box(ivory,ear-2,y+10,2,3)
     }
   }
   stroke(ink,4,x-11,y-10,x+5,y-12,end-2,y-9)
   if(lock){
     stroke(ink,3,x+5,y-13,f-2,y-8,f-5,y-6)
     stroke(shine,1,x+3,y-13,f-2,y-9)
     stroke(base,2,f+2,y-12,f+6,y-8,end-2,y-7)
   }
 }
 if(woman){
   const pin=x-14,shift=Math.round(2*Math.sin(t*3)+wind)
   const bump=role==='weary'?4:0
   if(role!=='mana'){
     oval(black,x-4,y-22+bump,10,8)
     oval(base,x-4,y-23+bump,8,6)
     stroke(shine,2,x-10,y-24+bump,x-7,y-27+bump,x-2,y-27+bump)
     stroke(copper,3,x-14,y-18+bump,x-3,y-19+bump,x+5,y-22+bump)
     stroke(lemon,1,x-13,y-19+bump,x-4,y-20+bump,x+5,y-23+bump)
   }
   stroke(base,3,x-17,y-8,x-12,y-13,x-4,y-16,x+8,y-15,x+15,y-10)
   for(let j=0;j<3;j++){
     stroke(j===1?shine:bark,1,x-11,y-8-j*2,x-6,y-11-j*2,x+6,y-12-j)
     box(j===0?0xb26450:shine,x+6+j*3,y-14+j,2,1)
   }
   stroke(copper,2,x-20,y-10,x-5,y-13,x+12,y-(dance?6:19))
   box(lemon,x+10,y-(dance?7:20),4,2)
   if(role==='festival'){
     stroke(0xfff4df,2,pin-7,y-10,x+13,y-19)
     for(let i=0;i<3;i++){
       const a=pin-9+i*4,h=y+10-(i-1)**2*5
       const b=a+shift+Math.round(Math.sin(5*t+i))
       stroke(0xbab6cc,1,a,y-10,b,h)
       for(let j=1;j<=3;j++)box(ivory,a+(b-a)*j/4,y-9+(h-y+9)*j/4,2,2)
       oval(0x614157,b,h,2,3);oval(i===1?jade:0xe4d1cf,b,h,1,2);box(ivory,b-1,h-1,2)
     }
     stroke(jade,3,pin-5,y-12,pin-9,y-17,pin-5,y-16)
   }else if(!common){
     stroke(gold,1,pin-5,y-6,pin-7+shift,y+6,pin-6+shift,y+12)
     stroke(copper,1,pin-2,y-5,pin-3+shift,y+6)
     for(let j=0;j<4;j++)box(ivory,pin-6+Math.floor(j*shift/4),y-4+4*j,2,2)
     oval(copper,pin-6+shift,y+12,3,3);oval(jade,pin-6+shift,y+12,2,2);box(pearl,pin-7+shift,y+11,2)
     stroke(jade,2,pin-7,y-12,pin-9,y-16,pin-6,y-15,pin-4,y-12)
   }
   if(dance||role==='mana'){
     stroke(gold,3,x-16,y-9,x-11,y-19,x,y-12,x+9,y-20,x+16,y-10)
     oval(jade,x+5*dir,y-12,3,4);box(ivory,x+5*dir-1,y-14,2,2)
   }
   if(!common||variant===0)flower(l,pin,y-9,role==='festival'||role==='mother')
   else{
     stroke(0x942339,3,x-16,y-10,x-3,y-16,x+11,y-13)
     oval(gold,x-14,y-10,3,3);box(jade,x-15,y-11,2,3)
   }
 }else if(role==='local'||role==='drummer'||role==='handler'){
   if(variant===0&&role==='local'){
     shape(ink,x-24,y-7,x-23,y-12,x-7,y-23,x+4,y-24,x+22,y-13,x+25,y-7)
     shape(copper,x-23,y-9,x-5,y-22,x+4,y-22,x+23,y-9)
     for(let i=0;i<5;i++)box(gold,x-19+i*3,y-11-i*2,38-i*6,1)
     box(0xffce75,x-21,y-10,43)
   }else{
     const cloth=role==='handler'?0x156263:role==='drummer'?0xb72819:variant===1?0x1c6168:variant===2?0x7d3643:0x273150
     oval(ink,x,y-15,15,10)
     oval(cloth,x,y-16,13,8)
     stroke(ink,7,x-17,y-8,x+16,y-10)
     stroke(cloth,5,x-17,y-9,x+15,y-11)
     stroke(variant===1?0x79b2a3:gold,2,x-16,y-8,x+16,y-11)
     stroke(cloth,3,x-15,y-8,x-20,y,x-24,y+wind)
     if(role==='handler'){
       oval(rouge,x-4,y-25,6,5);oval(red,x-4,y-26,5,4)
       stroke(gold,2,x-7,y-27,x-2,y-28)
       stroke(rouge,4,x-15,y-9,x-21,y-4,x-26,y+wind+5)
       oval(gold,x+1,y-11,4,4);box(jade,x,y-13,3,4)
     }
     if(role==='drummer')box(gold,x-2,y-15,4,6)
   }
   if(!back&&role==='local'&&variant===2){
     stroke(hair,3,center-10,y+5,center-5,y+13,center+6,y+14,center+11,y+10)
     box(hair,center,y+8,9,2)
   }
 }else if(prince||child){
   const jewel=x+(back?0:Math.round(dir*12))
   oval(ink,x,y-16,14,8);oval(base,x-1,y-17,12,6)
   stroke(shine,2,x-12,y-18,x-7,y-21,x+5,y-21)
   stroke(black,7,x-17,y-10,x-4,y-12,x+16,y-11)
   stroke(0x995739,4,x-17,y-10,x-4,y-12,x+16,y-11)
   stroke(lemon,1,x-17,y-11,x-4,y-13,x+16,y-12)
   for(let i=-14;i<=14;i+=5)box(gold,x+i,y-11,2,2)
   if(!back){
     oval(copper,jewel,y-12,6,5);oval(gold,jewel,y-13,5,4)
     oval(0x125462,jewel,y-13,3,3);oval(jade,jewel,y-12,2,1)
     box(ivory,jewel-2,y-15,2,2)
   }
   if(prince){
     stroke(ink,3,x-16,y-9,x-22,y-6,x-25-wind,y+4)
     box(gold,x-26-wind,y+4,3,2)
     for(let j=0;j<3;j++)stroke(bark,2,x-15,y+j*4-4,x-18,y+j*4,x-15,y+j*4+3)
   }
 }else{
   const steel=chen?0x486079:an?0x863125:0x374659
   oval(ink,x,y-11,17,11);oval(steel,x-1,y-12,15,9)
   stroke(chen?0x97b5bc:0xca5831,2,x-13,y-14,x-7,y-19,x,y-20)
   stroke(ink,7,x-18,y-8,x+1,y-10,x+17,y-9)
   stroke(copper,4,x-18,y-8,x+1,y-10,x+17,y-9)
   stroke(lemon,1,x-18,y-9,x+1,y-11,x+17,y-10)
   box(gold,center+4*dir*flip-2,y-15,5,7);box(lemon,center+4*dir*flip-1,y-15,2,5)
   for(let j=-14;j<16;j+=6)box(gold,x+j,y-9,2,2)
   if(chen||role==='guard'){
     stroke(rouge,5,x,y-21,x-6,y-27,x-14,y-26,x-21,y-20+wind,x-26,y-15+wind)
     stroke(red,2,x-2,y-24,x-6,y-29,x-15,y-28,x-23,y-20+wind)
     box(gold,x-3,y-23,6,4)
     for(let j=0;j<3;j++){
       box(ink,x-17,y-6+j*5,11,7)
       box(steel,x-16,y-6+j*5,8,4);box(gold,x-12,y-5+j*5,2,2)
     }
   }else{
     stroke(rouge,4,x-15,y-6,x-21,y-1,x-26-wind,y-4)
     stroke(red,2,x-15,y-5,x-22,y+4,x-25-wind,y+6)
   }
 }
}
