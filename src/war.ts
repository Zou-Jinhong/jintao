import {commandPanel,skills} from './command'
import {lineUp,command,closeTurn,type Stand,type Order} from './tactics'
import {chapters,checkpoint,path,remember,wall,type BattleSave} from './story'
import type * as T from 'three'
import {battlefield} from './front'
import {note,score} from './music'
import {clamp} from './physics'
import './war.css'

const el=(id:string)=>document.getElementById(id)!
const names=chapters.slice(wall)
const lanes=['左路','中路','右路']
const corps=['弩兵','陌刀团','长枪团']
const targets=[1,0,2,0,1,2,1,0,2]
type Line=[string,string]
type Phase='command'|'read'|'deploy'|'fight'|'cut'|'lost'|'end'
const story:Line[][]=[
 [['算城 · 南墙','安铁牛攥着机弩，手指一直在抖。我刚想安慰他，才发觉自己的牙齿也磕出了声。'],['莫潘','安铁牛，没事的。'],['安铁牛','传令官说，葛罗禄骑兵被击退了！高昌步兵也……居城失陷。酒城失陷。'],['莫潘 · 心声','把敌人引进来，用一条条街巷吃掉骑兵的速度。只要兵城、烟城、算城还守得住……'],['李旅帅','弩兵压阵，陌刀破盾，长枪拦马。三处缺口，各拨一队！']],
 [['安铁牛','阿弥陀佛，阿胡拉·马兹达在上。请保佑阿爷阿娘平安。'],['莫潘','传令官刚才又说了什么？'],['安铁牛','胡城没有战事。萨宝和突骑施人……媾和了。'],['莫潘 · 心声','他有些不自在，又像是松了一口气。我把到了嘴边的“背叛”咽了回去。'],['安铁牛','康桃儿，你放心，我会保护你的。'],['莫潘','谢谢。'],['李旅帅','等前骑入阵，依次击倒悬丝石柱！']],
 [['莫潘 · 心声','钢管崩裂，埋在里面的悬丝横过长街。昨日还靠它传递消息的两座城，今日听不见彼此了。'],['安铁牛','快看！后面那些铁马……它们背上装着炮！'],['李旅帅','看炮口！红光落在哪一段，就撤到别的垛口去！']],
 [['李旅帅','炮击！'],['安铁牛','康桃儿，你没事吧？！'],['莫潘 · 心声','我摇头，灰从发间簌簌落下。左边墙垛缺了一大块。李旅帅和那个射早了一箭的新兵，都不见了。'],['安铁牛','不退。'],['莫潘 · 心声','陌刀团的神骨已经耗尽。满弓，瞄准，撒放。只要把他们想成不会思想的傀儡，竟然这么容易。']],
 [['莫潘 · 心声','一只手碰了碰我的小臂。我猛然转身，箭尖正指着安铁牛的眉心。'],['安铁牛','康、康桃儿……这段城墙有危险，我们换、换位。'],['算城','才走出一步，脚下就空了。安铁牛朝我扑过来。他把我压在身下。']],
 [['莫潘 · 心声','铁盔底下，那些一直看不清的脸，终于有了表情。是恐惧。'],['莫潘','撤退吧……趁还有人活着。'],['侧翼','一名金甲骑士举枪一指。两翼骑兵掠过傀儡，喷出黑色的石脂。火箭落下，瓷甲一片片迸裂。'],['莫潘 · 心声','陈持弓给我的弓不见了。我从一个士兵身边捡起连发机弩。好沉。']],
 [['莫潘 · 心声','金属力匣弹出来，打得我肩膀发疼。重新瞄准。调整。望山里，那个金甲骑士又出现了。']],
 [['莫潘 · 心声','骑兵围了上去。有人抬手指向我。我丢掉机弩，闭上眼睛。'],['玛纳 · 回声','不是死亡在追逐着你，而是你在追逐着死亡。'],['远处的呼喊','金帐燃了！狼纛倒了！金帐燃了！狼纛倒了！'],['算城','马蹄声越来越远。有人把兵器扔在地上，突然哭了起来。直到日头沉下去，我还坐在那里。'],['莫潘 · 心声','有个士兵对我说了几句话。安铁牛，要是你还在……我听不懂他在说什么。'],['士兵','陈副尉！'],['陈持弓','莫潘？！你怎么在这里？你——还好吗？'],['凉州','她张着嘴，却再也说不出一句话。']]
]
const farewell:Line[]=[
 ['莫潘 · 心声','耳朵里还在响。天那样蓝，一只鸟的翅膀停在半空。结束了吗？'],
 ['莫潘','安铁牛，你撑住……'],
 ['安铁牛','阿娘……我……保护……'],
 ['莫潘 · 心声','我替他阖上眼睛。我甚至不知道他家住在哪条巷子。那声“谢谢”，原来是我能给他的全部了。'],
 ['城墙缺口','红光在玻璃眼珠里一闪。被金桃赋予灵魂的战争傀儡，从断墙后跃了出来。'],
 ['莫潘 · 心声','那些算帛，我曾亲手交给陈持弓。此刻它们正一行行运转。']
]
export function war(renderer:T.WebGLRenderer,exit:()=>void){
 const field=battlefield(renderer),panel=el('war'),page=el('warPage'),orders=el('orders'),options=el('roads')
 let stage=0,phase:Phase='read',lines:Line[]=[],line=0,next=()=>{}
 let team=false,gift=false,shield=0,hp=4,lane=1,round=0,wire=0,energy=6,fallen=false,side=false
 let spokenAt=0,t=0,clock=0,elapsed=0,range=0,act=0,damage=0,feedback=0,delay=0,cool=0,breath=4
 let attack=false,recognized=false,collapsed=false,retreatAt=-1,fireAt=-1,downAt=-1
 let draft:number[]=[],anchor={hp,shield},mark={x:50,y:50},cursor={x:50,y:50},held=false,slow=false,loading=0
 let plan:Stand|undefined,rescued=0
 let order:Order|undefined,prior:Stand|undefined
 const tactics=commandPanel(select,issue)
 const buttons=Array.from(options.querySelectorAll('button'))
 const target=()=>stage===1?round:targets[(round+(stage===2?0:stage))%targets.length]
 const rounds=()=>stage===1?3:stage===2?4:5
 const keyFire=(k:string)=>[' ','Enter','e'].includes(k)
 const aim=()=>stage===6&&phase==='fight'
 const rate=()=>stage===2?(path.east?3.6:2.6):stage===1?3.3:2.65
 function data(){
   tactics.root.hidden=phase!=='command'
   panel.dataset.phase=phase;panel.dataset.stage=String(stage)
   el('battleName').textContent='算城  ·  '+names[stage]
   page.hidden=phase!=='read'&&phase!=='lost'
   orders.hidden=phase!=='fight'&&phase!=='deploy'
   options.hidden=stage===6
   el('scope').hidden=!aim()
   el('closing').hidden=phase!=='end'
   el('warStatus').hidden=orders.hidden
   if(phase!=='cut')el('void').hidden=true
   panel.classList.toggle('last',phase==='end')
   if(orders.hidden){feedback=0;el('feedback').hidden=true}
 }
 function say(list:Line[],done:()=>void){
   phase='read';held=false;lines=list;next=done;line=0;data();showLine()
 }
 function showLine(){
   spokenAt=t
   remember(...lines[line])
   el('who').textContent=lines[line][0];el('words').textContent=lines[line][1]
   el('turn').textContent=phase==='lost'?'重试本段　▸':'继续　▸'
   if(stage===7&&line===2)retreatAt=t
   if(stage===5&&lines[line][0]==='侧翼'){
     fireAt=t;note(96,.57,.13,.67,37);note(156,.81,.18,1.34,43)
   }
   if(stage===7&&lines[line][0]==='士兵')clock=0
   if(el('who').textContent==='安铁牛'&&stage===4)note(185,2,.062,0,77)
 }
 function advance(){
   if(phase==='end'){exit();return}
   if(phase!=='read'&&phase!=='lost')return
   if(++line===lines.length)next();else showLine()
 }
 function notice(s:string){
   el('feedback').textContent=s;el('feedback').hidden=false;feedback=.83
 }
 function hurt(){
   damage=.35;note(105,.48,.24,0,31)
   if(shield){
     shield--
     notice(path.west&&shield===(team?1+Number(gift):0)?'西巷 · 土袋挡下了这一击':team?(gift&&shield===1?'伊嗣割断缠索，拉你避开':'玛纳掩护'): '伊嗣的匕首 · 脱困')
     return
   }
   hp--;notice('负伤　−1')
   if(hp<=0){
     say([['阵线失守','回到「'+names[stage]+'」开始时，重新组织防守。此前的选择和进度会保留。']],()=>{hp=anchor.hp;shield=anchor.shield;begin()})
     phase='lost';data();showLine()
   }
 }
 function chapter(i:number,restored=false){
   plan=undefined;order=undefined;stage=i;collapsed=i>4;clock=elapsed=range=act=damage=delay=0;lane=1
   side=false;fallen=false;round=0;fireAt=retreatAt=downAt=-1
   if(!restored&&(i===3||i===5))hp=Math.min(6,hp+1)
   checkpoint(wall+i,{hp,shield,draft,wire,rescued})
   anchor={hp,shield}
   score(i===4||i===7?'quiet':'war')
   const intro=story[i].slice()
   if(i===0&&team)intro.unshift(['胡城 · 改编支线','最后一辆车进了算城。伊嗣安顿伤员，玛纳留下守缺口。'+(gift?'伊嗣将那柄匕首系在腰间。':'')])
   if(i===0&&path.west)intro.splice(-1,0,['车夫','姑娘，往这儿站！今早你扎的袋子，装满了土，正好垒起一道矮墙。'])
   if(i===1){
     intro.splice(5,0,['莫潘 · 心声','他揉了揉鼻子，耳朵红透了。我忽然想起他方才一口气念了两尊神。'],['莫潘','安铁牛，你阿爷阿娘，也在胡城里？'],['安铁牛','嗯。康桃儿，等打完仗，我教你听唐话。先教你一句“平安”。'])
   }
   if(i===2&&path.east)intro.splice(-1,0,['莫潘','把这截红布系在长枪上！哪边炮口抬起来，就往哪边举。叫他们早些躲。'])
   if(i===5&&path.east)intro.push(['莫潘 · 心声','我下意识去摸手腕。那里只剩一圈白印。酒肆门口的那些罐子，原来是这样的气味。'])
   if(i===6&&path.trained)intro.push(['莫潘 · 心声','食指摸到一颗铜钉。算房里，我把它往左挪了半分，嫌它硌手。如今闭着眼，也知道望山偏向哪边了。'])
   if(i===7)intro[4]=['莫潘 · 心声','士兵问了我两遍。我一句也听不懂。安铁牛，那一句“平安”，你还没教我呢。']
   if(i===3)intro.push(
     ['安铁牛','别只看最前头那一个。后队的旗子露出来了。你看左边，我看右边。'],
     ['城头 · 接应','每轮两次行动。先选一路，点射蓄力，贯甲破坚，齐射可同时伤三路。敌军突入一次，损失一点守备。'],
     ['莫潘','那边还有四个人没退过来。替我撑住一会儿，我去接人。'])
   if(i===3&&path.watch===2)intro.push(['莫潘 · 心声','咚，咚。鼓皮颤完了，下一声才落下。上午我还在数狮子迈步的空当。现在，这点空当够我扣一次悬刀。'])
   if(i===4&&rescued>0)intro.splice(2,0,['安铁牛','刚才接回来的那几个人，已经过了街口。你别回头，快走！'])
   if(i===5)intro.push(
     ['断墙后','一只手从瓦砾里伸出来，指缝里夹着一片红瓷。再远些，还有人在喊。'],
     ['莫潘 · 心声','四个人。只要有一刻空隙，我就能再拉一个人过来。'],
     ['算城 · 第二阵',rescued>=3?'方才撤回的弩手替你压住弓弦，初始蓄力为两格。':'重骑两轮便可突入。注意后队，蓄足三格可向三路齐射。'])
   if(i===7){
     const reply:Line[]=rescued===0?
       [['莫潘 · 心声','谁还在街口？我不敢往那头看。']]:
       [['断墙后','有人把一只水囊塞进我手里。刚才从城墙和断街撤下来的 '+rescued+' 个人，一个挨一个坐着。'],
        ['莫潘 · 心声','我听不懂他们说什么。一个人拍拍自己的胸口，又指了指我。'],
        ['莫潘 · 心声',rescued>=6?'他们把一副空担架也抬了过来。我指着安铁牛躺过的地方，指了好久。':'水囊还剩半袋。我照旧往旁边递了一下。手停在半空。']]
     intro.splice(5,0,...reply)
   }
   if(i===4){
     say(intro,()=>{
       phase='cut';clock=0;data();collapsed=true
       for(let j=0;j<3;j++)note(94,.72,.21,j*.79,30)
     })
   }else if(i===7)say(intro,()=>{phase='end';data()})
   else say(intro,begin)
 }
 function begin(){
   phase=stage===0?'deploy':stage===3||stage===5?'command':'fight'
   clock=round=elapsed=range=damage=act=delay=cool=loading=0;attack=false
   breath=4;lane=stage===0?0:1;held=slow=side=fallen=false;cursor={x:50,y:50}
   if(stage===1)wire=0
   if(stage===4)score('war')
   if(stage===5)fireAt=-1
   data()
   if(phase==='command'){
     plan=lineUp(stage===5,draft,stage===5?rescued>=3:path.trained)
     if(stage===3&&path.watch===2)plan.focus++
     order=undefined;select(1);return
   }
   refresh()
 }
 function start(leave:boolean,knife:boolean,at=wall,saved?:BattleSave){
   rescued=saved?.rescued??0
   team=!leave;gift=knife;shield=team?1+Number(gift):0
   hp=4;draft=[];wire=t=0;energy=6;panel.hidden=false
   path.gift=gift;path.leave=leave
   if(path.west)shield++
   if(saved){hp=saved.hp;shield=saved.shield;draft=saved.draft.slice();wire=saved.wire}
   el('lock').style.width=el('lock').style.height=path.trained?'9.6cqw':'7.1cqw'
   chapter(at-wall,!!saved)
 }
 function select(i:number){
   if(!plan||phase!=='command'||order)return
   lane=i;tactics.show(plan,lane,hp,shield,false)
 }
 function issue(o:Order){
   if(!plan||order||phase!=='command')return
   const snapshot=structuredClone(plan)
   const result=command(plan,o,lane)
   if(!result)return
   prior=snapshot;order=o;delay=o==='aid'?.78:.57
   if(o==='aid'){
     note(523,.44,.043);note(659,.48,.037,.24)
     notice('接应伤兵　'+plan.rescued+' / 4')
   }else{
     act=.41;note(470,.22,.085,0,71);note(106,.39,.1,.21,43)
     notice(result.routed?'击退 '+result.routed+' 队':o==='volley'?'三路齐射':'命中　−'+result.damage)
   }
   tactics.show(plan,lane,hp,shield,true)
 }
 function settle(){
   if(!plan)return
   order=undefined
   const breaches=closeTurn(plan)
   for(let i=0;i<breaches;i++){
     hurt()
     if(phase==='lost')return
   }
   if(plan.finished){
     const n=plan.rescued
     rescued+=n
     if(n>=3)shield=Math.min(3,shield+1)
     plan=undefined
     const report:Line[]=[['接应 · '+n+' 人',n>=3?'退下来的士兵架起盾牌，替身后的人挡住了箭。援护加一。':n?'最后一人翻过胸墙。另一头的呼喊听不见了。':'弓弦松了下来。担架还搁在原处。']]
     if(stage===3){
       report.push(['安铁牛',n?'康桃儿，这几个人我认得。前天一起吃饭，嫌饼硬的就是他。':'我方才还听得见他在喊。'])
       report.push(['莫潘 · 心声','他把袖口撕开一条，往我磨破的食指上缠。结没打好，又解开来。'])
     }
     say(report,()=>chapter(stage+1));return
   }
   select(lane)
 }
 function refresh(){
   const i=target()
   const labels=phase==='deploy'?corps:lanes
   const verb=['布阵','断索','躲避','放箭','挥刀','连射','瞄准'][stage]
   const window=range>=.38&&range<=.75
   const prompt=[
     '为'+lanes[round]+'布防　·　'+['骑兵逼近','盾阵逼近','散兵逼近'][round]+'　每队消耗两格神骨',
     '骑兵入网时按空格或点「'+lanes[i]+'」击倒石柱',
     '炮火将落在'+lanes[i]+'　·　移动到其他垛口',
     '',
     '操纵傀儡　·　冲向'+lanes[i]+'，挥动陌刀',
     '',
     side?(range<.99?'稳住望山，等骑士进入五十步':'五十步　·　扣动悬刀'):'瞄准金甲骑士的肩甲'
   ][stage]
   el('warHint').textContent=(stage===2&&path.east?'警布 · 提前一秒　':stage===6&&path.trained?'直觉计算　':'')+prompt
   el('warStatus').textContent=stage===0?'神骨　'+energy+' / 6':stage===6?(side?Math.ceil(75-25*range)+' 步':'望山')+'　屏息 '+breath.toFixed(1)+' s':'守备 '+hp+'　'+(shield?'援护 '+shield+'　':'')+verb+' '+Math.min(rounds(),round+1)+' / '+rounds()
   el('warHelp').textContent=stage===6?'鼠标或方向键瞄准　·　按住再松开左键或空格　·　Shift 屏息':stage===2?'A / D 或点选垛口　·　红色为落点':stage===1?'指针进入金色区间时击发':'A / D 选位，空格确认　·　也可直接点击'
   el('timer').hidden=stage===0||stage===6
   el('timer').classList.toggle('qte',stage===1)
   el('sweep').style.left=range*100+'%'
   if(stage===6)return
   buttons.forEach((b,j)=>{
     b.disabled=stage===0&&draft.includes(j)
     b.className=(j===lane?'chosen ':'')+(stage>0&&i===j?(stage===1&&window?'ready':'danger'):'')
     const trait=['压制散兵','劈开盾阵','阻击骑兵'][j]
     b.textContent=stage===0?labels[j]+' · '+(b.disabled?'已布防':trait):labels[j]+(stage===2?(i===j?' · 炮击':j===lane?' · 在此':' · 掩体'):j===i?' · '+verb:'')
   })
 }
 function resolve(success:boolean){
   if(delay>0||phase!=='fight')return
   if(success){
     note(340,.22,.08,0,80)
     if(stage===1){wire|=1<<round;notice('石柱倒下　·　悬丝成网')}
     else notice(stage===2?'避开炮火':stage===4?'陌刀破阵':'击退')
   }else hurt()
   if(phase!=='fight')return
   attack=stage===4&&success
   delay=stage===1||stage===2||stage===4?.86:.53
 }
 function doneRound(){
   round++;elapsed=range=0
   if(round>=rounds()){
     if(stage===1&&wire===7)hp=Math.min(6,hp+1)
     chapter(stage+1)
   }
 }
 function action(j:number){
   if(delay>0||cool>0)return
   if(phase==='deploy'){
     if(draft.includes(j))return
     draft.push(j);energy-=2;note(247+j*82)
     if(j===[2,1,0][round]){hp=Math.min(6,hp+1);notice('军阵相合　·　守备增强')}
     round++;lane=[0,1,2].find(v=>!draft.includes(v))??1
     if(round===3){
       say([['安铁牛',lanes.map((x,k)=>x+corps[draft[k]]).join('，')+'。兵城、烟城、算城，只要这三座城还在，凉州就还在。']],()=>chapter(1))
     }else refresh()
     return
   }
   if(phase!=='fight'||stage===6)return
   lane=j
   if(stage===2)return
   act=.25;cool=.24;note(445,.19,.072,0,65)
   if(stage===1){resolve(j===target()&&range>=.38&&range<=.75);return}
   if(j!==target()){notice('转向'+lanes[target()]);return}
   resolve(true)
 }
 function loose(){
   if(!held||!aim())return
   held=false
   act=.2;note(450,.19,.12,0,46)
   const d=Math.hypot(cursor.x-mark.x,(cursor.y-mark.y)*.5625)
   if(side&&!recognized){notice('还太远，等到五十步');return}
   if(d>(path.trained?4.8:3.55)){notice('偏离望山　·　重新瞄准');return}
   if(!side){
     say([['莫潘','第一发擦过肩甲。骑士勒转马头，看见了我。'],['莫潘 · 心声','吐半口气。靠位。瞄准。']],()=>{
       side=true;recognized=false;phase='fight';clock=range=0;data()
     })
   }else{
     fallen=true;downAt=t;score('quiet')
     say([['算城','金甲骑士应声落马。']],()=>chapter(7))
   }
 }
 function key(k:string){
   if(keyFire(k)&&(phase==='read'||phase==='lost'||phase==='end')){advance();return}
   if(phase==='command'){
     if(['1','2','3'].includes(k))select(+k-1)
     if(['a','ArrowLeft','d','ArrowRight'].includes(k))select((lane+(k==='a'||k==='ArrowLeft'?2:1))%3)
     const index=['q','w','e','r'].indexOf(k)
     if(index>=0)issue(skills[index])
     else if(keyFire(k))issue('shot')
     return
   }
   if(delay>0||phase!=='fight'&&phase!=='deploy')return
   if(aim()){
     if(keyFire(k))held=true
     return
   }
   if(['a','ArrowLeft','d','ArrowRight'].includes(k)){
      const dir=k==='a'||k==='ArrowLeft'?-1:1
      do{lane=(lane+dir+3)%3}while(stage===0&&draft.includes(lane))
   }
   if(keyFire(k))action(stage===1?target():lane)
   if(['1','2','3'].includes(k))action(+k-1)
 }
 function release(k:string){if(keyFire(k))loose()}
 function pointer(e:PointerEvent){
   const r=panel.getBoundingClientRect()
   cursor.x=clamp(100*(e.clientX-r.left)/r.width,1,99)
   cursor.y=clamp(100*(e.clientY-r.top)/r.height,1,99)
 }
 const scope=el('scope')
 scope.onpointermove=pointer
 scope.onpointerdown=e=>{pointer(e);held=true;scope.setPointerCapture(e.pointerId)}
 scope.onpointerup=e=>{pointer(e);loose()}
 scope.onpointercancel=()=>held=false
 buttons.forEach((b,i)=>b.onclick=()=>action(i))
 page.onclick=advance
 el('backHome').onclick=exit
 function update(dt:number,ax:number,az:number,shift:boolean){
   t+=dt;act=Math.max(0,act-dt);damage=Math.max(0,damage-dt);cool=Math.max(0,cool-dt)
   if((feedback-=dt)<=0)el('feedback').hidden=true
   if(phase==='command'){
     if(order){delay-=dt;if(delay<=0)settle()}
   }else if(phase==='cut'){
     clock+=dt
     el('void').hidden=clock<1.69
     if(clock>=2.7)say(farewell,begin)
   }else if(phase==='fight'){
     if(stage===6){
       slow=shift&&breath>0
       if(slow)breath=Math.max(0,breath-dt)
       cursor.x=clamp(cursor.x+ax*dt*25,0,100);cursor.y=clamp(cursor.y+az*dt*36,0,100)
       clock+=dt*(slow?.23:1)
       if(side){
         range=clamp(clock/3.3,0,1)
         if(!recognized&&range>=1){
           recognized=true
           say([['莫潘 · 心声','七十五步。六十步。五十步。金色面甲下面，那双棕黄色的眼睛……'],['莫潘','乌玛依，我们再见的时候，竟是这样的光景。']],()=>{phase='fight';data()})
         }
       }
     }else if(delay>0){
       delay-=dt
       if(delay<=0)doneRound()
     }else{
       clock+=dt;elapsed+=dt;range=clamp(elapsed/rate(),0,1)
       if(range>=1){if(stage===2)note(115,.48,.23,0,30);resolve(stage===2&&lane!==target())}
     }
   }else if(stage===7&&line>=lines.length-3)clock+=dt
   if(!orders.hidden)refresh()
   const dialog=phase==='read'||phase==='lost'||phase==='end'
   const shotLine=stage===7&&line>=5?(line>=lines.length-3?8-(lines.length-line):4):line
   mark=field.render({delay,plan:phase==='command'?(order?prior:plan):undefined,order,stage,t,dt,age:t-spokenAt,speaker:dialog?lines[line]?.[0]??"":"",clock,lane,alert:target(),range,act,team,fall:collapsed,wire,damage,dialog,side,fallen,retreat:retreatAt<0?-1:t-retreatAt,burn:fireAt<0?-1:t-fireAt,deploy:draft,loss:stage===4&&collapsed&&phase==='read',
     attack:attack&&stage===4&&delay>0,impact:delay>0?clamp(1-delay/.86,0,1):0,collapse:phase==='cut'?clock:-1,line:shotLine,down:downAt<0?0:clamp((t-downAt)*1.6,0,1)})
   if(aim()){
     const set=(id:string,p:{x:number,y:number})=>{const s=el(id).style;s.left=p.x+'%';s.top=p.y+'%'}
     set('lock',mark);set('cross',cursor)
     scope.classList.toggle('drawn',held)
   }
 }
 return {start,update,key,release,cancel:()=>{held=false},stop:()=>{panel.hidden=true;held=false}}
}
