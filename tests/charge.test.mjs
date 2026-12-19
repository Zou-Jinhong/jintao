import test from 'node:test'
import assert from 'node:assert/strict'
import {hoof,legAngles,stride} from '../src/charge.ts'
test('战马停步时四蹄站定，支撑期蹄位不在地上滑动',()=>{
  for(let leg=0;leg<4;leg++){
    for(let d=0;d<5;d+=.01){
      const still=hoof(d,leg,0)
      assert.equal(Math.abs(still.z)+still.lift,0)
      const a=hoof(d,leg,1),b=hoof(d+.001,leg,1)
      if(a.lift===0&&b.lift===0)assert.ok(Math.abs(a.z-b.z-.001)<1e-8)
      const h=1.131+.029*Math.cos(d/stride*4*Math.PI-1.11)
      const {hip,knee}=legAngles(h,a.z,a.lift,leg>1)
      const y=h-.56*Math.cos(hip)-.516*Math.cos(hip+knee)
      assert.ok(Number.isFinite(y)&&y>=.105)
      assert.ok(Math.abs(y-.106-a.lift)<.063)
    }
  }
})
