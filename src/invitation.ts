import * as T from 'three'
import {actor} from './actors'
import {landing} from './landing'
import {dressing} from './dressing'
import {film} from './lens'
import {score,note} from './music'
import {remember,checkpoint} from './story'
import './invitation.css'

const lines=[
 ['小院','莫潘','我变得勇敢了。老师，这是你希望看到的吗？'],
 ['小院','欢儿','……桃儿姐姐！桃儿姐姐！'],
 ['小院','翟嫂','桃儿，今天就到此为止吧。我带你去换衣服。'],
 ['小院','莫潘','换衣服？'],
 ['小院','翟嫂','昨天不是说好要去城里逛吗？'],
 ['妆楼','翟嫂','我没有女儿，手艺都生疏了，正好在你身上操练一下。'],
 ['妆楼','翟嫂','可真是个美人儿。好了，你可以下楼去见那位大人物了。'],
 ['妆楼','莫潘','大人物？'],
 ['楼下','欢儿','咯咯……再做一个！'],
 ['楼下','伊嗣','呦呵，这是哪家的姑娘？'],
 ['楼下','莫潘','你怎么来了？'],
 ['楼下','伊嗣','去带你看狮子舞呀。'],
 ['楼下','莫潘','翟嫂，你和欢儿呢？'],
 ['楼下','翟嫂','你先随伊嗣大人去吧，等阿了回来，我们再一起去城里。'],
 ['楼下','伊嗣','怎么，嫌我不够有诚意？'],
 ['楼下','莫潘','不是……']
]
const smooth=T.MathUtils.smoothstep
const el=(id:string)=>document.getElementById(id)!
export function invitation(renderer:T.WebGLRenderer,scene:T.Scene,camera:T.PerspectiveCamera,city:()=>void){
 const cast=new T.Group()
 const archer=actor('archer'),mo=actor('festival'),yi=actor('prince','',2.38)
 const child=actor('child','',1.38),mother=actor('mother')
 cast.add(archer.root,mo.root,yi.root,mother.root,child.root)
 cast.visible=false;scene.add(cast)
 const root=el('invite'),panel=el('verse'),next=el('inviteNext')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let hall:T.Scene|undefined
 let mirror:ReturnType<typeof dressing>|undefined
 let line=0,age=0,t=0
 const bell=()=>{if(line>=5&&line<=7)mirror?.touch()}
 function cue(i:number){
   const [place,who,words]=lines[i]
   if(!still.matches&&(!age||lines[line][0]!==place)){
     root.animate([{opacity:.2},{opacity:1}],{duration:370})
   }
   line=i;age=0
   el('invitePlace').textContent='阿了家　·　'+place
   el('inviteName').textContent=who+(i===0?'　·　心声':'')
   el('inviteWords').textContent=words
   el('tassels').hidden=place!=='妆楼'
   el('pinTouch').hidden=place!=='妆楼'
   next.textContent=i===lines.length-1?'赴约　›':i===4?'上楼　›':i===7?'下楼　›':'继续　›'
   if(place==='妆楼'){
     mirror??=dressing(renderer)
     if(i!==6)mirror.touch(false)
   }
   if(place==='楼下')hall??=landing()
   const stage=place==='楼下'?hall!:scene
   if(cast.parent!==stage)stage.add(cast)
   if(i===1)note(391,.61,.048)
   if(i===8){score('yard');note(784,.4,.042);note(988,.43,.032,.16)}
   if(i===9)note(523,.72,.038,.22)
   checkpoint(0,undefined,i);remember(who,words)
 }
 function advance(){if(line===lines.length-1)city();else cue(line+1)}
 panel.onclick=advance
 el('pinTouch').onclick=el('tassels').onclick=bell
 el('skipInvite').onclick=city
 function start(i=0){
   cast.visible=true;root.hidden=false;t=age=0
   score(i>=8?'yard':'quiet')
   cue(lines[i]?i:0)
 }
 function stop(){cast.visible=false;root.hidden=true}
 function render(dt:number){
   age+=dt;t+=dt
   const steady=still.matches
   if(lines[line][0]==='妆楼'){mirror!.render(dt,age,line===7,steady);return}
   const who=lines[line][1]
   const push=steady?0:smooth(age,0,3.4)
   const focus=(x:number,y:number,z:number,d:number,off=0)=>{
     camera.position.set(x+off,2.27,z+d-push*.22)
     camera.lookAt(x,y,z)
     film(renderer,line<5?scene:hall!,camera,d-1.15,d+.76,line<5?3.2:3.9)
   }
   const yard=line<5
   archer.root.visible=yard;mo.root.visible=line>=9;yi.root.visible=!yard
   mother.root.visible=child.root.visible=line>0
   if(yard){
     const p=line===1?smooth(age,0,1.57):line>1?1:0
     const walk=p>0&&p<1
     const turn=line===0?0:line===1?age:2
     archer.root.position.set(.88,.07,4.38)
     archer.pose(turn<.19?6:turn<.42?1:4,0,{t,age,talking:line===3,mood:line===3?'shocked':line?'smile':'resolve',action:'unstring',amount:smooth(turn,.13,.89)})
     const x=-3.05+1.95*p,z=3.58+.71*p
     mother.root.position.set(x,.07,z)
     child.root.position.set(x+.72,.07,z+.12)
     mother.pose(5,walk?1:0,{t,age,cycle:p,mood:'smile',action:line<=2?'lead':'heart',talking:who==='翟嫂'})
     child.pose(5,walk?1:0,{t,age,cycle:p*1.55,action:line===1?'reach':'idle',talking:line===1})
     if(!line)focus(.88,.94,4.38,4.86,-.54)
     else focus(-.12-(1-p)*.97,.76,4.26,5.52,.42)
     return
   }
   const group=line===12||line===13
   mother.root.visible=child.root.visible=line<=9||group
   const walk=line===10?smooth(age,0,1.04):line>10?1:0
   const arriving=line===9?smooth(age,.1,1.53):1
   const tease=line===8||line===9&&age<.42
   const laugh=tease||line===9&&age<.82
   mother.root.position.set(-1.83,.075,3.48)
   mother.pose(5,0,{t,age,action:line===13?'lower':'heart',talking:line===13})
   const aside=line===8?0:line===9?smooth(age,0,1.02):1
   child.root.position.set(.21-1.13*aside,.075,4.01)
   child.pose(aside>0&&aside<1?1:5,aside>0&&aside<1?1:0,{t,age,cycle:aside*.87,action:laugh?'laugh':'idle',talking:line===8})
   yi.root.position.set(2.72,.075,3.5)
   yi.pose(tease?4:line===9&&age<.8?0:4,0,{t,age,talking:who==='伊嗣'&&!tease,
     mood:line===9&&age<1?'shocked':'smile',action:tease?'tease':line===11?'reach':line===14?'heart':'idle',
     amount:tease?(line===8?smooth(age,0,.39):1-smooth(age,0,.42)):smooth(age,0,.72)})
   const step=arriving*4
   if(line===9&&Math.floor(4*smooth(age-dt,.1,1.53))<Math.floor(step)){
     note(168,.094,.029,0,64);note(1760,.43,.011,.043)
   }
   const drop=Math.floor(step)+smooth(step%1,.38,.92)
   mo.root.position.set(.59+.13*arriving+walk*.62,.075+.171*(4-drop),2.09+arriving*1.39+.46*walk)
   const walking=arriving>0&&arriving<1||walk>0&&walk<1
   mo.pose(group?4:line===9?0:5,walking?1:0,{t,age,cycle:arriving*1.96+walk*.41,
     talking:who==='莫潘',mood:line===10?'resolve':group?'worry':'bashful',action:line===15||line===9&&!walking?'shy':group?'heart':'idle'})
   if(line===8)focus(.62,.75,3.6,5.76,-.32)
   else if(line===9)focus(.68,.81+.27*(1-arriving),3.55,5.87,.28)
   else if(group)focus(.42,.72,3.63,5.98,.41)
   else focus(2.06,line===15?.98:.86,3.68,line===15?4.35:5.04,-.19)
 }
 return {start,stop,advance,render}
}
