import {Companion} from '../src/companion.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
test('同伴站定后，短按方向键不会替他转身或踏步',()=>{
 const ai=new Companion(),npc={x:1.3,z:13}
 for(let i=0;i<100;i++)ai.follow(npc,{x:Math.sin(i)*.25,z:13},1/60)
 assert.equal(npc.x,1.3);assert.equal(ai.gait.frame,0)
})
test('玩家停下后同伴独自追上，之后停步',()=>{
 const ai=new Companion(),npc={x:0,z:14}
 ai.follow(npc,{x:0,z:8},1/60)
 assert.ok(ai.gait.moving&&ai.gait.face===3)
 for(let i=0;i<145;i++)ai.follow(npc,{x:0,z:8},1/60)
 assert.equal(ai.gait.frame,0);assert.ok(npc.z>8.9&&npc.z<9.4)
})
