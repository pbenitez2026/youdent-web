from pathlib import Path
import json,xml.etree.ElementTree as ET
import pymupdf
R=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');D=Path(r'C:\Users\mauri\OneDrive\Desktop\LOGO NUEVO\logo youdent (2).pdf');out=R/'public/brand';out.mkdir(exist_ok=True);d=pymupdf.open(D);p=d[0];items=[x for x in p.get_drawings() if x['rect'].y0>180 and x['rect'].y1<340];box=pymupdf.Rect(items[0]['rect'])
for i in items[1:]:box|=i['rect']
box+=(-5,-5,5,5);p.set_cropbox(box);svg=p.get_svg_image(text_as_path=False);(out/'youdent-oficial.svg').write_text(svg,encoding='utf8');p.get_pixmap(matrix=pymupdf.Matrix(3,3),alpha=True).save(R/'.local-review/brand-vector-check.png')
# Isotipo is the actual isolated geometry from the same official PDF, with original colours.
p.set_cropbox(pymupdf.Rect(42,190,155,310));(out/'isotipo-oficial.svg').write_text(p.get_svg_image(text_as_path=False),encoding='utf8')
print(json.dumps({'drawings':len(items),'imageElements':svg.count('<image'),'svgBytes':len(svg.encode()),'viewbox':list(box),'format':'Original PDF paths, no tracing, AI, raster embedding or font replacement'}))
