const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')
;(async()=>{
 const js=buildSync({entryPoints:['src/costume.ts'],globalName:'painter',format:'iife',bundle:true,write:false}).outputFiles[0].text
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1344,height:1680}})
  await p.addScriptTag({content:js})
  const result=await p.evaluate(()=>{
    const roles=['festival','archer','prince','an','chen','weary','mother','child','mana','dancer','guard','woman','local','drummer','handler']
    document.body.style='background:#947563;margin:0'
    const canvas=document.createElement('canvas')
    canvas.width=1344;canvas.height=1680
    document.body.append(canvas)
    const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false
    let count=0
    const clipped=[]
    for(const [j,role] of roles.entries()){
      const target=painter.costume(role)
      for(let i=0;i<12;i++){
        const action=([role==='festival'?'give':role==='prince'?'take':role==='an'?'prayer':role==='archer'?'draw':'kneel','heart',role==='an'?'lie':'mourn',role==='an'?'shy':'look'])[i-8]
        const row=i<8?i:2
        target.pose(row,i===4?3:0,{t:2.1,action:role==='dancer'?'dance':role==='handler'?'guide':action})
        const loc=target.map.image
        ctx.drawImage(loc,i*112,j*112)
        const data=loc.getContext('2d').getImageData(0,0,112,112).data
        if(!data.some(x=>x))throw Error(role)
        if(data.slice(0,448).some(x=>x))clipped.push(role+' '+i)
        count++
      }
    }
    const stride=document.createElement('canvas')
    stride.width=112*8;stride.height=112*5
    const preview=stride.getContext('2d')
    let strides=0
    for(const [j,row] of [2,5,3,0,7].entries()){
      const player=painter.costume('archer')
      for(let i=0;i<8;i++){
        player.pose(row,1+i,{t:4+.06*i,run:j===4})
        const cell=player.map.image
        const data=cell.getContext('2d').getImageData(0,0,112,112).data
        if(data.slice(0,448).some(x=>x)||data.slice(-448).some(x=>x))clipped.push('stride '+row+' '+i)
        preview.drawImage(cell,i*112,j*112)
        strides++
      }
    }
    window.steps=stride
    return {count,clipped,strides}
  })
  await p.screenshot({path:'.work/cast.png'})
  await p.evaluate(()=>document.body.replaceChildren(window.steps))
  await p.screenshot({path:'.work/steps.png',clip:{x:0,y:0,width:896,height:560}})
  console.log(result)
  assert.equal(result.count,180)
  assert.equal(result.strides,40)
  assert.deepEqual(result.clipped,[])
 } finally{await b.close()}
})()
