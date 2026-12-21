const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 const errors=[]
 try{
   const p=await b.newPage({viewport:{width:1200,height:760}})
   p.on('pageerror',e=>errors.push(e.message))
   p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())})
   await p.goto(pathToFileURL(process.cwd()+'/金桃·人物动作鉴赏.html').href)
   const cast=p.locator('#cast button')
   assert.equal(await cast.count(),15)
   await p.waitForTimeout(380)
   await p.screenshot({path:'.work/players.jpg',quality:95})
   const count=await p.evaluate(()=>{
     const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
     let n=0
     for(const b of document.querySelectorAll('#cast button')){
       b.click()
       for(const a of document.querySelectorAll('#moves button')){
         a.click()
         const pixels=ctx.getImageData(0,0,128,106)
         if(!pixels.data.some(v=>v>0))throw Error('Empty pose '+a.textContent)
         n++
       }
     }
     return n
   })
   await cast.nth(0).click()
   const variants=await p.evaluate(()=>{
     const images=new Set()
     for(const mood of [...document.querySelectorAll('#moods button')].slice(1)){
       mood.click()
       images.add(document.querySelector('canvas').toDataURL())
     }
     return images.size
   })
   assert.equal(variants,7)
   await p.click('#moods button:text("随动作")')
   await p.click('#moves button:text("行走")')
   await p.keyboard.press('Space')
   await p.keyboard.press('ArrowRight')
   const read=()=>p.locator('canvas').evaluate(e=>e.toDataURL())
   const first=await read();await p.waitForTimeout(180);assert.equal(await read(),first)
   await p.keyboard.press('.');assert.notEqual(await read(),first)
   assert.deepEqual(errors,[])
   console.log('Checked all 15 characters and',count,'actions, pause, direction, frame stepping')
 }finally{await b.close()}
})()
