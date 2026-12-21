import {buildSync} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const result=buildSync({entryPoints:['tools/players.ts'],bundle:true,format:'iife',target:'es2022',minify:true,write:false})
const js=result.outputFiles[0].text.replaceAll('</script','<\\/script')
const layout=readFileSync('tools/players.html','utf8')
writeFileSync('金桃·人物动作鉴赏.html',layout.replace('<!--player-->',()=>'<script>'+js+'</script>'))
