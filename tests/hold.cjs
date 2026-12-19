const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:960,height:540}})
 p.on('pageerror',e=>console.error(e))
 await p.goto(pathToFileURL(process.cwd()+'/dist/index.html').href)
 await p.click('#play')
 await p.waitForSelector('#hud')
 async function trace(key,code){
    await p.keyboard.press('r')
    await p.waitForTimeout(300)
    await p.evaluate(([key,code])=>window.dispatchEvent(new KeyboardEvent('keydown',{key,code,bubbles:true})),[key,code])
    for(let i=0;i<4;i++){
      await p.waitForTimeout(280)
      console.log(key,i,await p.locator('#hint').textContent(),await p.locator('#marker').getAttribute('style'))
    }
    await p.evaluate(([key,code])=>window.dispatchEvent(new KeyboardEvent('keyup',{key,code,bubbles:true})),[key,code])
 }
 await trace('w','KeyW')
 await trace('Process','KeyW')
 }finally{await b.close()}
})()
