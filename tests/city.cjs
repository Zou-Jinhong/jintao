const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const fs=require('node:fs')
fs.mkdirSync('.work',{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:process.argv[2]||'chrome',args:['--enable-unsafe-swiftshader']})
 const errors=[]
 const p=await b.newPage({viewport:{width:1040,height:585}})
 p.on('pageerror',e=>{console.error(e);errors.push(e)})
 p.setDefaultTimeout(11000)
 const shot=name=>p.screenshot({path:'.work/'+name+'.jpg',quality:91})
 const press=k=>p.keyboard.press(k)
 async function walk(keys,selector){
   for(const k of keys)await p.keyboard.down(k)
   try{await p.waitForSelector(selector)}
   finally{for(const k of keys)await p.keyboard.up(k)}
 }
 async function lines(n){
   for(let i=0;i<n;i++){
     await p.waitForSelector('#more:visible')
     await press('e')
   }
 }
 try{
  await p.goto(pathToFileURL(process.cwd()+'/金桃·凉州之战.html').href)
  await shot('cover2')
  await p.click('#chapter')
  await p.waitForSelector('#more')
  await p.waitForTimeout(800)
  await shot('pair')
  await lines(4)
  await walk('wd','#talk:visible')
  await press('e');await lines(7)
  await walk('a','#objective:not(:text("←"))')
  await walk('w','#talk:visible')
  await p.waitForTimeout(220);await shot('wine')
  await press('e');await lines(8)
  await walk('d','#objective:not(:text("→"))')
  await walk('w','#talk:visible')
  await press('e');await lines(3)
  await p.waitForTimeout(650);await shot('gift')
  const side=process.argv[2]==='msedge'
  await p.locator('#answers button').nth(side?1:0).click()
  await lines(side?1:3)
  await walk('a','#objective:not(:text("←"))')
  await walk('w','#talk:visible')
  await press('e');await p.waitForSelector('#caption:visible')
  await p.waitForTimeout(4100);await shot('dance')
  await lines(2);await p.waitForSelector('#more:visible')
  await lines(2);await p.click('#answers button')
  await p.keyboard.down('s');await p.waitForTimeout(1750);await shot('run')
  await p.waitForSelector('#script:visible',{timeout:26000})
  await p.keyboard.up('s')
  assert.equal(await p.textContent('#speaker'),'莫潘')
  await shot('gate')
  await lines(6)
  console.log(await p.textContent('#speech'))
  await lines(7)
  await p.waitForTimeout(450);await shot('choose')
  await p.locator('#answers button').nth(side?1:0).click()
  await lines(side?5:4)
  await p.waitForSelector('#warPage:visible')
  assert.match(await p.textContent('#words'),side?/最后一辆车/:/安铁牛/)
  if(side)await press('e')
  for(let i=0;i<5;i++)await press('e')
  await p.waitForSelector('#roads:visible')
  await shot(side?'branch':'mainline')
  await press('Escape')
  await p.locator('#dialog').getByText('返回标题',{exact:true}).click()
  await p.waitForSelector('#home:visible')
  assert.deepEqual(errors,[])
  console.log('Passed street, gift choice, lion dance, escape, gate',b.version())
 }catch(e){console.log(await p.textContent('#objective'),await p.textContent('#speech'));await shot('failed');throw e}
 finally{await b.close()}
})()

