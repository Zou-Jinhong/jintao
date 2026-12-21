// Exercise every resume entry, including later combat with a trained route.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const p=await browser.newPage({viewport:{width:992,height:558}})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 p.on('console',m=>{if(m.type()==='error'){console.error(m.text());errors.push(m.text())}})
 p.setDefaultTimeout(12000)
 try{
   await p.goto(pathToFileURL(process.cwd()+'/金桃·凉州之战.html').href)
   await p.evaluate(()=>{
     const pages={}
     for(let at=0;at<15;at++){
       pages[at]={at,path:{trained:true,west:at>=3,east:at>=3,gift:at>=4,leave:false,scores:[5,5,5,5,5,5]}}
       if(at>=7)pages[at].battle={hp:4,shield:3,draft:at===7?[]:[2,1,0],wire:at<=8?0:7}
     }
     localStorage.setItem('jintao.story.9',JSON.stringify({pages,latest:0,log:[]}))
   })
   await p.reload()
   await p.click('#continue');await p.click('.resume');await p.waitForSelector('h3:text("30 环")')
   await p.click('#dialog button:text("入算房")')
   await p.click('#out');await p.click('#dialog button:text("收弓赴约")')
   await p.waitForSelector('#invite:visible');await p.keyboard.press('Escape')
   await p.click('#dialog button:text("返回标题")')
   await p.click('#continue')
   for(let i=1;i<15;i++){
     await p.locator('#entries button:not(.resume)').nth(i).click()
     if(i===1)await p.waitForSelector('#speaker:text("伊嗣")')
     else if(i<5)await p.waitForSelector('#objective:visible')
     else if(i===5)await p.waitForSelector('#answers button:text("抓住他的手")')
     else if(i===6)await p.waitForSelector('#speaker:text("莫潘")')
     else{
       await p.waitForSelector('#war[data-stage="'+(i-7)+'"][data-phase="read"]')
       if(i===13){
         await p.keyboard.press('e')
         await p.waitForSelector('#words:text("铜钉")')
         await p.keyboard.press('e')
         await p.waitForSelector('#warHint:text("直觉计算")')
         assert.equal(await p.locator('#lock').evaluate(el=>el.style.width),'9.6cqw')
         await p.screenshot({path:'.work/assist.jpg',quality:94})
       }
     }
     await p.keyboard.press('j')
     await p.waitForSelector('#journal:visible')
     if(i>=7){
       const row=await p.locator('#entries button:not(.resume)').nth(i).textContent()
       assert.match(row,/守备 4.*援护 3/)
     }
     if(i===14){
       const area=await p.locator('#volume').boundingBox()
       assert.ok(area.y+area.height<558)
       await p.locator('#entries button').last().scrollIntoViewIfNeeded()
       const target=await p.locator('#entries button').last().boundingBox()
       assert.ok(target.y+target.height<558)
       await p.screenshot({path:'.work/route.jpg',quality:94})
     }
   }
   assert.deepEqual(errors,[])
   console.log('Restored all 15 checkpoints. Confirmed training, six shots, crowd prompt, combat hp, shields and sight.')
 }catch(e){await p.screenshot({path:'.work/restore-error.jpg'});throw e}finally{await browser.close()}
})()
