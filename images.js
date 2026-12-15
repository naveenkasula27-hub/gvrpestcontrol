// Run after changing original photos. Retain originals for dense displays.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'web/public/assets/images/optimized');
async function generate(){
  const manifest = {};
  for(const entry of fs.readdirSync(root,{recursive:true}).sort()){
    const key = entry.replaceAll('\\','/');
    if(!key.endsWith('.webp') || /[ A-Z]/.test(key) || key.startsWith('banner')) continue;
    const file = path.join(root,key);
    const {width} = await sharp(file).metadata();
    const files = [];
    const treatment = key.startsWith('services/') && key.endsWith('-treatment.webp');
    const widths = treatment ? [400,512,640,800,960] : key.startsWith('logo') ? [96,160,240] : key.startsWith('team/') ? [160] : [400,512,640,960,1280];
    for(const w of widths.filter(w=>w<width)){
      const data = await sharp(file).resize(w).webp({quality:treatment ? 84 : 92,effort:6,smartSubsample:true}).toBuffer();
      if(data.length >= fs.statSync(file).size * .93) continue;
      const rel = 'assets/responsive/'+key.slice(0,-5)+'-'+w+'.webp';
      const out = path.join(__dirname,rel);
      fs.mkdirSync(path.dirname(out),{recursive:true});
      fs.writeFileSync(out,data);
      files.push([rel,w]);
    }
    manifest[key]={width,files};
  }
  fs.writeFileSync(path.join(__dirname,'responsive.json'),JSON.stringify(manifest,null,2)+'\n');
}
generate().catch(e=>{console.error(e); process.exitCode=1});
