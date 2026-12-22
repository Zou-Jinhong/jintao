import {invitation} from './invitation'
import {garden} from './props'
import {skylight} from './light'
import {film} from './lens'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import ground from '../assets/sand.png'
import {actor} from './actors'
import {Gait} from './motion'
import {targetFaces} from './archeryArt'
import yardPart1 from '../assets/yard-v6.part1?url'
import yardPart2 from '../assets/yard-v6.part2?url'
import {clear,clamp,type Point} from './physics'
import {makeBow} from './bow'
const V=T.Vector3
export async function createYard(canvas:HTMLCanvasElement){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=true
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,16/9,.08,90)
 scene.add(camera)
 const animateBow=makeBow(camera)
 const tex=new T.TextureLoader()
 const [sand,model]=await Promise.all([tex.loadAsync(ground),
   Promise.all([yardPart1,yardPart2].map(async url=>{
     const response=await fetch(url)
     if(!response.ok)throw new Error(`Unable to load courtyard: ${response.status}`)
     return new Uint8Array(await response.arrayBuffer())
   })).then(parts=>{
     const combined=new Uint8Array(parts[0].length+parts[1].length)
     combined.set(parts[0]);combined.set(parts[1],parts[0].length)
     return new Response(new Blob([combined]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
   }).then(data=>new GLTFLoader().parseAsync(data,''))])
 scene.background=new T.Color('#ffdeb1')
 scene.fog=new T.FogExp2(0xffdfae,.012)
 model.scene.traverse(o=>{
   if(o instanceof T.Mesh){
     o.castShadow=true;o.receiveShadow=true
     o.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
   }
 })
 scene.add(model.scene);targetFaces(scene)
 sand.wrapS=sand.wrapT=T.RepeatWrapping;sand.repeat.set(9,9)
 const soil=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({map:sand}))
 soil.rotation.x=-Math.PI/2;soil.receiveShadow=true
 scene.add(soil)
 const breeze=garden(scene)
 const rays=skylight(scene,[[-3.6,3.9,3.41,8],[2,-1.7,4.9,10],[5,3.8,2.5,11]])
 const sun=new T.DirectionalLight(0xffe5bd,2.4)
 sun.castShadow=true;sun.position.set(-12,14,6)
 Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,far:46})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00025
 scene.add(sun,new T.HemisphereLight(0xd2dcff,0x85698d,1.32))
 const player=actor('archer'),hero=player.root
 player.sprite.material.depthFunc=T.AlwaysDepth
 player.sprite.material.transparent=true
 player.sprite.renderOrder=5
 scene.add(hero)
 const petals=new T.InstancedMesh(new T.CircleGeometry(.041,6),new T.MeshBasicMaterial({color:0xffac84,side:T.DoubleSide}),85)
 scene.add(petals)
 const tmp=new T.Object3D()
 const arrows:T.Group[]=[]
 const shaft=new T.CylinderGeometry(.014,.018,.84,6),point=new T.ConeGeometry(.03,.12,6),feather=new T.BoxGeometry(.008,.16,.084)
 const shaftMat=new T.MeshBasicMaterial({color:0x542728}),headMat=new T.MeshBasicMaterial({color:0x262730}),tailMat=new T.MeshBasicMaterial({color:0xffebbb})
 function shoot(){
   const g=new T.Group()
   const body=new T.Mesh(shaft,shaftMat),tip=new T.Mesh(point,headMat),tail=new T.Mesh(feather,tailMat)
   body.position.y=-.45;tip.position.y=-.03;tail.position.y=-.77
   g.add(body,tip,tail);scene.add(g);arrows.push(g)
 }
 const gait=new Gait()
 const pos=hero.position
 const family=new T.Group()
 family.visible=false;scene.add(family)
 const yi=actor('prince','#efba61',2.38),mother=actor('mother','#914245'),child=actor('child','#5c8394',1.38)
 family.add(yi.root,mother.root,child.root)
 yi.root.position.set(2.72,.075,3.5);yi.pose(1,0)
 mother.root.position.set(-1.44,.075,3.15);mother.pose(2,0)
 child.root.position.set(-.49,.075,3.6);child.pose(2,0)
 const steady=matchMedia('(prefers-reduced-motion: reduce)')
 function homecoming(gift=false,t=0,who='',age=0,leaving=false){
   breeze(t)
   yi.carry(gift)
   yi.pose(1,0,{t,age,talking:who==='伊嗣',action:who==='伊嗣'?'reach':'lower',grief:true})
   mother.pose(2,0,{t,age,talking:who==='翟嫂',action:'heart',grief:true})
   child.pose(2,0,{t,age,action:'reach',grief:true})
   if(!family.visible){
     reset();family.visible=true;rays.visible=false
     hero.visible=true;hero.position.set(.88,.075,3.66);player.pose(1,0)
     animateBow(0,false,0);petals.visible=false
     sun.color.set(0xff9251);sun.intensity=1.36
     scene.fog=new T.FogExp2(0x964943,.047)
     camera.position.set(.55,4.32,12.6);camera.lookAt(.55,.54,4.84)
   }
   const familyLine=who==='翟嫂'||leaving&&who==='莫潘'
   yi.root.visible=!familyLine
   child.root.position.x=familyLine&&leaving?-.13:-.49
   const appeal=who==='伊嗣'
   player.pose(appeal?2:1,0,{t,age,talking:who==='莫潘',action:familyLine?(leaving?'kneel':'lower'):'idle',grief:true})
   const push=steady.matches?0:T.MathUtils.smoothstep(age,0,3.1)
   const center=appeal?1.7:familyLine?-.58:.54
   const d=appeal?5.18:familyLine?5.61:7.97
   camera.position.set(center+(appeal?-.65:.37),familyLine?2.08:appeal?2.23:3.14,3.4+d-.32*push)
   camera.lookAt(center,familyLine?.88:appeal?.99:.68,3.51)
   film(renderer,scene,camera,d-1.08,d+1.2,4.1,1)
   renderer.shadowMap.autoUpdate=false
 }

 function reset(){
   family.visible=false;petals.visible=true;rays.visible=true;sun.color.set(0xffe5bd);sun.intensity=2.4
   scene.fog=new T.FogExp2(0xffdfae,.012)
   for(const arrow of arrows)scene.remove(arrow)
   arrows.length=0;pos.set(0,.052,5.45);gait.reset();renderer.shadowMap.needsUpdate=true
   camera.position.set(1.5,10.3,15.4);focus.set(0,.55,1.92)
 }
 function move(dx:number,dz:number,dt:number){
   gait.step(pos,dx,dz,dt,clear)
 }
 const focus=new V(),eye=new V(),temp=new V()
 const project=(x:number,y:number,z:number)=>{
   const v=temp.set(x,y,z).project(camera)
   return [(v.x+1)*50,(1-v.y)*50]
 }
 function invite(city:()=>void){
   const play=invitation(renderer,scene,camera,city)
   return {
     start(i=0){
       reset();hero.visible=false;animateBow(0,false,0)
       play.start(i)
     },
     advance:play.advance,
     render(dt:number,t:number){
       breeze(t);blossom(t)
       play.render(dt);renderer.shadowMap.autoUpdate=false
     },
     stop(){play.stop();hero.visible=true}
   }
 }
 function render(dt:number,time:number,target:number,zoom:boolean,drawing:boolean,held:number){
    breeze(time)
    animateBow(held,drawing,time)
    rays.visible=!zoom
    const w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.7,2048/canvas.clientWidth))
    if(w&&Math.abs(canvas.width-w)>1)renderer.setSize(w,Math.round(w*9/16),false)
    const t=1-Math.exp(-dt*(zoom?11:6))
    const x=pos.x,z=pos.z
    eye.set(clamp(x*.79,-6,6)+1.5,10.3,clamp(z*.69,-4,4)+11.65)
    temp.set(clamp(x*.79,-6,6),.55,clamp(z*.69,-4,4)-1.85)
    hero.visible=!zoom||(drawing&&held<.32)
    if(zoom&&(!drawing||held>.26)){eye.set(target,1.75,-.22);temp.set(target,1.58,-4.97)}
    camera.position.lerp(eye,t);focus.lerp(temp,t);camera.lookAt(focus)
    camera.updateMatrixWorld()
    if(hero.visible)player.pose(drawing?7:gait.face,drawing?0:gait.frame,{t:time,cycle:gait.cycle,age:held,action:drawing?'draw':'idle',amount:Math.min(1,held/.29)})
    blossom(time)
    film(renderer,scene,camera,zoom?0:12,zoom?6:18.9,zoom?6:7.8)
    renderer.shadowMap.autoUpdate=false
 }
 function blossom(time:number){
    for(let i=0;i<petals.count;i++){
      tmp.position.set((i*23.49+time*.71)%20-10,7-(time*.51+i*.67)%7,(i*37.24+time*.3)%15-8)
      tmp.scale.set(1.26,.68,1);tmp.rotation.set(i+time,2*i+time*1.8,time+i*.27)
      tmp.updateMatrix();petals.setMatrixAt(i,tmp.matrix)
    }
    petals.instanceMatrix.needsUpdate=true
 }
 function place(a:Point,b:Point){
   const arrow=arrows[arrows.length-1]
   arrow.position.copy(b)
   arrow.quaternion.setFromUnitVectors(new V(0,1,0),new V(b.x-a.x,b.y-a.y,b.z-a.z).normalize())
 }
 reset()
 function removeMiss(){const a=arrows.pop();if(a)scene.remove(a)}
 return {pos,move,render,reset,shoot,place,project,removeMiss,renderer,sand,homecoming,invite}
}
