import {costume} from './costume'
import type {Acting} from './loom'
import {shadowMap} from './light'
import * as T from 'three'
import type {Part as Role} from './loom'

// Crowd members share finished poses, never an animation clock. A pose is
// rasterized only if seen. Parade drummers have their own stick positions.
const poses=new Map<string,T.CanvasTexture>()
const tailors=new Map<string,ReturnType<typeof costume>>()
function outfit(role:Role,dye:string,row:number,frame:number){
 const id=role+dye,pose=id+'/'+row+'/'+frame
 let map=poses.get(pose)
 if(!map){
   if(!tailors.has(id))tailors.set(id,costume(role,dye))
   const painter=tailors.get(id)!
   const source=painter.map.image as HTMLCanvasElement
   painter.pose(row,frame,{t:1.74+frame*.085,closed:frame===9,action:'idle'})
   const canvas=document.createElement('canvas')
   canvas.width=source.width;canvas.height=source.height
   canvas.getContext('2d')!.drawImage(source,0,0)
   map=new T.CanvasTexture(canvas)
   map.colorSpace=T.SRGBColorSpace;map.magFilter=map.minFilter=T.NearestFilter;map.generateMipmaps=false
   poses.set(pose,map)
 }
 return map
}
export function actor(role:Role,dye='#995536',height=2.26){
 const hero=role==='woman'||role==='local'||role==='guard'||role==='drummer'?null:costume(role)
 const map=hero?.map??outfit(role,dye,0,0)
 const width=height
 const sprite=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.5,transparent:false,fog:false}))
 sprite.scale.set(width,height,1);sprite.center.set(.5,.035)
 const shade=new T.Mesh(new T.PlaneGeometry(height*.69,height*.38),
    new T.MeshBasicMaterial({map:shadowMap,color:0x211022,transparent:true,opacity:.73,depthWrite:false}))
 shade.rotation.x=-Math.PI/2;shade.position.y=.015
 const root=new T.Group();root.add(shade,sprite)
 // The projected silhouette reads the same pose as the visible character.
 const street=!['an','chen','weary','guard'].includes(role)
 const cast=street?new T.Mesh(new T.PlaneGeometry(1,1),
   new T.MeshBasicMaterial({color:0x392139,map,transparent:true,depthWrite:false,alphaTest:.025,opacity:.26})):null
 if(cast){
   const geo=cast.geometry
   geo.translate(0,.465,0)
   geo.applyMatrix4(new T.Matrix4().set(width,height*.61,0,0, 0,0,1,0, 0,-height*.36,0,0, 0,0,0,1))
   cast.position.y=.01;root.add(cast)
 }
 function carry(value:boolean){hero?.carry(value)}
 function pose(row:number,frame:number,cue?:Acting){
   if(hero)hero.pose(row,frame,cue)
   else{
     const image=outfit(role,dye,row,frame)
     sprite.material.map=image
     if(cast)cast.material.map=image
   }
   shade.material.opacity=.73*sprite.material.opacity
   if(cast)cast.material.opacity=.26*sprite.material.opacity
 }
 pose(0,0)
 return {root,sprite,pose,carry}
}
