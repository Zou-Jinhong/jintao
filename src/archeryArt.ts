import * as T from 'three'
// Shallow stitched linen discs laid just in front of the Blender target.
// Radii follow the five 17 cm bands used by the existing scoring code.
export function targetFaces(scene:T.Scene){
 const c=document.createElement('canvas');c.width=c.height=768
 const p=c.getContext('2d')!;p.translate(384,384)
 let seed=721
 function rand(){seed=(16807*seed)%2147483647;return seed/2147483647}
 const tau=Math.PI*2
 function ring(r:number,col:string,width:number){
   p.lineWidth=width;p.strokeStyle=col;p.beginPath();p.arc(0,0,r,0,tau);p.stroke()
 }
 ;['#f2ce8b','#1d3441','#326c70','#ae291f','#f9ac28'].forEach((col,i)=>{
    p.fillStyle=col;p.beginPath();p.arc(0,0,384-i*76.8,0,tau);p.fill()
 })
 for(let i=-384;i<384;i+=3){
   p.fillStyle=i%2?'#ffe2b017':'#4c2a2017';p.fillRect(i,-384,1,768);p.fillRect(-384,i,768,1)
 }
 for(let i=0;i<6000;i++){
   const r=384*Math.sqrt(rand())
   p.rotate(rand()*tau)
   p.fillStyle=i%2?'#ffe8bc27':'#2b172129'
   p.fillRect(r,-3,.5+rand()*1.3,rand()*12)
 }
 for(let i=1;i<6;i++){
    const r=i*76.8
    ring(r-2,'#27152190',3);ring(r-5,'#ffdd9c9c',1.65)
 }
 p.setLineDash([7,6]);ring(372,'#883e29',3);ring(318,'#b37239',2);p.setLineDash([])
 for(let i=0;i<24;i++){
    p.rotate(tau/24)
    p.strokeStyle='#aa6133';p.lineWidth=2;p.beginPath()
    p.moveTo(324,0);p.lineTo(344,9);p.lineTo(366,0);p.lineTo(344,-9);p.closePath();p.stroke()
    p.fillStyle='#7e3729';p.fillRect(341,-3,6,6)
 }
 ring(24,'#cc7821',2)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshLambertMaterial({map})
 const mesh=new T.CircleGeometry(.85,96)
 for(const x of [-3.5,0,3.5]){
    const disc=new T.Mesh(mesh,mat)
    disc.receiveShadow=true;disc.position.set(x,1.58,-4.969);scene.add(disc)
 }
}
