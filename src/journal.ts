import {book,chapters,memoryOnly,pin,summary,type Point} from './story'

export function journal(restore:(point:Point)=>void,close:()=>void){
 const root=document.getElementById('journal')!
 const list=document.getElementById('entries')!
 const tabs=Array.from(root.querySelectorAll<HTMLButtonElement>('[data-page]'))
 const add=(tag:string,label:string,parent:HTMLElement=list)=>{
   const node=document.createElement(tag);node.textContent=label;parent.append(node);return node
 }
 function display(index:number){
   list.replaceChildren()
   tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
   if(index===0){
     const latest=book.pages[book.latest]
     if(latest){
       const go=add('button','继续　·　'+(latest.invite!==undefined?'收弓赴约':chapters[latest.at]))
       go.className='resume';go.onclick=()=>restore(latest)
     }
     add('p',memoryOnly?'浏览器未允许保存，行记仅在本页保留。':'每节保留最近一次抵达时的选择。小院每箭存一次，赴约时每句存一次，其余从当节开头继续。')
     chapters.forEach((name,i)=>{
       const row=add('button','') as HTMLButtonElement
       const p=book.pages[i]
       row.disabled=!p
       add('b',String(i+1).padStart(2,'0')+'　'+(p?name:'未至'),row)
       add('span',p?summary(p):'· · ·',row)
       if(p)row.onclick=()=>restore(p)
     })
   }else if(index===1){
     if(!book.log.length)add('p','小院外，市城的鼓声还未响起。')
     for(const [who,line] of book.log.slice().reverse()){
       const row=add('div','')
       add('b',who,row);add('span',line,row)
     }
   }else if(index===3){
     const last=book.pages[book.latest]
     add('p',last?'可将「'+chapters[last.at]+'」的起点与选择夹入书签。重玩不会替换书签。':'开始游玩后，可以把章节进度留在这里。')
     for(const i of [0,1,2]){
       const p=book.pins[i]
       const row=add('div','')
       row.className='bookmark'
       add('b',['甲','乙','丙'][i]+'　'+(p?chapters[p.at]:'空白'),row)
       add('span',p?summary(p):'· · ·',row)
       if(p)add('button','读档',row).onclick=()=>restore(p)
       if(last){
         const save=add('button',p?'替换':'留存',row)
         save.onclick=()=>{
           if(p&&save.textContent!=='确认替换'){
             save.textContent='确认替换'
             save.onblur=()=>save.textContent='替换'
             return
           }
           pin(i);display(index)
         }
       }
     }
     if(memoryOnly)add('p','浏览器未允许保存，书签仅在本页保留。')
   }else{
     const p=book.pages[book.latest]?.path
     for(const [done,name,tip,effect] of [
       [p?.trained,'算房 · 六分轮','在小院进算房，将两组铜轮校到正上方。','直觉计算　拉弓更稳，望山瞄准范围增大。'],
       [p?.west,'西巷 · 粮车','从酒肆向北，在东西巷口向左走。','车夫运上空袋，装土护墙。多一次援护。'],
       [p?.east,'东巷 · 陶罐','沿粮车所在的小巷向东走到底。','认准警布。移动火炮每轮多出一秒。'],
       [p?.watch,'巡游 · 两种看法','看绣球可学会在人群中跟紧引路人，听鼓点可在守城时提前蓄力。',p?.watch===1?'循着绣球认步法。逃离人潮时气力流失减缓。':'从鼓点听出间隙。城头接应战初始蓄力加一。'],
       [p?.gift,'武具摊 · 匕首','赴狮舞前可以为伊嗣挑一件礼物。','若与伊嗣一同护送，额外增加一次援护。']
     ] as const){
       const row=add('div','');add('b',(done?'◆ ':'◇ ')+name,row)
       add('span',done?effect:tip,row)
     }
   }
   list.scrollTop=0
 }
 tabs.forEach((btn,i)=>btn.onclick=()=>display(i))
 document.getElementById('shutBook')!.onclick=close
 return ()=>{root.hidden=false;display(0);tabs[0].focus()}
}
