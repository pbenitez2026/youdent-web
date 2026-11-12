from pathlib import Path
import urllib.request,re,json
R=Path(r'C:\Users\mauri\OneDrive\Desktop\youdent-web');url='https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Fraunces:ital,wght@1,100..900&display=swap';req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36'});css=urllib.request.urlopen(req,timeout=30).read().decode();saved=[]
for family,filename in [('Manrope','Manrope-latin.woff2'),('Fraunces','Fraunces-Italic-latin.woff2')]:
 matches=[block for block in css.split('/* latin */') if re.search("font-family: '"+family+"'",block)]
 block=matches[-1];fonturl=re.search(r'url\((https://[^)]+\.woff2)\)',block).group(1);data=urllib.request.urlopen(fonturl,timeout=30).read();(R/'src/app/fonts'/filename).write_bytes(data);saved.append({'family':family,'file':filename,'bytes':len(data),'source':fonturl})
(R/'src/app/fonts/licenses/font-sources.json').write_text(json.dumps({'css':url,'files':saved},indent=2));layout=R/'src/app/layout.tsx';s=layout.read_text(encoding='utf-8-sig').replace('./fonts/Manrope.ttf','./fonts/Manrope-latin.woff2').replace('./fonts/Fraunces-Italic.ttf','./fonts/Fraunces-Italic-latin.woff2');layout.write_text(s,encoding='utf8');print(json.dumps(saved))

