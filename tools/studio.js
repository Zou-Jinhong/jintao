import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {displayDagger} from '../src/dagger'
import {lion} from '../src/lion'
import {automaton} from '../src/automaton'
import {mounted} from '../src/siege'
import {cart} from '../src/craft'
import {bake} from '../src/scenery'
const $=s=>document.querySelector(s)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.02,90)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
document.body.appendChild(renderer.domElement)
const controls=new OrbitControls(camera,renderer.domElement)
controls.enableDamping=true;controls.enablePan=false;controls.maxPolarAngle=Math.PI*.495
controls.autoRotateSpeed=1.1;controls.minDistance=2;controls.maxDistance=26
const key=new T.DirectionalLight(0xffe3c1,2.23)
key.position.set(-4,9,5);key.castShadow=true
Object.assign(key.shadow.camera,{left:-4.2,right:4.2,bottom:-4.2,top:4.2,near:.5,far:24})
key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.normalBias=.009
const rim=new T.DirectionalLight(0xffb277,2.79);rim.position.set(1,4,-6)
const fill=new T.DirectionalLight(0x9ac6ff,.83);fill.position.set(5,3,2)
scene.add(key,rim,fill,new T.HemisphereLight(0xffefd8,0xb9abcd,1.52))
const plinth=new T.Group();scene.add(plinth)
for(const [y,r,h,col] of [[-.136,2.93,.187,0x1c1b25],[-.047,2.901,.025,0xb68142],[-.018,2.86,.033,0x2b333c]]){
 const m=new T.Mesh(new T.CylinderGeometry(r,r,h,90),new T.MeshStandardMaterial({color:col,roughness:.75}))
 m.position.y=y;m.receiveShadow=true;plinth.add(m)
}
for(const r of [2.62,2.76]){
 const m=new T.Mesh(new T.RingGeometry(r,r+.012,96),new T.MeshBasicMaterial({color:0xb4814c}))
 m.rotation.x=-Math.PI/2;plinth.add(m)
}
const pieces=[]
function add(title,category,hue,text,group,height,yaw,pose=null){
 const b=document.createElement('button'),idx=pieces.length
 b.style.setProperty('--gem',hue)
 b.innerHTML='<i></i>'+title
 b.onclick=()=>choose(idx);$('main').appendChild(b)
 group.visible=false;group.name=title;scene.add(group)
 group.traverse(o=>{
   if(!o.isMesh)return
   if(o.material.transparent){o.visible=false;return}
   o.castShadow=true;o.receiveShadow=true
 })
 pieces.push({title,category,text,group,height,yaw,pose,b})
}
const hues=['#1fa996','#d1361e','#ffc44c','#eee5ce','#383444']
for(const index of [2,0,1,3,4]){
 const a=lion(index)
 add(['东方青狮','南方赤狮','中央黄狮','西方白狮','北方黑狮'][index],'市城 · 五方狮子舞',hues[index],
 ['碧色卷鬃压住金边，侧身可见层叠绸片。','高挑眉峰与赤鬃相衬。转到侧面，能看见随狮头摆动的青穗。','额镜、绒球和双层眉弓随鼓点起伏。转到背后，可以看见排汽口与尾部机关。','眉弓低缓，耳心嵌蓝。五狮中，白狮的颌下绒须最长。','黑鬃托起朱红眉线。狮头向下探时，金色流苏还在摆动。'][index],
 a.root,3.93,-.57,t=>a.dance(t*.61,false))
}
const boss=mounted(true)
add('金甲骑士','算城 · 五十步','#d68c33','鎏金面甲下只露出双眼。侧面能看清缰绳、马镫、肩甲和鞍毯的缀饰。',boss.g,5.05,-1.02,t=>boss.run(t*1.6,t,.82))
const unit=automaton()
add('战争傀儡','算城 · 陌刀','#1e908e','瓷甲分层包覆肩头与胸腹。背后的黄铜双筒与传动关节随挥刀动作俯仰。',unit.g,5.36,-.48,t=>unit.pose(t,Math.max(0,Math.min(1,(t%4-1)*.49))))
for(const k of [-1,1]){
 const m=new T.Group();cart(m,k);bake(m,false)
 m.children[0].geometry.translate(-k*9,0,-9.85)
 add(k===1?'石脂车':'粮车','市城 · 巷道',k===1?'#89455b':'#c5894d',k===1?'陶罐封口缠着红布，车身两侧设有护栏。':'扎口的粮袋装在木板车上。轮辐、车毂和横栏做成了独立的结构。',m,2.58,-.55)
}
add('青鞘匕首','市城 · 武具摊','#42bfad','看刀身的水波纹和鞘上的五颗青石。若在武具摊买下它，伊嗣腰间也会多出一柄配刀。',displayDagger(),2.58,-.17)
let index=0,paused=false,time=0
function frame(){
 const a=pieces[index]
 const d=Math.max(10.32,a.height*2.69)/Math.min(1,camera.aspect*.98)
 controls.maxDistance=d*2;controls.target.set(0,a.height*.425,0)
 camera.position.set(Math.sin(a.yaw)*d,d*.274+a.height*.4,Math.cos(a.yaw)*d)
 camera.clearViewOffset()
 if(innerWidth<721&&innerHeight>innerWidth)camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*.047,innerWidth,innerHeight)
 controls.update()
}
function choose(n){
 index=(n+pieces.length)%pieces.length
 pieces.forEach((v,i)=>{v.group.visible=i===index;v.b.setAttribute('aria-pressed',String(i===index))})
 const a=pieces[index]
 $('h1').textContent=a.title;$('#sub').textContent=a.category;$('section').textContent=a.text
 $('#pause').disabled=!a.pose;$('#pause').style.opacity=a.pose?1:.35
 time=.15;frame()
}
$('#pause').onclick=()=>{paused=!paused;$('#pause').textContent=paused?'继续动作':'暂停动作'}
$('#reset').onclick=frame
$('#rotate').onclick=()=>{controls.autoRotate=!controls.autoRotate;$('#rotate').textContent=controls.autoRotate?'停止旋转':'自动旋转'}
window.onkeydown=e=>{if(e.key==='ArrowRight')choose(index+1);if(e.key==='ArrowLeft')choose(index-1)}
window.onresize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);frame()}
window.onresize();choose(0)
let last=0
renderer.setAnimationLoop(now=>{
 if(!paused)time+=Math.min(.05,(now-last)*.001)
 last=now
 pieces[index].pose?.(time)
 controls.update();renderer.render(scene,camera)
})
// Export static snapshots for the Blender source collection. This does not alter the live rigs.
window.figureArchive=async()=>{
 const archive=new T.Scene()
 for(const [i,v] of pieces.entries()){
   v.pose?.(.15)
   const copy=v.group.clone();copy.visible=true
   copy.traverse(o=>{
     if(o.isSprite)o.visible=false
     if(o.isMesh&&o.visible){
       const mat=o.material
       o.material=new T.MeshStandardMaterial({color:mat.color,vertexColors:mat.vertexColors,roughness:.73})
     }
   })
   copy.position.set(i<5?(i-2)*3.6:i===9?0:(i-6.5)*4.26,0,i<5?0:i===9?10.4:6.25)
   archive.add(copy)
 }
 const bin=await new GLTFExporter().parseAsync(archive,{binary:true,onlyVisible:true})
 return await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(new Blob([bin]))})
}
