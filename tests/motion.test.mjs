import test from 'node:test'
import assert from 'node:assert/strict'
import {binding,Gait} from '../src/motion.ts'
import {clear} from '../src/physics.ts'
test('中文输入法、大小写与物理键位',()=>{
 for(const key of ['Process','w','W','Unidentified'])assert.equal(binding('KeyW',key),'w')
})
test('慢帧连续移动、转向、斜向速度、撞墙停步',()=>{
 for(const fps of [8,30,60,144]){
   const pos={x:0,z:5.45},g=new Gait()
   for(let i=0;i<fps;i++)g.step(pos,0,-1,1/fps,clear)
   assert.ok(Math.abs(pos.z-.95)<1e-6)
   g.step(pos,-1,-1,.1,clear)
   assert.ok(Math.abs(g.distance-4.95)<1e-6)
   g.step(pos,1,0,.1,clear);assert.equal(g.face,2)
   for(let i=0;i<fps*2;i++)g.step(pos,0,-1,1/fps,clear)
   assert.ok(pos.z>=-4.55&&pos.z< -4.48)
   assert.equal(g.frame,0)
 }
})
