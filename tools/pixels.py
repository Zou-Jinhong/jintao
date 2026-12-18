"""Source drawings for the ground tile and 48 px sprite frames."""
from PIL import Image,ImageDraw
import io, random, zipfile
random.seed(21)
sheet=Image.new("RGBA",(288,192))
for row in range(4):
 for col in range(6):
    fr=Image.new('RGBA',(48,48))
    d=ImageDraw.Draw(fr)
    def poly(c,*p):d.polygon(p,fill='#'+c)
    def line(c,*p,w=1):d.line(p,fill='#'+c,width=w)
    def dot(c,x,y,r,s):d.ellipse((x-r,y-s,x+r,y+s),fill='#'+c)
    dark='251927';brown='522a28';jade='187073';light='49a098';red='e4441b';gold='ffc165';skin='ffbe83'
    b=1 if col in [1,3] else 0
    back=row==3;side=row in [1,2];aim=col>=4
    for k in [-1,1]:
        x=23+k*(4 if not side else [2,5,1,6,5,5][col])
        y=45-(2 if (col==1 and k<0 or col==3 and k>0) else 0)
        line(dark,23+k*3,35,x,y,x+(3 if side else 2*k),y,w=4)
        line('965039',x,37,x,42,w=2)
        line(gold,x-1,40,x+1,40)
    poly(dark,18,21,29,21,34,38,27,41,11,39)
    poly('11404c',18,23,28,23,32,37,26,40,12,38)
    poly(jade,17,26,24,25,23,39,13,37)
    line(light,19,28,16,36,w=2);line(gold,13,37,26,39,32,37)
    poly(dark,16,17,29,17,32,21,29,29,17,29,14,23)
    poly(jade,17,18,28,18,30,22,27,27,18,27)
    line(brown,17,27,28,27,w=3);line(gold,18,26,27,26)
    line('a42a20',22,18,11,20,6,24+b,1,22+b,w=4)
    line(red,22,17,11,19,6,23+b,1,22+b,w=2)
    for k in [-1,1]:
        x=23+k*9
        y=29-b
        if aim:x=37 if k==1 else (24 if col==4 else 34);y=21 if k==1 else 20
        line(dark,23+k*5,20,x,y,w=5)
        line(light,23+k*5,20,x,y,w=3)
        dot(skin,x,y,1,2)
    if not back:
        x=37 if aim else 32;y=21 if aim else 29
        line(dark,x-4,y-13,x+1,y-7,x+2,y,x+1,y+7,x-4,y+13,w=2)
        line(gold,x-3,y-12,x+1,y-6,x+1,y+6,x-3,y+12)
        line('ffe9b0',x-4,y-13,x-(13 if col==4 else 4),y,x-4,y+13)
        if col==4:line('ffe9b0',24,y,44,y)
    dot('932022',23,18,8,3);line(red,17,17,23,19,30,17,w=2)
    dot(dark,22,11,8,7)
    dot('462329',22,10,7,6)
    dot(dark,19,5,4,4);line('914334',16,4,19,2,21,3)
    line(gold,15,7,23,5);dot(red,16,6,1,1)
    poly(dark,15,10,18,12,15,20,8,23+b,12,18)
    line('623136',15,11,14,18,10,21+b)
    if not back:
        dot(skin,25 if side else 23,13,5,4)
        if side:line(skin,30,13,31,14)
        for x in ([28] if side else [20,26]):
            line(dark,x-1,12,x+1,12)
            line('10433f',x,13,x,14,w=2)
            line('4ac397',x,14,x+1,14)
        poly(dark,15,10,21,6,28,7,30,11,24,9,20,11,17,15)
        line('8a4340',17,9,21,7,25,7)
    if back or side:
        for i in range(3):
            x=29+i*2 if back else 10+i*2
            line('ffc279',22,28,x,13)
            line('fff6d8',x,14,x,11,w=2)
        line(dark,22,28,30 if back else 14,18,w=6)
        line('894433',22,28,30 if back else 14,18,w=4)
        dot(gold,30 if back else 14,18,2,1)
    if row==1:fr=fr.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    sheet.paste(fr,(col*48,row*48+b))
sheet.save('.work/mopan.png')
layers=[]
for i,name in enumerate(['Sand','Clay','Gravel']):
 im=Image.new('RGBA' if i else 'RGB',(256,256),'#d09d64' if not i else None)
 brush=ImageDraw.Draw(im,'RGBA')
 for _ in range([2300,5400,440][i]):
    x=random.randrange(256);y=random.randrange(256)
    k=random.choice([1,2,3]) if i else 7
    brush.rectangle([x,y,x+k,y+k//2],fill=random.choice(['#914f1c','#fee7a1','#875133'])+['12','1a','44'][i])
 buf=io.BytesIO();im.save(buf,'PNG');layers.append((name,buf.getvalue()))
with zipfile.ZipFile('art/Loess.ora','w') as z:
 z.writestr('mimetype','image/openraster')
 xml='<image w="256" h="256" name="Loess"><stack>'
 for name,data in reversed(layers):
    z.writestr(name+'.png',data)
    xml+=f'<layer name="{name}" src="{name}.png" opacity="1.0" visibility="visible" x="0" y="0" composite-op="svg:src-over"/>'
 z.writestr('stack.xml',xml+'</stack></image>')

