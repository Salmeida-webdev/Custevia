import {readFileSync,writeFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const strip=s=>s.replace(/^import .*?;\s*$/gm,'').replace(/\bexport (?=const |function |async function )/g,'');
const wrap=(file,names)=>'const {'+names.join(',')+'}=(()=>{\n'+strip(read(file))+'\nreturn {'+names.join(',')+'};\n})();\n';
const bundle=wrap('dist/config-v5.js',['roles','orgs','modules','labels','options','flows'])+wrap('dist/icons.js',['icon','brand'])+wrap('dist/exports-v5.js',['downloadReport','parseCSV'])+strip(read('dist/app-v9.js'));
writeFileSync(new URL('../dist/bundle-v9.js',import.meta.url),'(()=>{\n'+bundle+'\n})();\n');
