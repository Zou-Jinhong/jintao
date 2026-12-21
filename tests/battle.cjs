const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const fs=require('node:fs')
fs.mkdirSync('.work',{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:process.argv[2]||'chrome',args:['--enable-unsafe-swiftshader']})
 const p=await b.newPage({viewport:{width:1088,height:612}})
 const errors=[]
 p.on('console',m=>{if(m.type()==='error'){console.error(m.text());errors.push(m.text())}})
 p.on('pageerror',e=>{errors.push(e.message);console.error(e)})
 const snap=n=>p.screenshot({path:'.work/'+n+'.jpg',quality:92})
 const key=k=>p.keyboard.press(k)
 const seen=new Set()
 try{
  await p.goto(pathToFileURL(process.cwd()+'/金桃·凉州之战.html').href)
  await p.click('#siege'); await p.waitForSelector('#warPage')
  await key('Escape');await p.waitForSelector('#dialog:visible');await key('Escape')
  const start=Date.now()
  let missed=false,verifyRetry=process.argv.includes('--retry')
  while(Date.now()-start<145000){
   const {s,f,r,c,head,buttons}=await p.evaluate(()=>{
     const get=id=>document.getElementById(id)
     return {s:+get('war').dataset.stage,f:get('war').dataset.phase,r:parseFloat(get('sweep').style.left),c:get('warHint').textContent,head:get('who').textContent,buttons:[...get('roads').children].map(b=>b.className)}
   })
   if(!seen.has(s+f)){
     seen.add(s+f);console.log(s,f,head,c)
     if(s===2&&f==='fight')assert.match(await p.textContent('#warStatus'),/守备 6/,'全数断索后不应扣减满守备')
     if(f==='fight'||s===0||s===7||s===4)await snap('stage'+s+f)
   }
   if(f==='cut'&&!seen.has('rescue')){
     seen.add('rescue');await p.waitForTimeout(715);await snap('rescue')
   }
   if(f==='fight'&&s===2&&r>78&&r<93&&!seen.has('cannon')){
     seen.add('cannon');await snap('cannon')
   }
   if(f==='read'&&head==='侧翼'){await p.waitForTimeout(1230);await snap('fire')}
   if(f==='read'&&head==='远处的呼喊'){await p.waitForTimeout(960);await snap('standard')}
   if(f==='end'){await p.click('#backHome');break}
   if(f==='lost'){
     if(!verifyRetry)throw Error('lost unexpectedly')
     verifyRetry=false;await key('e');continue
   }
   if(f==='read'){
     if(s===1&&head==='安铁牛'&&!seen.has('prayer')){seen.add('prayer');await p.waitForTimeout(820);await snap('prayer')}
     if(s===4&&seen.has('4cut')&&!seen.has('blue')){seen.add('blue');await p.waitForTimeout(500);await snap('blue')}
     if(s===4&&head==='莫潘 · 心声'&&seen.has('farewell-line')){await p.waitForTimeout(740);await snap('closed');seen.delete('farewell-line')}
     if(s===4&&head==='安铁牛'&&seen.has('4cut'))seen.add('farewell-line')
     if(s===7&&head==='凉州'){await p.waitForTimeout(810);await snap('silent')}
     if(s===4&&head==='安铁牛')await snap(seen.has('4cut')?'farewell':'beforefall')
     if(head==='陈持弓'){await p.waitForTimeout(2200);await snap('chen')};await key('e')}
   if(f==='deploy')await key(c.includes('左路')?'3':c.includes('中路')?'2':'1')
   if(f==='fight'){
    const j=buttons.findIndex(x=>x.includes('danger')||x.includes('ready'))
    if(s===1&&r>42&&r<69)await key('Space')
    if(s===2&&j!==-1&&buttons[j].includes('chosen'))await key(String((j+1)%3+1))
    if(s>=3&&s<=5&&j!==-1&&!verifyRetry){
      await key(String(j+1))
      if(s===4&&!seen.has('slash')){
        seen.add('slash');await p.waitForTimeout(410);await snap('slash')
      }
    }
    if(s===6&&(!c.includes('等骑士'))){
      if(!missed){await p.mouse.click(130,205);missed=true}
      const r=await p.locator('#lock').boundingBox()
      if(r)await p.mouse.click(r.x+r.width/2,r.y+r.height/2)
    }
   }
   await p.waitForTimeout(100)
  }
  assert.ok(seen.has('7end'))
  assert.ok(seen.has('rescue'))
  if(process.argv.includes('--retry'))assert.ok(seen.has('3lost'))
  for(let i=1;i<7;i++)assert.ok(seen.has(i+'fight'))
  await p.waitForSelector('#home:visible')
  assert.deepEqual(errors,[])
  console.log('Battle passed',b.version())
 }catch(e){await snap('war-error');throw e}
 finally{await b.close()}
})()
