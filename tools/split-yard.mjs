import {readFileSync,writeFileSync} from 'node:fs'

const model=readFileSync('assets/yard-v6.gz')
const middle=Math.ceil(model.length/2)
writeFileSync('assets/yard-v6.part1',model.subarray(0,middle))
writeFileSync('assets/yard-v6.part2',model.subarray(middle))
