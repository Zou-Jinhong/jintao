import {costume} from '../src/costume'
import type {Part,Action,Mood} from '../src/loom'
const roles:[Part,string,string[]][]=[
 ['festival','莫潘·盛装',['give','lower','tug','adjust']],['archer','莫潘·弓手',['draw','unstring','heart','kneel']],['weary','莫潘·战后',['sit','mourn','look']],
 ['prince','伊嗣',['take','shy','reach','tease']],['an','安铁牛',['prayer','lift','cover','shy','lie']],['chen','陈持弓',['kneel','reach']],
 ['mother','翟嫂',['heart','lead']],['child','欢儿',['reach','laugh']],['mana','玛纳',['heart']],['dancer','柘枝舞者',['dance']],['drummer','鼓手',['beat']],['handler','狮子郎',['guide']],['guard','守军',['point']],['woman','女客',['lower']],['local','行商',['heart']]
]
const label:Record<string,string>={idle:'伫立',walk:'行走',run:'奔跑',lower:'低头',draw:'开弓',heart:'按胸',kneel:'俯身',give:'赠刀',tug:'牵袖',sit:'垂首',mourn:'诀别',look:'抬眼',take:'接刀',shy:'腼腆',reach:'伸手',prayer:'祈愿',lift:'持弩',cover:'扑救',lie:'负伤',dance:'柘枝舞',beat:'击鼓',point:'示意',guide:'引狮',adjust:'拨流苏',unstring:'收弓',tease:'扮鬼脸',lead:'牵手',laugh:'欢笑'}
const labels=['正面','右前','右侧','右后','背面','左后','左侧','左前']
const rows=[0,5,2,7,3,6,1,4]
const by=(id:string)=>document.getElementById(id)!
const canvas=document.querySelector('canvas')!,ctx=canvas.getContext('2d')!
const moods:Mood[]=['calm','smile','bashful','shocked','worry','resolve','grief']
let expression=0
let index=0,move='idle',direction=1,t=0,last=0,paused=false
const cast=roles.map(([name])=>costume(name))
function options(id:string,strings:string[],fn:(n:number)=>void){
 by(id).replaceChildren()
 strings.forEach((name,i)=>{
   const b=document.createElement('button');b.textContent=name
   b.onclick=()=>{fn(i);b.blur()}
   by(id).append(b)
 })
}
function highlight(id:string,n:number){
 Array.from(by(id).children).forEach((a,i)=>a.setAttribute('aria-pressed',String(i===n)))
}
function draw(){
 const [part,,extras]=roles[index],actor=cast[index]
 const running=move==='run',walking=running||move==='walk'
 const cycle=t*(running?2.5:1.7)%1,age=t%3.9
 const beat=move==='beat',dance=move==='dance'
 const row=dance?rows[Math.floor(t*5)%8]:rows[direction]
 const frame=walking||beat?Math.floor(cycle*8)+1:0
 actor.pose(row,frame,{t,age,mood:expression?moods[expression-1]:undefined,cycle,run:running,action:(walking||beat?'idle':move) as Action,grief:part==='weary',closed:move==='lie'&&age>2.6})
 ctx.clearRect(0,0,128,128)
 ctx.fillStyle='#110d22aa';ctx.beginPath();ctx.ellipse(64,116,move==='lie'?43:25,4,0,0,Math.PI*2);ctx.fill()
 ctx.drawImage(actor.map.image as HTMLCanvasElement,8,8)
}
function turn(n:number){
 direction=(n+8)%8
 if(move==='beat')direction=direction>=4?5:3
 highlight('rotation',direction);draw()
}
function choose(n:number){
 index=n;t=0;highlight('cast',n)
 const [,name,extras]=roles[n]
 by('name').textContent=name
 const all=['idle','walk','run',...extras]
 const swap=(j:number)=>{
   t=0;move=all[j];by('title').textContent=label[move]
   highlight('moves',j)
   turn(j>2?move==='beat'?3:2:direction)
 }
 options('moves',all.map(k=>label[k]),swap)
 swap(0)
}
function toggle(){paused=!paused;by('toggle').textContent=paused?'继续':'暂停'}
function next(){if(!paused)toggle();t+=1/15;draw()}
by('toggle').onclick=toggle;by('next').onclick=next
options('cast',roles.map(x=>x[1]),choose)
options('moods',['随动作','平静','含笑','羞怯','惊愕','担忧','坚决','悲恸'],j=>{
 expression=j;t=0;highlight('moods',j);turn(1)
})
highlight('moods',0)
options('rotation',labels,turn);choose(0)
window.onkeydown=e=>{
 if(e.key==='ArrowRight')turn(direction+1)
 if(e.key==='ArrowLeft')turn(direction-1)
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle()}
 if(e.code==='Period')next()
}
function frame(now:number){
 if(!paused){t+=Math.min(.12,(now-last)*.001);draw()}
 last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
