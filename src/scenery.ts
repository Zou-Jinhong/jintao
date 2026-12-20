import {lanternLight} from './light'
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
// The gold and brass in the moving set pieces catch a narrow travelling highlight.
// Vertex colour selects the fittings without splitting the baked mesh into more draws.
const brocade=paint.clone()
brocade.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eyeDir=normalize(vViewPosition);
   vec3 halfDir=normalize(eyeDir+normalize(vec3(-.68,.73,.2)));
   float glint=pow(max(dot(normal,halfDir),0.),32.);
   float edge=pow(1.-clamp(dot(normal,eyeDir),0.,1.),3.);
   float metal=smoothstep(.23,.6,vColor.r)*smoothstep(.08,.29,vColor.g-vColor.b);
   outgoingLight+=vec3(1.,.69,.23)*(metal*(.88*glint+.33*edge)+.095*edge*max(0.,normal.y+.3));
   #include <opaque_fragment>
 `)
}
export function bake(group:T.Group,cast=true,ornament=false){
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
 const mesh=new T.Mesh(mergeGeometries(shapes),ornament?brocade:paint)
 mesh.castShadow=cast;mesh.receiveShadow=true;group.add(mesh)
 for(const s of shapes)s.dispose()
}
const shafts=new Map<string,T.CylinderGeometry>()
export function shaft(g:T.Group,c:number,x:number,y:number,z:number,r:number,h:number,top=1,sides=10){
 const key=top+'/'+sides
 if(!shafts.has(key))shafts.set(key,new T.CylinderGeometry(top,1,1,sides))
 const m=part(g,c,x,y,z,r,h,r);m.geometry=shafts.get(key)!
 return m
}
export function cord(g:T.Group,c:number,a:number[],b:number[],r:number,top=1){
 const v=new T.Vector3(...a),w=new T.Vector3(...b),mid=v.clone().lerp(w,.5)
 const m=shaft(g,c,mid.x,mid.y,mid.z,r,v.distanceTo(w),top,6)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize())
 return m
}
const torus=new T.TorusGeometry(1,.085,5,20)
export function rim(g:T.Group,c:number,x:number,y:number,z:number,r:number){
 const m=part(g,c,x,y,z,r,r,r);m.geometry=torus;return m
}
export function lantern(g:T.Group,x:number,y:number,z:number){
 lanternLight(g,x,y,z)
 shaft(g,dark,x,y+.54,z,.018,.58)
 oval(g,0xea3416,x,y,z,.52,.651,.52)
 for(let i=0;i<8;i++){
   const a=Math.PI*i/4
   const u=Math.sin(a),v=Math.cos(a)
   for(const k of [-1,1])cord(g,0xb01113,[x+u*.257,y,z+v*.257],[x+u*.155,y+.256*k,z+v*.155],.014)
 }
 for(const k of [-1,1]){
   shaft(g,dark,x,y+k*.309,z,.119,.069)
   shaft(g,gold,x,y+k*.267,z,.171,.052)
 }
 oval(g,gold,x,y-.378,z,.103,.114,.1)
 shaft(g,0xdb2911,x,y-.505,z,.067,.221,.51,8)
}
const round=new T.SphereGeometry(.5,12,8)
export function oval(g:T.Group,c:number,x:number,y:number,z:number,w:number,h:number,d:number){
  const m=part(g,c,x,y,z,w,h,d)
  m.geometry=round
  return m
}
