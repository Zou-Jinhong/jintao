import './style.css'
import './journal.css'
import {wall,checkpoint,loadPath,path,remember,type Point as Save} from './story'
import {journal} from './journal'
import {workshop} from './workshop'
import {quality} from './lens'
import {war} from './war'
import './festival.css'
import {binding} from './motion'
import {festival} from './festival'
import {score} from './music'
import {createYard} from './yard'
import {note,sound} from './music'
import {atLine,clamp,flight,lanes,plane,power,rings,type Point} from './physics'

const el=(id:string)=>document.getElementById(id)!
const home=el('home'),hud=el('hud'),dialog=el('dialog'),canvas=el('world') as HTMLCanvasElement
const keys=new Set<string>()
let town:ReturnType<typeof festival>|undefined
let inTown=false,inWar=false
let battle:ReturnType<typeof war>|undefined
function defend(leave=true,gift=false,p?:Save){
 closePanel();inTown=false;inWar=playing=true;phase='walk'
 home.hidden=hud.hidden=el('city').hidden=el('pad').hidden=true
 el('pause').hidden=false
 battle??=war(yard.renderer,title)
 battle.start(leave,gift,p?.at,p?.battle)
}
function enterCity(at=1){
 stopInvite();closePanel()
 town??=festival(yard.renderer,yard.sand,defend,yard.homecoming)
 inTown=playing=true;phase='walk'
 home.hidden=hud.hidden=true;el('city').hidden=el('pause').hidden=false
 el('game').classList.remove('aiming')
 town.reset(at)
}
el('more').onclick=el('talk').onclick=()=>town?.interact()
el('script').onclick=e=>{if(!(e.target instanceof HTMLButtonElement))town?.interact()}
let yard:Awaited<ReturnType<typeof createYard>>
let playing=false,muted=false,ready=false,loading=false
let time=0,held=0,breath=4,wind=0,dx=0,dy=0,joyX=0,joyY=0
let phase:'walk'|'draw'|'fly'|'land'='walk',since=0,shot=0
let scores:number[]=[],track:Point[]=[],touchAim=false
let lastX=0,lastY=0,flashTime=0
const total=()=>scores.reduce((a,b)=>a+b,0)
const coarse=matchMedia('(pointer:coarse)').matches
function audioIcon(){
 el('sound').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(muted?'M16 10l5 5m0-5-5 5':'M16 9q3 3 0 6m3-9q6 6 0 12')+'"/></svg>'
 el('sound').setAttribute('aria-label',muted?'开启声音':'关闭声音')
}
audioIcon()
el('sound').onclick=()=>{muted=!muted;sound(!muted);audioIcon()}
document.addEventListener('pointerdown',()=>{if(!muted)sound(true)},{once:true})
el('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{popup('全屏显示','<p>当前浏览器未开放全屏权限。电脑端可按 F11 切换全屏。</p>',['返回',closePanel])}
}
for(let i=0;i<24;i++){
 const p=document.createElement('span')
 p.style.cssText='left:'+Math.random()*85+'%;animation-duration:'+(8+Math.random()*11)+'s;animation-delay:-'+Math.random()*18+'s'
 el('leaves').append(p)
}
let back=()=>{}
function closePanel(){dialog.hidden=true;keys.clear();(document.activeElement as HTMLElement)?.blur()}
type Action=[string,()=>void]
function popup(title:string,text:string,...buttons:Action[]){
 keys.clear();joyX=joyY=0
 dialog.hidden=false
 const panel=dialog.querySelector('article')!
 panel.innerHTML='<h3>'+title+'</h3>'+text+'<div class="actions"></div>'
 buttons.forEach(([name,fn],i)=>{
   const b=document.createElement('button');b.textContent=name;b.className=i?'':'primary';b.onclick=fn
   panel.lastElementChild!.append(b)
 })
 back=buttons[0][1]
}
function guide(){
 popup('操作指南','<dl><dt>W A S D　方向键</dt><dd>在小院行走</dd><dt>按住鼠标右键</dt><dd>在朱框内拉弓，移鼠瞄准</dd><dt>松开右键或点左键</dt><dd>撒放，金点为预计落点</dd><dt>Shift　最长 4 秒</dt><dd>屏息，减轻准星晃动</dd><dt>R　／　Esc</dt><dd>重新训练　／　暂停</dd></dl><p>空格拉弓，方向键微调。触屏按住「拉弓」拖动，松手撒放。J 打开行记。小院可入算房，用 1、2、3 转轮。市城中按 E 调查，点击对白或按空格继续。</p>',['返回',playing?pause:closePanel])
}
el('how').onclick=guide
el('about').onclick=()=>popup('关于作品','<p>改编自杨晚晴的小说《金桃》。</p><p>丰收庆典这天，莫潘还在阿了家的小院里练弓。距离、风向、拉力……算师要写满一卷算帛的事，她只需吐半口气。</p><p>本次试玩从小院练弓延伸至市城庆典、狮变、胡城去留和算城守卫战。<br>题字字体　马善政毛笔楷书（OFL）<br>封面　AI 生成插画　　音乐　「相见」变奏</p>',['返回',closePanel])
function title(){
 stopInvite();shut();el('book').hidden=true
 inWar=false;battle?.stop()
 inTown=false;score('yard');el('city').hidden=el('pad').hidden=true
 el('game').classList.remove('aiming')
 playing=false;closePanel();home.hidden=false;hud.hidden=true;el('pause').hidden=true
}
function displayOption():Action{
 return [quality.rich?'切换轻量画面':'切换精细画面',()=>{
   quality.toggle()
   pause()
 }]
}
function pause(){
 if(!playing)return
 if(inviting){
   popup('收弓赴约','<p>按空格、E、回车或点击对白继续。梳妆时可拨动银梅步摇的流苏。</p>',['继续游戏',closePanel],['再练一轮',()=>start()],displayOption(),['返回标题',title])
   return
 }
 if(inWar){
   battle?.cancel()
   popup('战斗暂停','<p>用 A、D 选路，空格行动。接应战中按 1、2、3 选路，Q 点射、W 贯甲、E 齐射、R 接应，也可点击下方指令。望山对决中，鼠标或方向键瞄准，按住再松开空格或左键，Shift 屏息。</p>',['继续战斗',closePanel],displayOption(),['返回标题',title])
   return
 }
 if(inTown){
   popup('暂停','<p>用 WASD 或方向键走动，靠近金色标记按 E。按空格、回车或点击对白继续。狮变后向下跑，跟紧伊嗣。</p>',['继续游戏',closePanel],displayOption(),['返回标题',title])
   return
 }
 if(phase==='draw'){phase='walk';held=0}
 popup('暂停','<p style="text-align:center">阿了家小院　·　已射 '+scores.length+' 箭　共 '+total()+' 环</p>',['继续游戏',closePanel],['操作指南',guide],displayOption(),['返回标题',title])
}
el('pause').onclick=pause
function start(saved:number[]=[]){
 stopInvite();path.scores=saved.slice();checkpoint(0)
 inTown=false;score('yard');el('city').hidden=true
 joyX=joyY=0
 yard.reset();shot=Math.min(saved.length,5);scores=saved.slice();phase='walk';since=held=0;breath=4
 el('flash').textContent='';hud.hidden=false;home.hidden=true;playing=true
 el('pause').hidden=false;closePanel();stats()
}
el('siege').onclick=()=>launch(wall)
el('chapter').onclick=()=>launch(1)
el('play').onclick=()=>launch(0)
async function launch(at:number,p?:Save){
 if(loading)return
 loading=true;el('play').textContent='入院中…'
 try{
   sound(!muted)
   if(!ready){yard=await createYard(canvas);ready=true}
   title();loadPath(p);el('book').hidden=false
   if(at>=wall)defend(path.leave,path.gift,p)
   else if(at>0)enterCity(at)
   else{
     start(path.scores)
     if(scores.length===6){phase='land';yard.render(.01,time,lanes[shot],true,false,0);if(p?.invite!==undefined)ending(p.invite);else results()}
   }
 }catch(e){
   console.error(e)
   popup('小院载入失败','<p>请用支持 WebGL 2 的新版 Chrome 或 Edge 打开，并确认浏览器已启用图形加速。</p>',['返回',title])
 }finally{el('play').textContent='开始游戏';loading=false}
}
const bookOpen=()=>!el('journal').hidden
const shopOpen=()=>!el('shop').hidden
function isolateJournal(active:boolean){
 for(const panel of document.querySelectorAll<HTMLElement>('#game > :not(#journal)'))panel.inert=active
}
function shut(){
 isolateJournal(false);el('journal').hidden=true;keys.clear()
 ;(document.activeElement as HTMLElement)?.blur()
}
const show=journal(p=>launch(p.at,p),shut)
function openBook(){
 if(loading||shopOpen()||!dialog.hidden)return
 if(bookOpen()){shut();return}
 keys.clear();joyX=joyY=0
 if(inWar)battle?.cancel()
 if(phase==='draw'){phase='walk';held=0}
 isolateJournal(true);show()
}
el('book').onclick=el('continue').onclick=openBook
let desk:ReturnType<typeof workshop>|undefined
function openShop(){
 if(inviting||inTown||inWar||!playing||phase!=='walk'&&scores.length!==6)return
 keys.clear();joyX=joyY=0;closePanel()
 hud.hidden=el('pad').hidden=el('pause').hidden=el('book').hidden=true
 el('shop').hidden=false
 desk??=workshop(yard.renderer,()=>{
   el('shop').hidden=true;hud.hidden=el('pause').hidden=el('book').hidden=false
   yard.render(.01,time,lanes[shot],scores.length===6,false,0)
   stats()
   if(scores.length===6)results()
   else if(path.trained)flash('直觉计算　·　瞄准更稳',2)
 })
 desk.start()
}
el('craft').onclick=openShop
function stats(){
 el('craft').textContent=path.trained?'直觉计算　·　再校弩':'入算房　·　校弩'
 el('arrows').textContent='第 '+Math.min(6,scores.length+1)+' / 6 箭'
 el('score').textContent=total()+' 环'
}
let showInvite:ReturnType<typeof yard.invite>|undefined
let inviting=false
function stopInvite(){
 if(inviting)showInvite!.stop()
 inviting=false
}
function ending(line=0){
 closePanel();hud.hidden=el('pad').hidden=true
 showInvite??=yard.invite(()=>enterCity())
 inviting=true;showInvite.start(line)
}
function results(){
 const s=total()
 let best=s
 try{best=Math.max(Number(localStorage.getItem('jintao.best'))||0,s);localStorage.setItem('jintao.best',String(best))}catch{}
 popup('六箭 · '+s+' 环','<strong>本机最佳　'+best+' 环　／　满分 30 环</strong><div class="record">'+scores.map(n=>'<span>'+(n?n+' 环':'脱靶')+'</span>').join('')+'</div><p>'+(s>=25?'“好！”翟嫂和欢儿在身后叫好。莫潘回头，微微一笑。':s>=15?'再熟悉些，或许我就不用一遍遍地算了。':'风推着箭走。下次要把弓抬高一点，往风来的方向再偏几分。')+'</p>',['收弓赴约',()=>ending()],['入算房',openShop],['再练一轮',()=>start()])
}
function flash(text:string,sec=1){el('flash').textContent=text;flashTime=time+sec}
const origin=()=>({x:yard.pos.x,y:1.46,z:yard.pos.z})
function calculate(){
 const stable=keys.has('Shift')&&breath>0
 const sway=(path.trained?.52:1)*(stable?.013:.085)+Math.min(.17,Math.max(0,held-4)*.045)
 const x=lanes[shot]+dx+Math.sin(time*3)*sway
 const y=1.58+dy+Math.cos(time*3.67)*sway
 // Sight set for a level 10 m shot at medium draw.
 const pathData=flight(origin(),x,y+.56,power(held),wind)
 return {x,y,path:pathData}
}
function begin(touch=false){
 if(inTown||!playing||!dialog.hidden||phase!=='walk')return
 if(!muted)sound(true)
 if(!atLine(yard.pos.x,yard.pos.z)){flash('请回到朱色射位');return}
 // Later targets require an actual correction, even in calm wind.
 dx=[0,.11,-.28,.32,-.36,.44][shot]
 dy=[0,-.09,.19,-.22,-.24,.27][shot]
 held=0;phase='draw';touchAim=touch
 note(190,.23,.055,0,350)
}
function loose(){
 if(!playing||!dialog.hidden||phase!=='draw')return
 track=calculate().path;yard.shoot();phase='fly';since=0
 yard.place(track[0],track[1]);note(470,.27,.14,0,55)
}
function land(){
 const p=track.at(-1)!,x=p.x-lanes[shot],y=p.y-1.58
 const n=rings(Math.hypot(x,y))
 if(Math.hypot(x,y)>.96)yard.removeMiss()
 scores.push(n);path.scores=scores.slice();checkpoint(0);phase='land';since=0
 note(n?125:77,.2,.2,0,40)
 if(n>=4){note(660,.52,.067,.08);note(n===5?990:880,.8,.09,.2)}
 const dir=Math.abs(x)>Math.abs(y)?x>0?'偏右':'偏左':y>0?'偏高':'偏低'
 flash(n===5?'正中靶心　五环':(n?n+' 环':'脱靶')+'　'+dir+' '+Math.round(100*Math.max(Math.abs(x),Math.abs(y)))+' 厘米',1.05)
 el('score').textContent=total()+' 环'
}
function restart(){
 if(phase==='draw')phase='walk'
 if(scores.length)popup('重新训练','<p>本轮成绩将清空，重新从第一箭开始。</p>',['继续本轮',closePanel],['重新训练',()=>start()])
 else start()
}
window.addEventListener('keydown',e=>{
 if(bookOpen()){
   if(e.key==='Escape'||e.code==='KeyJ'){e.preventDefault();if(!e.repeat)shut()}
   return
 }
 if(shopOpen()){
   if(['Escape','1','2','3','r','R'].includes(e.key)){
     e.preventDefault();if(!e.repeat)desk?.key(e.key)
   }
   return
 }
 if(e.code==='KeyJ'&&dialog.hidden&&!e.ctrlKey&&!e.metaKey){if(!e.repeat)openBook();return}
 if(e.key==='Escape'){if(!e.repeat){if(!dialog.hidden)back();else if(playing)pause()}return}
 if(!dialog.hidden)return
 if(!playing){if(e.key==='Enter'&&document.activeElement===document.body)el('play').click();return}
 const k=binding(e.code,e.key)
 if(inviting){
   if(['e',' ','Enter'].includes(k)){
     e.preventDefault()
     if(!e.repeat){
       if(k==='Enter'&&document.activeElement instanceof HTMLButtonElement)document.activeElement.click()
       else showInvite!.advance()
     }
   }
   return
 }
 if(['q','w','a','s','d','e','r',' ','Enter'].includes(k)||k.startsWith('Arrow'))e.preventDefault()
 keys.add(k)
 if(e.repeat)return
 if(inWar){battle?.key(k);return}
 if(inTown){
   if(['e',' ','Enter'].includes(k)){
     const options=el('answers').querySelectorAll('button')
     if(options.length&&!el('script').hidden){
       if(document.activeElement instanceof HTMLButtonElement&&el('answers').contains(document.activeElement))document.activeElement.click()
       else (options[0] as HTMLElement).focus()
     }else town?.interact()
   }
   return
 }
 if(k===' ')begin()
 if(k==='r')restart()
 if(k==='e'&&phase==='walk')interact()
})
window.addEventListener('keyup',e=>{
 const k=binding(e.code,e.key)
 keys.delete(k)
 if(bookOpen()||shopOpen())return
 if(inWar){if(dialog.hidden)battle?.release(k);return}
 if(!inTown&&k===' ')loose()
})
window.onblur=()=>{keys.clear();if(playing&&dialog.hidden&&!shopOpen()&&!bookOpen())pause()}
canvas.oncontextmenu=e=>e.preventDefault()
function down(e:PointerEvent){
 if(inviting||inTown||inWar||shopOpen()||bookOpen())return
 if(e.button!==0&&e.button!==2)return
 if(e.pointerType!=='mouse')e.preventDefault()
 if(phase==='draw'){if(e.button===0)loose();return}
 if(e.target===el('draw')&&near()&&phase==='walk'){interact();return}
 lastX=e.clientX;lastY=e.clientY
 begin(e.pointerType!=='mouse')
 if((phase as string)==='draw')(e.target as HTMLElement).setPointerCapture(e.pointerId)
}
// Pointer events report only the first button of a chord.
 window.addEventListener('mousedown',e=>{
   if(e.button===0&&(e.buttons&2)&&phase==='draw')loose()
 })
 canvas.onpointerdown=el('draw').onpointerdown=down
el('draw').oncontextmenu=e=>e.preventDefault()
window.addEventListener('pointermove',e=>{
 if(phase==='draw'&&e.pointerType==='mouse'&&e.buttons===3&&e.button===0){loose();return}
 if(phase!=='draw'||!dialog.hidden||!playing||isPad(e)){
   if(e.pointerType==='mouse'){lastX=e.clientX;lastY=e.clientY}
   return
 }
 const factor=(touchAim?4.3:5.4)/canvas.clientWidth
 dx=clamp(dx+(e.clientX-lastX)*factor,-1.6,1.6);dy=clamp(dy-(e.clientY-lastY)*factor,-1.1,1.15)
 lastX=e.clientX;lastY=e.clientY
})
window.addEventListener('pointerup',e=>{if(!isPad(e)&&(e.button===0||e.button===2)&&!keys.has(' '))loose()})
window.addEventListener('pointercancel',()=>{if(phase==='draw')phase='walk'})
const pad=el('pad')
function isPad(e:PointerEvent){return pad.contains(e.target as Node)}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick(e)}
function stick(e:PointerEvent){
 if(!pad.hasPointerCapture(e.pointerId))return
 const r=pad.getBoundingClientRect()
 joyX=clamp(2*(e.clientX-r.left)/r.width-1,-1,1);joyY=clamp(2*(e.clientY-r.top)/r.height-1,-1,1)
 ;(pad.firstElementChild as HTMLElement).style.transform='translate('+joyX*70+'%,'+joyY*70+'%)'
}
pad.onpointermove=stick
pad.onlostpointercapture=()=>{joyX=joyY=0;(pad.firstElementChild as HTMLElement).style.transform=''}
function near(){
 const {x,z}=yard.pos
 if(atLine(x,z))return
 if(Math.hypot(x+2.8,z-4)<1.94)return ['箭架','陈持弓赠我的长弰弓，起初连开满都难。如今箭搭上弦，指尖便知道要用几分力。']
 if(Math.hypot(x-5.4,z+.4)<1.93)return ['树下','倘若直觉也是计算，藏在我脑海里的那一道道算式，又是谁写下的呢？']
 if(Math.hypot(x+8.6,z+1.1)<2.58)return ['屋门','“桃儿，别忘了，今天市城有庆典！”\n屋里传来翟嫂的声音。']
}
function interact(){const a=near();if(a)popup(a[0],'<p>'+a[1]+'</p>',['继续',closePanel])}
function locate(id:string,p:number[]){
 const s=el(id).style;s.left=p[0]+'%';s.top=p[1]+'%'
}
const axis=(positive:string,negative:string)=>Number(keys.has(positive))-Number(keys.has(negative))
function update(dt:number){
 time+=dt;since+=dt
 if(inviting){showInvite!.render(dt,time);return}
 if(time>=flashTime)el('flash').textContent=''
 if(phase==='walk'||phase==='draw')wind=shot===0?0:2.98*Math.sin(time*.68+shot*1.47)
 const ax=axis('ArrowRight','ArrowLeft')+axis('d','a')+joyX
 const az=axis('ArrowDown','ArrowUp')+axis('s','w')+joyY
 if(inWar){battle!.update(dt,ax,az,keys.has('Shift'));return}
 if(inTown){town!.update(dt,ax,az);return}
 if(phase==='walk')yard.move(ax,az,dt)
 if(phase==='draw'){
   dx=clamp(dx+ax*dt*.72,-1.6,1.6);dy=clamp(dy-az*dt*.72,-1.1,1.15)
   held+=dt
   if(keys.has('Shift'))breath=Math.max(0,breath-dt)
 }else breath=Math.min(4,breath+dt*1.6)
 if(phase==='fly'){
    const i=Math.min(track.length-1,Math.floor(since*240)+1)
    yard.place(track[i-1],track[i])
    if(i===track.length-1)land()
 }else if(phase==='land'&&since>1.15){
    if(scores.length===6){results();return}
    shot++;stats();phase='walk'
 }
 const {x,z}=yard.pos,here=atLine(x,z),active=phase==='draw',walk=phase==='walk'
 const focus=lanes[shot]
 yard.render(dt,time,focus,!walk,active,held)
 const a=near()
 el('game').classList.toggle('aiming',active)
 el('sight').hidden=!active||held<.34;el('marker').hidden=!walk
 el('craft').hidden=!walk
 el('draw').hidden=!walk&&!active
 el('draw').textContent=walk&&a?'查看':active?'松手':'拉弓'
 el('pad').hidden=!walk
 el('wind').textContent= (Math.abs(wind)<.05?'静风':wind>0?'风向 →':'风向 ←')+'　'+Math.abs(wind).toFixed(1)+' m/s'
 if(walk){
   const pt=here?yard.project(focus,2.45,plane):yard.project(0,.25,5.45)
   locate('marker',[clamp(pt[0],5,95),clamp(pt[1],13,86)])
   el('hint').textContent=here?(coarse?'按住拉弓，拖动瞄准后松手':'WASD 行走　·　按住鼠标右键或空格拉弓'):a?'E 查看'+a[0]+'　·　返回朱框练箭':'返回朱色射位　·　'+(x>1.3?'向左 ':x< -1.3?'向右 ':'')+(z<4.84?'向下 ↓':z>6.06?'向上 ↑':'')
 }else if(active){
   const {x,y,path}=calculate(),p=path.at(-1)!
   locate('reticle',yard.project(x,y,plane));locate('dot',yard.project(p.x,p.y,p.z))
   const bars=el('meters').querySelectorAll('label')
   bars[0].querySelector('em')!.style.setProperty('--amt',Math.min(100,held/1.2*100)+'%')
   bars[0].querySelector('span')!.textContent=power(held)+' m/s'
   bars[1].querySelector('em')!.style.setProperty('--amt',breath*25+'%')
   bars[1].querySelector('span')!.textContent=breath.toFixed(1)+' s'
   el('hint').textContent=touchAim?'拖动让金点对准靶心，松手撒放':'金点为预计落点　·　Shift 屏息　·　松开撒放'
 }else el('hint').textContent=phase==='fly'?'撒放':'第 '+(shot+1)+' 箭　·　共六箭'
}
let last=performance.now()
function frame(now:number){
 const dt=Math.min(.15,(now-last)/1000);last=now
 if(playing&&dialog.hidden&&!bookOpen()){
   if(shopOpen())desk!.render(dt)
   else update(dt)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
