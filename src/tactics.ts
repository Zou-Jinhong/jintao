// A column holds its own queue. A reserve moves only after the vanguard leaves.
export const ranks=['左','中','右']
export const unit=['散兵','盾阵','重骑']
type Foe={kind:number,hp:number,eta:number,delay:boolean}
export type Order='shot'|'pierce'|'volley'|'aid'
export type Stand={
 wave:number,actions:number,focus:number,assisted:boolean,rescued:number,
 lines:Foe[][],waves:number[][],draft:number[],finished:boolean
}
// A digit encodes lane (tens) and enemy type (ones).
const rampart=[[2,11],[20],[1],[12,21],[0],[22],[11,2]]
const ruins=[[12,21],[2],[11,22],[1],[12],[0,21],[2],[22,11]]
function mobilize(b:Stand){
 for(const n of b.waves[b.wave]??[]){
   const lane=Math.floor(n/10),kind=n%10
   const delay=b.draft[lane]===kind
   b.lines[lane].push({kind,hp:kind+2,eta:(kind===1?3:2)+Number(delay),delay})
 }
}
export function lineUp(late:boolean,draft:number[],extra=false):Stand{
 const b={wave:0,actions:2,focus:extra?2:1,assisted:false,rescued:0,
   lines:[[],[],[]] as Foe[][],waves:late?ruins:rampart,draft,finished:false}
 mobilize(b)
 return b
}
export function allowed(b:Stand,order:Order,lane:number){
 if(b.finished||b.actions===0)return false
 if(order==='aid')return !b.assisted&&b.rescued<4
 if(order==='volley')return b.focus>=3
 if(!b.lines[lane]?.length)return false
 return order==='shot'||order==='pierce'&&b.focus>=2
}
export function command(b:Stand,order:Order,lane:number){
 if(!allowed(b,order,lane))return
 const damage={shot:1,pierce:4,volley:2,aid:0}[order]
 b.focus=Math.min(3,b.focus+({shot:1,pierce:-2,volley:-3,aid:0}[order]))
 b.actions--
 let routed=0
 if(order==='aid'){b.assisted=true;b.rescued++}
 else b.lines.forEach((line,j)=>{
   if(!line.length||order!=='volley'&&lane!==j)return
   const f=line[0]
   f.hp-=damage
   if(f.hp<=0){line.shift();routed++}
 })
 // A cleared street grants the spare action for evacuation, up to one per turn.
 if(!b.lines.some(q=>q.length)&&(b.assisted||b.rescued===4))b.actions=0
 return {damage,routed}
}
export function closeTurn(b:Stand){
 if(b.actions||b.finished)return 0
 let breaches=0
 for(const q of b.lines){
   if(q.length&&--q[0].eta<=0){q.shift();breaches++}
 }
 b.wave++
 mobilize(b)
 b.finished=b.wave>=b.waves.length&&!b.lines.some(q=>q.length)
 if(!b.finished){b.actions=2;b.assisted=false}
 return breaches
}
