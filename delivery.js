// Build-time only. The deployed Next app serves the generated files as static assets.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { transformSync } = require('esbuild');

module.exports = function delivery(root) {
  const dir = path.join(root, 'assets/dist');
  fs.mkdirSync(dir, {recursive:true});
  function emit(name, source, loader) {
    const {code} = transformSync(source, {loader, minify:true, target:'es2020'});
    const hash = createHash('sha256').update(code).digest('hex').slice(0,16);
    const file = name + '-' + hash + '.' + loader;
    fs.writeFileSync(path.join(dir,file),code);
    return 'assets/dist/' + file;
  }
  const read = file => fs.readFileSync(path.join(root,'assets',file),'utf8');
  const css = emit('site',read('css/style.css')+'\n'+read('css/brand-additions.css'),'css');
  const script = emit('site',read('js/script.js'),'js');
  const hero = emit('slides',read('js/slides.js'),'js');
  const variants = require('./responsive.json');
  return function render(route, html) {
    if (!route.endsWith('.html') || route==='admin-leads.html') return html;
    const prefix = route.includes('/') ? '../' : '';
    html = html.replace('assets/css/style.css',css)
      .replace(/ *<link rel="stylesheet" href="[^"]*assets\/css\/brand-additions.css">/,'')
      .replace('<script src="'+prefix+'assets/js/script.js"></script>',
        '<script defer src="'+prefix+script+'"></script>' +
        (route==='index.html' ? '<script defer src="'+hero+'"></script>' : ''));
    return html.replace(/<img src="((?:\.\.\/)?assets\/images\/optimized\/([^"]+))"[^>]*>/g,
      (tag,src,key)=>{
        const item = variants[key];
        if (!item) return tag;
        const logo = key==='logo-lockup.webp';
        if(tag.includes('logo-img--footer')) tag=tag.replace('loading="eager"','loading="lazy"');
        if(route.startsWith('services/') && tag.includes('about__img'))
          tag=tag.replace('loading="lazy"','loading="eager" fetchpriority="high"');
        const size = logo ? '76px' : key.startsWith('team/') ? '160px' :
          tag.includes('about__img') ? '(max-width: 860px) max(620px, 96vw), 640px' :
          '(max-width: 640px) max(360px, 94vw), (max-width: 1024px) max(400px, 48vw), 400px';
        const set = item.files.map(([file,w])=>prefix+file+' '+w+'w').concat(src+' '+item.width+'w');
        if(item.files.length) tag=tag.replace('<img ', '<img srcset="'+set.join(', ')+'" sizes="'+size+'" ');
        return tag;
      });
  };
};
