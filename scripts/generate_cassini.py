"""Generate original Cassini-oval SVG artwork using the defining equations."""
import cmath
import math
from pathlib import Path

ASSETS = Path(__file__).resolve().parents[1] / 'assets'

def curves(b, steps=520):
    if b < 1:
        points = [cmath.sqrt(1 + b*b*cmath.exp(2j*math.pi*i/steps)) for i in range(steps+1)]
        return [points, [-p for p in points]]
    if b == 1:
        points=[]
        for i in range(steps+1):
            t=2*math.pi*i/steps
            den=1+math.sin(t)**2
            points.append(complex(math.sqrt(2)*math.cos(t)/den, math.sqrt(2)*math.sin(t)*math.cos(t)/den))
        return [points]
    points=[]
    for i in range(steps+1):
        t=2*math.pi*i/steps
        r=math.sqrt(math.cos(2*t)+math.sqrt(b**4-math.sin(2*t)**2))
        points.append(r*cmath.exp(1j*t))
    return [points]

def path(points, cx, cy, scale, rotation):
    turn=cmath.exp(rotation*1j)
    transformed=[p*turn for p in points]
    return ' '.join(f'{"M" if i == 0 else "L"}{cx+scale*p.real:.2f},{cy-scale*p.imag:.2f}' for i,p in enumerate(transformed))+' Z'

lines=[]
for i in range(92):
    b=.15+2.75*i/91
    for points in curves(b):
        lines.append(f'<path d="{path(points,470,420,330,.47)}"/>')
for points in curves(1):
    lines.append(f'<path class="meeting" d="{path(points,470,420,330,.47)}"/>')
svg='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900">
<defs><linearGradient id="fade"><stop offset="0" stop-color="white"/><stop offset=".53" stop-color="white"/><stop offset=".8" stop-color="#858585"/><stop offset="1" stop-color="#b0b0b0"/></linearGradient><mask id="field-mask"><rect width="1440" height="900" fill="url(#fade)"/></mask></defs>
<style>path{fill:none;stroke:#c6c6c6;stroke-width:.7}path.meeting{stroke:#959595;stroke-width:.85}</style>
<g mask="url(#field-mask)">'''+''.join(lines)+'</g></svg>'
ASSETS.mkdir(parents=True, exist_ok=True)
(ASSETS/'cassini-field.svg').write_text(svg)
mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="white"/><path d="'+path(curves(1,160)[0],32,32,20,0)+'" fill="none" stroke="#111" stroke-width="2.3"/></svg>'
(ASSETS/'mark.svg').write_text(mark)
print('Generated Cassini field and favicon.')
