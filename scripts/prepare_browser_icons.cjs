const fs=require('fs'),path=require('path');
const ROOT=process.argv[2]||path.resolve(__dirname,'..');
const sharp=require(require.resolve('sharp',{paths:[ROOT]}));
(async()=>{const original=fs.readFileSync(path.join(ROOT,'public/brand/isotipo-oficial.svg'),'utf8');
if(!original.includes('viewBox="0 0 113 120"'))throw Error('Unexpected official SVG geometry; inspect before editing');
// Only the transparent canvas is made square. Every original path, clip,
// transformation and color remains byte-for-byte the official asset.
const svg=original.replace('width="113" height="120" viewBox="0 0 113 120"','width="120" height="120" viewBox="-3.5 0 120 120"');
const originalPaths=original.match(/<path\b[^>]*>/g)||[],newPaths=svg.match(/<path\b[^>]*>/g)||[];
if(JSON.stringify(originalPaths)!==JSON.stringify(newPaths))throw Error('Official paths changed');
const iconDir=path.join(ROOT,'public/icons');fs.mkdirSync(iconDir,{recursive:true});fs.writeFileSync(path.join(ROOT,'public/favicon.svg'),svg);
const frames=[];const report={officialSource:'public/brand/isotipo-oficial.svg',geometry:'Original paths and colors unchanged; transparent square canvas only',outputs:[]};
for(const size of [16,32,48,64,180,192,512]){const png=await sharp(Buffer.from(svg),{density:300}).resize(size,size).ensureAlpha().png({compressionLevel:9,adaptiveFiltering:true}).toBuffer();
let targets=[];if(size<=64){frames.push({size,png});targets.push(`public/icons/favicon-${size}.png`)}if(size===32)targets.push('public/favicon.png');if(size===180)targets.push('public/apple-touch-icon.png','public/brand/apple-touch-icon.png');if(size===192||size===512)targets.push(`public/icons/youdent-${size}.png`);
for(const target of targets)fs.writeFileSync(path.join(ROOT,target),png);
const stats=await sharp(png).stats();const data=await sharp(png).raw().toBuffer();const alpha=data.filter((_,index)=>index%4===3);if(Math.min(...alpha.subarray(0,Math.min(alpha.length,65536)))!==0)throw Error('Expected transparent pixels');
report.outputs.push({size,files:targets,bytes:png.length,opaque:stats.isOpaque,transparent:true});}
const header=Buffer.alloc(6+frames.length*16);header.writeUInt16LE(1,2);header.writeUInt16LE(frames.length,4);let offset=header.length;
frames.forEach(({size,png},i)=>{const start=6+i*16;header[start]=size===256?0:size;header[start+1]=size===256?0:size;header.writeUInt16LE(1,start+4);header.writeUInt16LE(32,start+6);header.writeUInt32LE(png.length,start+8);header.writeUInt32LE(offset,start+12);offset+=png.length});
fs.writeFileSync(path.join(ROOT,'public/favicon.ico'),Buffer.concat([header,...frames.map(f=>f.png)]));
const review=path.join(ROOT,'.local-review/production-20261112');fs.mkdirSync(review,{recursive:true});fs.writeFileSync(path.join(review,'icon-verification.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
})().catch(e=>{console.error(e);process.exitCode=1});
