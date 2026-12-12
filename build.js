const fs=require('fs'),path=require('path');let sharp;try{sharp=require('sharp')}catch{}
const dir='content/projects';
async function webp(p){if(!p)return p;if(!sharp||!/\.(png|jpe?g)$/i.test(p))return p;const src=p.replace(/^\//,''),out=src.replace(/\.\w+$/,'.webp');
 if(fs.existsSync(src)){if(!fs.existsSync(out))await sharp(src).resize({width:1600,withoutEnlargement:true}).webp({quality:80}).toFile(out);return '/'+out}return p}
(async()=>{const a=[];for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))){const d=JSON.parse(fs.readFileSync(path.join(dir,f)));if(d.hidden)continue;
 d.slug=f.replace('.json','');d.cover=await webp(d.cover);d.gallery=await Promise.all((d.gallery||[]).map(g=>webp(g.image||g)));a.push(d)}
 a.sort((x,y)=>(x.order||99)-(y.order||99));fs.mkdirSync('data',{recursive:true});
 fs.writeFileSync('data/projects.json',JSON.stringify(a));
 fs.copyFileSync('content/settings/site.json','data/site.json');console.log(a.length,'projects')})();
