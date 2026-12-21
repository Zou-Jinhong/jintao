import {checkpoint as save,path,remember} from './story'
import {counter} from './dagger'
import {film} from './lens'
import * as T from 'three'
import {district} from './district'
import {Companion,streetClear} from './companion'
import {Gait} from './motion'
import {clamp} from './physics'
import {festivalBeat,note,score} from './music'

type Line=[string,string]
const by=(id:string)=>document.getElementById(id)!
export function festival(renderer:T.WebGLRenderer,sand:T.Texture,defend:(leave:boolean,gift:boolean)=>void,returnHome:(gift:boolean,t:number,speaker:string,age:number,parting:boolean)=>void){
 const {scene,hero,prince,animate,mana}=district(sand)
 const camera=new T.PerspectiveCamera(38,16/9,.1,75)
 const leadCamera=new T.PerspectiveCamera(38,16/9,.1,75)
 const steady=matchMedia('(prefers-reduced-motion: reduce)')
 let display:ReturnType<typeof counter>|undefined
 let atCounter=false,offering=false,spokenAt=0
 const escort=new Companion()
 const gait=new Gait(),pos=hero.root.position,friend=prince.root.position
 const script=by('script'),action=by('talk'),caption=by('caption'),guide=by('objective')
 let mode:'street'|'parade'|'alarm'|'run'|'gate'='street'
 let timer=0,t=0,stage=0,breath=100,gift=false,homecoming=false,beat=-1
 let leaving=false,watching=0
 let after=()=>{},lines:Line[]=[],read=-1
 const points=[
   {x:2.4,z:21.62,name:'街口的拒马'},
   {x:-5.15,z:15.28,name:'酒肆 · 柘枝舞'},
   {x:5.04,z:4.55,name:'武具摊 · 匕首'},
   {x:0,z:-7.65,name:'广场 · 五方狮子舞'}
 ]
 const names=['胡城外','市城酒肆','武具摊','巡游广场']
 const target=()=>points[stage]
 function say(list:Line[],done=()=>{}){
   lines=list;after=done;read=-1;advance()
 }
 function advance(){
   spokenAt=t
   read++
   if(read>=lines.length){read=-1;script.hidden=true;after();return}
   if(lines[read][0]==='阿了家')homecoming=true
   remember(...lines[read])
   script.hidden=false
   by('speaker').textContent=lines[read][0]
   by('speech').textContent=lines[read][1]
   by('answers').replaceChildren()
   by('more').hidden=false
 }
 function choose(title:string,text:string,options:[string,()=>void][]){
   say([[title,text]])
   by('more').hidden=true
   for(const [name,fn] of options){
     const b=document.createElement('button');b.textContent=name
     b.onclick=()=>{remember('莫潘 · 抉择',name);read=-1;script.hidden=true;by('answers').replaceChildren();fn()}
     by('answers').append(b)
   }
 }
 function reset(at=1){
   leaving=false;watching=0;atCounter=false;offering=false;hero.root.visible=prince.root.visible=true;prince.carry(false);stage=t=timer=0;homecoming=false;mode='street';beat=-1;gift=false;gait.reset();escort.reset()
   pos.set(0,.08,25.65);friend.set(1.2,.08,25.12)
   camera.position.set(0,6.2,35.7)
   score('street');renderer.shadowMap.needsUpdate=true
   read=-1;script.hidden=true;by('answers').replaceChildren()
   gift=path.gift;stage=Math.min(3,at-1)
   if(at===5){
     mode='alarm';score('alarm')
     pos.set(-.57,.1,-8);friend.set(.78,.1,-8)
     save(5)
     choose('狮变 · 人潮','往画面下方跑，左右调整方向。别让两人之间的金线拉得太长。',[['抓住他的手',checkpoint]])
     return
   }
   if(at===6){gate();return}
   save(at)
   if(stage>0){
     const p=points[stage-1]
     pos.set(p.x,.08,p.z);friend.set(p.x+(p.x>0?-1:1),.08,p.z+.5)
     camera.position.set(p.x,7.2,p.z+11)
     return
   }
   say([['伊嗣','你放心吧，玛纳不在。今天就我们两个。'],['伊嗣','就当是……就当是陪我好了。'],['莫潘','我原想问，他怎么有空来看狮子舞。可他这么一说，我只好低头去理早就理好的裙摆。'],['莫潘','我们走吧。']])
 }
 function nextStage(){
   stage++;path.gift=gift;save(stage+1)
 }
 function visit(){
   switch(stage){
    case 0:say([
      ['莫潘','一路上，不断有人把手按在心口，向他行礼。出了胡城，终于没人认得他了。他的肩膀也松了下来。'],
      ['莫潘','阿了说，胡城里的粟特人会为你而战。'],
      ['伊嗣','我只是个保证。人们看见萨珊王族的血，总觉得神还站在他们那一边。'],
      ['莫潘 · 心声','若真有神灵眷顾，怎么会丢了江山？我没问出口。街面上多了几排拒马，我们只好挨得更近。'],
      ['伊嗣','昨天又交锋了一次。莫潘，你能用算学算出炮弹的落点。可我不想让你的手沾上血。弄脏了，就回不去了。'],
      ['莫潘','我有要守护的东西啊。赤手空拳是什么也守护不了的。'],
      ['伊嗣','所以，算学是你的武器。真羡慕你，还有可以守护的东西。']
    ],nextStage);break
    case 1:say([
      ['莫潘','难道你没有吗？'],
      ['伊嗣','我？我不配。莫潘，我骗了你。那一夜，我连一个敌人也没遇上。'],
      ['伊嗣','我怕杀人，更怕被杀。这样的人，有什么资格说守护呢？'],
      ['莫潘 · 心声','我想把刚才那句话收回来。他已经转过脸去，问我听没听见乐声。'],
      ['伊嗣','“鼓催残拍腰身软，汗透罗衣雨点花。”这柘枝舞跳得好！'],
      ['莫潘','伊嗣，你不是要带我去看狮子舞吗？'],
      ['伊嗣','鼓声都没响呢，还早还早。'],
      ['莫潘 · 心声','可鼓声早就填满了我的耳朵。我看着他跟着拍子敲桌面，忽然有些心痛。']
    ],nextStage);break
    case 2:atCounter=true
     for(const [i,f] of [360,546,415,657].entries())note(f,.127,.048,.24+.207*i,102)
     say([
      ['市城 · 武具摊','汉语、粟特语、突厥语。摊主换了三种话招呼客人，算机咔嗒一响，吞进了一截帛。'],
      ['莫潘 · 心声','那柄大马士革匕首，连鞘上的花纹都同我的一样。乌玛依曾说，暴力有时也是一种慈悲。如今她就在城外。'],
      ['伊嗣','怎么，看上什么好东西了？']
    ],()=>choose('莫潘','我摸了摸腰间的刀鞘，想起酒肆里的话。',[
      ['买下，送给伊嗣',()=>{gift=true;offering=true;atCounter=false;say([['莫潘','拿着。有朝一日你有了可以守护的东西，可不能赤手空拳啊。'],['伊嗣','……好。'],['莫潘 · 心声','他低头摸着刀鞘上凸起的纹饰。那一声“好”，轻得我几乎没听见。']],()=>{offering=false;nextStage()})}],
      ['把匕首放回去',()=>{atCounter=false;say([['莫潘 · 心声','他说他怕杀人。我把刀放了回去，伸手拽了拽他空着的衣袖。']],nextStage)}]
    ]));break
    case 3:mode='parade';timer=0;beat=-1;score('dance')
     pos.set(-.57,.1,-8);friend.set(.78,.1,-8);gait.reset();break
   }
 }
 function watch(choice:number){
   path.watch=choice;watching=choice
   const ball:Line[]=[
     ['狮子郎','看球！'],
     ['莫潘','黄狮还没抬头，你怎么敢把手伸到它嘴边？'],
     ['狮子郎','姑娘看错啦。它看球，我看它的脚。后爪落下，前爪才腾得出来。'],
     ['莫潘 · 心声','他把绣球往身后一藏。另一人退了一小步，恰好让出狮头扫过的地方。要是挤散了，我也得这样跟住伊嗣。']
   ]
   const drum:Line[]=[
     ['莫潘','嘘。听，鼓声歇了。'],
     ['伊嗣','你还在算？'],
     ['莫潘','青狮慢半步，赤狮慢一拍。它们是轮着换气的。你听，两声鼓中间，有一声很轻的“嗤”。'],
     ['莫潘 · 心声','那一下轻得很。只有把前面几声都记住了，才能听清这点空隙。']
   ]
   say(choice===1?ball:drum,()=>{
     watching=0
     say([['伊嗣','莫潘，我有一件事要告诉你。镜塔里传来消息，说——']],()=>{
       mode='alarm';timer=0;beat=-1;score('alarm')
     })
   })
 }
 function checkpoint(){
    save(5);gait.reset()
    mode='run';timer=0;breath=100;beat=-1
    pos.set(0,.1,-8);friend.set(.5,.1,-6.1)
    score('alarm')
 }
 function gate(){
   save(6)
   mode='gate';score('quiet')
   pos.set(-.2,.09,-16.7);friend.set(1.08,.09,-16.7)
   camera.position.set(0,6.5,-7)
   say([
     ['莫潘','是，呼——是突骑施人攻来了……'],
     ['伊嗣','全城动员的战鼓。狮子的经纬里，没有编进这样的节奏吧。'],
     ['莫潘','刚才一定有人被狮子踩伤了，还有人……'],
     ['伊嗣','莫潘，这是战争啊。'],
     ['胡城门','“我是萨珊的伊嗣！” 他喊了两遍。先前向他按胸行礼的那些人，此刻没有一个回头。'],
     ['玛纳','伊嗣大人，玛纳来接你了。'],
     ['莫潘 · 心声',gift?'铃声响过，人群中让出一条路。伊嗣送我进门的那只手还在发颤。他始终没拔我送的刀。':'铃声响过，人群中让出一条路。握着我的那只手还在发颤。是这双空着的手，把我从人潮里拉了出来。'],
     ['莫潘','玛纳的刀尖在滴血。伊嗣，这也是战争吗？'],
     ['伊嗣','……'],
     ['阿了家','伊嗣摇了摇头。回到小院，翟嫂和欢儿都在。莫潘上楼，从衣柜里取出了那张长弰弓。'],
     ['伊嗣','莫潘，这是唐人的战争，不是我们的。'],
     ['莫潘','翟嫂，这胡城外是你的族人。'],
     ['翟嫂','我只有阿了、欢儿和你。没有族人。']
   ],()=>choose('胡城 · 去留','早晨我站在这里，还以为只要把风向、距离、拉力都算进去，就不会射偏。',[
    ['背弓去算城',()=>finish(true)],['留下守胡城',()=>finish(false)]
   ]))
 }
 function finish(leave:boolean){
   path.leave=leave;leaving=true
   const alone:Line[]=[
     ['莫潘','我会平安回来的。'],
     ['胡城门','我摸了摸欢儿的脸。再走到城边时，成排的士兵已经披挂齐整，谁也没有要出城的意思。'],
     ['玛纳','不是死亡在追逐着你，而是你在追逐着死亡。'],
     ['莫潘 · 心声','门只开了一人宽。跨出去的时候，我心里只有一个念头。去算城。']
   ]
   const stay:Line[]=[
     ['胡城 · 改编支线','我帮翟嫂闩门。只差半寸就能合上，外头又有人敲了两下。'],
     ['伊嗣','是市城逃出来的人。南巷已经挤满了，他们的孩子还在门外。'],
     ['莫潘','翟嫂，先让孩子们进来。伊嗣，你带人沿南巷去算城，我守最后一辆车。'],
     ['玛纳','不是死亡在追逐着你，而是你在追逐着死亡。'],
     ['伊嗣','那我陪你走在最后。玛纳，替我们开路。']
   ]
   say(leave?alone:stay,()=>defend(leave,gift))
 }
 function lane(){
   // A cart blocks passage, but its handler can be addressed from either end.
   const x=Math.abs(pos.x),depth=Math.abs(pos.z-9.85)
   return mode==='street'&&pos.z>7&&pos.z<12.63&&(x>10.86||x>6.6&&depth<1.66)
 }
 function interact(){
   if(read!==-1){if(!by('more').hidden)advance();return}
   if(lane()){
     const west=pos.x<0
     if(west&&path.west){say([['车夫','这几只袋子我另放着。瞧，绕两圈，再打个活扣。一扯就开。']]);return}
     if(!west&&path.east){say([['小伙计','红布挂高些，这样隔着人也看得见。']]);return}
     if(west)say([
       ['西巷 · 粮车','一只麻雀落在米袋上，啄了几口。车夫伸了手，又缩了回去。'],
       ['车夫','别赶它。明儿我把车推上城头，它再上哪儿找我去？'],
       ['莫潘 · 心声','袋口漏下来的那一点米，我方才还在心里算，够几个人吃几顿。']
     ],()=>choose('莫潘','车辕上还搭着一捆空口袋。',[
       ['替他扎好空袋',()=>{
         path.west=true;save(stage+1)
         say([['莫潘','袋口绕两圈，别系死了。到了城头，装上土就能堵缺口。'],['车夫','姑娘，手松一松。你把我的袖子也系进去了。']])
       }],['让麻雀吃完吧',()=>{}]
     ]))
     else say([
       ['东巷 · 陶罐','小伙计把罐子一只只裹进旧衣裳里。伊嗣俯身去闻，马上掩住了鼻子。'],
       ['伊嗣','石脂。离灯远些。'],
       ['莫潘 · 心声','红纸底下，还露着半个“酒”字。酒肆的鼓声从巷子那头传过来。']
     ],()=>choose('伊嗣','要是再换一拨脚夫来，谁认得出这罐子？',[
       ['系一条红布示警',()=>{
         path.east=true;save(stage+1)
         say([['小伙计','我听不懂你们说的。可这颜色我懂，远远瞧见了，就得绕开。'],['莫潘 · 心声','他扯下半截红布给了我。我把它缠在手腕上。']])
       }],['随伊嗣离开',()=>{}]
     ]))
   }else if(mode==='street'&&near())visit()
 }
 function near(){return (stage!==0||pos.z<22.28)&&Math.hypot(pos.x-target().x,pos.z-target().z)<2.35}
 function update(dt:number,ax:number,az:number){
   const canvas=renderer.domElement
   const w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.55,1760/canvas.clientWidth))
   if(w&&Math.abs(canvas.width-w)>1)renderer.setSize(w,Math.round(w*9/16),false)
   t+=dt
   const speaking=read!==-1
   if(!speaking||mode==='parade'||mode==='alarm')timer+=dt
   const run=mode==='run',show=mode==='parade'||mode==='alarm',panic=mode==='alarm'||run||mode==='gate'
   by('city').classList.toggle('alarm',panic)
   const who=speaking?lines[read][0]:''
   const pause=t-spokenAt
   const parting=leaving&&mode==='gate'&&read>=(path.leave?1:3)
   if(homecoming&&!parting){
     by('districtName').textContent='阿了家小院'
     by('destination').hidden=guide.hidden=action.hidden=caption.hidden=by('pad').hidden=true
     returnHome(gift,t,who,pause,leaving)
     return
   }
   const s=target()
   let message=''
   caption.hidden=true;action.hidden=true;guide.hidden=speaking
   by('pad').hidden=speaking||show||mode==='gate'
   by('districtName').textContent=mode==='gate'?'胡城门':run?'人潮':names[stage]
   if(mode==='street'){
      if(!speaking)gait.step(pos,ax,az,dt,streetClear)
      escort.follow(friend,pos,dt,speaking)
      if(pos.z>7&&pos.z<12.63&&Math.abs(pos.x)>3.1)by('districtName').textContent=pos.x<0?'西巷 · 粮车':'东巷 · 陶罐'
      if(!speaking){
        action.hidden=!near()&&!lane()
        message=lane()?(pos.x<0?'E　西巷粮车':'E　东巷陶罐'):near()?'E　'+s.name:'前往 '+s.name+'　'+(s.z<pos.z-1?'↑ ':s.z>pos.z+1?'↓ ':'')+(s.x>pos.x+1?'→':s.x<pos.x-1?'←':'')
        if(stage===2&&!lane()&&pos.z>7&&pos.z<12.63&&Math.abs(pos.x)<6&&(!path.west||!path.east)){
          message+='　·　支巷 '+(!path.west?'西有粮车 ':'')+(!path.east?'东有陶罐':'')
        }
      }
   }else if(show){
      const tick=Math.floor(timer*(panic?6:2))
      if(beat!==tick&&(!speaking||!panic)){
        beat=tick
        if(watching===2&&tick%4===3)note(340,.26,.027,0,86)
        else if(watching!==2||read>0)festivalBeat(tick,panic)
      }
      if(!speaking){
        caption.hidden=false
        caption.textContent=panic?'咚。咚咚。咚咚咚。':timer<3.72?'岁丰仍节俭，时泰更销兵。':'圣念长如此，何忧不太平。'
        if(!panic&&timer>7.34)say([
           ['伊嗣','这就是凉州的五方狮子舞。每一头，都有十二台岚气热机，照着事先编好的经纬听鼓起舞。'],
           ['伊嗣','从前，每头狮子底下得藏十二个人。换成机械，才舞得这样齐整。']
        ],()=>choose('五方狮子舞','绣球离手的一瞬间，黄狮跃了起来。两边的狮子却迟了一步。',[
          ['跟着绣球看 · 辨步法',()=>watch(1)],['静听鼓声 · 记间隙',()=>watch(2)]
        ]))
        if(panic&&timer>1.95)say([['伊嗣','我们走！'],['莫潘 · 心声','他的手死死钳住了我的手腕。四面都是人。只有这一点力气，始终朝着同一个方向。']],()=>choose('狮变 · 跟紧伊嗣','往画面下方跑，用左右方向调整。别让两人之间的金线拉得太长。',[['抓住他的手',checkpoint]]))
      }
   }else if(run&&!speaking){
     friend.set(Math.sin(timer*1.42)*2.21,.1,-6.12+timer*3.16)
     const push=Math.sin(timer*2.7)*.085+Math.sin(timer*4.1)*.055
     gait.step(pos,ax+push,az,dt,(x,z)=>Math.abs(x)<3.95&&z>=-9&&z<15.6&&z<friend.z-1.08,5.2)
     const gap=pos.distanceTo(friend)
     breath=clamp(breath+dt*(gap>2.55?(path.watch===1?-19:-28):5),0,100)
     message=(path.watch===1?'辨步　':'')+'↓ 跟紧伊嗣　·　出口 '+Math.max(0,Math.ceil(14-pos.z))+' 米　·　气力 '+Math.ceil(breath)
     if(pos.z>=14&&breath>0){gate();return}
     else if(breath<=0||timer>9.8)choose('人潮','掌心一空。人群又把我推回原处。',[['重新抓住他的手',checkpoint],['跟随伊嗣离开',gate]])
   }
   if(mode==='gate'&&read>=5)friend.set(1.34,.08,-16.65)
   const inspecting=atCounter&&speaking&&(read===1||by('more').hidden)
   const shot=inspecting?'counter':offering&&read===0?'offer':'street'
   if(script.dataset.shot!==shot)script.dataset.shot=shot
   if(inspecting){
     by('destination').hidden=true
     display??=counter()
     display(renderer,t)
     return
   }
   const right=friend.x>pos.x
   const street=mode==='street'&&!lane()
   const bowed=street&&stage===0&&read===2
   const received=gift&&(!offering||read>0)
   prince.carry(received)
   if(script.dataset.dagger!==String(received))script.dataset.dagger=String(received)
   const presenting=offering&&read===0
   hero.sprite.renderOrder=presenting?5:4
   const listen=street&&stage===1&&speaking&&read>=3&&read<=4
   const alarm=mode==='alarm'&&speaking
   const gateScene=mode==='gate'
   const regret=street&&stage===1&&(read===1||read===2)
   const opening=street&&stage===0&&lines.length===4
   const withdraw=street&&stage===2&&!atCounter&&!offering&&speaking
   const headDown=bowed&&opening||gateScene&&read===2||who==='莫潘 · 心声'&&!offering&&read===7
   const towards=right?2:1
   const ready=steady.matches?1:T.MathUtils.smoothstep(pause,0,.56)
   const speakingMo=who==='莫潘'&&!by('more').hidden&&!(opening&&read===2)&&!(stage===0&&read===0&&lines.length===7)
   hero.pose(speaking?listen?6:alarm?5:towards:show?3:gait.face,speaking||show?0:gait.frame,{
     t,age:pause,mood:alarm?'shocked':panic||regret?'worry':presenting||opening&&read===2?'bashful':show||listen?'smile':withdraw?'worry':'calm',cycle:gait.cycle,talking:speakingMo,grief:panic||regret,run,
     action:presenting?'give':withdraw?'tug':headDown?'lower':alarm?'reach':speakingMo&&street?'heart':gateScene&&read===0?'heart':'idle',
     amount:presenting||withdraw?ready:undefined
   })
   if(mode==='street'&&escort.gait.moving)prince.pose(escort.gait.face,escort.gait.frame,{t,cycle:escort.gait.cycle})
   else prince.pose(listen?6:alarm?4:gateScene&&!parting&&read===4?3:speaking?right?1:2:run?0:3,run&&!speaking?1+Math.floor(timer*14)%8:0,{
     t,age:pause,mood:alarm?'resolve':panic?'grief':regret?'worry':opening&&read===1?'bashful':presenting?'shocked':show||listen?'smile':'calm',cycle:run?(timer*1.84)%1:0,talking:who==='伊嗣'&&!(gateScene&&read===8),grief:panic||regret,run,
     action:presenting?'take':offering||regret&&read===2||gateScene&&read===8?'lower':
       alarm||withdraw?'reach':listen?'point':opening&&read===1?'shy':who==='伊嗣'&&street?'heart':'idle',
     amount:presenting?T.MathUtils.smoothstep(pause,.24,.74):undefined
   })
   guide.textContent=message;guide.hidden=!message
   const detailCart=lane()&&speaking&&read===0&&!by('more').hidden
   const close=speaking&&mode==='street'&&!lane()
   const paying=atCounter&&speaking&&read===0
   const detail=mode==='parade'&&((timer>=1.88&&timer<3.92&&!steady.matches)||watching===2)
   animate(t,show?timer:-1,run?timer:-1,panic,mode==='gate',close,paying?pause:-1,detail)
   if(paying){
     by('destination').hidden=true
     hero.root.visible=prince.root.visible=false
     const drift=steady.matches?0:T.MathUtils.smoothstep(pause,.13,2.92)
     leadCamera.position.set(6.19+.26*drift,2.27,6.46+.09*drift)
     leadCamera.lookAt(7.92,1.16,4.99)
     film(renderer,scene,leadCamera,1.78,2.48,1.43)
     return
   }
   if(gateScene){
     mana.root.visible=parting||read>=5
     mana.root.position.x=-1.65-(read===5&&!parting?1-ready:0)
     mana.pose(2,!parting&&read===5&&ready<1?1+Math.floor(ready*8):0,{t,age:pause,talking:who==='玛纳',action:who==='玛纳'?'heart':'idle'})
     if(parting&&path.leave)prince.root.visible=false
   }
   const look=close&&listen?-6.23:(pos.x+friend.x)*.5
   const x=show?0:speaking?look:pos.x*.83
   const z=show?-11.95:pos.z+(run?1.42:lane()?.32:close?.46:speaking?1.15:-.84)
   const push=close?.27*T.MathUtils.smoothstep(pause,0,3):0
   const eyeY=show?5.49:lane()?7.42:close?3.04:speaking?5.68:7.19
   const eyeZ=show?12.2:close?(offering?6.38:7.25)-push:speaking?9.23:11.48
   const turn=close?(listen?1.65:-.53):0
   camera.position.lerp(new T.Vector3(x+turn,eyeY,z+eyeZ),1-Math.exp(-dt*6))
   camera.lookAt(x,show?1.33:close?.46:speaking?1.02:.58,z);camera.updateMatrixWorld()
   const mark=by('destination')
   mark.hidden=mode!=='street'||speaking
   if(!mark.hidden){
      const v=new T.Vector3(s.x,1.35,s.z).project(camera)
      mark.style.left=clamp((1+v.x)*50,6,94)+'%';mark.style.top=clamp((1-v.y)*50,17,80)+'%'
   }
   if(detailCart){
     hero.root.visible=prince.root.visible=false
     const west=pos.x<0
     const center=west?-9.32:9.05
     const slide=steady.matches?0:.25*T.MathUtils.smoothstep(pause,0,3)
     leadCamera.position.set(center+(west?.59:-.62)+slide,west?2.26:2.59,12.68)
     leadCamera.lookAt(center,west?1.31:1.01,10.04)
     film(renderer,scene,leadCamera,2.24,3.01,1.19)
     return
   }
   if(show)caption.dataset.shot=detail?'lead':'group'
   hero.root.visible=!detail
   prince.root.visible=!detail&&!(parting&&path.leave)
   const dolly=steady.matches?0:T.MathUtils.smoothstep(pause,0,3.8)
   // A reverse angle stays on the same side of the pair's eye line.
   if(listen&&read===4){
     hero.root.visible=prince.root.visible=false
     leadCamera.position.set(-4.84-.53*dolly,2.25,20.38)
     leadCamera.lookAt(-6.23,.86,15.05)
     film(renderer,scene,leadCamera,4.87,5.82,3.88)
     return
   }
   if((close&&!listen&&Math.abs(friend.x-pos.x)<2.28)||alarm||gateScene){
     const wide=gateScene&&!parting&&(read===0||read===4)
     const intimate=offering||regret||opening&&read===1||gateScene&&read===8
     const principal=who==='伊嗣'?friend.x:who==='玛纳'?-1.65:pos.x
     const mid=gateScene?(parting&&path.leave?-.88:0):(pos.x+friend.x)*.5
     const center=wide?0:mid+(principal-mid)*(offering?.09:intimate?.36:.14)
     const z0=(pos.z+friend.z)/2
     const yaw=offering?-.33:(principal>=mid?-1:1)*(intimate?.91:.45)
     const range=wide?8.8:gateScene?5.76:alarm?5.17:intimate?4.82:5.91
     leadCamera.position.set(center+yaw,wide?4.67:intimate?1.85:2.46,z0+range-.34*dolly)
     leadCamera.lookAt(center,wide?.75:intimate?1.12:.81,z0)
     film(renderer,scene,leadCamera,range-.94,range+1,3.9,panic?1:0)
     return
   }
   if(watching===2){
     const sweep=steady.matches?0:.46*Math.sin(timer)
     leadCamera.position.set(-4.68,2.63,-6.83+sweep)
     leadCamera.lookAt(-.73,1.17,-12.82)
     film(renderer,scene,leadCamera,5.74,7.83,4.6)
   }
   else if(watching===1){
     hero.root.visible=prince.root.visible=false
     leadCamera.position.set(steady.matches?0:-.64*Math.cos(timer*1.57),2.43,-2.59)
     leadCamera.lookAt(0,1.19,-11.68);film(renderer,scene,leadCamera,7.1,10.39,4.5)
   }
   else if(detail){
     const u=T.MathUtils.smoothstep(timer,1.88,3.92)
     const z=-17.22+Math.min(4.38,timer*1.14)
     leadCamera.position.set(-4.34+4.31*u,2.63+.44*u,z+8.34+.36*u)
     leadCamera.lookAt(-.59,1.73,z+.87)
     film(renderer,scene,leadCamera,5.45,8.84,6)
   }
   else if(show)film(renderer,scene,camera,9,15.9,6,panic?1:0)
   else if(close)film(renderer,scene,camera,5.75,8.85,5.8)
   else if(speaking)film(renderer,scene,camera,8.5,12.5,5.5,panic?1:0)
   else film(renderer,scene,camera,10.8,16.2,7.8,panic?1:0)
   renderer.shadowMap.autoUpdate=false
 }
 return {reset,interact,update}
}
