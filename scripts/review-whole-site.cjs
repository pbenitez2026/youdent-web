const fs=require('fs'),path=require('path');
const pp=require('C:/Users/mauri/AppData/Local/adrian-saenz-video-negocio/cache/npm/_npx/fc1034e01a92f15e/node_modules/puppeteer-core');
const ROOT='C:/Users/mauri/OneDrive/Desktop/youdent-web/.local-review';
const OUT=path.join(ROOT,'whole-site'); fs.mkdirSync(OUT,{recursive:true});
const delay=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const browser=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,userDataDir:path.join(ROOT,'browser-whole-site')});const report={views:[],errors:[]};try{
const p=await browser.newPage();p.on('pageerror',e=>report.errors.push(e.message));await p.setViewport({width:1440,height:1000,deviceScaleFactor:1});
await p.goto(process.env.SITE_URL||'http://127.0.0.1:3126/',{waitUntil:'networkidle0',timeout:60000});await p.evaluate(()=>document.fonts.ready);await delay(600);
for(const [name,selector] of [['hero','#inicio'],['treatments','#tratamientos'],['visit','#experiencia'],['scanner','#escaneo-3d'],['team','#equipo'],['gallery','#consultorio'],['reviews','#resenas'],['location','#ubicacion'],['closing','.closing-section']]){
 await p.$eval(selector,e=>e.scrollIntoView({block:'start',behavior:'instant'}));await delay(1400);await p.evaluate(async()=>{await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.getBoundingClientRect().bottom>0).map(i=>i.decode().catch(()=>{})))});
 await p.screenshot({path:path.join(OUT,`desktop-${name}.png`)});
}
for(const [name,width] of [['mobile',390],['small',320],['tablet',820]]){await p.setViewport({width,height:844,deviceScaleFactor:1});await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await delay(900);
 const metrics=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,broken:[...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&(!i.complete||!i.naturalWidth)).map(i=>i.currentSrc),overflow:[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return s.position!=='absolute'&&s.position!=='fixed'&&r.width>0&&r.right>innerWidth+2&&!e.closest('.reviews-belt,.team-grid')}).slice(0,12).map(e=>({tag:e.tagName,cls:e.className,rect:e.getBoundingClientRect().toJSON()}))}));report.views.push({name,...metrics});
 for(const [label,s] of [['hero','#inicio'],['treatments','#tratamientos'],['scanner','#escaneo-3d'],['team','#equipo'],['gallery','#consultorio'],['reviews','#resenas'],['closing','.closing-section']]){await p.$eval(s,e=>e.scrollIntoView({block:'start',behavior:'instant'}));await delay(1100);await p.screenshot({path:path.join(OUT,`${name}-${label}.png`)});}
}
await p.setViewport({width:1440,height:1000});await p.evaluate(()=>scrollTo(0,0));await delay(800);await p.screenshot({path:path.join(OUT,'desktop-page.png'),fullPage:true});
report.sections=await p.$$eval('main section',a=>a.map(e=>({id:e.id,height:Math.round(e.getBoundingClientRect().height)})));
}catch(e){report.errors.push(e.stack);process.exitCode=1}finally{await browser.close();fs.writeFileSync(path.join(OUT,'layout-review.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));}})();
