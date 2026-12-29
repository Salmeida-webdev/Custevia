import {readFileSync,writeFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const strip=s=>s.replace(/^import .*?;\s*$/gm,'').replace(/\bexport (?=const |function |async function )/g,'');
const wrap=(file,names)=>'const {'+names.join(',')+'}=(()=>{\n'+strip(read(file))+'\nreturn {'+names.join(',')+'};\n})();\n';
const bundle=wrap('dist/config-v5.js',['roles','orgs','modules','labels','options','flows','usernames','demoPassword'])+wrap('dist/icons.js',['icon','brand'])+wrap('dist/exports-v5.js',['downloadReport','parseCSV'])+strip(read('dist/app-v9.js'));
writeFileSync(new URL('../dist/bundle-v9.js',import.meta.url),'(()=>{\n'+bundle+'\n})();\n');

import {createHash} from 'node:crypto';
const sri=p=>'sha256-'+createHash('sha256').update(read(p)).digest('base64');
const scripts=['boot-v9.js','bundle-v9.js'];
let html=read('dist/index.html').replace(/ integrity="[^"]*" crossorigin="anonymous"/g,'');
for(const file of scripts) html=html.replace('src="/'+file+'"','src="/'+file+'" integrity="'+sri('dist/'+file)+'" crossorigin="anonymous"');
writeFileSync(new URL('../dist/index.html',import.meta.url),html);
const hashes=scripts.map(f=>"'"+sri('dist/'+f)+"'").join(' ');
writeFileSync(new URL('../dist/_headers',import.meta.url),`/*
  Content-Security-Policy: default-src 'self'; script-src ${hashes} 'strict-dynamic' 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://custevia-api.treinador-jhonysmariani-941.workers.dev; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=86400
`);
