from pathlib import Path
import os,subprocess,json
R=Path(r'C:\Users\mauri\OneDrive\Documentos\PROYECTO');W=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');FF=r'C:\Users\mauri\AppData\Local\adrian-saenz-video-negocio\ffmpeg\ffprobe.exe';skip={'node_modules','.venv','HERRAMIENTAS','PRODUCCION','EXPORTACIONES','frames','renders','revision','__pycache__','modelos','modelos_dental','ANALISIS_FASE1'};c=[]
for root,dirs,files in os.walk(R):
 dirs[:]=[d for d in dirs if d not in skip and not d.lower().startswith(('render','analisis'))]
 for name in files:
  f=Path(root)/name
  if f.suffix.lower() not in ['.mov','.mp4','.jpg','.jpeg','.png','.webp']:continue
  item={'file':str(f.relative_to(R)),'bytes':f.stat().st_size}
  if f.suffix.lower() in ['.mov','.mp4']:
   try:
    j=json.loads(subprocess.check_output([FF,'-v','error','-show_entries','stream=codec_type,width,height,color_transfer,color_primaries:format=duration','-of','json',str(f)],timeout=20));item['probe']=j
   except Exception as e:item['error']=type(e).__name__
  c.append(item)
(W/'.local-review/media-candidates.json').write_text(json.dumps(c,ensure_ascii=False,indent=2),encoding='utf8');print(json.dumps({'candidates':len(c),'videos':[{'file':x['file'],'duration':x.get('probe',{}).get('format',{}).get('duration')} for x in c if 'probe' in x]},ensure_ascii=True))
