import {test} from 'node:test'
import assert from 'node:assert/strict'
import {allowed,lineUp,command,closeTurn} from '../src/tactics.ts'
import {valid,fresh} from '../src/story.ts'
const draft=[2,1,0]
test('Countering the vanguard delays contact, and an illegal order spends nothing',()=>{
 const b=lineUp(false,draft)
 assert.equal(b.lines[0][0].eta,3)
 assert.equal(b.lines[1][0].eta,4)
 const before=structuredClone(b)
 for(const [o,j] of [['volley',0],['pierce',1],['shot',2]])assert.equal(command(b,o,j),undefined)
 assert.deepEqual(b,before)
 command(b,'shot',0);closeTurn(b)
 assert.equal(b.wave,0)
 assert.equal(command(b,'pierce',0).routed,1)
 assert.equal(b.focus,0)
 closeTurn(b)
 assert.equal(b.wave,1)
 assert.equal(b.lines[1][0].eta,3)
})
test('Volley hits only each leading unit. Evacuation is limited to one per round.',()=>{
 const b=lineUp(true,draft,true)
 command(b,'shot',1)
 assert.equal(b.focus,3)
 command(b,'volley',0)
 assert.deepEqual(b.lines.map(q=>q[0]?.hp),[undefined,1,1])
 closeTurn(b)
 command(b,'aid',0)
 assert.equal(allowed(b,'aid',1),false)
 assert.equal(b.rescued,1)
})
test('A no-breach evacuation of all four at the rampart exists',()=>{
 const b=lineUp(false,draft)
 for(const idx of [1,3,2,2,0,7,6,2,0,4,0,2,2,6,0,7,0,7,4,7]){
   const act=idx===7?'aid':idx===6?'volley':idx>=3?'pierce':'shot'
   assert.ok(command(b,act,idx%3))
   assert.equal(closeTurn(b),0)
 }
 assert.ok(b.finished);assert.equal(b.rescued,4)
})
test('No softlocks with all deployments, including neglected lanes and early rescues',()=>{
 for(let i=0;i<72;i++){
   const d=i%2?[0,1,2]:[2,1,0];d.unshift(...d.splice(3-i%3))
   const b=lineUp(i%4>=2,d,i%8>=4)
   let j=i
   while(!b.finished&&j-i<80){
     const options=['shot','pierce','volley','aid'].flatMap(o=>[0,1,2].filter(l=>allowed(b,o,l)).map(l=>[o,l]))
     assert.ok(options.length)
     command(b,...options[(j*157+i)%options.length]);closeTurn(b);j++
     assert.ok(b.focus>=0&&b.focus<=3&&b.rescued<=4)
   }
   assert.equal(b.finished,true)
 }
})
test('Old saves load. Invalid observation routes and rescue totals are rejected.',()=>{
 const path=fresh()
 delete path.watch
 const p={at:13,path,battle:{hp:2,shield:0,draft,wire:7}}
 assert.ok(valid(p))
 path.watch=3;assert.equal(valid(p),false)
 path.watch=2;p.battle.rescued=9;assert.equal(valid(p),false)
 p.battle.rescued=8;assert.ok(valid(p))
})
