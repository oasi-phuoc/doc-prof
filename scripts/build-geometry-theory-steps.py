"""Build transparent, printable diagrams for the illustrated Geometry lessons."""

import json
import math
from functools import lru_cache
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src/math/media/theory/steps'
INK, BLUE, GREEN, ORANGE, GREY = '#182f45', '#16578c', '#136648', '#9b4614', '#77899a'
LIGHT, MINT, GOLD, GRID = '#d9eaf6', '#d8efe3', '#f8e5c8', '#b8c9d7'

@lru_cache
def font(size):
    return ImageFont.truetype('DejaVuSans-Bold.ttf', size * 2)

class Scene:
    def __init__(self):
        self.image = Image.new('RGBA', (576, 232))
        self.draw = ImageDraw.Draw(self.image)

    @staticmethod
    def point(p):
        return tuple(round(2 * v) for v in p)

    def line(self, *points, color=INK, width=2):
        self.draw.line([self.point(p) for p in points], color, width * 2, joint='curve')

    def poly(self, pts, fill=LIGHT, color=INK, width=2):
        if fill:
            self.draw.polygon([self.point(p) for p in pts], fill=fill)
        self.line(*pts, pts[0], color=color, width=width)

    def box(self, x, y, w, h, fill=LIGHT, color=INK):
        self.poly([(x,y), (x+w,y), (x+w,y+h), (x,y+h)], fill, color)

    def ellipse(self, p, rx, ry, fill=None, color=INK, width=2):
        x, y = p
        self.draw.ellipse(self.point((x-rx, y-ry, x+rx, y+ry)), fill, color, width * 2)

    def dot(self, p, color=BLUE):
        self.ellipse(p, 3, 3, color, color)

    def label(self, s, x, y, color=INK, size=15):
        self.draw.text(self.point((x,y)), str(s), fill=color, font=font(size), anchor='mm')

    def dash(self, a, b, color=GREY):
        length = math.dist(a, b)
        if not length:
            return
        for start in range(0, int(length), 9):
            ends = [(a[0]+(b[0]-a[0])*v/length, a[1]+(b[1]-a[1])*v/length)
                    for v in (start, min(start+5,length))]
            self.line(*ends, color=color)

    def arrow(self, a, b, color=ORANGE):
        self.line(a,b,color=color)
        angle = math.atan2(b[1]-a[1], b[0]-a[0])
        ends = [tuple(v-9*f(angle+t) for v,f in zip(b,(math.cos,math.sin))) for t in (-.48,.48)]
        self.line(ends[0], b, ends[1], color=color)

    def tick(self, a, b, count=1, color=ORANGE):
        dx,dy = (b[0]-a[0], b[1]-a[1])
        length = math.hypot(dx,dy)
        for offset in range(count):
            t = .5 + (offset - (count-1)/2)*.13
            x,y = a[0]+t*dx,a[1]+t*dy
            self.line((x-5*dy/length,y+5*dx/length), (x+5*dy/length,y-5*dx/length), color=color)

    def angle(self, prev, p, nex, color=ORANGE, square=False):
        def along(q):
            d = math.dist(q,p)
            return (p[0]+(q[0]-p[0])*12/d, p[1]+(q[1]-p[1])*12/d)
        a,b = along(prev),along(nex)
        if square:
            self.line(a,(a[0]+b[0]-p[0],a[1]+b[1]-p[1]),b,color=color)
        else:
            start = math.atan2(a[1]-p[1],a[0]-p[0])
            stop = math.atan2(b[1]-p[1],b[0]-p[0])
            sweep = (stop-start+math.pi)%(2*math.pi)-math.pi
            self.arc(p, 13, start, start+sweep, color)

    def arc(self, p, radius, start, stop, color=ORANGE, arrow=False):
        pts = [(p[0]+radius*math.cos(start+(stop-start)*i/24),
                p[1]+radius*math.sin(start+(stop-start)*i/24)) for i in range(25)]
        self.line(*pts, color=color)
        if arrow:
            self.arrow(pts[-4],pts[-1],color)

    def grid(self, x, y, cols, rows, scale, shaded=()):
        for i,j in shaded:
            self.box(x+i*scale,y+j*scale,scale,scale,MINT,GRID)
        for i in range(cols+1):
            self.line((x+i*scale,y),(x+i*scale,y+rows*scale),color=GRID,width=1)
        for j in range(rows+1):
            self.line((x,y+j*scale),(x+cols*scale,y+j*scale),color=GRID,width=1)

    def equation(self, value, x=197, y=58):
        lines = value.split('|')
        for i, line in enumerate(lines):
            self.label(line, x, y+(i-(len(lines)-1)/2)*27, GREEN)

    def ruler(self, start, stop, step, from_zero):
        r, y, dx = 36, 59 if step or not from_zero else 70, 24
        a,b = (r+dx*start,31),(r+dx*stop,31)
        self.line(a,b,color=BLUE,width=3)
        self.dot(a)
        self.dot(b)
        self.box(23,y,221,39,GOLD)
        for i in range(81):
            x = r+i*dx/10
            self.line((x,y),(x,y+(11 if i%10==0 else 7 if i%5==0 else 4)),width=1)
            if i%10==0:
                self.label(i//10,x,y+24, size=12)
        self.label('cm',259,y+24,size=12)
        targets = (a,) if step == 1 and from_zero or step == 0 and not from_zero else (b,) if step == 1 else (a,b) if step == 2 else ()
        for point in targets:
            self.arrow((point[0],37),(point[0],y-1))
        if step == 2:
            self.label('5 cm' if from_zero else '7 − 2 = 5 cm', (a[0]+b[0])/2, 13, GREEN)

def scale_figure(s, i):
    s.grid(14,23,5,4,19)
    s.grid(148,23,6,4,19)
    s.label('Modèle',61,11, size=12)
    s.label('Dessin',205,11, size=12)
    a,b,c = (33,80),(71,80),(33,61)
    a2,b2,c2 = (167,80),(243,80),(167,42)
    s.poly([a,b,c])
    s.dot(a)
    s.dot(a2)
    s.label('A',25,92,BLUE,12)
    s.label('A′',157,92,BLUE,12)
    if i >= 1:
        s.line(a,b,color=ORANGE,width=3)
        s.label('2 cases',56,108,ORANGE,12)
    if i >= 2:
        s.arrow(a2,b2)
        s.label('4 cases',205,108,ORANGE,12)
    if i == 3:
        s.poly([a2,b2,c2],MINT,GREEN)
        s.arrow(a,c,BLUE)
        s.arrow(a2,c2,BLUE)
        s.label('1',21,70,BLUE,12)
        s.label('2',155,61,BLUE,12)
    return [
        'Le point A marque le départ dans le modèle. A′ marque le départ dans le quadrillage du dessin.',
        'Le segment orange couvre 2 cases sur la base du modèle.',
        'À partir de A′, la flèche suit une base de 4 cases.',
        'Le grand triangle est fermé. La base passe de 2 à 4 cases. La hauteur passe de 1 à 2 cases.',
    ][i]

def coordinates(s, bounds=(-4,4,-3,3), origin=(130,61), step=15):
    xmin,xmax,ymin,ymax = bounds
    def p(x,y):
        return (origin[0]+x*step,origin[1]-y*step)
    s.grid(*p(xmin,ymax), xmax-xmin, ymax-ymin, step)
    s.arrow(p(xmin,0),p(xmax+.6,0),INK)
    s.arrow(p(0,ymin),p(0,ymax+.6),INK)
    s.label('O',*p(-.48,-.48),size=11)
    return p

def transformation(s,key,i):
    if key == 'transformations-axes-theorie':
        pts=[(95,18),(175,18),(175,98),(95,98)]
        s.poly(pts)
        s.dash((135,9),(135,107),ORANGE)
        if i == 1:
            s.arrow((111,42),(159,42))
            s.arrow((111,74),(159,74))
        if i == 2:
            for a,b in [((85,58),(185,58)),(pts[0],pts[2]),(pts[1],pts[3])]:
                s.dash(a,b,ORANGE)
        return ['Le trait en pointillés propose un pli vertical.', 'Les flèches montrent comment les deux moitiés du carré se recouvrent au pli.', 'Quatre plis sont tracés : vertical, horizontal et deux diagonales.'][i]
    if key == 'transformations-coordonnees-theorie':
        p=coordinates(s,(-4,4,-3,3),(120,58),14)
        a=(2,3)
        b=[(2,-3),(-2,3),(-2,-3)][i]
        for pt,label in ((a,'P'),(b,'P′')):
            s.dot(p(*pt))
            x,y=p(*pt)
            s.label(label,x+13,y,BLUE,11)
        s.dash(p(*a),p(*b),ORANGE)
        s.equation(['(2 ; 3)|(2 ; −3)','(2 ; 3)|(−2 ; 3)','(2 ; 3)|(−2 ; −3)'][i],221)
        return [
            'P(2 ; 3) et P′(2 ; −3) sont à la même distance de l’axe horizontal.',
            'P(2 ; 3) et P′(−2 ; 3) sont à la même distance de l’axe vertical.',
            'Le demi-tour autour de O donne P′(−2 ; −3). O est au milieu du segment.',
        ][i]
    s.grid(35,12,15,7,13)
    source = [(100,64),(126,64),(100,38)]
    o=(165,64)
    a=source[0]
    if key == 'translation':
        target = [(x+39,y-13) for x,y in source]
    elif key == 'rotation':
        o=(152,64)
        target = [(o[0]-(y-o[1]),o[1]+x-o[0]) for x,y in source]
    elif key == 'symetrie-centrale':
        o=(139,51)
        target = [(2*o[0]-x,2*o[1]-y) for x,y in source]
    else:
        target = [(2*o[0]-x, y) for x,y in source]
    ap=target[0]
    s.poly(source)
    s.dot(a)
    s.label('A',a[0]-9,a[1]+13,BLUE,12)
    if key == 'symetrie-axiale':
        # The labelled vertex is three grid intervals away from the mirror.
        o=(139,64)
        target=[(2*o[0]-x,y) for x,y in source]
        ap=target[0]
        s.dash((o[0],14),(o[0],104),GREEN)
        if i >= 1:
            s.arrow(a,o)
            s.label(3,119,75,size=12)
            s.line((130,64),(130,55),(139,55),color=ORANGE)
        if i >= 2:
            s.arrow(o,ap)
            s.label(3,160,75,size=12)
        descriptions=['L’axe vertical est en pointillés.', 'Trois cases séparent A de l’axe, à angle droit.', 'A′ se situe à 3 cases de l’axe, de l’autre côté.', 'Chaque sommet est reporté à la même distance de l’axe. Les nouveaux sommets sont reliés.']
    elif key == 'symetrie-centrale':
        s.dot(o,GREEN)
        s.label('O',o[0],o[1]-11,GREEN,12)
        s.line(a,o,color=ORANGE)
        if i >= 1:
            s.dash(o,ap,ORANGE)
        if i >= 2:
            s.tick(a,o)
            s.tick(o,ap)
        descriptions=['Le segment orange relie A au centre O.', 'La ligne continue après O, dans la même direction.', 'Les marques signalent que AO et OA′ ont la même longueur.', 'Les trois nouveaux sommets sont reliés. O est le milieu entre chaque sommet et son image.']
    elif key == 'translation':
        if i >= 1:
            corner=(ap[0],a[1])
            s.arrow(a,corner)
            s.arrow(corner,ap)
            s.label('3',121,76,ORANGE,12)
            s.label('1',149,60,ORANGE,12)
        if i == 2:
            for q,r in zip(source[1:],target[1:]):
                s.arrow(q,r)
                s.dot(r,GREEN)
        descriptions=['Le point A est le sommet de départ.', 'Le trajet part de A, avance de 3 cases à droite et monte de 1 case.', 'Chaque autre sommet suit le même déplacement.', 'Les nouveaux points sont reliés et forment le même triangle décalé.']
    else:
        s.dot(o,GREEN)
        s.label('O',o[0]+11,o[1],GREEN,12)
        s.line(o,a,color=BLUE)
        if i >= 1:
            s.arc(o,math.dist(a,o),math.pi,1.5*math.pi,arrow=True)
        if i >= 2:
            s.line(o,ap,color=BLUE)
            s.tick(o,a)
            s.tick(o,ap)
            s.label('90°',o[0]-26,o[1]-23,ORANGE,12)
        descriptions=['O est au centre de la rotation.', 'La flèche fait un quart de tour autour de O en partant de A.', 'Les marques sur les rayons indiquent que OA et OA′ ont la même longueur.', 'Les autres sommets tournent du même angle autour de O. Le triangle obtenu est relié.']
    if i == 3:
        s.poly(target,MINT,GREEN)
    if i >= (1 if key in ('translation','rotation') else 2):
        s.dot(ap,GREEN)
        s.label('A′',ap[0]+12,max(11,ap[1]-10),GREEN,12)
    return descriptions[i]

def regular(n, center, radius, start=-math.pi/2):
    return [(center[0]+radius*math.cos(start+j*2*math.pi/n),
             center[1]+radius*math.sin(start+j*2*math.pi/n)) for j in range(n)]

# Coordinates correspond to the named specimens, including non-special cases.
POLYGONS = {
    'carre': ([(107,22),(179,22),(179,94),(107,94)], (0,1,2,3), 4, [(0,1,2,3)]),
    'rectangle': ([(87,29),(199,29),(199,87),(87,87)], (0,1,2,3), 2, [(0,2),(1,3)]),
    'losange': ([(143,13),(207,58),(143,103),(79,58)], (), 2, [(0,1,2,3)]),
    'parallelogramme': ([(107,25),(202,25),(179,91),(84,91)], (), 0, [(0,2),(1,3)]),
    'trapeze': ([(110,24),(162,24),(199,92),(80,92)], (), 0, []),
    'trapeze-isocele': ([(113,24),(173,24),(203,92),(83,92)], (), 1, [(1,3)]),
    'trapeze-rectangle': ([(95,24),(156,24),(200,92),(95,92)], (0,3), 0, []),
    'triangle': ([(105,25),(204,94),(79,94)], (), 0, []),
    'triangle-equilateral': (regular(3,(143,65),52), (), 3, [(0,1,2)]),
    'triangle-isocele': ([(143,17),(200,93),(86,93)], (), 1, [(0,2)]),
    'triangle-rectangle': ([(90,25),(197,92),(90,92)], (2,), 0, []),
    'pentagone': (regular(5,(143,60),46), (), 0, []),
}

def cuboid(s, x=85, y=47, w=83, h=52, depth=(35,-26), mode='', front=LIGHT, hidden=True):
    dx,dy=depth
    pts=[(x,y),(x+w,y),(x+w,y+h),(x,y+h),(x+dx,y+dy),
         (x+w+dx,y+dy),(x+w+dx,y+h+dy),(x+dx,y+h+dy)]
    p=lambda *ids: [pts[j] for j in ids]
    s.poly(p(0,1,2,3),front)
    s.poly(p(0,4,5,1),GOLD if mode=='face' else MINT)
    s.poly(p(1,5,6,2),MINT)
    if hidden:
        for a,b in ((3,7),(4,7),(6,7)):
            s.dash(*p(a,b),ORANGE if mode=='edges' else GREY)
    if mode=='edges':
        for a,b in ((0,1),(1,2),(2,3),(3,0),(0,4),(4,5),(5,1),(5,6),(6,2)):
            s.line(*p(a,b),color=ORANGE)
    if mode=='vertices':
        for q in pts:
            s.dot(q,ORANGE)
    return pts

def solid(s, key, mode='', x=132, y=62, scale=1):
    def p(dx,dy):
        return (x+dx*scale,y+dy*scale)
    if key in ('cube','pave'):
        w=52 if key=='cube' else 79
        return cuboid(s,*p(-w/2-8,-16),w*scale,52*scale,(25*scale,-17*scale),mode)
    if key == 'sphere':
        s.ellipse(p(0,0),41*scale,41*scale,LIGHT if mode!='curve' else MINT)
        s.ellipse(p(0,0),41*scale,13*scale,None,GREY,1)
        return
    bottom=p(0,30)
    s.ellipse(bottom,39*scale,11*scale,MINT if mode in ('bases','face') else LIGHT)
    if key == 'cone':
        s.poly([p(-39,30),p(0,-42),p(39,30)],GOLD if mode=='curve' else LIGHT)
        # The rear half of the base is hidden by the curved surface.
        for start in range(180,360,25):
            b=(bottom[0]-39*scale,bottom[1]-11*scale,bottom[0]+39*scale,bottom[1]+11*scale)
            s.draw.arc(s.point(b),start,start+12,fill=ORANGE if mode in ('bases','face') else GREY,width=3)
        if mode=='vertices':
            s.dot(p(0,-42),ORANGE)
    else:
        s.box(*p(-39,-31),78*scale,61*scale,GOLD if mode=='curve' else LIGHT)
        s.ellipse(p(0,-31),39*scale,11*scale,MINT if mode in ('bases','face') else LIGHT)

def property_scene(s,key,step):
    name=key.removeprefix('propriete-')
    label,value=step.split(' : ',1)
    if name in POLYGONS:
        pts,right,axes,groups=POLYGONS[name]
        s.poly(pts)
        n=len(pts)
        if label == 'Sommets':
            for j,(x,y) in enumerate(pts):
                s.dot((x,y),ORANGE)
                s.label(j+1,x+(9 if x>=143 else -9),y+(9 if y>=58 else -9),size=10)
        elif 'Axes' in label and axes:
            if n == 3:
                for j in (range(3) if axes==3 else [0]):
                    a,b=pts[(j+1)%n],pts[(j+2)%n]
                    s.dash(pts[j],((a[0]+b[0])/2,(a[1]+b[1])/2),ORANGE)
            else:
                x0,x1=min(x for x,_ in pts),max(x for x,_ in pts)
                y0,y1=min(y for _,y in pts),max(y for _,y in pts)
                s.dash((143,y0-5),(143,y1+5),ORANGE)
                if axes>=2:
                    s.dash((x0-7,58),(x1+7,58),ORANGE)
                if axes==4:
                    s.dash(pts[0],pts[2],ORANGE)
                    s.dash(pts[1],pts[3],ORANGE)
        elif 'angle' in label.lower() or 'Angles' in label or 'hypoténuse' in value:
            if 'hypoténuse' in value:
                s.line(pts[0],pts[1],color=ORANGE,width=4)
            selected = (right if 'droit' in label else (1,2) if 'base' in label else range(n))
            for j in selected:
                s.angle(pts[j-1],pts[j],pts[(j+1)%n],square=j in right)
            if '60°' in value:
                s.label('60°',143,43,ORANGE,12)
        elif 'parallèles' in label or 'bases' in value:
            for j in (range(n) if value.startswith('2') else (0,2)):
                a,b=pts[j],pts[(j+1)%n]
                angle=math.atan2(b[1]-a[1],b[0]-a[0])%math.pi
                ux,uy=math.cos(angle),math.sin(angle)
                for offset in ([0] if j%2==0 else [-4,4]):
                    x=(a[0]+b[0])/2+offset*ux
                    y=(a[1]+b[1])/2+offset*uy
                    s.line((x-6*ux-4*uy,y-6*uy+4*ux),(x,y),
                           (x-6*ux+4*uy,y-6*uy-4*ux),color=BLUE)
        elif 'longueur' in label or 'longueur' in value or 'égaux' in value:
            for count,group in enumerate(groups,1):
                for j in group:
                    s.tick(pts[j],pts[(j+1)%n],count)
        else:
            for j,p in enumerate(pts):
                q=pts[(j+1)%n]
                s.line(p,q,color=BLUE,width=3)
                if label=='Côtés':
                    s.label(j+1,(p[0]+q[0])/2+(9 if (p[0]+q[0])/2>=143 else -9),
                            (p[1]+q[1])/2+(9 if (p[1]+q[1])/2>=58 else -9),size=10)
    elif name in ('cercle','ovale'):
        rx,ry=(42,42) if name=='cercle' else (70,34)
        p=(143,58)
        s.ellipse(p,rx,ry,LIGHT)
        if label in ('Rayon','Diamètre'):
            start=p if label=='Rayon' else (143-rx,58)
            s.line(start,(143+rx,58),color=ORANGE,width=3)
            s.dot(p)
            s.label('r' if label=='Rayon' else '2 × r',143+rx/2,46,ORANGE,12)
        if 'Axes' in label or 'axes' in label:
            s.dash((143-rx-7,58),(143+rx+7,58),ORANGE)
            s.dash((143,58-ry-7),(143,58+ry+7),ORANGE)
            if name=='cercle':
                for j in range(1,4):
                    dx,dy=rx*math.cos(j*math.pi/5),ry*math.sin(j*math.pi/5)
                    s.dash((143-dx,58-dy),(143+dx,58+dy),ORANGE)
    else:
        mode={'Faces planes':'face','Forme des faces':'face','Arêtes':'edges','Sommets':'vertices',
              'Bases planes':'bases','Forme de la base':'face','Forme d’une base':'face','Surfaces courbes':'curve'}[label]
        solid(s,name,mode,x=108)
        if name in ('pave','cube') and label=='Faces planes':
            s.label('6 faces',224,58,GREEN,13)
        if name in ('cylindre','cone') and 'Forme' in label:
            s.ellipse((221,58),26,26,MINT)
            s.label('disque',221,98,GREEN,13)
        if name in ('pave','cube') and label=='Forme des faces':
            s.box(191,40,48 if name=='pave' else 38,38,GOLD)
    if value[0].isdigit() and value[0:2] not in ('60',):
        count=value.split()[0].rstrip('.')
        s.label(count,252,58,GREEN,17)
    return step

def plane_scene(s,key,i):
    if key == 'figures-angles':
        v=(91,85)
        s.poly([v,(151,85),(91,25)],GOLD)
        s.dot(v,ORANGE)
        if i >= 1:
            s.line(v,(223,85),color=BLUE,width=3)
        if i == 2:
            p=(151,25)
            s.line(v,p,color=BLUE,width=3)
            s.angle((151,85),v,p)
            s.label('45°',120,75,BLUE,11)
        return ['Le coin droit de l’équerre est posé sur le sommet.', 'Le bord du bas de l’équerre suit un côté de l’angle.', 'Le second côté forme 45°. Il reste à l’intérieur du coin droit.'][i]
    if key in ('droites','figures-tracer-parallele'):
        y=84
        s.line((32,y),(257,y),color=BLUE)
        if key == 'droites':
            s.line((140,20),(140,105),color=BLUE)
            s.dot((140,84),ORANGE)
            if i>=1:
                s.poly([(140,84),(183,84),(140,41)],GOLD)
                s.angle((183,84),(140,84),(140,41),square=True)
            return ['Les deux droites bleues se coupent.', 'Le coin de l’équerre est placé à l’intersection.', 'Les deux côtés du coin droit suivent les droites perpendiculaires.'][i]
        ty=84 if i<2 else 44
        s.poly([(97,ty),(155,ty),(97,ty-33)],GOLD)
        if i>=1:
            s.box(74,11,23,90,MINT)
            for y in range(15,97,7):
                s.line((90,y),(97,y),width=1)
        if i==2:
            s.arrow((171,76),(171,48))
            s.line((32,44),(256,44),color=GREEN)
        return ['Le bord horizontal de l’équerre suit la droite bleue.', 'La règle verticale maintient le côté droit de l’équerre.', 'L’équerre monte contre la règle. Le trait vert est parallèle au trait bleu.'][i]
    if key == 'figures-copier-theorie':
        s.grid(24,17,6,5,17)
        s.grid(156,17,6,5,17)
        model=[(41,85),(92,68),(75,34)]
        copy=[(x+132,y) for x,y in model]
        s.poly(model)
        s.dot(model[0])
        s.dot(copy[0])
        if i>=1:
            s.arrow(model[0],(92,85))
            s.arrow((92,85),model[1])
            s.label('3',66,97,ORANGE,11)
            s.label('1',103,76,ORANGE,11)
        if i==2:
            s.poly(copy,MINT,GREEN)
            for p in copy:
                s.dot(p,GREEN)
        return ['Le sommet de départ est marqué dans chaque quadrillage.', 'Pour atteindre le second sommet, je compte 3 cases à droite et 1 en haut.', 'Les sommets correspondants sont placés et reliés.'][i]
    if key == 'figures-patron-theorie':
        cells=[(1,0),(0,1),(1,1),(2,1),(3,1),(1,2)]
        for j,(x,y) in enumerate(cells):
            s.box(32+x*27,17+y*27,27,27,MINT if i and j==2 else LIGHT)
            if i==0:
                s.label(j+1,45+x*27,30+y*27,BLUE,11)
        if i==2:
            s.arrow((152,55),(175,55))
            solid(s,'cube',x=225,scale=.72)
        return ['Le patron possède six carrés de même taille, numérotés de 1 à 6.', 'Le carré vert au milieu de la croix sert de base.', 'Les six carrés du patron recouvrent les six faces après pliage.'][i]
    if key == 'figures-familles':
        if i==0:
            s.poly([(72,86),(117,30),(172,86)])
            s.label('3 côtés',223,65,GREEN)
        if i==1:
            pts=[(46,36),(112,36),(112,83),(46,83)]
            s.poly(pts)
            s.poly([(164,36),(227,36),(210,83),(147,83)],MINT)
            for j,p in enumerate(pts):
                s.angle(pts[j-1],p,pts[(j+1)%4],square=True)
            s.tick(pts[0],pts[1])
            s.tick(pts[2],pts[3])
        if i==2:
            p=(143,58)
            s.ellipse(p,42,42,LIGHT)
            s.dot(p)
            for q in [(143,16),(185,58),(143,100)]:
                s.line(p,q,color=ORANGE)
                s.tick(p,q)
        return ['La figure fermée avec trois côtés est un triangle.', 'Le rectangle et le parallélogramme ont quatre côtés. Les coins du rectangle sont droits.', 'Trois rayons de même longueur relient le centre à des points du cercle.'][i]
    if key == 'proprietes-comparer':
        if i==0:
            s.box(47,28,59,59)
            solid(s,'cube',x=210,scale=.85)
            s.label('figure plane',76,102,size=11)
            s.label('solide',210,102,size=11)
        else:
            pts=[(61,22),(131,22),(131,92),(61,92)]
            s.poly(pts,MINT)
            for j,p in enumerate(pts):
                s.tick(p,pts[(j+1)%4])
                s.angle(pts[j-1],p,pts[(j+1)%4],square=True)
            s.equation('4 côtés égaux|4 angles droits' if i==1 else 'Carré',211)
        return ['Un carré représenté à plat et un cube avec du relief.', 'Les marques montrent quatre côtés égaux et quatre angles droits.', 'Cette combinaison de propriétés permet de nommer le carré.'][i]
    pts=[(95,21),(169,21),(169,95),(95,95)]
    s.poly(pts)
    for j,p in enumerate(pts):
        q=pts[(j+1)%4]
        if i==0:
            s.line(p,q,color=BLUE,width=3)
            s.label(j+1,(p[0]+q[0])/2,(p[1]+q[1])/2+(11 if j==0 else -11 if j==2 else 0),size=11)
        elif i==1 and key=='figures':
            s.dot(p,ORANGE)
        else:
            s.angle(pts[j-1],p,q,square=True)
            if key=='figures-classer' and i==2:
                s.tick(p,q)
    return (['Quatre côtés sont suivis et comptés.', 'Les quatre sommets sont marqués par des points.', 'Les petits carrés signalent les angles droits.'] if key=='figures'
            else ['La figure a quatre côtés.', 'Les petits carrés signalent quatre angles droits.', 'Les quatre côtés de même longueur portent la même marque. C’est un carré.'])[i]

def view_scene(s,key,i):
    if key=='figures-points-vue-theorie':
        s.grid(29,13,3,3,24)
        for x,y,fill in [(41,25,GOLD),(65,49,MINT),(89,25,LIGHT)]:
            s.box(x-7,y-7,14,14,fill)
        s.dot((65,108),ORANGE)
        if i>=1:
            s.arrow((65,106),(65,80))
        if i==2:
            for x,fill,label in [(153,GOLD,'gauche'),(199,MINT,'devant'),(246,LIGHT,'droite')]:
                s.box(x-12,42,24,24,fill)
                s.label(label,x,80,size=10)
        return ['Le point situe l’observateur au bord du plan.', 'La pointe dirige le regard vers les trois objets.',
                'Dans le sens de la flèche, l’objet vert est devant. Le jaune est à gauche et le bleu à droite.'][i]
    if key=='vues-solides-fleches':
        s.box(37,27,70,57,LIGHT)
        s.line((37,84),(107,84),color=GREEN,width=4)
        s.arrow((13,103),(42,80))
        s.label('6',26,82,size=11)
        if i>=1:
            pts=cuboid(s,165,43,54,43,(30,-20))
            s.poly([pts[j] for j in (0,1,2,3)],MINT,GREEN)
            s.line((166,58),(218,58),color=ORANGE,width=4)
        if i==2:
            s.label('Vue 6',200,102,size=12)
        return ['La flèche 6 est devant le bord vert du plan.', 'Depuis ce coin, la vue montre le dessus et deux côtés.',
                'Le côté vert et sa bande orange correspondent à la vue 6.'][i]
    # Three piles occupy three squares. Their heights are 1, 3 and 2.
    if key=='vues-solides-dessus' or key=='figures-reconstruire-vues' and i==0:
        s.grid(65,20,3,3,26)
        for x,y,fill,h in [(0,0,LIGHT,3),(1,1,MINT,1),(2,0,GOLD,2)]:
            s.box(65+26*x,20+26*y,26,26,fill)
            if i==2 or key=='figures-reconstruire-vues':
                s.label(h,78+26*x,33+26*y,size=12)
        if i==0:
            s.arrow((171,21),(142,52))
        if i==1:
            s.label('fond',195,21,GREEN,13)
            s.arrow((175,21),(148,21))
        return ('Trois cases sont occupées sur le plan du dessus.' if key=='figures-reconstruire-vues' else
            ['La vue du dessus représente les piles par des cases.', 'Le bord du fond reste en haut sur le dessin.', 'La pile de 3 cubes bleus occupe une seule case, celle de son cube du haut.'][i])
    if key=='figures-vues-cubes' and i==2:
        s.grid(96,20,3,3,26)
        for x,y,h in [(0,0,3),(1,1,1),(2,0,2)]:
            s.label(h,109+x*26,33+y*26)
        return 'Le plan indique 3, 1 et 2 cubes sur les trois cases occupées.'
    if key=='vues-solides-cote':
        for j in range(3):
            cuboid(s,114,72-19*j,22,19,(11,-8),hidden=False)
        cuboid(s,113 if i==2 else 84,73,23,20,(11,-8),front='#75c6a5',hidden=False)
        s.arrow((35,98),(100,79))
        if i==0:
            s.dot((35,98),ORANGE)
        if i==2:
            s.equation('2 cubes|dépassent',210)
        return ['L’observateur se place à l’origine de la flèche.', 'Le sens de la pointe dirige le regard vers les piles.', 'Une pile basse masque le premier niveau. Les deux cubes bleus du haut restent visibles.'][i]
    side=i==1 if key=='figures-vues-cubes' else i==2
    heights=[3,1] if side else [3,1,2]
    for x,h in enumerate(heights):
        for j in range(h):
            s.box(70+26*x,74-j*24,24,24,MINT if side else LIGHT)
        s.label(h,82+26*x,108,size=11)
    s.equation('De côté' if side else 'De face',212)
    return ('La vue de côté donne les hauteurs maximales 3 et 1 dans les rangées.' if side
            else 'La vue de face repère les hauteurs maximales 3, 1 et 2 dans les colonnes.')

def location_scene(s,key,i):
    if key=='reperage-cercles':
        p=(120,58)
        for j in range(1,4):
            s.ellipse(p,15*j,15*j,None,ORANGE if j==2 and i>=1 else GREY)
            s.label(j,119,62+15*j,size=10)
        for j in range(5):
            angle=(j-2)*math.pi/5
            end=(120+52*math.cos(angle),58+52*math.sin(angle))
            s.line(p,end,color=BLUE if j==1 else GRID)
            s.label('ABCDE'[j],end[0]+12,end[1],size=11)
        if i==2:
            s.label('★',120+30*math.cos(-math.pi/5),58+30*math.sin(-math.pi/5),GREEN)
        return ['La ligne B part du centre.', 'Je compte les cercles depuis le centre. Le deuxième est souligné.', 'L’étoile est au croisement de la ligne B et du cercle 2.'][i]
    if key in ('reperage-grilles-obliques','reperage-cases-theorie'):
        grid_y=29
        target=1 if key=='reperage-grilles-obliques' else 2
        for oblique,x in ([(False,42),(True,158)] if key=='reperage-grilles-obliques' else [(False,93)]):
            def p(col,row):
                return (x+col*25+row*(8 if oblique else 0),grid_y+row*23)
            for r in range(3):
                for c in range(3):
                    s.poly([p(c,r),p(c+1,r),p(c+1,r+1),p(c,r+1)],
                           MINT if c==1 and (i==0 or r==target) else None,GRID,1)
            for j in range(3):
                s.label('ABC'[j],*p(j+.5,-.5),size=11)
                s.label(j+1,*p(-.4,j+.5),size=11)
            if i>=1:
                s.arrow(p(1.5,0),p(1.5,target+.15))
            if i==2:
                s.label('★' if target==1 else 'Gare',*p(1.5,target+.6),GREEN,10)
        return ['La colonne B est colorée.', f'La flèche suit B jusqu’à la ligne {target+1}.',
                f'{"L’étoile" if target==1 else "La gare"} est dans la case B{target+1}.'][i]
    if key=='reperage-trajet-theorie':
        s.grid(55,17,8,5,16)
        start=(63,89)
        end=(175,25)
        s.dot(start)
        s.dot(end,GREEN)
        s.label('D',44,89,BLUE,12)
        s.label('A',193,25,GREEN,12)
        if i>=1:
            s.arrow(start,(175,89))
            s.arrow((175,89),end)
            s.equation('11 pas',227,49)
        if i==2:
            for a,b in zip([start,(63,25)],[(63,25),end]):
                s.arrow(a,b,BLUE)
            s.equation('11 pas',227,80)
        return ['D marque le départ et A l’arrivée.', 'Le premier trajet avance de 7 cases vers l’est et de 4 vers le nord.', 'Les deux trajets horizontaux et verticaux font chacun 11 pas.'][i]
    p=coordinates(s,(-4,5,-3,3),(137,58),14)
    if key=='reperage':
        s.dot(p(0,0))
        if i>=1:
            s.arrow(p(0,0),p(3,0))
            s.label(3,*p(1.5,-.55),ORANGE,12)
        if i==2:
            s.arrow(p(3,0),p(3,2))
            s.dot(p(3,2),GREEN)
            s.label('A (3 ; 2)',222,30,GREEN,12)
        return ['O est l’origine du repère.', 'La flèche avance de 3 carreaux vers la droite.', 'Depuis le troisième carreau, la flèche monte de 2. A est en (3 ; 2).'][i]
    if key=='reperage-quatre-cadrans':
        if i<2:
            s.arrow(p(0,0),p(-2,0))
        if i==1:
            s.arrow(p(-2,0),p(-2,3))
        if i==2:
            s.arrow(p(-2,3),p(-2,0))
            s.arrow(p(-2,0),p(0,0))
        if i:
            s.dot(p(-2,3))
            s.label('(−2 ; 3)',62,16,BLUE,12)
        return ['La flèche part de O et va de 2 cases vers la gauche.', 'La deuxième flèche monte de 3 cases jusqu’au point (−2 ; 3).', 'Pour retrouver O, je descends de 3 cases puis je vais de 2 cases à droite.'][i]
    s.dot(p(2,2))
    if i<2:
        s.arrow(p(2,2),p(2,0) if i==0 else p(0,2))
        s.label('x = 2' if i==0 else 'y = 2',232,68 if i==0 else 26,BLUE,12)
    else:
        s.dot(p(-2,2))
        s.line(p(-4,2),p(5,2),color=BLUE)
        s.label('y = 2',232,17,BLUE,12)
    return ['La projection sur l’axe horizontal permet de lire x = 2.', 'La projection sur l’axe vertical permet de lire y = 2.', 'Deux points de même hauteur permettent de tracer la droite y = 2.'][i]

def measurements(s,key,i):
    if key in ('regle','regle-zero'):
        from_zero=key=='regle-zero'
        s.ruler(0 if from_zero else 2,5 if from_zero else 7,i,from_zero)
        return (['La règle est parallèle au segment.', 'La flèche aligne le premier point sur la graduation 0.', 'Le deuxième point tombe sur 5 cm.']
                if from_zero else ['Le premier point tombe sur 2 cm.', 'Le deuxième point tombe sur 7 cm.', 'La longueur est la différence : 7 − 2 = 5 cm.'])[i]
    if key=='mesures-lire-echelle':
        s.box(61,10,58,94,None)
        if i==2:
            s.box(62,59,56,43,MINT,GREEN)
        for j in range(6):
            y=91-16*j
            s.line((103 if j in (0,5) else 111,y),(119,y))
            if j in (0,5):
                s.label(f'{100+20*j} mL',161,y,size=12)
        if i:
            s.label('5 intervalles' if i==1 else '140 mL',208,57,ORANGE,13)
        if i==2:
            s.arrow((168,61),(121,59))
        return ['Les deux graduations indiquées sont 100 mL et 200 mL.', 'Cinq intervalles identiques séparent 100 mL de 200 mL. Un intervalle vaut 20 mL.', 'Le niveau est deux intervalles après 100 mL, à 140 mL.'][i]
    if key=='mesures-etalon-theorie':
        for row,count in enumerate((4,6)):
            y=30+43*row
            s.label('AB'[row],36,y+9,BLUE,14)
            s.box(57,y,count*24,19,LIGHT)
            if i>=row:
                for j in range(count):
                    s.box(57+j*24,y,24,19,MINT)
                    s.label(j+1,69+j*24,y+10,size=11)
        if i==2:
            s.label('4 < 6',234,58,ORANGE)
        return ['Le même étalon est reporté quatre fois sur A.', 'Le même étalon est reporté six fois sur B.', 'La bande B est plus longue : 6 étalons contre 4.'][i]
    if key=='mesures-temps':
        p=(64,58)
        s.ellipse(p,39,39,LIGHT)
        for j in range(12):
            a=j*math.pi/6
            s.dot((64+32*math.sin(a),58-32*math.cos(a)),GREY)
        s.line(p,(83,58),color=BLUE,width=3)
        s.line(p,(64,34),color=BLUE,width=3)
        s.arc(p,44,-math.pi/2,-math.pi/2+(2*math.pi if i==1 else math.pi/2),arrow=True)
        eq=['1 h 15 min','1 h = 60 min','60 + 15|75 min'][i]
    elif key=='conversions-surfaces-volumes':
        s.grid(38,17,10,10,8,[(x,y) for x in range(10) for y in range(10)] if i else ())
        s.label('1 m',77,108,BLUE,12)
        if i==2:
            cuboid(s,160,38,65,64,(30,-27))
            for j in range(1,10):
                s.line((160,38+j*6.4),(225,38+j*6.4),(255,11+j*6.4),color=BLUE,width=1)
            s.label('10 couches',215,108,GREEN,12)
            return 'Le cube a dix couches de cent décimètres cubes, soit mille décimètres cubes.'
        eq=['1 m = 10 dm','10 × 10|100 dm²'][i]
    elif key=='mesures-melangees':
        w=13
        for j in range(34 if i==2 else 30):
            x=30+j*w/2
            s.box(x,30,w/2,16,GOLD if j>=30 else MINT,GRID)
        for j in range(4):
            s.line((30+j*65,26),(30+j*65,49),color=BLUE)
        eq=['3 cm et 4 mm','3 cm = 30 mm','30 mm + 4 mm = 34 mm'][i]
        s.equation(eq,144,77)
        return eq
    elif key=='conversions':
        s.box(28,36,79,27,LIGHT)
        for j in range(1,10):
            s.line((28+j*7.9,54),(28+j*7.9,62),width=1)
        s.label('1 m',67,78,BLUE,12)
        eq=['1 m = 100 cm','2 m × 100|200 cm','200 cm ÷ 100|2 m'][i].replace('2 m × 100','2 × 100').replace('200 cm ÷ 100','200 ÷ 100')
    else:
        s.box(28,30,76,54,MINT)
        s.label('kg' if i==0 else 'L',66,58,BLUE,19)
        eq=['1 kg = 1 000 g|× 1 000','1 L = 1 000 mL|× 1 000','mL → L|÷ 1 000'][i]
    s.equation(eq,193,59)
    return eq.replace('|','. ')

def perimeter(s,key,i):
    if key=='perimetres-cercle-theorie':
        s.ellipse((69,57),39,39,LIGHT)
        s.line((69 if i==0 else 30,57),(108,57),color=ORANGE,width=3)
        s.dot((69,57))
        eq=['2 × 3 = 6 cm','6 × 3,14|≈ 18,84 cm','18,84 ÷ (2 × 3,14)|= 3 cm'][i]
        s.equation(eq,200)
        return ('Rayon de 3 cm. Diamètre de 6 cm. ' if i==0 else 'Cercle de diamètre 6 cm. ')+eq.replace('|',' ')
    if key=='perimetres-cotes-manquants':
        pts=[(18,88),(114,88),(54,35)]
        lengths=[['?','?','?'],['?','5','4'],['6','5','4']][i]
        eq=['P = 15 cm','4 cm et 5 cm','15 − 4 − 5|= 6 cm'][i]
    elif key=='perimetres-figure-composee':
        pts=[(20,93),(120,93),(120,53),(80,53),(80,13),(20,13)]
        lengths=[[],['5','2','2','2','?','4'],['5','2','2','2','3','4']][i]
        eq=['Tour du bord','5 − 2 = 3 cm','5 + 2 + 2 + 2|+ 3 + 4 = 18 cm'][i]
        if i==1:
            s.dash((80,19),(80,91))
    elif key=='perimetres-cotes-egaux' and i<2:
        pts=[(20,61),(69,25),(118,61),(69,97)]
        lengths=[] if i==0 else ['4']*4
        eq=['4 côtés égaux','4 × 4 = 16 cm'][i]
    else:
        pts=[(21,27),(116,27),(116,87),(21,87)]
        lengths=[] if i==0 else ['5','3','5','3']
        eq=('2 × (5 + 3)|= 16 cm' if key=='perimetres-cotes-egaux'
            else ['Tout le bord','5 cm et 3 cm','5 + 3 + 5 + 3|= 16 cm'][i])
    s.poly(pts,LIGHT,ORANGE if i==0 else INK,3 if i==0 else 2)
    cx=sum(x for x,_ in pts)/len(pts)
    cy=sum(y for _,y in pts)/len(pts)
    for j,a in enumerate(pts):
        b=pts[(j+1)%len(pts)]
        if i==0:
            mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2
            s.arrow((mx,my),(mx+(b[0]-a[0])*.22,my+(b[1]-a[1])*.22))
        if lengths:
            x,y=(a[0]+b[0])/2,(a[1]+b[1])/2
            d=math.dist((cx,cy),(x,y))
            s.label(lengths[j],x+10*(x-cx)/d,y+10*(y-cy)/d,BLUE,11)
        if key=='perimetres-cotes-egaux':
            s.tick(a,b,1 if i<2 or j%2==0 else 2)
    if key=='perimetres-figure-composee' and i==1:
        s.dash((80,54),(80,92))
        s.arrow((135,13),(84,13))
    s.equation(eq,205)
    return 'Les longueurs du contour sont en centimètres. '+eq.replace('|',' ')

def measure_area(s,key,i):
    if key=='aires':
        shade=[(x,y) for x in range(5) for y in range(1 if i==0 else 3)]
        s.grid(27,25,5,3,20,shade)
        s.label('5',76,14,BLUE,12)
        if i:
            s.label('3',15,55,BLUE,12)
        eq=['5 carreaux','3 rangées','5 × 3 = 15 cm²'][i]
    elif key=='aires-bases-hauteurs':
        p=[(24,87),(114,87),(139,27),(49,27)]
        s.poly(p,LIGHT)
        if i==2:
            s.poly([p[0],p[1],p[3]],MINT,GREEN)
            s.dash(p[3],p[1])
        s.line(p[0],p[1],color=BLUE,width=3)
        s.dash((49,27),(49,87),ORANGE)
        s.line((49,78),(58,78),(58,87),color=ORANGE)
        s.label('6 cm',70,103,BLUE,12)
        s.label('4 cm',73,56,ORANGE,12)
        eq=['Base × hauteur','6 × 4 = 24 cm²','24 ÷ 2 = 12 cm²'][i]
    elif key=='aires-trapeze-theorie':
        p=[(20,84),(132,84),(101,42),(45,42)]
        s.poly(p)
        s.label('8 cm',76,99,BLUE,12)
        s.label('4 cm',73,28,BLUE,12)
        if i==2:
            s.dash((45,42),(45,84),ORANGE)
            s.line((45,75),(54,75),(54,84),color=ORANGE)
            s.label('3 cm',65,63,ORANGE,12)
        eq=['Deux bases','8 + 4 = 12 cm','12 × 3 ÷ 2|= 18 cm²'][i]
    elif key=='aires-disque-theorie':
        s.ellipse((65,58),39,39,MINT)
        s.line((65,58),(104,58),color=ORANGE,width=3)
        s.dot((65,58))
        s.label('3 cm',84,46,ORANGE,11)
        eq=['3 × 3 = 9','9 × 3,14|≈ 28,26 cm²','√(28,26 ÷ 3,14)|= 3 cm'][i]
    elif key=='aires-mesure-manquante':
        p=[(27,84),(123,84),(123,32),(27,32)] if i==0 else [(24,84),(132,84),(61,32)] if i==1 else [(24,84),(132,84),(108,32),(60,32)]
        s.poly(p,MINT)
        s.dash((61,34),(61,84),ORANGE)
        s.label('?',48,59,ORANGE)
        s.label(['6 cm','6 cm','8 cm'][i],77,101,BLUE,11)
        if i==2:
            s.label('4 cm',84,19,BLUE,11)
        eq=['24 ÷ 6 = 4 cm','(12 × 2) ÷ 6|= 4 cm','(18 × 2) ÷ (8 + 4)|= 3 cm'][i]
    else:
        s.grid(20,33,3,2,22,[(x,y) for x in range(3) for y in range(2)])
        s.grid(86,11,2,2,22,[(x,y) for x in range(2) for y in range(2)])
        s.poly([(20,33),(86,33),(86,11),(130,11),(130,55),(86,55),(86,77),(20,77)],None)
        s.dash((86,33),(86,55),ORANGE)
        if i>=1:
            s.label('3 × 2',53,94,GREEN,12)
            s.label('2 × 2',111,72,BLUE,12)
        eq=['Deux rectangles','6 cm² et 4 cm²','6 + 4 = 10 cm²'][i]
    s.equation(eq,207)
    return eq.replace('|',' ')

def volume(s,key,i):
    if key=='volumes':
        for z in range(1 if i==0 else 2):
            for y in (1,0):
                for x in range(3):
                    cuboid(s,31+x*19+y*7,75-z*16-y*6,19,16,(7,-6))
        eq=['3 × 2 = 6','2 couches de 6','6 × 2 = 12 cm³'][i]
    elif key=='volumes-base-hauteur':
        solid(s,'pave' if i!=1 else 'cylindre','bases' if i==1 else 'face',x=73,scale=.85)
        if i==2:
            s.arrow((113,34),(113,87))
            s.label('4 cm',116,100,BLUE,11)
        if i!=1:
            s.poly([(39,82),(107,82),(128,68),(60,68)],None,GREEN)
        eq=['Base rectangle','Base disque','6 cm² × 4 cm|= 24 cm³'][i]
    elif key=='volumes-cone-theorie':
        solid(s,'cone','bases',x=75)
        s.dash((75,21),(75,92),ORANGE)
        if i:
            s.label('6 cm',91,53,ORANGE,11)
        eq=['Base : 12,56 cm²','12,56 × 6|= 75,36','75,36 ÷ 3|= 25,12 cm³'][i]
    elif key=='volumes-sphere-theorie':
        solid(s,'sphere',x=75)
        s.line((75,62),(116,62),color=ORANGE,width=3)
        s.dot((75,62))
        s.label('3 cm',94,48,ORANGE,11)
        eq=['Rayon : 3 cm','3 × 3 × 3 = 27','27 × 4 × 3,14 ÷ 3|≈ 113,04 cm³'][i]
    else:
        solid(s,['pave','cone','cube'][i],'face',x=72,scale=.84)
        eq=['24 ÷ 6 = 4 cm','(25,12 × 3)|÷ 12,56 = 6 cm','27 cm³|3 × 3 × 3 = 27'][i]
        if i<2:
            s.label('?',117,58,ORANGE)
        else:
            s.label('3 cm',63,102,BLUE,11)
    s.equation(eq,210)
    return eq.replace('|',' ')

def illustration(s,key,i,step):
    if key.startswith('propriete-'):
        return property_scene(s,key,step)
    if key=='agrandissement':
        return scale_figure(s,i)
    if key in ('translation','rotation','symetrie-axiale','symetrie-centrale',
               'transformations-axes-theorie','transformations-coordonnees-theorie'):
        return transformation(s,key,i)
    if key.startswith('reperage'):
        return location_scene(s,key,i)
    if key.startswith('vues-solides') or key in ('figures-points-vue-theorie','figures-vues-cubes','figures-reconstruire-vues'):
        return view_scene(s,key,i)
    if key.startswith(('figures','droites','proprietes')):
        return plane_scene(s,key,i)
    if key.startswith(('regle','mesures','conversions')):
        return measurements(s,key,i)
    if key.startswith('perimetres'):
        return perimeter(s,key,i)
    if key.startswith('aires'):
        return measure_area(s,key,i)
    if key.startswith('volumes'):
        return volume(s,key,i)
    raise ValueError(f'Diagram missing for {key}')

def main():
    lessons=json.loads(subprocess.check_output(['node','scripts/geometry-theory-lessons.cjs'],cwd=ROOT))
    OUT.mkdir(parents=True,exist_ok=True)
    manifest={}
    for key,lesson in lessons.items():
        manifest[key]=[]
        for i,step in enumerate(lesson['steps']):
            scene=Scene()
            alt=illustration(scene,key,i,step)
            filename=f'{key}-{i+1}.png'
            scene.image.save(OUT / filename,optimize=True)
            manifest[key].append(dict(step=step,alt=alt,file=filename))
    target=ROOT / 'src/math/geometry-theory-step-images.json'
    target.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    print(f'{sum(map(len,manifest.values()))} diagrams for {len(manifest)} lessons')

if __name__ == '__main__':
    main()
