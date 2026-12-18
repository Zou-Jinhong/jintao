import test from 'node:test'
import assert from 'node:assert/strict'
import {clear,atLine,power,rings,flight,lanes,plane} from '../src/physics.ts'
test('碰撞与射位',()=>{
 assert.ok(clear(0,5.45)&&atLine(0,5.45))
 for(const [x,z] of [[10,0],[0,-5],[-2.8,4],[7.4,1],[-8,-5],[5.4,-.4]])assert.ok(!clear(x,z))
 assert.ok(!atLine(0,1))
})
test('拉力分档与五环',()=>{
 assert.deepEqual([0,.6,1.2,10].map(power),[25,30,35,35])
 assert.deepEqual([0,.169,.171,.35,.52,.69,.851].map(rings),[5,5,4,3,2,1,0])
})
test('重力、双向横风与高速穿越靶面',()=>{
 const fire=(v,w,x=0)=>flight({x:0,y:1.46,z:5.45},x,2.14,v,w).at(-1)
 for(const x of lanes)for(const w of [-3,0,3])for(const v of [25,30,35]){
    const p=fire(v,w,x)
    assert.ok(Math.abs(p.z-plane)<1e-6)
    assert.ok(Math.abs(p.x-x)<.35)
    assert.ok(p.y<2.14)
 }
 assert.ok(fire(35,0).y>fire(25,0).y)
 assert.ok(fire(30,-3).x<-.1&&fire(30,3).x>.1)
 assert.equal(rings(Math.abs(fire(30,0).y-1.58)),5)
})

