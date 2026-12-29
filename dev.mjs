import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import worker from './worker/index.js';
import {makeDB} from './tests/support.js';
const DB=makeDB(),root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost:4173');
  if(u.pathname.startsWith('/api/')){
   const chunks=[];for await(const c of req)chunks.push(c);
   const r=await worker.fetch(new Request(u,{method:req.method,headers:req.headers,...(chunks.length?{body:Buffer.concat(chunks)}:{})}),{DB,BACKUP_KEY:'ab'.repeat(32)});
   res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));return;
  }
  const p=resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(root+'/'))throw Error();
  const b=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(b);
 }catch{res.writeHead(404);res.end('Não encontrado')}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
