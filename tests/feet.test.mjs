import test from 'node:test'
import assert from 'node:assert/strict'
import {footAt,strideLength} from '../src/motion.ts'

test('支撑脚的世界坐标固定，前摆时离地',()=>{
 for(const k of [-1,1]){
   const contacts=[]
   for(let i=30;i<=70;i++){
     const t=i/100+(k<0?.5:0)
     const foot=footAt(t,k)
     assert.ok(foot.lift<1e-9)
     contacts.push(t*strideLength+foot.offset)
   }
   assert.ok(Math.max(...contacts)-Math.min(...contacts)<1e-9)
   assert.ok(footAt(k===1?0:.5,k).lift>.9999)
 }
})
test('步态跨越周期时连续，两脚交替通过中线',()=>{
 for(let i=0;i<=1000;i++){
   const t=i/1000
   const a=footAt(t,1),b=footAt(t,-1),c=footAt(t+.0001,1)
   const opposite=footAt(t+.5,-1)
   assert.ok(Math.abs(a.offset-opposite.offset)<1e-8)
   assert.ok(Math.abs(a.lift-opposite.lift)<1e-8)
   assert.ok(a.offset*b.offset<1e-8)
   assert.ok(Math.abs(a.offset-c.offset)<.001)
   assert.ok(a.lift>=0&&a.lift<=1&&b.lift>=0&&b.lift<=1)
 }
})
