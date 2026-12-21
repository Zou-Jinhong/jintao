import test from 'node:test'
import assert from 'node:assert/strict'
import {plans,solution,turn,aligned} from '../src/mechanism.ts'
import {fresh,valid,book,loadPath,checkpoint,path,pin,remember,wall} from '../src/story.ts'

test('Both plates and all 216 arrangements have a valid hint path',()=>{
 assert.deepEqual(plans.map(solution),[[0,1],[0,0,1,2,2]])
 for(let n=0;n<216;n++){
   const d=[n%6,Math.floor(n/6)%6,Math.floor(n/36)]
   const steps=solution(d)
   assert.ok(steps.reduce(turn,d).every(aligned))
   if(steps.length)assert.equal(solution(turn(d,steps[0])).length,steps.length-1)
 }
})
test('Chapter restore keeps the route, training and original deployment',()=>{
 loadPath()
 path.trained=path.gift=path.west=path.east=true;path.leave=false
 path.scores=[5,0,3,2,4,3]
 checkpoint(3)
 const b={hp:5,shield:3,draft:[2,1,0],wire:5}
 checkpoint(wall+3,b)
 b.draft.pop()
 loadPath();checkpoint(0)
 assert.deepEqual(path,fresh())
 const saved=book.pages[wall+3]
 assert.deepEqual(saved.battle.draft,[2,1,0])
 loadPath(saved)
 assert.deepEqual(path,book.pages[3].path)
 path.scores.pop()
 assert.equal(saved.path.scores.length,6)
 assert.equal(book.latest,0)
})
test('Invalid data is rejected and review history is bounded',()=>{
 assert.equal(valid({at:wall,path:fresh()}),false)
 assert.equal(valid({at:0,path:{...fresh(),scores:[-1]}}),false)
 assert.equal(valid({at:8,path:fresh(),battle:{hp:0,shield:0,draft:[0,1,2],wire:0}}),false)
 assert.equal(valid({at:9,path:fresh(),battle:{hp:2,shield:0,draft:[2,2,0],wire:0}}),false)
 assert.equal(valid({at:15,path:fresh()}),false)
 for(let i=0;i<181;i++)remember('莫潘',String(i))
 remember('莫潘','180')
 assert.equal(book.log.length,180)
 assert.deepEqual(book.log[0],['莫潘','1'])
})
test('Bookmarks survive replacement of an automatic chapter save',()=>{
 loadPath();path.west=true;checkpoint(3)
 pin(0)
 loadPath();checkpoint(3)
 assert.equal(book.pages[3].path.west,false)
 assert.equal(book.pins[0].path.west,true)
 pin(1)
 assert.equal(book.pins[1].path.west,false)
 pin(0)
 assert.equal(book.pins[0].path.west,false)
})
test('The invitation needs six arrows and saves its exact cue in a bookmark',()=>{
 loadPath()
 assert.equal(valid({at:0,path,invite:1}),false)
 path.scores=[2,4,2,3,0,4]
 assert.equal(valid({at:0,path,invite:16}),false)
 assert.equal(valid({at:1,path,invite:7}),false)
 checkpoint(0,undefined,7)
 pin(2);checkpoint(0,undefined,8)
 assert.equal(book.pins[2].invite,7)
 assert.equal(book.pages[0].invite,8)
})
