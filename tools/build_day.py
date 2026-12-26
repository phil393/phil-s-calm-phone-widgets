# Builds widgets/day/widget.js: turns the pen font into paths and adds the widget code.
# Needs: pip install fonttools brotli
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
f=TTFont(ROOT/'fonts/reenie-beanie/reenie-beanie-latin-400-normal.woff2')
g=f.getGlyphSet();c=f.getBestCmap();u=f['head'].unitsPerEm
G={}
import math
def rdp(p,e=2.4):
    if len(p)<3: return p
    a,b=p[0],p[-1];L=math.dist(a,b)
    d=lambda q:abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/L if L else math.dist(a,q)
    m=max(range(1,len(p)-1),key=lambda j:d(p[j]))
    return [a,b] if d(p[m])<=e else rdp(p[:m+1])[:-1]+rdp(p[m:])
r=lambda v:round(v/u*400)
for o in list(range(32,127)):
    if o not in c or chr(o) in '*;<=>[\\]^_`{|}~': continue
    q=DecomposingRecordingPen(g);g[c[o]].draw(q);cs=[];cur=None
    k=400/u
    for op,a in q.value:
        if op=='moveTo': cur=[a[0]]; cs.append(cur)
        elif op=='lineTo': cur.append(a[0])
        elif op=='qCurveTo':
            for p,e in decomposeQuadraticSegment(a):
                b=cur[-1]
                for t in (.2,.4,.6,.8,1): cur.append(tuple((1-t)**2*b[j]+2*t*(1-t)*p[j]+t*t*e[j] for j in (0,1)))
        elif op=='curveTo': raise SystemExit('cubic')
    out='';px=py=0
    for pts in cs:
        pts=[(x*k,y*k) for x,y in pts]
        far=max(range(len(pts)),key=lambda j:math.dist(pts[0],pts[j]))
        pts=rdp(pts[:far+1])[:-1]+rdp(pts[far:]+[pts[0]])[:-1]
        for j,(x,y) in enumerate(pts):
            x,y=round(x),round(y)
            dx,dy=x-px,y-py
            if j and not(dx or dy): continue
            out+=('M' if j==0 else 'L')+'%d%s%d'%(dx,'' if dy<0 else ',',dy);px,py=x,y
        out+='Z'
    G[chr(o)]=[r(g[c[o]].width),out]
src=(ROOT/'widgets/day/src.js').read_text()
js=src.replace('__GLYPHS__',json.dumps(G,separators=(',',':')))
(ROOT/'widgets/day/widget.js').write_text(js);print(len(js))
