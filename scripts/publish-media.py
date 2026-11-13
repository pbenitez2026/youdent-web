from pathlib import Path
import subprocess,json
from PIL import Image
ROOT=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web')
LIB=Path(r'C:\Users\mauri\OneDrive\Documentos\PROYECTO')
F=r'C:\Users\mauri\AppData\Local\adrian-saenz-video-negocio\ffmpeg\ffmpeg.exe'
OUT=ROOT/'public/media'
selections=json.loads((ROOT/'.local-review/site-media/selections.json').read_text(encoding='utf8'))
RGB='zscale=pin=709:tin=709:min=709:rin=limited:p=709:t=13:m=gbr:r=full,format=gbrp,format=rgb24'
descriptions={'bienvenida':'Perla recibe a una paciente en el consultorio de YouDent.','detalle':'Perla se coloca un sistema de magnificación óptica en el consultorio.','modelos':'Manos muestran modelos dentales en un articulador.'}
for item in selections:
 name='consultorio-'+item['name'];dest=OUT/(name+'.mp4')
 if not dest.exists():subprocess.run([F,'-v','error','-nostdin','-n','-ss',str(item['start']),'-i',str(LIB/item['source']),'-t',str(item['duration']),'-an','-vf',item['filter']+',crop=1080:1350:0:160,scale=720:900:flags=lanczos','-c:v','libx264','-preset','medium','-crf','24','-maxrate','1500k','-bufsize','3M','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-map_metadata','-1','-movflags','+faststart',str(dest)],check=True)
 poster=OUT/(name+'.webp')
 if not poster.exists():
  data=subprocess.check_output([F,'-v','error','-ss',str(item['duration']/2),'-i',str(dest),'-frames:v','1','-vf',RGB,'-f','rawvideo','-pix_fmt','rgb24','pipe:1'])
  Image.frombytes('RGB',(720,900),data).save(poster,'WEBP',quality=87,method=5)
 (OUT/(name+'.vtt')).write_text(f"WEBVTT\n\n00:00:00.000 --> 00:00:{item['duration']:06.3f}\n{descriptions[item['name']]}\n",encoding='utf8')
 item['output']=f'public/media/{name}.mp4';item['bytes']=dest.stat().st_size;item['audio']=False;item['editing']='Uniform crop, HLG to SDR conversion when needed, resize and encoding. No synthetic frames or anatomy changes.'
(ROOT/'.local-review/site-media/published-media.json').write_text(json.dumps(selections,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps([{k:v for k,v in item.items() if k!='filter'} for item in selections],ensure_ascii=True))
