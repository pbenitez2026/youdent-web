from pathlib import Path
import subprocess, json
from PIL import Image,ImageDraw

ROOT=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web')
LIB=Path(r'C:\Users\mauri\OneDrive\Documentos\PROYECTO')
F=r'C:\Users\mauri\AppData\Local\adrian-saenz-video-negocio\ffmpeg\ffmpeg.exe'
P=F.replace('ffmpeg.exe','ffprobe.exe')
OUT=ROOT/'.local-review/site-media'
OUT.mkdir(parents=True,exist_ok=True)
RGB='zscale=pin=709:tin=709:min=709:rin=limited:p=709:t=13:m=gbr:r=full,format=gbrp,format=rgb24'
selections=[('bienvenida','PAUTA 1.1/2.MOV',.4,3.2,.55),('detalle','REEL2/IMG_8116.MOV',1.,3.6,.55),('modelos','REEL2/IMG_8039.MOV',3.,3.6,.55)]
records=[]
sheet=Image.new('RGB',(900,3*376),'#eeeae4');draw=ImageDraw.Draw(sheet)
for row,(name,file,start,duration,exp) in enumerate(selections):
 src=LIB/file
 probe=json.loads(subprocess.check_output([P,'-v','error','-show_streams','-show_format','-of','json',str(src)]))
 v=next(x for x in probe['streams'] if x['codec_type']=='video')
 duration=min(duration,float(probe['format']['duration'])-start-.1)
 vf='scale=1080:1920:flags=lanczos,fps=30'
 if v.get('color_transfer')=='arib-std-b67':vf+=f',zscale=pin=2020:tin=arib-std-b67:min=2020_ncl:rin=limited:t=linear:npl=100,format=gbrpf32le,zscale=p=709,colorchannelmixer=rr={exp*.98}:gg={exp}:bb={exp*1.02},tonemap=tonemap=mobius:param=0.3:desat=0:peak={exp*10},zscale=t=709:m=709:r=limited,format=yuv420p'
 for col,t in enumerate([start,start+duration/2,start+duration-.12]):
  dest=OUT/f'{name}-{col}.png'
  if not dest.exists():subprocess.run([F,'-v','error','-nostdin','-n','-ss',str(t),'-i',str(src),'-frames:v','1','-an','-vf',vf+','+RGB,str(dest)],check=True)
  im=Image.open(dest);im.thumbnail((260,340));sheet.paste(im,(col*300+(300-im.width)//2,row*376));draw.text((col*300+12,row*376+346),f'{name} / {t:.2f}s',fill='#31263a')
 records.append({'name':name,'source':file,'start':start,'duration':duration,'filter':vf})
sheet.save(OUT/'sequence-review.jpg',quality=93)
(OUT/'selections.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps([{k:v for k,v in r.items() if k!='filter'} for r in records]))
