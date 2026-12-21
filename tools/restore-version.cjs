// Restore to a new worktree, without switching, cleaning or resetting the main one.
const fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const {createInterface}=require('node:readline/promises')
const {createHash}=require('node:crypto')
const root=path.resolve(__dirname,'..')
const catalog=path.join(root,'版本回档')
const versions=JSON.parse(fs.readFileSync(path.join(catalog,'versions.json'),'utf8').replace(/^\uFEFF/,''))
function findGit(){
  try{execFileSync('git',['--version'],{stdio:'ignore'});return 'git'}catch{}
  const dir=path.join(process.env.LOCALAPPDATA||'','GitHubDesktop')
  if(fs.existsSync(dir))for(const name of fs.readdirSync(dir).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}))){
    const exe=path.join(dir,name,'resources','app','git','cmd','git.exe')
    if(/^app-\d/.test(name)&&fs.existsSync(exe))return exe
  }
  throw Error('找不到 Git。请检查 GitHub Desktop 是否安装。')
}
async function main(){
 const exe=findGit()
 const git=(cwd,...args)=>execFileSync(exe,args,{cwd,encoding:'utf8',windowsHide:true}).trim()
 let value=process.argv[2]
 if(!value){
   console.log('金桃 · 从旧版继续开发\n将创建新目录和分支，当前项目保持原样。\n')
   for(const v of versions)console.log(String(v.n).padStart(2)+'   '+v.tag.padEnd(9)+v.title)
   const rl=createInterface({input:process.stdin,output:process.stdout})
   try{value=(await rl.question('\n输入左侧数字，直接回车退出  ')).trim()}finally{rl.close()}
 }
 if(!value)return
 const v=versions.find(r=>String(r.n)===value||r.tag===value)
 if(!v){throw Error('没有这个版本。原仓库没有 v0.4.0 记录。')}
 const tag='refs/tags/'+v.tag
 if(git(root,'rev-parse',tag+'^{commit}')!==v.commit)throw Error('版本标签与存档不符，已停止。')
 const folder=path.join(catalog,v.tag)
 for(const [name,hash] of Object.entries(v.files)){
   const data=fs.readFileSync(path.join(folder,name))
   if(createHash('sha256').update(data).digest('hex')!==hash)throw Error(name+' 校验失败。')
 }
 const stamp=new Date().toISOString().replace(/[^0-9]/g,'')
 const id=v.tag+'-'+stamp,dest=path.join(root,'回档副本',id)
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 if(fs.existsSync(dest))throw Error('目录已存在，请重试。')
 git(root,'worktree','add','-q','-b','restore/'+id,dest,tag)
 if(git(dest,'rev-parse','HEAD')!==v.commit)throw Error('目标版本不一致。')
 for(const name of Object.keys(v.files))fs.copyFileSync(path.join(folder,name),path.join(dest,name),fs.constants.COPYFILE_EXCL)
 console.log('已创建 '+v.tag+' 的开发副本。\n'+dest+'\n分支  restore/'+id+'\n可以直接打开里面的游戏，或把这个文件夹拖进 GitHub Desktop。')
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
