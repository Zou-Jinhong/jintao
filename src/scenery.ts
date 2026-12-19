import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const dark=0x492432,wood=0x914127,red=0xc3321d,gold=0xffb744,tile=0x36343e,cream=0xffe5ae
const cube=new T.BoxGeometry(),sphere=new T.IcosahedronGeometry(.5,0)
const materials=new Map<number,T.MeshLambertMaterial>()
export function part(parent:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,round=false){
 if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
 const m:T.Mesh<T.BufferGeometry,T.MeshLambertMaterial>=new T.Mesh(round?sphere:cube,materials.get(c))
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);m.castShadow=m.receiveShadow=true
 return m
}
// Bake each rigid element into a vertex-coloured mesh to keep draw calls low.
const paint=new T.MeshLambertMaterial({vertexColors:true})
export function bake(group:T.Group,cast=true){
 const shapes:T.BufferGeometry[]=[]
 for(const o of [...group.children]){
   if(!(o instanceof T.Mesh))continue
   o.updateMatrix()
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   g.applyMatrix4(o.matrix);g.deleteAttribute('uv')
   const n=g.attributes.position.count,colors=new Float32Array(3*n)
   for(let i=0;i<n;i++)o.material.color.toArray(colors,i*3)
   g.setAttribute('color',new T.BufferAttribute(colors,3));shapes.push(g);group.remove(o)
 }
 const mesh=new T.Mesh(mergeGeometries(shapes),paint)
 mesh.castShadow=cast;mesh.receiveShadow=true;group.add(mesh)
 for(const s of shapes)s.dispose()
}
export function lantern(g:T.Group,x:number,y:number,z:number){
 part(g,dark,x,y+.53,z,.04,.56,.04)
 part(g,red,x,y,z,.55,.67,.55,true)
 for(const k of [-1,1])part(g,gold,x,y+k*.26,z,.32,.065,.32)
 part(g,0xec5223,x,y-.45,z,.08,.34,.08)
}

const round=new T.SphereGeometry(.5,12,8)
export function oval(g:T.Group,c:number,x:number,y:number,z:number,w:number,h:number,d:number){
  const m=part(g,c,x,y,z,w,h,d)
  m.geometry=round
  return m
}
