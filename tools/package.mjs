import {readFileSync,writeFileSync} from 'node:fs'
const html=readFileSync('dist/index.html','utf8')
const notices=['art/OFL.txt','art/THREE-LICENSE.txt'].map(path=>readFileSync(path,'utf8')).join('\n\n')
const build=html.replace('</body>','<template id="licenses">'+notices.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')
writeFileSync('dist/index.html',build)
writeFileSync('金桃·凉州之战.html',build)

