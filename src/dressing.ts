import * as T from 'three'
import {bake,cord,oval,part,rim,shaft} from './scenery'
import {costume} from './costume'
import {film} from './lens'
import {note} from './music'

const {sin,cos,PI,exp}=Math
const silver=0xcbd9ec,shade=0x655774,white=0xfff8eb,amber=0xe79d48,jade=0x15837d,wood=0x57232a
// A cluster of chased silver flowers. Each petal cups a second, lighter face.
function plum(g:T.Group,x:number,y:number,z:number,r:number){
 for(let j=0;j<5;j++){
   const a=j*2*PI/5+.16,u=sin(a),v=cos(a)
   const petal=(color:number,k:number,w:number,h:number,d:number,depth:number)=>{
     const m=oval(g,color,x+u*k*r,y+v*k*r,z+depth*r,w*r,h*r,d*r)
     m.rotation.z=-a;m.rotateX(.27)
   }
   petal(shade,.54,.78,.99,.29,0)
   petal(silver,.57,.72,.92,.27,.076)
   petal(white,.71,.52,.58,.17,.168)
   for(let i=-1;i<2;i++){
     const p=x+r*(u*.45+i*.085*v),q=y+r*(v*.45-i*.085*u)
     cord(g,amber,[x,y,z+.15*r],[p,q,z+.33*r],.012*r)
     oval(g,amber,p,q,z+.33*r,r*.086,r*.086,r*.09)
   }
 }
 oval(g,0x9a5226,x,y,z+.22*r,r*.52,r*.52,r*.29)
 oval(g,amber,x,y,z+.29*r,r*.46,r*.46,r*.29)
 oval(g,0xb63332,x,y,z+.38*r,r*.29,r*.29,r*.22)
 oval(g,white,x-r*.044,y+r*.064,z+.48*r,r*.085,r*.085,r*.035)
}
function pendant(i:number){
 const g=new T.Group(),n=6-Math.abs(i)*2
 for(let j=0;j<n;j++){
   const y=-.112*j
   rim(g,silver,0,y-.05,0,.07).scale.x=.038
   oval(g,j%2?amber:white,0,y-.114,0,.044,.052,.043)
 }
 const h=-.112*n
 rim(g,amber,0,h-.064,0,.08)
 oval(g,jade,0,h-.065,0,.12,.132,.105)
 oval(g,0x9ef8df,-.02,h-.046,.05,.04,.05,.02)
 shaft(g,silver,0,h-.16,0,.033,.077)
 oval(g,white,0,h-.257,0,.107,.192,.112)
 oval(g,amber,0,h-.357,0,.043,.045,.042)
 bake(g,false,true)
 g.position.set(.34*i,-.095-.15*(1-Math.abs(i)),.13)
 return g
}
export function dressing(renderer:T.WebGLRenderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,16/9,.05,30)
 const room=new T.Group(),pin=new T.Group(),mount=new T.Group()
 scene.background=new T.Color(0xffcea3)
 scene.add(room,pin,mount,new T.HemisphereLight(0xffebce,0x8b6480,1.85))
 const sun=new T.DirectionalLight(0xffe0af,2.2)
 sun.position.set(-4,5,4);scene.add(sun)
 const glint=new T.PointLight(0xbdeeff,1.2,2.6);scene.add(glint)
 // Rear lattice, red silk drapes, cinnabar lacquer and brass mirror stand.
 for(let i=-12;i<=12;i++){
   part(room,wood,i*.46,2,-3,.046,6,.12)
   for(let j=0;j<7;j++)part(room,0x964429,i*.46,j*.65,-3,.46,.027,.11)
 }
 for(const side of [-1,1])for(let i=0;i<13;i++){
   const m=part(room,[0x711830,0xae3841,0x8f2936][i%3],side*(2.18+.15*i),2,-1.9+.13*sin(i*2),.25,6,.27)
   m.rotation.z=side*.21
 }
 part(room,0x75282a,0,-.14,0,12,.28,6)
 for(let i=0;i<50;i++)part(room,i%3?0x60252d:0x8a3831,0,.003,2.7-i*.11,12,.006,.014)
 for(const s of [-1,1]){
   part(room,amber,0,.008,s*1.34,12,.01,.028)
   cord(room,wood,[1.05+s*.29,0,-.8],[1.05+s*.83,1.4,-.9],.08)
   shaft(room,wood,1.05+s*.96,.54,-.88,.057,1.08)
   oval(room,amber,1.05+s*.96,1.08,-.88,.164,.2,.164)
 }
 for(let i=0;i<4;i++)shaft(room,i%2?0xb37737:wood,1.05,.04+.075*i,-.89,1.09-.128*i,.09,1,40).scale.z=.48
 for(const [r,z,c] of [[1.04,-.91,wood],[1,-.874,0xa26428],[.942,-.83,0xffc577]]){
   rim(room,c,1.05,1.47,z,r)
 }
 for(let i=0;i<64;i++){
   const a=i*PI/32
   oval(room,i%4?amber:jade,1.05+sin(a)*1.008,1.47+cos(a)*1.008,-.785,.052,.052,.045)
 }
 const mo=costume('festival')
 const glass=new T.Mesh(new T.CircleGeometry(.928,80),new T.ShaderMaterial({
   uniforms:{portrait:{value:mo.map}},
   vertexShader:`varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 st;uniform sampler2D portrait;
     void main(){
       vec2 p=st-.5;
       vec4 person=texture2D(portrait,vec2(.50-p.x*.656,st.y*.66+.273));
       vec3 bronze=mix(vec3(.115,.042,.042),vec3(1.,.65,.24),st.y*.76+st.x*.24);
       vec3 col=mix(bronze,person.rgb*vec3(1.,.88,.72),person.a*.95);
       float f=st.x-.45*st.y;
       col+=vec3(1.,.79,.48)*(.23*(1.-smoothstep(0.,.12,abs(f+.19)))+.16*(1.-smoothstep(0.,.018,abs(f+.05))));
       gl_FragColor=vec4(col*(1.-.47*smoothstep(.34,.51,length(p))),1.);
       #include <colorspace_fragment>
     }`
 }))
 glass.position.set(1.05,1.47,-.784);scene.add(glass)
 // A lacquered hairpin stand with slotted ivory rests.
 for(const side of [-1,1]){
   const x=-1.56+side*.36
   shaft(mount,wood,x,.86,.32,.042,1.5)
   for(const y of [.23,1.39,1.52])shaft(mount,amber,x,y,.32,.059,.046)
   oval(mount,white,x,1.576,.32,.106,.11,.12)
 }
 for(let j=0;j<3;j++)part(mount,j===1?amber:wood,-1.56,.044+j*.07,.32,1.31-j*.11,.078,.61-j*.07)
 for(let j=0;j<22;j++){
   const a=j*2.4
   oval(room,j%3?0xf2a18b:white,-.46+1.42*cos(a),.032,.93+.71*sin(j*1.63),.114,.036,.057).rotation.y=a
 }
 bake(room,false,true);bake(mount,false,true)
 pin.position.set(-.59,1.66,.48);pin.scale.y=.91
 for(const d of [-1,1]){
   cord(pin,silver,[-.12,d*.045,0],[-1.65,d*.027-.08,0],.036,.21)
   for(let i=0;i<3;i++)cord(pin,amber,[-.62+i*.075,d*.045-.022,0],[-.593+i*.075,d*.045-.022,0],.036)
   cord(pin,silver,[0,.05,0],[d*.57,.28,0],.029)
   oval(pin,jade,d*.42,.319,.008,.13,.36,.086).rotation.z=-d*.72
   cord(pin,amber,[d*.34,.23,.052],[d*.512,.42,.052],.009)
   plum(pin,d*.39,.034,.072,.205)
   plum(pin,d*.24,.342,.08,.136)
 }
 plum(pin,0,.113,.184,.355)
 bake(pin,false,true)
 const drops=[-1,0,1].map(pendant)
 pin.add(...drops)
 let elapsed=0,ring=0,pluck=false
 function touch(byHand=true){
   elapsed=0;ring++;pluck=byHand
   for(const [i,hz] of [1318,1976,2637].entries())note(hz,.82,.031-i*.007,.072*i)
 }
 function render(dt:number,age:number,asking:boolean,steady:boolean){
   elapsed+=dt
   const move=steady?0:1
   const push=move*T.MathUtils.smoothstep(age,0,3.8)
   camera.position.set(-.18+.16*push,1.94,5.27-.21*push)
   camera.lookAt(-.07,1.07,.08)
   const reach=pluck?T.MathUtils.smoothstep(elapsed,0,.33)*(1-T.MathUtils.smoothstep(elapsed,.71,1.35)):0
   mo.pose(5,0,{t:elapsed,age,talking:asking,action:asking||reach?'adjust':'idle',amount:asking?1-exp(-5*age):reach})
   drops.forEach((g,i)=>{
     g.rotation.z=move*(.036*sin(3*elapsed+i*.54)+(ring%2?1:-1)*.57*sin(elapsed*(9-i*.76))*exp(-elapsed*1.5))
   })
   glint.position.set(-.57+.59*sin(elapsed*3)*move,1.82,1.31)
   film(renderer,scene,camera,4.26,6.4,2.4)
 }
 return {render,touch}
}
