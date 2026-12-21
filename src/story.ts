export const chapters=['小院练弓','胡城外','酒肆听鼓','武具摊','五方狮子舞','狮变 · 人潮','胡城 · 去留','引狼入室','悬丝伏击','移动火炮','白刃绞杀','傀儡冲锋','火攻逆转','金甲骑士','血色晚霞']
export const wall=7
export type BattleSave={hp:number,shield:number,draft:number[],wire:number,rescued?:number}
export const fresh=()=>({watch:0,trained:false,west:false,east:false,gift:false,leave:true,scores:[] as number[]})
export type Point={at:number,path:ReturnType<typeof fresh>,battle?:BattleSave,invite?:number}
type Entry=[string,string]
type Book={latest:number,pages:Record<number,Point>,pins:Record<number,Point>,log:Entry[]}
const key='jintao.story.9'
const int=(x:number,max:number)=>Number.isInteger(x)&&x>=0&&x<=max
export function valid(p:Point){
 if(!p||!int(p.at,chapters.length-1)||!p.path)return false
 const {trained,west,east,gift,leave,scores}=p.path
 if(p.path.watch!==undefined&&!int(p.path.watch,2))return false
 if(![trained,west,east,gift,leave].every(x=>typeof x==='boolean')||
    !Array.isArray(scores)||scores.length>6||!scores.every(x=>int(x,5)))return false
 if(p.invite!==undefined&&(p.at!==0||scores.length!==6||!int(p.invite,15)))return false
 const b=p.battle
 if(p.at<wall)return !b
 return !!b&&(b.rescued===undefined||int(b.rescued,8))&&int(b.hp,6)&&b.hp>0&&int(b.shield,3)&&int(b.wire,7)&&
   Array.isArray(b.draft)&&b.draft.length===(p.at===wall?0:3)&&
   new Set(b.draft).size===b.draft.length&&b.draft.every(x=>int(x,2))
}
export let memoryOnly=false
export const book:Book={latest:-1,pages:{},pins:{},log:[]}
try{
 const raw=JSON.parse(localStorage.getItem(key)||'null')
 if(raw){
   for(const p of Object.values(raw.pages||{}) as Point[])if(valid(p))book.pages[p.at]=p
   for(let i=0;i<3;i++)if(valid(raw.pins?.[i]))book.pins[i]=raw.pins[i]
   if(int(raw.latest,chapters.length-1)&&book.pages[raw.latest])book.latest=raw.latest
   if(Array.isArray(raw.log))book.log=raw.log.slice(-180).filter((e:Entry)=>Array.isArray(e)&&e.length===2&&e.every(x=>typeof x==='string'&&x.length<=512))
 }
}catch{ /* A damaged save never blocks the title. */ }
function write(){
 try{localStorage.setItem(key,JSON.stringify(book));memoryOnly=false}catch{memoryOnly=true}
}
export const path=fresh()
export function loadPath(p?:Point){Object.assign(path,fresh(),p?structuredClone(p.path):{})}
export function checkpoint(at:number,battle?:BattleSave,invite?:number){
 const point=structuredClone({at,path,battle,invite})
 if(!valid(point))throw Error('Invalid chapter '+at)
 book.pages[at]=point;book.latest=at
 write()
}
export function pin(i:number){
 const p=book.pages[book.latest]
 if(!int(i,2)||!p)return
 book.pins[i]=structuredClone(p);write()
}
export function remember(speaker:string,words:string){
 const last=book.log.at(-1)
 if(last&&last[0]===speaker&&last[1]===words)return
 book.log.push([speaker,words])
 if(book.log.length>180)book.log.shift()
 write()
}
export function summary(p:Point){
 const f=p.path
 return [
 f.scores.length?'小院 '+f.scores.length+' 箭 '+f.scores.reduce((a,b)=>a+b,0)+' 环':'',
 p.invite!==undefined?'赴约 · '+(p.invite+1)+'/16':'',
 f.trained?'直觉计算':'',f.west?'粮车':'',f.east?'警布':'',f.watch===1?'绣球':f.watch===2?'鼓点':'',
 p.at>=4?(f.gift?'赠匕首':'收回匕首'):'',
 p.battle?.rescued?'接应 '+p.battle.rescued+' 人':'',
 p.battle?(f.leave?'独行':'护送')+' · 守备 '+p.battle.hp+' · 援护 '+p.battle.shield:''
 ].filter(Boolean).join('　')||'尚无同行记事'
}
