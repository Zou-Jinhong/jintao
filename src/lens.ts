import * as T from 'three'

// One shared depth buffer for all chapters. Distances are in camera space.
// HUD, captions and the archery reticle stay in the DOM, outside this pass.
export const quality={
  rich:true,
  toggle(){
    this.rich=!this.rich
    try{localStorage.setItem('jintao.lens',this.rich?'rich':'light')}catch{}
  }
}
try{quality.rich=localStorage.getItem('jintao.lens')!=='light'}catch{}

const fragmentShader=`
uniform sampler2D picture, depths;
uniform vec2 clipRange, texel;
uniform vec3 sharp;
uniform float dusk;
varying vec2 uv0;
float distanceAt(vec2 q){
  float d=texture2D(depths,q).r;
  return clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,d);
}
float contact(vec2 delta,float z){
  float gap=z-distanceAt(uv0+delta);
  return smoothstep(.025,.22,gap)*(1.-smoothstep(.3,1.6,gap));
}
void main(){
  float z=distanceAt(uv0);
  float defocus=max(sharp.x-z,z-sharp.y);
  float blur=smoothstep(0.,sharp.z,defocus);
  vec3 base=texture2D(picture,uv0).rgb;
  // Four offset mip samples soften highlights without diffusing the focal plane.
  float size=clamp(1./(texel.y*800.),.78,2.);
  vec2 px=texel*size;
  if(blur>.018){
    float level=log2(1.+size*blur*3.1);
    vec2 v=px*vec2(1.82,1.04)*blur;
    vec2 w=vec2(-v.y,v.x);
    vec3 b=textureLod(picture,uv0+v,level).rgb+textureLod(picture,uv0-v,level).rgb
          +textureLod(picture,uv0+w,level).rgb+textureLod(picture,uv0-w,level).rgb;
    base=mix(base,b*.25,smoothstep(.0,.75,blur)*.98);
  }
  vec2 a=px*vec2(4.,1.7);
  vec2 b=vec2(-a.y,a.x);
  float ao=contact(a,z)+contact(-a,z)+contact(b,z)+contact(-b,z);
  base*=1.-.072*ao*(1.-blur);
  vec3 soft=textureLod(picture,uv0,3.6+log2(size)).rgb;
  float lum=dot(soft,vec3(.28,.58,.14));
  vec3 halo=soft*smoothstep(.18,.63,lum)+vec3(.45,.125,.028)*smoothstep(.45,.91,soft.r);
  // Preserve painted facial highlights, particularly during close-ups at dusk.
  base+=halo*mix(.145,.215,dusk)*(1.-smoothstep(.08,.85,dot(base,vec3(.3,.55,.15))));
  gl_FragColor=vec4(base,1.);
  #include <colorspace_fragment>
  vec3 c=gl_FragColor.rgb;
  float l=dot(c,vec3(.28,.58,.14));
  float low=1.-smoothstep(.15,.64,l);
  // Indigo in the shade, peach and amber in the sun.
  c=(c-.41)*1.065+.41;
  c+=vec3(-.036,.009,.069)*low+vec3(.022,.009,-.013)*(1.-low);
  c+=dusk*vec3(.018,-.014,.033)*low;
  c=mix(vec3(l),c,1.045);
  vec2 p=uv0-.5;
  float edge=smoothstep(.085,.49,dot(p,p));
  c=mix(c,c*vec3(.72,.76,.84)+vec3(.009,.012,.024),edge);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
  gl_FragColor=vec4(c+grain*.011,1.);
}`
function createLens(){
  const target=new T.WebGLRenderTarget(1,1,{
    colorSpace:T.SRGBColorSpace,minFilter:T.LinearMipmapLinearFilter,
    generateMipmaps:true,depthTexture:new T.DepthTexture(1,1)
  })
  const uniforms={
    picture:{value:target.texture},depths:{value:target.depthTexture},
    clipRange:{value:new T.Vector2()},texel:{value:new T.Vector2()},
    sharp:{value:new T.Vector3()},dusk:{value:0}
  }
  const pass=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const material=new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,toneMapped:false,
    vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader
  })
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),material)
  quad.frustumCulled=false
  pass.add(quad)
  return {target,uniforms,pass,flat}
}
const cache=new WeakMap<T.WebGLRenderer,ReturnType<typeof createLens>>()
export function film(renderer:T.WebGLRenderer,scene:T.Scene,camera:T.PerspectiveCamera,
                     front:number,back:number,fade:number,dusk=0){
  if(!quality.rich){renderer.render(scene,camera);return}
  if(!cache.has(renderer))cache.set(renderer,createLens())
  const {target,uniforms,pass,flat}=cache.get(renderer)!
  const {width,height}=renderer.domElement
  if(!width||!height)return
  target.setSize(width,height)
  uniforms.clipRange.value.set(camera.near,camera.far)
  uniforms.texel.value.set(1/width,1/height)
  uniforms.sharp.value.set(front,back,fade)
  uniforms.dusk.value=dusk
  renderer.setRenderTarget(target)
  try{renderer.render(scene,camera)}finally{renderer.setRenderTarget(null)}
  renderer.render(pass,flat)
}
