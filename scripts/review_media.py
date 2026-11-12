from pathlib import Path
import subprocess,json,math
from PIL import Image,ImageDraw,ImageOps
R=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');S=Path(r'C:\Users\mauri\OneDrive\Documentos\PROYECTO');F=r'C:\Users\mauri\AppData\Local\adrian-saenz-video-negocio\ffmpeg\ffmpeg.exe';items=json.loads((R/'.local-review/media-candidates.json').read_text());videos=[v for v in items if 'probe' in v and Path(v['file']).name!='Flawless.mp4'];sheets=[]
for k in range(math.ceil(len(videos)/18)):
 sheet=Image.new('RGB',(6*240,3*266),'#f7f4ee');d=ImageDraw.Draw(sheet)
 for j,v in enumerate(videos[k*18:(k+1)*18]):
  streams=v['probe']['streams'];vid=next((x for x in streams if x['codec_type']=='video'),None)
  if not vid:continue
  t=min(float(v['probe']['format']['duration'])*.45,6)
  vf='scale=360:360:force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos'
  if vid.get('color_transfer')=='arib-std-b67':vf+=',zscale=pin=2020:tin=arib-std-b67:min=2020_ncl:rin=limited:t=linear:npl=100,format=gbrpf32le,zscale=p=709,colorchannelmixer=rr=.539:gg=.55:bb=.561,tonemap=tonemap=mobius:param=0.3:desat=0:peak=5.5,zscale=t=13:m=gbr:r=full,format=gbrp'
  vf+=',format=rgb24'
  out=R/'.local-review'/f'media_{k*18+j:03}.png'
  if not out.exists():subprocess.run([F,'-v','error','-nostdin','-y','-ss',str(t),'-i',str(S/v['file']),'-an','-frames:v','1','-vf',vf,str(out)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
  im=Image.open(out);im.thumbnail((230,220));x=j%6*240;y=j//6*266;sheet.paste(im,(x+(240-im.width)//2,y));parts=Path(v['file']).parts;d.text((x+5,y+223),parts[0][:28],fill='#08193D');d.text((x+5,y+241),parts[-1][:30],fill='#08193D')
 sheet.save(R/'.local-review'/f'video-library-{k}.jpg',quality=95)
print(json.dumps({'reviewedOriginalVideos':len(videos),'contactSheets':math.ceil(len(videos)/18)}))

