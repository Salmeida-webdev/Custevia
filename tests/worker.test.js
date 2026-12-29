import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import {usernames} from '../dist/config-v5.js';
import {makeDB} from './support.js';
import {parseCSV} from '../dist/exports-v5.js';
test('fluxos, isolamento, permissões, portal e recuperação',async()=>{
 const DB=makeDB(),env={DB,BACKUP_KEY:'ab'.repeat(32)};
 const call=async(path,method='GET',body,token)=>{
  const r=await worker.fetch(new Request('https://api.test/api/'+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify(body?.role?{...body,username:usernames[body.role]}:body)}:{})}),env);
  return [r.status,await r.json()];
 };
 try{
  const login=async(role,org='1')=>{const [s,d]=await call('login','POST',{role,org,password:'Custevia@2026'});assert.equal(s,200);return d};
  assert.equal((await call('login','POST',{role:'admin',org:'1',password:'errada'}))[0],401);
  const a=await login('platform'),b=await login('admin'),aud=await login('auditor'),emp=await login('employee');
  const [ds,d]=await call('dashboard','GET',null,a.token);assert.equal(ds,200);assert.ok(d.counts.assets>0);
  const [cs,c]=await call('records/assets','POST',{name:'Ativo isolado',status:'Ativo'},a.token);assert.equal(cs,200);
  const [bs,br]=await call('records/assets','GET',null,b.token);assert.equal(bs,200);assert.ok(!br.rows.some(r=>r.id===c.id));
  await call('switch','POST',{org:'2'},a.token);
  assert.ok(!(await call('records/assets','GET',null,a.token))[1].rows.some(r=>r.id===c.id));
  await call('switch','POST',{org:'1'},a.token);
  assert.equal((await call('records/assets','POST',{name:'Proibido'},aud.token))[0],403);
  assert.equal((await call('switch','POST',{org:'2'},b.token))[0],403);
  const [,doc]=await call('records/documents','POST',{name:'Restrito',classification:'Restrito',status:'Ativo'},a.token);
  assert.equal((await call('records/documents/'+doc.id,'GET',null,emp.token))[0],404);
  const [ps,p]=await call('portal','POST',{invite:a.invite,org:'1',type:'Exclusão',notes:'Teste fictício'});assert.equal(ps,200);
  const [qs,qr]=await call('track','POST',{protocol:p.protocol,token:p.token});assert.equal(qs,200);assert.equal(qr.status,'Recebida');
  assert.equal((await call('track','POST',{protocol:p.protocol,token:'errado'}))[0],404);
  const [ks,k]=await call('backup','POST',{action:'create'},a.token);assert.equal(ks,200,JSON.stringify(k));
  const [rs,r]=await call('backup','POST',{id:k.id},a.token);assert.equal(rs,200,JSON.stringify(r));assert.ok(r.recovered>0);assert.ok(r.elapsedMs>=0);
  assert.equal((await call('backup','POST',{id:k.id},b.token))[0],404);
  const [ss]=await call('simulate','POST',{},a.token);assert.equal(ss,200);
  const [vs]=await call('records/assets/'+c.id,'PUT',{name:'Alterado',status:'Ativo'},a.token);assert.equal(vs,200);
  assert.equal((await call('records/assets/'+c.id,'DELETE',null,a.token))[0],200);
  assert.equal((await call('reset','POST',{},a.token))[0],200);
  assert.equal((await call('track','POST',{protocol:p.protocol,token:p.token}))[0],404);
  assert.equal((await call('logout','POST',{},a.token))[0],200);
  assert.equal((await call('session','GET',null,a.token))[0],401);
 }finally{DB.close()}
});
test('CSV com delimitadores e aspas',()=>{
 assert.deepEqual(parseCSV('name;department\n"Contrato; A";"Jurídico"'),[{name:'Contrato; A',department:'Jurídico'}]);
});
test('retenção, descarte irreversível e recuperação seletiva',async()=>{
 const DB=makeDB(),env={DB,BACKUP_KEY:'cd'.repeat(32)};
 const call=async(path,body,token,method='POST')=>{
  const r=await worker.fetch(new Request('https://api.test/api/'+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(method==='GET'?{}:{body:JSON.stringify(body?.role?{...body,username:usernames[body.role]}:body)})}),env);
  return [r.status,await r.json()];
 };
 try{
  const [,a]=await call('login',{role:'admin',org:'1',password:'Custevia@2026'});
  const [,d]=await call('records/documents',{name:'Documento de teste',classification:'Restrito',status:'Ativo'},a.token);
  const [,b]=await call('backup',{action:'create'},a.token);
  const [,r]=await call('records/retention',{name:'Retenção de teste',document:d.id,due:'2020-01-01',status:'Aprovado',reason:'Prazo encerrado'},a.token);
  assert.equal((await call('dispose',{id:r.id},a.token))[0],200);
  const [,index]=await call('backup-index',{id:b.id},a.token);
  assert.ok(!index.documents.some(x=>x.id===d.id));
  assert.equal((await call('backup',{id:b.id,apply:true,kind:'documents',recordId:d.id},a.token))[0],400);
  const [bs,bulk]=await call('bulk-assets',{rows:[{name:'Ativo A',status:'Ativo'},{name:'Ativo B',status:'Ativo'}]},a.token);
  assert.equal(bs,200);assert.equal(bulk.count,2);
 }finally{DB.close()}
});
test('empresas e agendamento restritos ao espaço',async()=>{
 const DB=makeDB(),env={DB,BACKUP_KEY:'ab'.repeat(32)};
 const call=async(path,body,token,method='POST')=>{
  const r=await worker.fetch(new Request('https://api.test/api/'+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(method==='GET'?{}:{body:JSON.stringify(body?.role?{...body,username:usernames[body.role]}:body)})}),env);
  return [r.status,await r.json()];
 };
 try{
  const [,a]=await call('login',{role:'platform',org:'1',password:'Custevia@2026'});
  const [,b]=await call('login',{role:'admin',org:'1',password:'Custevia@2026'});
  const [cs,c]=await call('companies',{name:'Empresa nova',plan:'Essencial'},a.token);assert.equal(cs,200);
  assert.equal((await call('switch',{org:c.id},b.token))[0],403);
  assert.equal((await call('switch',{org:c.id},a.token))[0],200);
  assert.equal((await call('schedule',{enabled:true,interval_hours:24},a.token))[0],200);
  assert.equal((await call('schedule',null,b.token,'GET'))[1].enabled,0);
  await DB.prepare('UPDATE jobs SET next=0').bind().run();
  await worker.scheduled({},env,{waitUntil:p=>p}); 
  const [,j]=await call('schedule',null,a.token,'GET');assert.ok(j.last>0);
 }finally{DB.close()}
});
test('regras de alertas e exercício de continuidade respeitam permissões',async()=>{
 const DB=makeDB(),env={DB,BACKUP_KEY:'ab'.repeat(32)};
 const call=async(path,body,token)=>{
  const r=await worker.fetch(new Request('https://api.test/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body?.role?{...body,username:usernames[body.role]}:body)}),env);
  return [r.status,await r.json()];
 };
 try{
  const [,a]=await call('login',{role:'admin',org:'1',password:'Custevia@2026'});
  const [,e]=await call('login',{role:'employee',org:'1',password:'Custevia@2026'});
  const [rs]=await call('records/rules',{name:'Apenas crítica',type:'Acesso',severity:'Crítica',status:'Ativo'},a.token);assert.equal(rs,200);
  const [ss,s]=await call('simulate',{},a.token);assert.equal(ss,200);assert.equal(s.alert,false);
  const [,p]=await call('records/continuity',{name:'Plano de teste',status:'Ativo'},a.token);
  assert.equal((await call('continuity-test',{id:p.id,scenario:'Sistema indisponível'},e.token))[0],403);
  const [ts,t]=await call('continuity-test',{id:p.id,scenario:'Sistema indisponível',checks:{'Responsáveis':'Validado','Dependências':'Validado','Procedimento':'Validado','Comunicação':'Validado'}},a.token);
  assert.equal(ts,200);assert.equal(t.status,'Concluído');
 }finally{DB.close()}
});
