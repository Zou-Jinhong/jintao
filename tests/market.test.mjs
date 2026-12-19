import test from 'node:test'
import assert from 'node:assert/strict'
import {Gait} from '../src/motion.ts'
import {Companion,streetClear} from '../src/companion.ts'
test('斜向使用对应的三分之四视角，贴墙时沿真实位移转向',()=>{
  const g=new Gait()
  for(const [x,z,row] of [[-1,1,4],[1,1,5],[-1,-1,6],[1,-1,7]]){
    g.step({x:0,z:0},x,z,.1,streetClear)
    assert.equal(g.face,row)
  }
  g.step({x:6.099,z:0},1,-1,.1,streetClear)
  assert.equal(g.face,3)
})
test('两侧集市绕车后可会合，伊嗣不会进入货车或商铺',()=>{
  for(const fps of [10,30,60])for(const side of [-1,1]){
    const dt=1/fps
    const hero={x:0,z:11.88},npc={x:0,z:12.97}
    const g=new Gait(),ai=new Companion()
    for(const [x,z] of [[12*side,11.88],[12*side,7.85],[4*side,7.85],[4*side,3.6]]){
      for(let i=0;i<fps*6;i++){
        const d=Math.hypot(hero.x-x,hero.z-z)
        if(d<.01)break
        g.step(hero,(x-hero.x)/d,(z-hero.z)/d,dt,streetClear,Math.min(d/dt,4.5))
        ai.follow(npc,hero,dt)
        assert.ok(streetClear(npc.x,npc.z))
      }
      assert.ok(Math.hypot(hero.x-x,hero.z-z)<.02)
    }
    for(let i=0;i<fps*4;i++)ai.follow(npc,hero,dt)
    assert.ok(Math.hypot(hero.x-npc.x,hero.z-npc.z)<2.14,JSON.stringify({fps,side,npc,hero}))
    assert.equal(ai.gait.frame,0)
  }
})
test('拒马和两车具有碰撞边界，主街中心全程可走',()=>{
  for(let z=-9;z<27;z+=.1)assert.ok(streetClear(0,z))
  for(const k of [-1,1]){
    assert.ok(!streetClear(k*4,23))
    assert.ok(!streetClear(k*9,9.85))
    assert.ok(streetClear(k*12,9.85))
    assert.ok(!streetClear(k*12,5))
  }
})
