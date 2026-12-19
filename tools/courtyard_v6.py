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
def hoop(x,y,z,r,thick,c,N=24):
    for j in range(N):
        a=2*pi*j/N;b=2*pi*(j+1)/N
        rod((x+cos(a)*r,y,z+sin(a)*r),(x+cos(b)*r,y,z+sin(b)*r),thick,c,5)
def ring(x,y,z,r,thick,c,N=14):
    for j in range(N):
        a=2*pi*j/N;b=2*pi*(j+1)/N
        rod((x+cos(a)*r,y+sin(a)*r,z),(x+cos(b)*r,y+sin(b)*r,z),thick,c,5)
def lamp(x,y,z):
    rod((x,y,z-.29),(x,y,z+.29),.16,red,12)
    for i in range(12):
        a=2*pi*i/12
        rod((x+cos(a)*.155,y+sin(a)*.155,z-.19),(x+cos(a)*.155,y+sin(a)*.155,z+.19),.103,'f14a1e',6)
    for h,r,c in [(.51,.018,wood),(.27,.18,gold),(-.27,.18,gold),(-.48,.049,red)]:
        a=.19 if not h else .047 if r>.1 else .16
        rod((x,y,z+h-a),(x,y,z+h+a),r,c,10)
def roof(x,y,z,w,d,h):
    for j in [-1,1]:
        for i in range(3):
            a=i/3;b=(i+1)/3
            p=lambda u,t:(x+u*w/2,y+j*d*t/2,z+h*(1-t)**1.6+.33*(abs(u)**5)*t*t)
            pts=[p(-1,a),p(1,a),p(1,b),p(-1,b)]
            face(pts if j==1 else pts[::-1],tile)
            for t in range(int(w*4)+1):
                u=2*t/int(w*4)-1
                rod(p(u,a),p(u,b),.064,'635558',5)
        for t in range(int(w*4)):
            a=x-w/2+(t+.5)*.25
            offset=.33*(abs(a-x)/(w/2))**5
            block(a,y+j*d/2,z+offset-.11,.254,.2,.22,dark)
            rod((a,y+j*d/2,z+offset-.05),(a,y+j*(d/2+.166),z+offset-.05),.101,'48404b',8)
            rod((a,y+j*(d/2+.167),z+offset-.05),(a,y+j*(d/2+.177),z+offset-.05),.043,'b88447',6)
            if t%4==0:
                block(a,y+j*(d/2-.4),z-.32,.19,.95,.14,'af4432')
                block(a,y+j*(d/2-.56),z-.46,.23,.56,.16,'236564')
                block(a,y+j*(d/2-.58),z-.59,.28,.35,.11,gold)
        for k in [-1,1]:
            rod((x+k*w/2,y+j*d/2,z+.31),(x+k*(w/2+.46),y+j*(d/2+.19),z+.66),.1,tile,7,.052)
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
    for k in [-1,1]:
        # Courtyard-facing side screens and window lattice.
        X=x+k*(w/2+.056)
        for j in [-1,0,1]:
            Y=y+j*d*.302
            block(X,Y,1.69,.17,d*.255,1.65,dark)
            block(X+k*.086,Y,1.69,.04,d*.228,1.46,'d99357')
            for m in range(6):
                block(X+k*.12,Y+(m/5-.5)*d*.225,1.69,.07,.055,1.52,wood)
            for m in range(5):
                block(X+k*.13,Y,1.02+m*.341,.08,d*.24,.044,wood)
            block(X+k*.12,Y,.85,.31,d*.28,.106,dark)
        for t in [0,1,2]:
            block(X+k*.11,y,z-.26-t*.109,.25,d,.1,['91402a','d99b47','296061'][t])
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
for row in range(3):
    for j in range(32):
        block(-12+.79*j+row%2*.38,8.485,.116+.215*row,.77,.14,.203,C(['765351','745150','835c51','a67356']))
for j in range(9):
    for h,r,c in [(.345,.244,'5d4940'),(.65,.218,'8d6454'),(2.74,.21,'804433'),(2.84,.259,gold)]:
        block(-12+3*j,8.586,h,r*1.55,.235,.09,c)
    block(-12+3*j,8.66,1.58,.23,.22,3.18,'965736')
for j in range(125):
    rod((-12+j*.193,8.46,3.19),(-12+j*.193,9,3.44),.095,'615258',5)
for i in range(70):
    block(U(-6,6),8.74,U(.36,2.72),U(.1,.55),.04,U(.03,.1),C(['c68f5c','bc8753','dfa96c']))
for i in range(6):
    house(-20+8*i,U(14,21),U(4,7),7,5)
finish('01 · Residences and walls')
for x in [-3.5,0,3.5]:
    for i in [-1,1]:
        rod((x+.65*i,5.32,.02),(x+.12*i,5.35,2.21),.085,wood)
        rod((x+.47*i,6.3,.02),(x+.18*i,5.38,1.75),.06,wood)
    block(x,5.29,1.04,1.45,.17,.15,wood)
    rod((x,5.3,1.58),(x,5.02,1.58),.96,'906135',32)
    for d in [5.03,5.14,5.26]:hoop(x,d,1.58,.953,.022,'673923',32)
    hoop(x,4.987,1.58,.922,.029,'622f28',48)
    hoop(x,4.976,1.58,.864,.013,'d9a75c',48)
    for j in range(24):
        X=x+.898*cos(j*pi/12);Z=1.58+.898*sin(j*pi/12)
        rod((X,4.981,Z),(X,4.949,Z),.022,'f5bd63',7,.015)
    for k in [-1,1]:
        X=x+k*.594
        for j in range(4):rod((X,5.31,.157+j*.047),(X,5.31,.19+j*.047),.116,'c8783c',9)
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
    for a in [.28,.41,.86,.99,1.071]:block(x,-4,a,.196,.27,.04,gold)
    rod((x,-4,1.11),(x,-4,1.31),.118,red,8,.018)
    rod((x,-4.39,.12),(x,-4,.54),.046,'8a4e30')
for z in [.32,.89]:block(-2.8,-4,z,1.86,.24,.14,wood)
for i in range(9):
    x=-3.42+i*.153
    rod((x,-4,.3),(x,-4,1.38),.022,dark,5)
    for s in [-1,1]:
        face([(x,-4,1.07),(x+s*.052,-4,1.22),(x+s*.052,-4,1.41),(x,-4,1.35)],'eddbb1' if i%3 else red)
    for h in [1.07,1.39]:rod((x,-4,h),(x,-4,h+.039),.027,gold,6)
for x,y,s in [(-6,0,1.2),(-5.3,-.4,.7),(7,3,1.1),(7.8,3,.74),(8.4,2.8,.5),(-9,-1,1.2)]:pot(x,y,s)
for x,y in [(5.4,.4),(-8,-4)]:
    block(x,y,.287,1.7,.125,.104,dark)
    for j in [-1,1]:
        for k in [-1,1]:
            rod((x+j*.896,y+k*.19,.02),(x+j*.79,y+k*.169,.543),.072,wood,7)
        block(x+j*.81,y,.463,.209,.612,.09,gold)
        block(x+j*.81,y,.13,.162,.52,.093,wood)
    for i in [-1,1]:block(x,y+i*.16,.56,2.18,.3,.13,'944f2a')
# Pot clusters and a shallow tea tray
for a,b,s in [(-6,0,1.2),(-5.3,-.4,.7),(7,3,1.1),(7.8,3,.74),(8.4,2.8,.5)]:
    ring(a,b,.78*s,.407*s,.027,'33847a')
    ring(a,b,.702*s,.446*s,.013,'d59852')
block(5.87,.4,.659,.722,.478,.053,dark)
for a,b in [(5.72,.36),(6,.47)]:
    rod((a,b,.67),(a,b,.818),.069,'d8d6ae',12,.106)
    rod((a,b,.818),(a,b,.824),.086,'77432a',12)
for i in range(16):
    x,y=U(-10,-4),U(-7,-5)
    block(x,y,.02,U(.46,.86),.5,.047,C(['b39472','c4ab88']))
for i in range(17):
    for j in range(2):block(-8.9+i*1.02,-1.7-j*.66,.013+U(0,.01),U(.94,1),.62,.038,C(['c3a583','cdb48e','d8ba92','bea281']))
for i in [-1,1]:
    block(i*1.38,-5.45,.021,.07,1.14,.04,'ae5226')
    block(0,-5.45+i*.54,.021,2.83,.065,.04,'ae5226')
finish('02 · Training equipment')
def crown(p,s,pal,pink):
    center=Vector(p)
    # Shaded shell, then small twig clusters and individual leaves on its surface.
    def xyz(a,h,k):
        t=math.sqrt(max(0,1-h*h))*k*s
        return center+Vector((cos(a)*t,sin(a)*t,h*s*.54))
    rows=[[xyz(i*pi/5+j*.26,h,U(.72,.96)) for i in range(10)] for j,h in enumerate([-.98,-.57,.13,.64,1])]
    for j in range(4):
        for i in range(10):
            face([rows[j][i-1],rows[j][i],rows[j+1][i],rows[j+1][i-1]],C(pal[max(0,j-1):j+2]),U(.82,1.06))
    for i in range(86):
        a=U(0,pi*2);h=U(-.86,1)
        P=xyz(a,h,U(.83,1.12));r=U(.074,.161)*s
        m=min(4,max(1,int((h+1)*1.88)+1))
        for j in range(4):
            b=a+j*1.57
            X=Vector((cos(b),sin(b),U(-.38,.62)))*r
            Y=Vector((-sin(b),cos(b),.4))*r*.47
            face([P,P+X*.66-Y,P+X*1.43,P+X*.66+Y],C(pal[m-1:m+2]),U(.85,1.18))
        if pink and i%4==0:
            for j in range(5):
                b=j*2*pi/5
                X=Vector((cos(b),sin(b)*.63,sin(b)*.76))*r*.49
                Y=Vector((-sin(b),cos(b)*.63,cos(b)*.76))*r*.32
                face([P,P+X*.85-Y,P+X*1.66,P+X*.85+Y],C(['ffd5b2','fff2dd','ffb797']))
def tree(x,y,s,pink):
    pal=['642634','a73a47','dc5155','ee7766','ffa993','ffcfa7'] if pink else ['3d4330','71632b','a17b27','cc951e','f2b635','ffdc6b']
    a=Vector((x,y,0));b=a+Vector((.31*s,0,1.47*s));e=b+Vector((-.245,0,.72))*s
    rod(a,b,.36*s,'3f2429',11,.214*s);rod(b,e,.233*s,dark,9,.177*s)
    for i in range(8):
        u=i*pi/4
        rod((x+cos(u)*.73*s,y+sin(u)*.62*s,.023),a+Vector((.066,0,.43))*s,.043*s,dark,6,.199*s)
        c=e+Vector((cos(u)*1.12,sin(u)*1.11,U(.31,1.23)))*s
        d=c+Vector((cos(u)*U(.46,1.06),sin(u)*.82,U(.24,.88)))*s
        rod(e,c,.139*s,dark,7,.083*s);rod(c,d,.087*s,wood,7,.042*s)
        for k in [-1,1]:
            D=d+Vector((cos(u+k*.82)*.56,sin(u+k*.82)*.56,U(-.25,.48)))*s
            rod(d,D,.048*s,dark,6,.019*s)
            crown(D,U(.57,.83)*s,pal,pink)
    crown((x,y,4.36*s),1.56*s,pal,pink)
    for j in range(18):
        a=j*2*pi/18
        rod((x+cos(a)*.78,y+sin(a)*.78,.02),(x+cos(a)*.78,y+sin(a)*.78,U(.11,.24)),.166,C(['716157','876d57','96805f']),6,.115)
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
for X,Y in [(-6,-3),(7.4,-1),(5.8,4),(-6,0),(-8,-4),(8,3.4)]:
    for j in range(88):
        a=U(0,2*pi);r=U(.57,1.37)
        P=Vector((X+r*cos(a),Y+r*sin(a),.023))
        d=U(.055,.35)
        for k in range(3):
            u=k*2*pi/3+a
            A=Vector((cos(u)*d*.69,sin(u)*d*.69,d))
            B=Vector((-sin(u)*.056,cos(u)*.056,0))
            face([P,P+A*.53-B,P+A,P+A*.53+B],C(['747a35','958732','889242','b7a449','637238']))
        if j%4==0:
            rod(P+A-Vector((0,0,.042)),P+A,.064,C(['ffc743','ffa863','fff5c2']),5,.022)
finish('04 · Ground cover')
bpy.ops.wm.save_as_mainfile(filepath=root+'/art/Courtyard-v6.blend',compress=True)
bpy.ops.export_scene.gltf(filepath=root+'/assets/yard-v6.glb',export_format='GLB',export_yup=True)
