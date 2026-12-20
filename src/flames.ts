import * as T from 'three'

// A ring stack per flame keeps its base planted while the hot tip drifts.
// Batch the translucent shells together. Their light is supplied by the siege scene.
export function fireline(scene:T.Scene){
 const count=29,rings=9,sides=7,vertices=count*rings*sides
 const points=new T.BufferAttribute(new Float32Array(vertices*3),3).setUsage(T.DynamicDrawUsage)
 const colors=new T.BufferAttribute(new Float32Array(vertices*4),4)
 const index:number[]=[]
 const gradient=[0xffe393,0xffd355,0xffaa29,0xff7815,0xff5811,0xff390b,0xf82c0f,0xed220a,0xfb4b0e]
 for(let i=0;i<count;i++)for(let j=0;j<rings;j++){
   const c=new T.Color(gradient[j])
   for(let s=0;s<sides;s++){
     const start=(i*rings+j)*sides,a=start+s,b=start+(s+1)%sides
     colors.setXYZW(a,c.r,c.g,c.b,(.86-.071*j)*(i%3===0?.77:1))
     if(j<rings-1)index.push(a,a+sides,b,b,a+sides,b+sides)
   }
 }
 const geo=new T.BufferGeometry()
 geo.setIndex(index);geo.setAttribute('position',points);geo.setAttribute('color',colors)
 const fire=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,
    depthWrite:false,fog:false,blending:T.AdditiveBlending}))
 fire.frustumCulled=false
 scene.add(fire)
 const {sin,cos,PI}=Math
 return (t:number,age:number,camp:boolean,quiet:boolean)=>{
   fire.visible=age>=0
   if(!fire.visible)return
   const heat=T.MathUtils.smoothstep(age,0,.56)*(quiet?.42:1)
   const width=camp?2.61:1.32
   fire.material.opacity=quiet?.39:.79
   for(let i=0;i<count;i++){
     const pulse=t*(5+i%4)+i*21.7
     const x=(camp?3.74:0)+width*(2*i/(count-1)-1)*heat
     const z=(camp?-13:.4)+cos(i*25.8)*(camp?1.68:1.06)
     const h=heat*(1.53+.54*sin(pulse)+.42*cos(pulse*.58)+.26*(i%4))*(camp?1.37:1)
     for(let j=0;j<rings;j++){
       const u=j/(rings-1),v=pulse-5*u
       const radius=heat*(camp?.46:.29)*(1-u**1.34)*(.79+.17*sin(v))
       const drift=(.31*u+.18*sin(v))*u
       for(let s=0;s<sides;s++){
         const a=2*PI*s/sides
         points.setXYZ((i*rings+j)*sides+s,x+drift+radius*cos(a),.018+u*h,z+.13*u*cos(v)+radius*sin(a))
       }
     }
   }
   points.needsUpdate=true
 }
}
