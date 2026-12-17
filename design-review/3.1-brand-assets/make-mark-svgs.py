import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont(sys.argv[1] if len(sys.argv)>1 else '../fonts/package/files/gelasio-latin-700-normal.woff')
upm=F['head'].unitsPerEm; cmap=F.getBestCmap(); gs=F.getGlyphSet(); hmtx=F['hmtx']
def text_path(s,cx,y,size,length=None):
    names=[cmap[ord(c)] for c in s]
    adv=sum(hmtx[n][0] for n in names)*size/upm
    sx=(length/adv) if length else 1.0
    x=cx-adv*sx/2
    pen=SVGPathPen(gs)
    for n in names:
        k=size/upm
        tp=TransformPen(pen,(k*sx,0,0,-k,x,y))
        gs[n].draw(tp); x+=hmtx[n][0]*k*sx
    return pen.getCommands()
def mark(color,stroke=4,line=3,gold='#C8A24C'):
    md=text_path('MD',100,100,49,88); u=text_path('U',76,190,40); f=text_path('F',124,190,40)
    return f'''<g transform="translate(28,10)">
<rect x="34" y="20" width="132" height="196" rx="1.5" fill="none" stroke="{color}" stroke-width="{stroke}"/>
<path fill="{color}" d="{md}"/>
<line x1="56" y1="120" x2="92" y2="120" stroke="{color}" stroke-width="{line}"/>
<line x1="108" y1="120" x2="144" y2="120" stroke="{color}" stroke-width="{line}"/>
<polygon points="100,113 107,120 100,127 93,120" fill="{gold}"/>
<path fill="{color}" d="{u}"/><path fill="{color}" d="{f}"/>
</g>'''
def tile(rx=52,border=True,bg='#0C0E1A',stroke=4,line=3):
    b=' stroke="rgba(255,255,255,.22)" stroke-width="6"' if border else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><title>MD UF</title><rect width="256" height="256" rx="{rx}" fill="{bg}"{b}/>{mark("#fff",stroke,line)}</svg>'
open('favicon.svg','w').write(tile())
# Small sizes: heavier strokes so the frame and divider survive 16-32px
open('favicon-small.svg','w').write(tile(stroke=9,line=7))
# iOS rounds the corners itself: square, full-bleed, no border
open('apple-touch-icon.svg','w').write(tile(rx=0,border=False))
open('mark-white.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="56 24 144 212">{mark("#fff")}</svg>')
print('ok')
# Option C (tab sizes only): same letters, divider and diamond; no frame, drawn larger.
def mark_noframe(color,line=8):
    md=text_path('MD',100,100,49,88); u=text_path('U',76,190,40); f=text_path('F',124,190,40)
    return f'''<g transform="translate(128,128) scale(1.42) translate(-100,-118)">
<path fill="{color}" d="{md}"/>
<line x1="56" y1="120" x2="92" y2="120" stroke="{color}" stroke-width="{line/1.42:.2f}"/>
<line x1="108" y1="120" x2="144" y2="120" stroke="{color}" stroke-width="{line/1.42:.2f}"/>
<polygon points="100,111 109,120 100,129 91,120" fill="#C8A24C"/>
<path fill="{color}" d="{u}"/><path fill="{color}" d="{f}"/></g>'''
open('favicon-c.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><title>MD UF</title><rect width="256" height="256" rx="52" fill="#0C0E1A"/>{mark_noframe("#fff")}</svg>')
