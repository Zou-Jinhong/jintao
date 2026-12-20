import * as T from 'three'

function falloff(stops:number[][]){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d')!
  const gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [at,opacity] of stops)gradient.addColorStop(at,'rgba(255,255,255,'+opacity+')')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}
export const shadowMap=falloff([[0,1],[.29,.82],[.58,.39],[.85,.085],[1,0]])
const haze=falloff([[0,1],[.065,.84],[.16,.47],[.32,.16],[.58,.046],[1,0]])
const light=new T.SpriteMaterial({
  map:haze,color:0xff881f,blending:T.AdditiveBlending,transparent:true,
  depthWrite:false,fog:false,opacity:.82
})
export function lanternLight(g:T.Group,x:number,y:number,z:number){
  const s=new T.Sprite(light)
  s.scale.set(2.47,2.87,1)
  s.position.set(x,y,z+.275)
  s.renderOrder=1
  g.add(s)
}

// Strips of sun filtered through the upper branches and market awnings.
export function skylight(scene:T.Scene,at:number[][]){
  const map=document.createElement('canvas')
  map.width=256;map.height=128
  const ctx=map.getContext('2d')!
  const paint=ctx.createLinearGradient(0,0,256,0)
  const strengths=[0,.08,.35,.19,.14,.69,.78,.5,.25,.23,.5,.21,.07,.22,.07,.04,0]
  strengths.forEach((f,i)=>paint.addColorStop(i/16,'rgba(255,255,255,'+f+')'))
  ctx.fillStyle=paint;ctx.fillRect(0,0,256,128)
  const v=ctx.createLinearGradient(0,0,0,128)
  v.addColorStop(0,'transparent');v.addColorStop(.34,'white')
  v.addColorStop(.72,'#ffffffac');v.addColorStop(1,'transparent')
  ctx.globalCompositeOperation='destination-in';ctx.fillStyle=v;ctx.fillRect(0,0,256,128)
  const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(map),color:0xffcc76,
    depthWrite:false,transparent:true,blending:T.AdditiveBlending,opacity:.153,fog:false})
  const group=new T.Group()
  scene.add(group)
  const plane=new T.PlaneGeometry(1,1)
  for(const [x,z,w,h] of at){
    const beam=new T.Mesh(plane,mat)
    beam.position.set(x,h*.38,z)
    beam.scale.set(w,h,1)
    beam.rotation.set(-.29,0,.56)
    group.add(beam)
  }
  return group
}
