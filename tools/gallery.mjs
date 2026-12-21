import {build} from 'vite'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const out=await build({configFile:false,publicDir:false,build:{write:false,emptyOutDir:false,lib:{entry:resolve('tools/studio.js'),name:'JintaoGallery',formats:['iife']}}})
const script=[out].flat()[0].output.find(item=>item.type==='chunk').code
const file=resolve('金桃·造型鉴赏.html')
const license=readFileSync('art/THREE-LICENSE.txt','utf8')
const html=readFileSync('tools/studio.html','utf8').replace('/*bundle*/',()=>script).replace('</body>',()=>'<template>'+license.replaceAll('<','&lt;')+'</template></body>')
writeFileSync(file,html)
mkdirSync('.work',{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('external request')})
 await page.goto(pathToFileURL(file).href)
 await page.waitForSelector('main button',{timeout:15000})
 const list=page.locator('main button')
 assert.equal(await list.count(),10)
 await page.click('#pause')
 for(let i=0;i<10;i++){
   await list.nth(i).click()
   assert.equal(await page.textContent('h1'),await list.nth(i).textContent())
   await page.waitForTimeout(160)
   if([0,5,6,7,9].includes(i))await page.screenshot({path:'.work/gallery'+i+'.jpg',quality:93})
 }
 await page.keyboard.press('ArrowRight');await page.click('#rotate');await page.click('#pause')
 await page.mouse.move(590,330);await page.mouse.down();await page.mouse.move(840,380,{steps:5});await page.mouse.up()
 await page.mouse.wheel(0,-120);await page.click('#reset')
 assert.deepEqual(errors,[])
 if(!process.argv.includes('--view-only')){
   const data=Buffer.from(await page.evaluate(()=>window.figureArchive()),'base64')
   assert.equal(data.subarray(0,4).toString(),'glTF')
   writeFileSync('.work/Figures-v8.glb',data)
   console.log('Collection bytes',data.length)
 }
 console.log('All ten model previews passed')
}finally{await browser.close()}
