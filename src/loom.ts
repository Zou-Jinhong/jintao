// Integer rasterizer for the moving costume pieces. Local X = 0 is the root.
// All poses share the same foot line, independent of the apparent head height.
export const size=112
export const rgba=(rgb:number)=>0xff000000|((rgb&255)<<16)|(rgb&0xff00)|(rgb>>16)
const palette=new Map<number,number>()
function dye(c:number){
 let v=palette.get(c)
 if(v===undefined){v=rgba(c);palette.set(c,v)}
 return v
}
const round=Math.round
export function loom(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d')!
 const frame=ctx.createImageData(size,size),pixels=new Uint32Array(frame.data.buffer)
 let sign=1
 function begin(flip:boolean){pixels.fill(0);sign=flip?-1:1}
 function strip(x:number,y:number,w:number,color:number){
   const start=sign>0?56+x:56-x-w
   const a=y*size+Math.max(0,start),b=y*size+Math.min(size,start+w)
   if(y<0||y>=size||a>=b)return
   pixels.fill(color,a,b)
 }
 function box(c:number,x:number,y:number,w=1,h=1){
   const col=dye(c),u=round(x),v=round(y),s=round(w)
   for(let i=0;i<h;i++)strip(u,v+i,s,col)
 }
 function oval(c:number,x:number,y:number,rx:number,ry:number){
   const col=dye(c)
   for(let i=-ry;i<=ry;i++){
     const r=round(rx*Math.sqrt(1-i*i/((ry+.4)**2)))
     strip(round(x)-r,round(y)+i,1+2*r,col)
   }
 }
 function stroke(c:number,w:number,...pairs:number[]){
   const col=dye(c),o=Math.floor(w/2)
   for(let i=2;i<pairs.length;i+=2){
     const x=pairs[i-2],y=pairs[i-1],a=pairs[i]-x,b=pairs[i+1]-y
     const n=Math.max(1,Math.ceil(Math.max(Math.abs(a),Math.abs(b))))
     for(let j=0;j<=n;j++){
       const u=round(x+a*j/n)-o,v=round(y+b*j/n)-o
       for(let r=0;r<w;r++)strip(u,v+r,w,col)
     }
   }
 }
 // The polygon fill uses half-open edges so adjacent facets meet without seams.
 function shape(c:number,...p:number[]){
   let top=size,bottom=0
   for(let i=1;i<p.length;i+=2){top=Math.min(top,p[i]);bottom=Math.max(bottom,p[i])}
   const col=dye(c),xs:number[]=[]
   for(let y=Math.max(0,Math.ceil(top));y<Math.min(size,bottom);y++){
     xs.length=0
     for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
       const a=p[i+1],b=p[j+1]
       if((a>y)===(b>y))continue
       const x=round(p[i]+(p[j]-p[i])*(y-a)/(b-a))
       let k=xs.length
       while(k>0&&xs[k-1]>x){xs[k]=xs[k-1];k--}
       xs[k]=x
     }
     for(let j=0;j<xs.length-1;j+=2)strip(xs[j],y,xs[j+1]-xs[j],col)
   }
 }
 function finish(){
   // A single cool shadow edge opposite the amber light.
   for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){
     const i=y*size+x,v=pixels[i]
     if(!v)continue
     if(!pixels[i-size]||!pixels[i-1]){
       const top=!pixels[i-size],r=v&255,g=v>>8&255,b=v>>16&255
       const a=top?.44:.24
       pixels[i]=0xff000000|(round(b+(114-b)*a)<<16)|(round(g+(168-g)*a)<<8)|round(r+(255-r)*a)
     }else if(!pixels[i+1])pixels[i]=(v&0xff000000)|((v&0xfcfcfc)>>>2)*3
   }
   ctx.putImageData(frame,0,0)
 }
 return {canvas,begin,box,oval,stroke,shape,finish}
}
export type Loom=ReturnType<typeof loom>
export const ink=0x21172b,black=0x141323,hair=0x392036,bark=0x6a3741,copper=0xb96338,gold=0xf4b74c,lemon=0xffe99d,
  ivory=0xfff2ca,jade=0x31ccb0,pearl=0xa6f7d7,rouge=0xae2132,red=0xf13e26,
  cheek=0xe48663,skin=0xffbc86,fair=0xffd6a1,blush=0xf27968
export type Part='archer'|'festival'|'prince'|'an'|'chen'|'weary'|'mana'|'mother'|'child'|'dancer'|'woman'|'local'|'guard'|'drummer'|'handler'
export type Action='idle'|'lower'|'give'|'take'|'heart'|'reach'|'point'|'draw'|'lift'|'brace'|'cover'|'kneel'|'sit'|'mourn'|'look'|'lie'|'prayer'|'shy'|'dance'|'tug'|'tease'|'laugh'|'adjust'|'unstring'|'lead'|'guide'
export type Mood='calm'|'smile'|'shocked'|'resolve'|'worry'|'grief'|'bashful'
export type Acting={mood?:Mood,t:number,cycle?:number,age?:number,talking?:boolean,action?:Action,run?:boolean,grief?:boolean,closed?:boolean,silent?:boolean,amount?:number}
export function flower(l:Loom,x:number,y:number,white=false){
 for(const [i,j] of [[0,-4],[4,-1],[-4,-1],[2,3],[-2,3]]){
   l.oval(white?0x84657b:0x811833,x+i,y+j,3,3)
   l.oval(white?0xe6bfc2:0xe83738,x+i,y+j-1,2,2)
   l.box(white?ivory:0xff8261,x+i-1,y+j-2,2,1)
 }
 l.oval(copper,x,y,3,2);l.oval(gold,x,y,2,2);l.box(ivory,x-1,y-1,2,2)
}
