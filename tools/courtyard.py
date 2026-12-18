"""Blender batch build. X east, Y north, Z up, dimensions in metres."""
import bpy, math, random, os
from mathutils import Vector
from math import sin, cos, pi
from random import uniform as U, choice as C
random.seed(42)
bpy.ops.wm.read_factory_settings(use_empty=True)
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
v=[];f=[];colors=[]
def color(c,k=1):
    return tuple(min(1,(int(c[i:i+2],16)/255)**2.2*k) for i in (0,2,4))+(1,)
def face(points,c,k=1):
    n=len(v);v.extend(points);f.append(tuple(range(n,len(v))));colors.extend([color(c,k)]*len(points))
def finish(name):
    m=bpy.data.meshes.new(name);m.from_pydata(v,[],f);m.update()
    attr=m.color_attributes.new(name="Color",type='BYTE_COLOR',domain='POINT')
    for a,b in zip(attr.data,colors):a.color=b
    ob=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(ob)
    ob.data.materials.append(mat)
    v.clear();f.clear();colors.clear()
mat=bpy.data.materials.new('Mineral pigments')
mat.use_nodes=True
nt=mat.node_tree
nt.links.new(nt.nodes.new('ShaderNodeVertexColor').outputs[0],nt.nodes.get('Principled BSDF').inputs[0])
mat.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=1
def block(x,y,z,w,d,h,c):
    p=[(x+i*w/2,y+j*d/2,z+t*h/2) for t in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    for inds in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:face([p[i] for i in inds],c)
def rod(a,b,r,c,n=7,end=None):
    a,b=Vector(a),Vector(b);w=(b-a).normalized();u=w.orthogonal().normalized();q=w.cross(u)
    def ring(p,s):return [tuple(p+s*(u*cos(i*2*pi/n)+q*sin(i*2*pi/n))) for i in range(n)]
    lo=ring(a,r);hi=ring(b,r if end is None else end)
    face(hi,c);face(lo[::-1],c,.75)
    for i in range(n):face([lo[i-1],lo[i],hi[i],hi[i-1]],c,U(.86,1.07))
def pot(x,y,s):
    for a,b,r,e,c in [(0,.55,.27,.49,'725144'),(.55,.83,.49,.38,'93604b'),(.83,.9,.38,.3,'99644d'),(.9,.98,.36,.36,'613e32'),(.98,.99,.27,.27,'33272c')]:
        rod((x,y,a*s),(x,y,b*s),r*s,c,10,e*s)
wood='64382a'; dark='452a26';gold='eda44a';red='bd3821';tile='49404a'
def lamp(x,y,z):
    for h,r,c in [(.44,.027,wood),(.24,.19,gold),(0,.26,red),(-.23,.18,gold),(-.42,.044,red)]:
        a=.19 if not h else .047 if r>.1 else .16
        rod((x,y,z+h-a),(x,y,z+h+a),r,c,10)
def roof(x,y,z,w,d,h):
    for j in [-1,1]:
        for i in range(3):
            a=i/3;b=(i+1)/3
            p=lambda u,t:(x+u*w/2,y+j*d*t/2,z+h*(1-t)**1.6)
            pts=[p(-1,a),p(1,a),p(1,b),p(-1,b)]
            face(pts if j==1 else pts[::-1],tile)
            for t in range(int(w*4)+1):
                u=2*t/int(w*4)-1
                rod(p(u,a),p(u,b),.064,'635558',5)
        block(x,y+j*d/2,z-.09,w,.18,.2,dark)
        block(x,y+j*d/2,z+.025,w,.13,.06,'846052')
    block(x,y,z+h,w+.4,.25,.21,tile)
    for t in [-1,1]:rod((x+t*w/2,y,z+h),(x+t*(w/2+.35),y,z+h+.32),.14,tile,6,.08)
def house(x,y,z,w,d):
    block(x,y,z*.5,w,d,z,'d5935a')
    front=y-d/2
    block(x,y,.19,w+.3,d+.3,.38,'917365')
    for j in [-1,1]:
        block(x,y+j*(d/2+.05),z-.2,w+.4,.22,.34,wood)
        for i in range(5):block(x+w*(i/4-.5),y+j*(d/2+.11),z/2,.21,.21,z,wood)
    for i in [-1,1]:
        block(x+i*w/2,y,z-.2,.3,d,.3,wood)
        for k in range(4):block(x+i*w/2,y+(k/3-.5)*d,z/2,.2,.2,z,wood)
        for k in range(7):block(x+i*(.08+k*.153),front-.05,1.24,.146,.2,2.48,C(['884732','803b29','914f30']))
        block(x+i*1.12,front-.15,1.34,.18,.23,2.7,dark)
        block(x+i*.2,front-.2,1.3,.12,.1,.16,gold)
        a=x+i*w*.334
        block(a,front-.06,1.72,w*.21,.15,1.52,dark)
        for k in range(7):block(a+(k/6-.5)*w*.21,front-.15,1.72,.062,.06,1.52,'ac633b')
        for k in range(4):block(a,front-.16,1.02+.47*k,w*.22,.07,.07,'aa653f')
        lamp(x+i*1.53,front-.74,z-.88)
    for i in range(3):block(x,front-.33-i*.33,.215-i*.085,2.8+i*.32,.5,.17,'b89a7a')
    block(x,front-.18,2.67,2.6,.26,.22,dark)
    roof(x,y,z,w+1.4,d+1.8,1.23)
house(-8.6,4.1,3.65,6.1,6)
house(9,6.2,3.4,5.4,4)
house(10,-5.9,3.35,5.4,4.3)
for i in [-1,1]:
    block(12*i,0,1.5,.5,18,3,'cf985f')
    block(12*i,0,3,.86,18,.2,tile)
    if i==-1:continue
    block(0,9*i,1.55,24,.5,3.1,'d3a067')
    for h,c in [(.25,'916954'),(2.89,'8a5338'),(3.1,tile)]:block(0,9*i,h,24,.85,.23,c)
for j in range(9):
    block(-12+3*j,8.66,1.58,.23,.22,3.18,'965736')
for j in range(125):
    rod((-12+j*.193,8.46,3.19),(-12+j*.193,9,3.44),.095,'615258',5)
for i in range(70):
    block(U(-6,6),8.74,U(.36,2.72),U(.1,.55),.04,U(.03,.1),C(['c68f5c','bc8753','dfa96c']))
for i in range(12):
    house(U(-22,22),U(14,29),U(3,7),U(6,9),5)
finish('01 · Residences and walls')
for x in [-3.5,0,3.5]:
    for i in [-1,1]:
        rod((x+.65*i,5.32,.02),(x+.12*i,5.35,2.21),.085,wood)
        rod((x+.47*i,6.3,.02),(x+.18*i,5.38,1.75),.06,wood)
    block(x,5.29,1.04,1.45,.17,.15,wood)
    rod((x,5.3,1.58),(x,5.02,1.58),.96,'906135',32)
    for i in range(4):rod((x,5.02-i*.004,1.58),(x,5.016-i*.004,1.58),.94-i*.025,C(['bc8343','c18b47','dbab5c']),32)
    for i,c in enumerate(['f5dfa4','273744','427c80','c13722','ffbf39']):
        rod((x,5-i*.006,1.58),(x,4.994-i*.006,1.58),.85-.17*i,c,48)
for x in [-5,5]:
    rod((x,5,0),(x,5,3.95),.061,wood)
    rod((x,5,3.95),(x,5,4.22),.12,gold,6,.01)
    block(x,5,2.76,.48,.05,1.89,red)
    for z in [1.9,3.62,2.01]:block(x,4.96,z,.48,.04,.046,gold)
    for z in [2.64,2.93]:rod((x,4.95,z),(x,4.91,z),.155,'f5be62',4)
# arrow rack
for x in [-3.6,-2]:
    block(x,-4,.54,.13,.23,1.08,wood)
    block(x,-4,.1,.3,.76,.2,dark)
for z in [.32,.89]:block(-2.8,-4,z,1.86,.24,.14,wood)
for i in range(9):
    x=-3.42+i*.153
    rod((x,-4,.3),(x,-4,1.38),.022,dark,5)
    rod((x,-4,1.2),(x,-4,1.43),.054,C(['efe7cf','ca5023']),4,.03)
for x,y,s in [(-6,0,1.2),(-5.3,-.4,.7),(7,3,1.1),(7.8,3,.74),(8.4,2.8,.5),(-9,-1,1.2)]:pot(x,y,s)
for x,y in [(5.4,.4),(-8,-4)]:
    for i in [-1,1]:block(x+i*.81,y,.26,.2,.52,.52,wood)
    for i in [-1,1]:block(x,y+i*.16,.56,2.18,.3,.13,'944f2a')
for i in range(16):
    x,y=U(-10,-4),U(-7,-5)
    block(x,y,.02,U(.46,.86),.5,.047,C(['b39472','c4ab88']))
for i in range(17):
    for j in range(2):block(-8.9+i*1.02,-1.7-j*.66,.013+U(0,.01),U(.94,1),.62,.038,C(['c3a583','cdb48e','d8ba92','bea281']))
for i in [-1,1]:
    block(i*1.38,-5.45,.021,.07,1.14,.04,'ae5226')
    block(0,-5.45+i*.54,.021,2.83,.065,.04,'ae5226')
finish('02 · Training equipment')
def crown(p,s,pal):
    x,y,z=p
    for i in range(36):
        u=U(-1,1);a=U(0,6.28);r=U(.48,1.02)*s
        X=x+cos(a)*r;Y=y+sin(a)*r;Z=z+u*s*.33
        t=U(.29,.72)*s
        rod((X,Y,Z-t*.38),(X,Y,Z),t*.63,C(pal[:3]),6,t)
        rod((X,Y,Z),(X,Y,Z+t*.44),t,C(pal[1:]),6,t*.44)
def tree(x,y,s,pink):
    pal=['943942','c95145','ea7764','ffad83','ffceb0'] if pink else ['414435','6f6330','b88626','dd9521','ffbf36']
    a=(x,y,0);b=(x+.45*s,y,2.1*s)
    rod(a,b,.42*s,dark,7,.29*s)
    for i in range(6):
        u=6.28*i/6
        c=(x+cos(u)*1.26*s,y+sin(u)*1.3*s,U(2.7,3.5)*s)
        d=(c[0]+cos(u)*s,c[1]+sin(u)*s,c[2]+U(.4,1.6)*s)
        rod(b,c,.22*s,wood,6,.12*s);rod(c,d,.13*s,wood,5,.056*s)
        crown(d,1.19*s,pal)
    crown((x,y,4.6*s),1.54*s,pal)
for x,y,s,p in [(-6,-3,1,1),(7.4,-1,1.22,0),(5.7,8,1,1),(-5.2,9.7,1.16,0),(10,11,1,0),(-10,-7,1.15,0)]:tree(x,y,s,p)
finish('03 · Autumn canopy')
for i in range(360):
    x=U(-11.4,11.4);y=U(-8,8)
    if abs(x)<4.9 and y<6.4:continue
    for j in range(7):
        a=x+U(-.22,.22);b=y+U(-.18,.18)
        face([(a-.04,b,.01),(a+.04,b,.01),(a+U(-.2,.2),b+U(-.2,.2),U(.08,.45))],C(['96702c','9c862e','e9b547','737032']))
for i in range(780):
    x=U(-10,10);y=U(-7.6,8.25);r=U(.02,.112)
    face([(x-r,y,.009),(x,y-r*.56,.009),(x+r,y+r*.5,.009),(x,y+r*.65,.009)],C(['b18053','e6be7a','be8855','e29832','ce693a','edbb82']))
finish('04 · Ground cover')
bpy.ops.wm.save_as_mainfile(filepath=root+'/art/Courtyard.blend',compress=True)
bpy.ops.export_scene.gltf(filepath=root+'/assets/yard.glb',export_format='GLB',export_yup=True)

