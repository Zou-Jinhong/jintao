import * as T from 'three'
export type Role='archer'|'festival'|'prince'|'dancer'|'guard'|'local'|'mana'|'woman'|'an'|'chen'|'weary'
const sheets=new Map<string,HTMLCanvasElement>()
const ink='#251827',hair='#402435',skin='#ffc799',gold='#ffc45d',scarlet='#cd3421'
// Every frame shares a single floor line. One stride has two contacts and two passing poses.
function paint(role:Role,dye:string){
 const sheet=document.createElement('canvas')
 sheet.width=48*12;sheet.height=56*8
 const c=sheet.getContext('2d')!
 const woman=['archer','festival','dancer','mana','woman','weary'].includes(role)
 const bow=role==='archer',silk=role==='festival',man=role==='prince'
 const coat=bow?'#116461':silk?'#219874':man?'#ebac4e':role==='mana'?ink:dye
 const shadow=silk?'#af5529':man?'#903929':bow?'#103644':'#422638'
 const accent=silk?'#ffe479':man?'#fff0af':bow?'#3dada0':'#f4c17b'
 const skirt=silk?'#df8939':coat
 const pattern=Number.parseInt(dye.slice(1),16)%4
 const shade=role==='guard'?'#552336':bow||role==='weary'?'#063639':silk?'#154845':man?'#a04421':'#492134'
 const edge=silk?'#ffed99':man?'#fff1a5':bow?'#56c69c':'#f4ce84'
 for(let row=0;row<8;row++)for(let frame=0;frame<12;frame++){
   c.save();c.translate(frame*48,row*56)
   if(row===1||row===4||row===6){c.translate(48,0);c.scale(-1,1)}
   const side=row===2||row===1,diagonal=row>=4,back=row===3||row>=6,draw=frame>=9
   const phase=frame===0||draw?0:(frame-1)*Math.PI/4
   const stride=Math.round(Math.sin(phase)*5),bob=Math.round(Math.abs(stride)*.21)
   const rect=(color:string,x:number,y:number,w:number,h:number)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
   function line(color:string,w:number,...p:number[]){
     for(let i=2;i<p.length;i+=2){
       const x=p[i-2],y=p[i-1],a=p[i]-x,b=p[i+1]-y
       const steps=Math.max(Math.abs(a),Math.abs(b),1)
       for(let k=0;k<=steps;k++)rect(color,x+k*a/steps-Math.floor(w/2),y+k*b/steps-Math.floor(w/2),w,w)
     }
   }
   const officer=role==='chen',friend=role==='an',weary=role==='weary'
   // Three descending poses, with planted feet and bent legs.
   const rest=(officer||weary)&&frame>=9?(frame-8):0
   const listen=rest===3&&diagonal&&!back
   const lowered=rest===3&&weary&&!listen
   if(rest===3&&weary){
     // Fold the coat beneath the knees. Leave the tips of the boots in view.
     line(ink,6,12,51,27,51,31,47,36,47,39,51)
     line('#8d4935',3,33,48,36,49,39,51)
     line(coat,4,13,51,27,50,31,47,34,47)
     line('#3b9387',1,13,51,25,50,30,46)
     line(gold,1,15,52,29,52,33,49)
   }else if(rest){
     line(ink,6,14,52,27,52,33,44+rest,36,52,40,52)
     line(shadow,4,14,52,26,52,33,44+rest,36,52)
     line(coat,3,18,51,26,50,32,44+rest)
     rect(gold,34,49,4,1)
   }else for(const sign of [-1,1]){
     const off=side?sign*(frame?stride:3):diagonal?sign*(3+Math.round(stride*.64)):sign*3
     const x=24+off,y=53-(frame&&!draw?Math.round(Math.max(0,sign*Math.cos(phase))*4):0)
     const knee=side||diagonal?Math.round((x+24)*.5)+1:x
     line(ink,4,24+sign*2,42,knee,47,x,y-1,x+(side||diagonal?2:sign),y-1)
     line('#85452d',2,x,44,x,y-3);rect(gold,x-2,y-5,4,1)
   }
   c.translate(rest?rest:diagonal&&frame?1:0,bob+rest*5)
   const tail=frame?Math.round(Math.cos(phase)*2):0
   if(bow||silk||weary||role==='dancer'){
     line('#96202a',4,21,23,13,25,7,30+tail,3,29+tail)
     line(scarlet,2,21,23,13,24,7,29+tail,3,28+tail)
   }
   for(let y=24;y<46-rest*3;y++){
     const r=y<32?6:5+Math.floor((y-32)*(woman?.38:.23))
     const x=24+Math.round((y-32)*stride*.025)
     rect(ink,x-r-1,y,r*2+2,1)
     rect(shadow,x-r,y,r*2,1)
     rect(y<33?coat:skirt,x-r+2,y,r*2-4,1)
     if(y>34)rect(accent,x-r+3,y,2,1)
     if(y>=36&&woman){
       rect(shadow,x+r-4,y,1,1)
       if((y===40||y===44)&&silk)for(let j=-6;j<7;j+=4)rect('#ffdf87',x+j,y,2,1)
     }
     if(y>34){
       const hem=43-rest*3
       if(woman||man){
         const fold=Math.floor((y-33)*.21)
         for(const s of [-1,1]){
           rect(silk?'#c25b2b':shade,x+s*(3+fold),y,1,1)
           if(y<hem-1)rect(accent,x+s*(2+fold),y,1,1)
         }
       }
       if(y===hem-1)rect(shade,x-r,y,r*2,1)
       if(y===hem)rect(gold,x-r,y,r*2,1)
       if(y===hem+1)rect(shade,x-r,y,r*2,1)
       if(y===hem-2)for(let j=-r+2;j<r-1;j+=4)rect(edge,x+j,y,1,1)
       if(man&&!back)rect('#fff4b1',x+1,y,2,1)
     }
   }
   rect(ink,17,32,14,3);rect(gold,diagonal?25:22,32,4,2)
   if(!back)line(accent,2,20,24,26,30,29,25)
   if(silk||bow||man||weary){
     rect(shade,18,30,12,2);rect(accent,18,30,12,1)
     rect('#98542a',18,32,12,1)
     rect(gold,diagonal?24:22,31,4,3)
     rect('#007570',diagonal?25:23,32,2,1)
     for(const k of [-1,1]){
       rect(gold,24+k*5,32,1,1)
       line(shade,1,24+k*5,25,24+k*3,28,24+k*5,30)
       rect(edge,24+k*5,27,1,1)
     }
     if(rest===0){
       const xx=side?19:18
       line('#87382d',2,xx,33,xx-1,36,xx,40)
       rect(edge,xx-2,35,3,2);rect('#219581',xx-1,36,1,1)
       rect(scarlet,xx-1,38,2,3)
     }
     if(man){line('#fcdf87',2,18,24,23,27,29,24);line('#81402c',1,18,26,23,29,29,26)}
   }
   if(officer||friend||role==='guard'){
     for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
        const x=23+2*i,y=26+j*2
        rect(j%2?'#493443':'#312735',x,y,2,2)
        rect(officer?'#8da5ac':'#bf7650',x,y,1,1)
     }
     line(gold,1,17,26,17,31,30,31,30,26)
     if(officer)line('#7d2431',4,19,25,14,31,9,36-rest)
   }
   if(bow){
     const bx=draw?(back?31:38):side?32:34
     const by=draw?24:34
     line(ink,3,bx-3,by-12,bx+1,by-6,bx+2,by,bx,by+7,bx-3,by+12)
     line(gold,1,bx-3,by-12,bx+1,by-6,bx+2,by,bx,by+7,bx-3,by+12)
     line('#ffefc1',1,bx-3,by-12,bx-(frame===10?11:4),by,bx-3,by+12)
     if(draw)line('#f7ddab',1,bx-11,by,bx+5,by)
     if(back&&!draw)line(gold,1,bx-1,by-1,bx+2,by-3)
   }
   for(const k of [-1,1]){
     const x=lowered?(k===1?31:27):listen?(k===1?officer?38:32:27):rest?(k===1?30+rest*2:24):draw?(k===1?back?31:38:17):side?24-stride*k+2*k:diagonal?24+k*7-Math.round(stride*.66)*k:24+k*9-Math.round(stride*.28)
     const y=lowered?34:listen&&officer&&k===1?29:rest?31+rest:draw?24:35+(side?0:Math.round(stride*k/3))
     const start=side?23:24+k*6
     line(ink,5,start,26,x,y);line(k<0&&side?shadow:coat,4,start,26,x,y-2)
     rect(shade,x-2,y-4,4,2)
     if(silk||man||bow||officer){rect(edge,start-1,26,3,1);rect(shade,start-1,27,3,1)}
     rect(accent,x-2,y-5,4,1);rect(gold,x-2,y-3,4,1);rect(skin,x-1,y-1,3,3)
   }
   c.save()
   if(lowered)c.translate(2,2)
   else if(listen&&officer)c.translate(1,1)
   rect(ink,16,10,16,11);rect(ink,18,8,12,15);rect(hair,17,10,14,10)
   rect('#774035',18,11,8,2)
   if(woman){
     rect(ink,18,4,9,6);rect(ink,20,3,5,1);rect('#71392d',19,5,5,2)
     line(gold,1,14,10,29,6);rect(silk?'#fff4cd':scarlet,16,7,4,4)
     if(silk||weary){rect('#fff4cd',14,9,1,10);rect(gold,13,18,3,2)}
     else line(ink,4,17,14,15,22,10,25+tail)
   }else{
     rect(ink,15,8,18,5);rect(ink,18,5,12,4);rect(ink,14,11,20,2)
     rect('#644044',19,6,8,1);rect(gold,24,10,3,2)
     if(man)line(ink,2,18,9,12,15,11,19)
     if(role==='guard'){rect('#47515a',16,6,16,7);rect('#8a2730',22,1,3,6)}
     if(friend){
       rect('#553337',16,7,16,6);rect('#bc522b',15,10,18,3);rect(gold,23,11,4,1)
       rect('#aa3523',13,9,4,3);line(scarlet,2,16,12,12,16,9,15)
       rect('#39252e',16,13,3,5);rect('#774036',18,6,8,2)
     }
     if(officer){
       rect('#344457',16,7,16,6);rect('#546579',18,5,12,4)
       rect('#aaa385',15,11,19,2);rect('#815039',17,13,4,7)
       rect(gold,25,9,3,4);rect('#a52b2a',20,2,4,4);line(scarlet,2,20,2,16,2,12,5,10,10)
     }
     if(role==='local'&&dye!=='#3e5774'){rect(coat,16,7,16,6);line(accent,2,16,11,32,8)}
   }
   if(back){
     rect('#523041',18,14,12,4);rect('#5f3542',19,12,8,2)
     if(diagonal){rect(skin,30,16,2,5);rect('#e38c63',29,18,2,2)}
     if(woman){
       line('#632f2c',3,19,19,23,20,27,19)
       line(gold,1,18,18,23,20,29,18)
       rect(scarlet,22,19,3,2)
     }
   }else{
     const h=side?21:diagonal?20:18
     rect(skin,h,15,12,6);rect(skin,h+2,21,8,2)
     rect('#f5a779',h,15,12,1)
     for(const x of side?[29]:diagonal?[23,29]:[20,27]){
       rect(ink,x-1,16,3,1);rect(ink,x,17,2,2);rect(woman?'#157563':'#8b5130',x,18,2,1)
     }
     rect('#aa5345',side?29:diagonal?27:23,21,2,1)
     rect('#ed986f',h,19,3,1)
     rect('#f6b282',h+1,21,2,1)
     if(woman){rect(gold,h-1,19,1,3);rect('#fff5c9',h-2,21,2,2)}
     line(hair,2,17,15,22,13,25,15)
   }
   if(silk||bow||weary){
     rect('#9c503f',20,5,4,1);rect('#f4ac5b',20,6,2,1)
     line(hair,2,17,12,19,11,23,10)
     line('#975249',1,17,11,21,10,24,10)
     rect('#f3bf55',15,8,2,5)
     for(const [x,y] of [[15,8],[15,12],[13,10],[17,10]]){
       rect('#ad2134',x-1,y-1,3,3);rect('#ff6652',x,y,2,1)
     }
     rect('#ffdc79',14,9,3,3);rect('#fff5ce',15,10,1,1)
     line('#e69c3d',1,14,11,13,14,13,19)
     rect('#5bd2b6',12,18,3,2);rect('#fff1af',13,18,1,1)
     if(back){
       line('#6e3740',1,17,13,19,16,23,18,28,16,30,13)
       line('#be7541',1,17,17,21,19,25,20,29,18)
       rect('#cc2e27',21,19,4,2);rect('#fff494',23,19,1,1)
     }
   }
   if(man){
      rect('#48303b',17,7,14,3);rect('#774536',19,6,10,2)
      rect('#b56836',16,11,16,1);rect('#eaa743',22,9,6,3)
      rect('#207872',24,9,2,2);rect('#fff1b6',24,9,1,1)
      if(back)line('#6f4536',1,19,14,20,17,24,19,28,16)
   }
   if(role==='guard'){
     rect('#8b9694',17,7,4,1);rect('#af8b57',15,11,18,1)
     rect('#80432e',23,6,2,6);rect('#e6a558',23,8,1,2)
     if(back)for(let j=0;j<3;j++)rect(j===1?'#5d3442':'#303242',17+j,14+j*2,14-2*j,2)
   }
   if(role==='local'&&pattern===2&&!back){
     line(hair,2,18,18,21,22,26,23,30,22)
     rect('#7f4944',25,22,3,1)
   }
   if(!back){
     if(side||diagonal){
        rect('#df9068',side?22:21,20,3,1)
        rect('#ffe5be',side?26:24,16,2,1)
        if(silk||man||bow){
          rect('#fed9ab',side?31:30,18,2,1)
          rect('#ffefc7',side?29:23,17,1,1)
          rect('#983c3e',side?29:27,21,2,1)
        }
     }
     if(weary){
       rect('#97514c',22,19,2,1);rect('#c16b57',24,17,1,2)
       if(rest>1){
         rect(skin,28,16,4,3)
         if(listen){
           rect(ink,27,16,4,1);rect(ink,28,17,2,2)
           rect('#e2f4d1',28,17,1,1);rect('#cce9e7',28,19,2,1)
           rect('#ffebca',28,20,1,2);rect('#ae5448',27,21,3,1)
         }else{
           rect(ink,28,18,3,1);rect('#884747',27,17,2,1)
           rect('#d99073',25,20,2,1)
         }
         line(hair,1,20,12,23,14,24,17,23,20)
       }
     }
     if(officer){
       rect('#753b2a',25,20,3,1);rect('#70302a',23,18,1,2)
       if(listen){rect(skin,21,16,6,4);rect(ink,27,17,3,1);rect(ink,28,18,2,1);rect('#954039',27,21,3,1)}
     }
     if(friend&&frame===11){rect(skin,28,16,4,3);rect(ink,28,18,3,1)}
   }
   c.restore()
   line(bow?scarlet:accent,2,18,23,24,25,29,23)
   if(bow&&(side||back||diagonal)){
     for(let k=0;k<3;k++){
       const x=(side?8:31)+k*2
       line(gold,1,x,16,22,35);rect('#ffebc5',x,13+k,1,5)
     }
     line(ink,6,side?14:30,23,22,35)
     line('#904228',4,side?14:30,23,22,35)
     rect(gold,side?12:28,22,4,2)
   }
   c.restore()
 }
 return sheet
}
export function actor(role:Role,dye='#995536',height=2.26){
 const key=role+dye
 if(!sheets.has(key))sheets.set(key,paint(role,dye))
 const map=new T.CanvasTexture(sheets.get(key))
 map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.NearestFilter
 map.generateMipmaps=false;map.repeat.set(1/12,1/8)
 const sprite=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.5,transparent:false,fog:false}))
 sprite.scale.set(height*48/56,height,1);sprite.center.set(.5,.035)
 const shade=new T.Mesh(new T.CircleGeometry(height*.21,16),new T.MeshBasicMaterial({color:0x301e24,transparent:true,opacity:.36,depthWrite:false}))
 shade.rotation.x=-Math.PI/2;shade.scale.y=.5;shade.position.y=.015
 const root=new T.Group();root.add(shade,sprite)
 function pose(row:number,frame:number){map.offset.set(frame/12,(7-row)/8)}
 pose(0,0)
 return {root,sprite,pose}
}
