from pathlib import Path
import subprocess,json,math
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
W=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');LIB=Path(r'C:\Users\mauri\OneDrive\Documentos\PROYECTO');F=r'C:\Users\mauri\AppData\Local\adrian-saenz-video-negocio\ffmpeg\ffmpeg.exe';FP=F.replace('ffmpeg.exe','ffprobe.exe');OUT=W/'public/media';records=[]
def base_filter(src,exposure):
 j=json.loads(subprocess.check_output([FP,'-v','error','-show_streams','-of','json',str(src)]));v=next(s for s in j['streams'] if s['codec_type']=='video');vf='scale=1080:1920:flags=lanczos,fps=30'
 if v.get('color_transfer')=='arib-std-b67':vf+=f',zscale=pin=2020:tin=arib-std-b67:min=2020_ncl:rin=limited:t=linear:npl=100,format=gbrpf32le,zscale=p=709,colorchannelmixer=rr={exposure*.98}:gg={exposure}:bb={exposure*1.02},tonemap=tonemap=mobius:param=0.3:desat=0:peak={exposure*10},zscale=t=709:m=709:r=limited,format=yuv420p'
 return vf
RGB='zscale=pin=709:tin=709:min=709:rin=limited:p=709:t=13:m=gbr:r=full,format=gbrp,format=rgb24'
def poster(video,name,sec=.2):
 b=subprocess.check_output([F,'-v','error','-ss',str(sec),'-i',str(video),'-frames:v','1','-vf',RGB,'-f','rawvideo','-pix_fmt','rgb24','pipe:1']);im=Image.frombytes('RGB',(720,900),b);im.save(OUT/(name+'.webp'),'WEBP',quality=86,method=5)
def clip(src,name,start,duration,exposure):
 dest=OUT/(name+'.mp4')
 if not dest.exists():
  vf=base_filter(src,exposure)+',crop=1080:1350:0:330,scale=720:900:flags=lanczos'
  subprocess.run([F,'-v','error','-nostdin','-n','-ss',str(start),'-i',str(src),'-t',str(duration),'-an','-vf',vf,'-c:v','libx264','-preset','medium','-crf','24','-maxrate','1500k','-bufsize','3M','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-map_metadata','-1','-movflags','+faststart',str(dest)],check=True)
 poster(dest,name,min(.6,duration/3));records.append({'output':name,'source':str(src.relative_to(LIB)),'in':start,'out':start+duration,'dimensions':[720,900],'audio':False,'bytes':dest.stat().st_size,'privacy':'No legible identifying information in selected field of view','color':'HLG -> linear -> tone map desat=0 -> Rec709 SDR when required'})
clip(LIB/'10/IMG_8940.MOV','escaneo-registro',.45,5.0,.52)
clip(LIB/'PAUTA 1.1/3.MOV','escaneo-explicacion',2.0,3.8,.62)
# Original scanner footage, with a narrow tracked redaction of identifying UI fields.
src=LIB/'PAUTA 1.1/5.2.MOV';dest=OUT/'escaneo-modelo.mp4';start=10.;duration=1.9;nframes=57
if not dest.exists():
 reader=subprocess.Popen([F,'-v','error','-nostdin','-ss',str(start),'-i',str(src),'-an','-vf',base_filter(src,.45)+','+RGB,'-frames:v',str(nframes),'-f','rawvideo','-pix_fmt','rgb24','pipe:1'],stdout=subprocess.PIPE,stderr=subprocess.PIPE)
 enc=subprocess.Popen([F,'-v','error','-nostdin','-n','-f','rawvideo','-pix_fmt','rgb24','-s','720x900','-r','30','-i','pipe:0','-an','-vf','format=gbrp,zscale=pin=709:tin=13:min=gbr:rin=full:p=709:t=709:m=709:r=limited,format=yuv420p','-c:v','libx264','-preset','medium','-crf','23','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-map_metadata','-1','-movflags','+faststart',str(dest)],stdin=subprocess.PIPE,stderr=subprocess.PIPE)
 keys=[(9.8,[[-250,750],[30,726],[30,800],[-250,824]]),(10.,[[-170,705],[65,685],[70,751],[-166,773]]),(10.4,[[-80,628],[140,611],[145,673],[-75,691]]),(11.,[[-5,547],[183,531],[188,593],[-1,610]]),(11.4,[[-5,521],[190,503],[194,566],[-1,584]]),(11.7,[[-5,521],[190,503],[194,566],[-1,584]])];arr=np.array([p for t,p in keys]);times=[t for t,p in keys]
 for i in range(nframes):
  b=reader.stdout.read(1080*1920*3);assert len(b)==1080*1920*3;im=Image.frombytes('RGB',(1080,1920),b);t=start+i/30-.2;points=[(float(np.interp(t,times,arr[:,j,0])),float(np.interp(t,times,arr[:,j,1]))) for j in range(4)];m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(points,fill=255);m=m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2));im=Image.composite(im.filter(ImageFilter.GaussianBlur(10)),im,m);im=im.crop((0,330,1080,1680)).resize((720,900),Image.Resampling.LANCZOS);enc.stdin.write(im.tobytes())
 reader.stdout.close();err=reader.stderr.read();assert reader.wait()==0,err;enc.stdin.close();err=enc.stderr.read();assert enc.wait()==0,err
poster(dest,'escaneo-modelo',1.0);records.append({'output':'escaneo-modelo','source':str(src.relative_to(LIB)),'in':start,'out':start+duration,'dimensions':[720,900],'audio':False,'bytes':dest.stat().st_size,'privacy':'Tracked original UI header field redaction; dental model and anatomy untouched','color':'Original HLG converted to Rec709 SDR, desat=0'})
# Additional real photographs derived from approved originals, not flattened advertisements.
for name,src,t,exp in [('consulta-real',LIB/'PAUTA 1.1/3.MOV',2.8,.62),('modelo-estudio',LIB/'REEL2/IMG_8039.MOV',5.,.55),('consultorio-recepcion',LIB/'PAUTA 1.1/07_cierre.mp4',2.8,.55)]:
 vf=base_filter(src,exp)+','+RGB
 b=subprocess.check_output([F,'-v','error','-ss',str(t),'-i',str(src),'-an','-frames:v','1','-vf',vf,'-f','rawvideo','-pix_fmt','rgb24','pipe:1']);im=Image.frombytes('RGB',(1080,1920),b);im.save(OUT/(name+'.webp'),'WEBP',quality=85,method=5);records.append({'output':name+'.webp','source':str(src.relative_to(LIB)),'frameTime':t,'privacy':'Approved media from user; no legible identifying records','bytes':(OUT/(name+'.webp')).stat().st_size})
# A simple visual description track for each silent clip.
for name,text,seconds in [('registro','Perla utiliza el escáner intraoral en el consultorio de YouDent.',5),('modelo','Un modelo digital de las arcadas aparece en pantalla. Los identificadores se han ocultado.',1.9),('explicacion','Perla conversa con una paciente en el consultorio de YouDent.',3.8)]:
 end=f'00:00:{seconds:06.3f}';(OUT/f'escaneo-{name}.vtt').write_text('WEBVTT\n\n00:00:00.000 --> '+end+'\n'+text+'\n',encoding='utf8')
(W/'.local-review/selected-campaign-media.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf8');print(json.dumps(records,ensure_ascii=True),flush=True)
