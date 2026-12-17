# C2: tab-size favicon. 64-unit grid (4 units = 1 px at 16, 2 units = 1 px at 32).
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import re
F=TTFont('../fonts/package/files/gelasio-latin-700-normal.woff'); gs=F.getGlyphSet(); cmap=F.getBestCmap()
def bounds(ch):
    bp=BoundsPen(gs); gs[cmap[ord(ch)]].draw(bp); return bp.bounds  # xMin,yMin,xMax,yMax
def glyph(ch,x0,x1,ytop,ybot):
    """Draw ch so its ink box fills x0..x1 and ytop..ybot (SVG y down)."""
    xmin,ymin,xmax,ymax=bounds(ch); sx=(x1-x0)/(xmax-xmin); sy=(ybot-ytop)/(ymax-ymin)
    pen=SVGPathPen(gs); tp=TransformPen(pen,(sx,0,0,-sy,x0-xmin*sx,ybot+ymin*sy)); gs[cmap[ord(ch)]].draw(tp)
    return pen.getCommands()
def svg(diamond, emb, top=(6,25), bot=(39,58), L=7, R=57):
    pass
    L,R=L,R            # letters span 50/64 = 78% of the width (+ embolden stroke ~ 81%)
    mid=(L+R)/2; gap=3
    m=glyph('M',L,mid-gap/2+1,*top); d=glyph('D',mid+gap/2+1,R,*top)
    u=glyph('U',L+2,mid-5,*bot); f=glyph('F',mid+7,R-2,*bot)
    paths=''.join(f'<path d="{p}"/>' for p in (m,d,u,f))
    letters=f'<g fill="#fff" stroke="#fff" stroke-width="{emb}" stroke-linejoin="round">{paths}</g>'
    if diamond:  # 32 px: divider split around the gold diamond, as in the mark
        div=f'<rect x="{L}" y="30" width="20" height="4" fill="#F7941D"/><rect x="{R-20}" y="30" width="20" height="4" fill="#F7941D"/><polygon points="32,27 37,32 32,37 27,32" fill="#C8A24C"/>'
    else:        # 16 px: one solid accent bar, 2 px tall
        div=f'<rect x="{L}" y="28" width="{R-L}" height="8" fill="#F7941D"/>'
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>MD UF</title><rect width="64" height="64" rx="12" fill="#0C0E1A"/>{letters}{div}</svg>'
    return re.sub(r'-?\d+\.\d+',lambda m:('%.2f'%float(m.group())).rstrip('0').rstrip('.'),s)
# C2: tall, heavy letters (about 81% of the width); 16 px without the diamond, 32 px with it
import sys
if len(sys.argv)>1:
    a=[float(x) for x in sys.argv[1:]]  # L R t0 t1 b0 b1 emb
    open('favicon-c2-32.svg','w').write(svg(True,a[6],(a[2],a[3]),(a[4],a[5]),a[0],a[1])); print('32 only'); raise SystemExit
open('favicon-c2-16.svg','w').write(svg(False,3.4,(3,25),(39,61),6,58))
open('favicon-c2-32.svg','w').write(svg(True,2.4,(3,25),(39,61),6,58))
print('ok')
