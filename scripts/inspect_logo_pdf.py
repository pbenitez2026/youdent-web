from pathlib import Path
import fitz,json
R=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');S=Path(r'C:\Users\mauri\OneDrive\Desktop\LOGO NUEVO\logo youdent (2).pdf');d=fitz.open(S);out=[]
for i,p in enumerate(d):
 drawings=p.get_drawings();out.append({'page':i,'rect':list(p.rect),'images':len(p.get_images()),'drawings':len(drawings),'fonts':p.get_fonts(),'text':p.get_text()[:500],'bounds':[list(x['rect']) for x in drawings[:12]]});p.get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False).save(R/'.local-review'/f'logo-pdf-{i}.png');(R/'.local-review'/f'logo-pdf-{i}.svg').write_text(p.get_svg_image(text_as_path=True),encoding='utf8')
print(json.dumps(out,ensure_ascii=True))
