import {type Stand,type Order,ranks,unit,allowed} from './tactics'
import './command.css'
export const skills:Order[]=['shot','pierce','volley','aid']
const labels=['点射','贯甲','齐射','接应']
const hints=['伤 1 · 蓄力 +1','伤 4 · 耗 2 力','三路伤 2 · 耗 3 力','救一人 · 每轮一次']
const keys=['Q','W','E','R']
export function commandPanel(select:(i:number)=>void,act:(o:Order)=>void){
 const root=document.getElementById('command')!
 const add=(tag:string,id:string)=>{
   const n=document.createElement(tag);n.id=id;root.append(n);return n
 }
 const bar=add('div','turnBar'),lanes=add('div','formations')
 const help=add('div','advice'),tray=add('div','skills')
 function button(parent:HTMLElement,key:string,fn:()=>void){
   const btn=document.createElement('button')
   btn.innerHTML='<kbd>'+key+'</kbd><b></b><small></small>'
   btn.onclick=fn;parent.append(btn)
   return btn
 }
 const fronts=ranks.map((_,i)=>button(lanes,String(i+1),()=>select(i)))
 const buttons=skills.map((o,i)=>{
   const b=button(tray,keys[i],()=>act(o))
   b.children[1].textContent=labels[i];b.children[2].textContent=hints[i]
   return b
 })
 function show(b:Stand,lane:number,hp:number,shield:number,wait:boolean){
   const wave=b.waves[b.wave+1]
   const next=wave?wave.map(n=>ranks[Math.floor(n/10)]+unit[n%10]).join('、'):'无援军'
   bar.textContent='第 '+(b.wave+1)+' 轮　 行动 '+b.actions+'/2　 蓄力 '+b.focus+'/3　 接应 '+b.rescued+'/4　 守备 '+hp+(shield?' + '+shield:'')
   help.textContent='先选一路，再下令　·　每轮两令，倒数归零失守备　　下轮　'+next
   fronts.forEach((btn,i)=>{
     const q=b.lines[i],f=q[0]
     btn.className=(i===lane?'selected ':'')+(f?.eta===1?'urgent':'')
     btn.setAttribute('aria-pressed',String(i===lane))
     btn.children[1].textContent=ranks[i]+'路　'+(f?unit[f.kind]+'  '+f.hp+' 血':'已清')
     btn.children[2].textContent=f?(f.eta===1?'本轮突入':f.eta+' 轮后突入')+(q.length>1?' · 后队 '+(q.length-1):f.delay?' · 受阻':''):'可转向别路'
     btn.disabled=wait
     btn.dataset.eta=String(f?.eta??0)
     btn.dataset.hp=String(f?.hp??0)
   })
   buttons.forEach((btn,i)=>btn.disabled=wait||!allowed(b,skills[i],lane))
   root.dataset.focus=String(b.focus)
   root.dataset.rescued=String(b.rescued)
   root.dataset.turn=String(b.wave)
 }
 return {root,show}
}
