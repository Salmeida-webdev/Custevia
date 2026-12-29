import {roles,orgs,modules,options,flows,usernames,demoPassword} from '../dist/config-v5.js';
const enc=new TextEncoder();
const now=()=>Date.now();
const random=()=>crypto.randomUUID()+crypto.randomUUID();
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const q=(db,sql,...args)=>db.prepare(sql).bind(...args);
const read=async(db,sql,...args)=>(await q(db,sql,...args).all()).results;
const one=async(db,sql,...args)=>q(db,sql,...args).first();
const run=async(db,sql,...args)=>q(db,sql,...args).run();
const allowed={
 platform:Object.keys(modules),
 admin:Object.keys(modules).filter(k=>k!=='plans'),
 dpo:['assets','map','processing','consents','requests','permissions','documents','retention','incidents','policies','controls','audit','departments','continuity'],
 security:['assets','map','permissions','documents','events','alerts','rules','incidents','credentials','backup','continuity','controls','audit','retention'],
 employee:['assets','map','documents','permissions','requests','policies','consents','incidents'],
 auditor:['assets','map','processing','consents','requests','permissions','documents','retention','events','alerts','rules','incidents','credentials','backup','continuity','policies','controls','audit','departments']
};
const writes={
 platform:Object.keys(modules),admin:Object.keys(modules).filter(k=>!['plans','audit','events'].includes(k)),
 dpo:['assets','map','processing','consents','requests','permissions','documents','retention','incidents','policies','controls'],
 security:['map','permissions','events','alerts','rules','incidents','credentials','backup','continuity','controls'],
 employee:['assets','permissions','requests','consents','incidents'],
 auditor:[]
};
function canRead(s,k){return allowed[s.role]?.includes(k)}
function canWrite(s,k){return writes[s.role]?.includes(k)}
async function log(db,s,action,kind,target){await run(db,'INSERT INTO audit VALUES (?,?,?,?,?,?,?,?)',crypto.randomUUID(),s.workspace,s.org,s.role,action,kind,target,now())}
async function getSession(req,db){
 const token=(req.headers.get('Authorization')||'').match(/^Bearer ([a-f0-9-]{72})$/)?.[1]||'';
 if(!token)fail(401,'Entre para continuar.');
 const s=await one(db,'SELECT * FROM sessions WHERE hash=? AND expires>?',await hash(token),now());
 if(!s)fail(401,'Sessão expirada. Entre novamente.');return s;
}
async function throttle(req,db,tag){
 const key=await hash(tag+':'+(req.headers.get('CF-Connecting-IP')||'local'));
 const t=now(), exp=t+60000;
 const row=await q(db,'INSERT INTO throttle VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<=? THEN 1 ELSE count+1 END, expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING count',key,exp,t,t).first();
 if(row.count>40)fail(429,'Muitas tentativas. Tente novamente em um minuto.');
}
async function createWorkspace(db){
 const id=crypto.randomUUID(),invite=random().slice(0,24);
 await run(db,'INSERT INTO workspaces VALUES (?,?,?)',id,invite,now());return {id,invite};
}
async function companyList(db,workspace){
 const result={...orgs};
 for(const c of await read(db,'SELECT id,name FROM companies WHERE workspace=?',workspace))result[c.id]=c.name;
 return result;
}
async function scheduleRun(db,env){
 const j=await one(db,'SELECT * FROM jobs WHERE enabled=1 AND next<=? ORDER BY next LIMIT 1',now());
 if(!j)return;
 const lease=now()+3600000;
 const claim=await q(db,'UPDATE jobs SET next=? WHERE workspace=? AND org=? AND enabled=1 AND next<=? RETURNING org',lease,j.workspace,j.org,now()).first();
 if(!claim)return;
 try{
  await backup(db,{workspace:j.workspace,org:j.org,role:'Agendador'},env);
  await run(db,'UPDATE jobs SET last=?,next=? WHERE workspace=? AND org=?',now(),now()+j.interval_hours*3600000,j.workspace,j.org);
 }catch{
  await log(db,{workspace:j.workspace,org:j.org,role:'Agendador'},'Falha no backup agendado','backup','agendamento');
 }
}
const visibleSQL=`SELECT r.id,r.data,r.updated FROM records r WHERE r.org=? AND r.kind=? AND r.deleted=0 AND (r.workspace=? OR (r.workspace='*' AND NOT EXISTS (SELECT 1 FROM records o WHERE o.workspace=? AND o.org=r.org AND o.kind=r.kind AND o.id=r.id)))`;
async function rows(db,s,k){
 const rr=await read(db,visibleSQL+' ORDER BY r.updated DESC LIMIT 6000',s.org,k,s.workspace,s.workspace);
 return rr.map(r=>({id:r.id,...JSON.parse(r.data),updated:r.updated}));
}
async function item(db,s,k,id){
 const r=await one(db,visibleSQL+' AND r.id=?',s.org,k,s.workspace,s.workspace,id);
 return r?{id:r.id,...JSON.parse(r.data),updated:r.updated}:null;
}
async function put(db,s,k,id,data,deleted=0){
 await run(db,'INSERT INTO records VALUES (?,?,?,?,?,?,?) ON CONFLICT(workspace,org,kind,id) DO UPDATE SET data=excluded.data,deleted=excluded.deleted,updated=excluded.updated',s.workspace,s.org,k,id,JSON.stringify(data),deleted,now());
}
async function filterRows(db,s,k,rr){
 if(k==='permissions'&&s.role==='employee')return rr.filter(r=>r.subject==='Colaborador');
 if(k!=='documents')return rr;
 if(['platform','admin','dpo','security'].includes(s.role))return rr;
 const grants=(await rows(db,s,'permissions')).filter(p=>p.status==='Aprovado' && (!p.expires||Date.parse(p.expires)>now()) && p.subject==='Colaborador');
 const ids=new Set(grants.map(p=>p.document));
 return rr.filter(d=>['Público','Interno'].includes(d.classification)||ids.has(d.id));
}
function validate(k,b){
 if(!modules[k]||k==='audit')fail(400,'Módulo inválido.');
 if(typeof b.name!=='string'||!b.name.trim())fail(400,'Informe um nome.');
 const out={name:b.name.trim().slice(0,160)};
 for(const f of modules[k].fields){
  if(b[f]!==undefined){if(typeof b[f]!=='string'&&typeof b[f]!=='number')fail(400,'Campo inválido.');out[f]=String(b[f]).slice(0,f==='content'||f==='plan'||f==='notes'?6000:700);}
  if(options[f] && out[f] && !options[f].includes(out[f]) && !(f==='status'&&flows[k]?.includes(out[f])))fail(400,'Valor inválido em '+f);
 }
 return out;
}
async function checkDocument(db,s,id){
 const d=await item(db,s,'documents',id);
 if(!d || !(await filterRows(db,s,'documents',[d])).length)fail(403,'Documento não autorizado.');
 return d;
}
async function key(env){if(!env.BACKUP_KEY)fail(503,'Chave de backup não configurada.');return crypto.subtle.importKey('raw',Uint8Array.from(env.BACKUP_KEY.match(/../g),x=>parseInt(x,16)),{name:'AES-GCM'},false,['encrypt','decrypt'])}
function b64(bytes){let out='';for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(out)}
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function backup(db,s,env){
 const snapshot={};for(const k of Object.keys(modules).filter(k=>k!=='audit'&&k!=='events'))snapshot[k]=await rows(db,s,k);
 const raw=JSON.stringify(snapshot),iv=crypto.getRandomValues(new Uint8Array(12));
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(s.workspace+':'+s.org)},await key(env),enc.encode(raw));
 const id=crypto.randomUUID(),digest=await hash(raw);
 await run(db,'INSERT INTO backups VALUES (?,?,?,?,?,?,?)',id,s.workspace,s.org,now(),b64(iv),b64(new Uint8Array(cipher)),digest);
 await log(db,s,'Backup criado','backup',id);return {id,digest,counts:Object.fromEntries(Object.entries(snapshot).map(([k,v])=>[k,v.length]))};
}
async function restore(db,s,env,id,apply,kind,recordId){
 const b=await one(db,'SELECT * FROM backups WHERE id=? AND workspace=? AND org=?',id,s.workspace,s.org);
 if(!b)fail(404,'Backup não encontrado.');
 const start=now();
 const raw=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(b.iv),additionalData:enc.encode(s.workspace+':'+s.org)},await key(env),un64(b.ciphertext)));
 if(await hash(raw)!==b.digest)fail(409,'Falha de integridade.');
 const snap=JSON.parse(raw),disposed=await read(db,'SELECT kind,id FROM disposals WHERE workspace=? AND org=?',s.workspace,s.org);
 const blocked=new Set(disposed.map(x=>x.kind+':'+x.id));
 let recovered=0,skipped=0;const isolated={};
 for(const [k,rs] of Object.entries(snap)){
  isolated[k]=rs.filter(r=>{if(blocked.has(k+':'+r.id)){skipped++;return false}return true});
  recovered+=isolated[k].length;
 }
 if(apply){
  if(!canWrite(s,kind))fail(403,'Restauração não autorizada para este módulo.');
  if(!kind||!recordId||!isolated[kind]?.some(r=>r.id===recordId))fail(400,'Selecione um registro recuperável.');
  const {id:rid,updated,...data}=isolated[kind].find(r=>r.id===recordId);
  await put(db,s,kind,rid,data);await log(db,s,'Restauração seletiva',kind,rid);
 }
 let changed=0,latest=b.created;
 for(const [k,rs] of Object.entries(isolated)){
  const current=new Map((await rows(db,s,k)).map(r=>[r.id,r]));
  for(const r of rs){const c=current.get(r.id);if(!c||c.updated!==r.updated){changed++;if(c?.updated>latest)latest=c.updated}current.delete(r.id)}
  for(const c of current.values()){changed++;if(c.updated>latest)latest=c.updated}
 }
 const report={backup:id,recovered,skipped,inconsistent:0,changed,elapsedMs:now()-start,dataGapMs:Math.max(0,latest-b.created),mode:apply?'Seletiva':'Ambiente isolado',date:new Date().toISOString(),status:'Concluído'};
 await log(db,s,'Exercício de recuperação','backup',id);
 await put(db,s,'continuity','exercise-'+crypto.randomUUID(),{name:'Exercício de recuperação',...report,plan:JSON.stringify(report),owner:s.role});
 return report;
}
async function backupIndex(db,s,env,id){
 const b=await one(db,'SELECT * FROM backups WHERE id=? AND workspace=? AND org=?',id,s.workspace,s.org);
 if(!b)fail(404,'Backup não encontrado.');
 const raw=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(b.iv),additionalData:enc.encode(s.workspace+':'+s.org)},await key(env),un64(b.ciphertext)));
 if(await hash(raw)!==b.digest)fail(409,'Falha de integridade.');
 const snap=JSON.parse(raw),d=await read(db,'SELECT kind,id FROM disposals WHERE workspace=? AND org=?',s.workspace,s.org);
 const blocked=new Set(d.map(x=>x.kind+':'+x.id)),out={};
 for(const [k,rs] of Object.entries(snap))if(canWrite(s,k))out[k]=rs.filter(r=>!blocked.has(k+':'+r.id)).map(r=>({id:r.id,name:r.name}));
 return out;
}
function cors(req){
 const origin=req.headers.get('Origin')||'';let ok=false;
 try{const u=new URL(origin);ok=origin==='https://custevia.netlify.app'||(u.protocol==='https:'&&(/^custevia[.\-]/.test(u.hostname)&&u.hostname.endsWith('.chatgpt.site'))) || (u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname));}catch{}
 return {...(ok?{'Access-Control-Allow-Origin':origin}:{}),'Access-Control-Allow-Headers':'Authorization,Content-Type','Access-Control-Allow-Methods':'GET,POST,PUT,DELETE,OPTIONS','Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
}
export default {async scheduled(event,env){await scheduleRun(env.DB,env)},async fetch(req,env){
 const headers={...cors(req),'Content-Type':'application/json; charset=utf-8'};
 const reply=(v,status=200)=>new Response(JSON.stringify(v),{status,headers});
 try{
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  const u=new URL(req.url),p=u.pathname.split('/').filter(Boolean),db=env.DB;
  if(p[0]!=='api')return reply({service:'Custevia API',status:'online'});
  if(Number(req.headers.get('Content-Length')||0)>1000000)fail(413,'Requisição muito grande.');
  const body=async()=>{try{return await req.json()}catch{fail(400,'JSON inválido.')}};
  if(p[1]==='health')return reply({ok:!!(await one(db,'SELECT 1 AS ok'))});
  if(p[1]==='login'&&req.method==='POST'){
   await throttle(req,db,'login');const b=await body();
   if(!Object.hasOwn(roles,b.role)||b.username!==usernames[b.role]||b.password!==demoPassword)fail(401,'Perfil ou senha inválidos.');
   let w;
   if(b.resume){const old=await getSession(new Request(req.url,{headers:{Authorization:'Bearer '+b.resume}}),db);w=await one(db,'SELECT * FROM workspaces WHERE id=?',old.workspace);}
   else {if(!Object.hasOwn(orgs,b.org))fail(401,'Organização inválida.');w=await createWorkspace(db)}
   const companies=await companyList(db,w.id);if(!companies[b.org])fail(401,'Organização inválida.');
   const token=random(),s={workspace:w.id,org:b.org,role:b.role};
   await run(db,'INSERT INTO sessions VALUES (?,?,?,?,?)',await hash(token),w.id,b.org,b.role,now()+8*3600000);
   await log(db,s,'Entrada','sessions',b.role);
   return reply({token,role:b.role,org:b.org,invite:w.invite,companies:b.role==='platform'?companies:{[b.org]:companies[b.org]}});
  }
  if(p[1]==='portal-info'){
   const w=await one(db,'SELECT id FROM workspaces WHERE invite=?',u.searchParams.get('invite')||'');
   if(!w)fail(404,'Convite inválido.');return reply({companies:await companyList(db,w.id)});
  }
  if(p[1]==='portal'&&req.method==='POST'){
   await throttle(req,db,'portal');const b=await body();
   const w=await one(db,'SELECT id FROM workspaces WHERE invite=?',String(b.invite||''));
   if(!w||!(await companyList(db,w.id))[b.org])fail(400,'Convite ou empresa inválidos.');
   const types=['Confirmação','Consulta','Correção','Exclusão','Revogação','Portabilidade','Compartilhamento'];
   if(!types.includes(b.type))fail(400,'Tipo inválido.');
   const protocol='CV-'+crypto.randomUUID().slice(0,12).toUpperCase(),token=random(),s={workspace:w.id,org:b.org,role:'Titular'};
   await put(db,s,'requests',protocol,{name:protocol,type:b.type,subject:'Titular demonstrativo',notes:String(b.notes||'').slice(0,2000),status:'Recebida',due:new Date(now()+15*86400000).toISOString().slice(0,10)});
   await run(db,'INSERT INTO requests VALUES (?,?,?,?)',protocol,w.id,b.org,await hash(token));
   await log(db,s,'Solicitação recebida','requests',protocol);return reply({protocol,token});
  }
  if(p[1]==='track'&&req.method==='POST'){
   await throttle(req,db,'track');const b=await body(),r=await one(db,'SELECT * FROM requests WHERE protocol=?',String(b.protocol||''));
   if(!r||r.token_hash!==await hash(String(b.token||'')))fail(404,'Protocolo ou código inválido.');
   const d=await item(db,{workspace:r.workspace,org:r.org},'requests',r.protocol);
   return reply({protocol:r.protocol,status:d?.status,response:d?.notes||''});
  }
  let s=await getSession(req,db);
  if(p[1]==='logout'&&req.method==='POST'){await run(db,'DELETE FROM sessions WHERE hash=?',s.hash);return reply({ok:true})}
  if(p[1]==='session'){
   const companies=await companyList(db,s.workspace);
   return reply({role:s.role,org:s.org,invite:(await one(db,'SELECT invite FROM workspaces WHERE id=?',s.workspace)).invite,companies:s.role==='platform'?companies:{[s.org]:companies[s.org]}});
  }
  if(p[1]==='companies'){
   if(s.role!=='platform')fail(403,'Acesso negado.');
   if(req.method==='GET')return reply({companies:await companyList(db,s.workspace),details:await read(db,'SELECT id,name,plan FROM companies WHERE workspace=?',s.workspace)});
   if(['POST','PUT'].includes(req.method)){
    const b=await body(),name=String(b.name||'').trim().slice(0,120),plan=String(b.plan||'Essencial');
    if(!name||!['Essencial','Profissional','Corporativo'].includes(plan))fail(400,'Nome ou plano inválido.');
    const id=req.method==='PUT'?String(b.id||''):crypto.randomUUID();
    if(req.method==='PUT'&&!(await companyList(db,s.workspace))[id])fail(404,'Empresa não encontrada.');
    await run(db,'INSERT INTO companies VALUES (?,?,?,?) ON CONFLICT(workspace,id) DO UPDATE SET name=excluded.name,plan=excluded.plan',s.workspace,id,name,plan);
    await log(db,s,'Gestão de empresa','companies',id);return reply({id});
   }
  }
  if(p[1]==='switch'&&req.method==='POST'){
   const b=await body();if(s.role!=='platform'||!(await companyList(db,s.workspace))[b.org])fail(403,'Troca de empresa não autorizada.');
   await run(db,'UPDATE sessions SET org=? WHERE hash=?',b.org,s.hash);return reply({org:b.org});
  }
  if(p[1]==='dashboard'){
   const counts={},kinds=Object.keys(modules).filter(k=>k!=='audit'&&canRead(s,k));
   const counted=kinds.filter(k=>!(k==='documents'&&['employee','auditor'].includes(s.role)));
   const totals=await db.batch(counted.map(k=>q(db,'SELECT COUNT(*) AS n FROM ('+visibleSQL+')',s.org,k,s.workspace,s.workspace)));
   counted.forEach((k,i)=>counts[k]=totals[i].results[0].n);
   if(kinds.includes('documents')&&!counted.includes('documents'))counts.documents=(await filterRows(db,s,'documents',await rows(db,s,'documents'))).length;
   const incidents=canRead(s,'incidents')?await rows(db,s,'incidents'):[];
   const policies=canRead(s,'policies')?await rows(db,s,'policies'):[];
   const requests=canRead(s,'requests')?await rows(db,s,'requests'):[];
   const controls=canRead(s,'controls')?await rows(db,s,'controls'):[];
   const alerts=canRead(s,'alerts')?await rows(db,s,'alerts'):[];
   const assets=canRead(s,'assets')?await rows(db,s,'assets'):[];
   return reply({counts,openIncidents:incidents.filter(x=>!['Encerramento','Encerrado','Concluído'].includes(x.status)).length,pendingRequests:requests.filter(x=>!['Encerrada','Respondida'].includes(x.status)).length,pendingPolicies:policies.filter(x=>!['Publicado','Aprovado'].includes(x.status)).length,controlRate:controls.length?Math.round(100*controls.filter(x=>['Aprovado','Ativo','Concluído'].includes(x.status)).length/controls.length):0,alerts:alerts.filter(x=>x.status==='Novo').length,personal:assets.filter(x=>x.personal==='Sim').length,sensitive:assets.filter(x=>x.sensitive==='Sim').length,incidents:incidents.slice(0,5),recent:requests.slice(0,4),risk:incidents.reduce((a,x)=>(a[x.severity]=(a[x.severity]||0)+1,a),{}),departments:assets.reduce((a,x)=>(a[x.department]=(a[x.department]||0)+1,a),{})});
  }
  if(p[1]==='audit'){
   if(!canRead(s,'audit'))fail(403,'Acesso negado.');
   return reply({rows:await read(db,'SELECT * FROM audit WHERE workspace=? AND org=? ORDER BY at DESC LIMIT 1000',s.workspace,s.org)});
  }
  if(p[1]==='backup'&&req.method==='POST'){
   if(!canWrite(s,'backup'))fail(403,'Acesso negado.');
   const b=await body();return reply(b.action==='create'?await backup(db,s,env):await restore(db,s,env,b.id,!!b.apply,b.kind,b.recordId));
  }
  if(p[1]==='backups'){
   if(!canRead(s,'backup'))fail(403,'Acesso negado.');
   return reply({rows:await read(db,'SELECT id,created,digest FROM backups WHERE workspace=? AND org=? ORDER BY created DESC',s.workspace,s.org)});
  }
  if(p[1]==='backup-index'&&req.method==='POST'){
   if(!canWrite(s,'backup'))fail(403,'Acesso negado.');
   const b=await body();return reply(await backupIndex(db,s,env,b.id));
  }
  if(p[1]==='schedule'){
   if(!canWrite(s,'backup'))fail(403,'Acesso negado.');
   if(req.method==='GET')return reply(await one(db,'SELECT enabled,interval_hours,next,last FROM jobs WHERE workspace=? AND org=?',s.workspace,s.org)||{enabled:0,interval_hours:24,next:0,last:0});
   if(req.method==='POST'){
    const b=await body(),hours=Number(b.interval_hours);if(![24,168].includes(hours))fail(400,'Intervalo inválido.');
    await run(db,'INSERT INTO jobs VALUES (?,?,?,?,?,0) ON CONFLICT(workspace,org) DO UPDATE SET enabled=excluded.enabled,interval_hours=excluded.interval_hours,next=excluded.next',s.workspace,s.org,b.enabled?1:0,hours,now()+hours*3600000);
    await log(db,s,'Agendamento configurado','backup',String(hours));return reply({ok:true});
   }
  }
  if(p[1]==='simulate'&&req.method==='POST'){
   if(!canWrite(s,'alerts'))fail(403,'Acesso negado.');
   const id=crypto.randomUUID();await put(db,s,'events',id,{name:'Acesso incompatível simulado',type:'Acesso',severity:'Alta',department:'Tecnologia',date:new Date().toISOString(),status:'Ativo'});
   const rules=await rows(db,s,'rules'),rank=['Baixa','Média','Alta','Crítica'];
   const matched=!rules.length||rules.some(r=>r.status==='Ativo'&&(!r.type||r.type==='Acesso'||r.type==='Todos')&&rank.indexOf('Alta')>=Math.max(0,rank.indexOf(r.severity)));
   if(matched)await put(db,s,'alerts',id,{name:'Acesso incompatível simulado',type:'Acesso',severity:'Alta',owner:s.role,status:'Novo',notes:'Evento sintético para investigação.'});
   await log(db,s,'Simulação de evento',matched?'alerts':'events',id);return reply({id,alert:matched});
  }
  if(p[1]==='continuity-test'&&req.method==='POST'){
   if(!canWrite(s,'continuity'))fail(403,'Acesso negado.');
   const b=await body(),plan=await item(db,s,'continuity',b.id);
   if(!plan||!['Sistema indisponível','Fornecedor indisponível','Falha de acesso'].includes(b.scenario))fail(400,'Plano ou cenário inválido.');
   const start=performance.now(),checks=['Responsáveis','Dependências','Procedimento','Comunicação'];
   const results=Object.fromEntries(checks.map(k=>[k,['Pendente','Validado','Falhou'].includes(b.checks?.[k])?b.checks[k]:'Pendente']));
   const status=Object.values(results).every(x=>x==='Validado')?'Concluído':'Em andamento',id=crypto.randomUUID();
   const report={scenario:b.scenario,checks:results,elapsedMs:Math.round(performance.now()-start),planId:plan.id};
   await put(db,s,'continuity',id,{name:'Exercício · '+plan.name,owner:s.role,department:plan.department||'',date:new Date().toISOString().slice(0,10),status,plan:JSON.stringify(report)});
   await log(db,s,'Exercício de continuidade','continuity',id);return reply({id,...report,status});
  }
  if(p[1]==='dispose'&&req.method==='POST'){
   if(!canWrite(s,'retention')||!['platform','admin','dpo'].includes(s.role))fail(403,'Acesso negado.');
   const b=await body(),r=await item(db,s,'retention',b.id);
   if(!r||r.status!=='Aprovado'||!r.due||!Number.isFinite(Date.parse(r.due))||Date.parse(r.due)>now()||!r.document||r.reason?.toLowerCase().includes('suspens'))fail(409,'Exige prazo vencido, aprovação e ausência de suspensão.');
   if(!await item(db,s,'documents',r.document))fail(404,'Documento não encontrado.');
   await db.batch([
    q(db,'DELETE FROM versions WHERE workspace=? AND org=? AND kind=? AND target=?',s.workspace,s.org,'documents',r.document),
    q(db,'INSERT OR IGNORE INTO disposals VALUES (?,?,?,?,?)',s.workspace,s.org,'documents',r.document,now()),
    q(db,'INSERT INTO records VALUES (?,?,?,?,?,?,?) ON CONFLICT(workspace,org,kind,id) DO UPDATE SET data=excluded.data,deleted=1,updated=excluded.updated',s.workspace,s.org,'documents',r.document,'{}',1,now())
   ]);
   const {id,updated,...d}=r;await put(db,s,'retention',id,{...d,status:'Descartado'});
   await log(db,s,'Descarte autorizado','documents',r.document);return reply({ok:true});
  }
  if(p[1]==='retention-check'&&req.method==='POST'){
   if(!['platform','admin','dpo'].includes(s.role))fail(403,'Acesso negado.');
   let archived=0;const docs=new Map((await rows(db,s,'documents')).map(d=>[d.id,d]));
   for(const r of await rows(db,s,'retention')){
    if(archived>=10)break;
    if(!r.document||!Number.isFinite(Date.parse(r.due))||Date.parse(r.due)>now()||/suspens/i.test(r.reason||'')||r.status==='Descartado')continue;
    const d=docs.get(r.document);
    if(!d||d.status==='Arquivado')continue;
    const {id,updated,...data}=d;await put(db,s,'documents',id,{...data,status:'Arquivado'});
    await log(db,s,'Arquivamento por retenção','documents',id);archived++;
   }
   return reply({archived});
  }
  if(p[1]==='bulk-assets'&&req.method==='POST'){
   if(!canWrite(s,'assets')||s.role==='employee')fail(403,'Acesso negado.');
   const b=await body();if(!Array.isArray(b.rows)||!b.rows.length||b.rows.length>100)fail(400,'Informe de 1 a 100 registros.');
   const existing=new Map((await rows(db,s,'assets')).map(r=>[r.id,r]));
   const statements=b.rows.map(r=>{
    if(r.id&&!existing.has(r.id))fail(404,'Ativo não encontrado.');
    const id=r.id||crypto.randomUUID(),data=validate('assets',r);
    return q(db,'INSERT INTO records VALUES (?,?,?,?,?,?,?) ON CONFLICT(workspace,org,kind,id) DO UPDATE SET data=excluded.data,deleted=0,updated=excluded.updated',s.workspace,s.org,'assets',id,JSON.stringify(data),0,now());
   });
   await db.batch(statements);await log(db,s,'Alteração em lote','assets',String(statements.length));return reply({count:statements.length});
  }
  if(p[1]==='rotate'&&req.method==='POST'){
   if(!canWrite(s,'credentials'))fail(403,'Acesso negado.');
   const b=await body(),r=await item(db,s,'credentials',b.id);if(!r)fail(404,'Credencial não encontrada.');
   const {id,updated,...d}=r;await put(db,s,'credentials',id,{...d,expires:new Date(now()+90*86400000).toISOString().slice(0,10),reason:'Rotação demonstrativa em '+new Date().toISOString(),status:'Ativo'});
   await log(db,s,'Rotação demonstrativa','credentials',id);return reply({ok:true});
  }
  if(p[1]==='reset'&&req.method==='POST'){
   if(!['platform','admin'].includes(s.role))fail(403,'Acesso negado.');
   await db.batch(['records','audit','backups','disposals','versions','acknowledgements','requests','jobs'].map(t=>q(db,'DELETE FROM '+t+' WHERE workspace=? AND org=?',s.workspace,s.org)));
   await log(db,s,'Restauração da demonstração','workspace',s.org);return reply({ok:true});
  }
  if(p[1]==='accept'&&req.method==='POST'){
   if(!canRead(s,'policies')||s.role==='auditor')fail(403,'Acesso negado.');
   const b=await body(),r=await item(db,s,'policies',b.id);
   if(!r||r.status!=='Publicado')fail(409,'Política indisponível.');
   await run(db,'INSERT OR REPLACE INTO acknowledgements VALUES (?,?,?,?,?)',s.workspace,s.org,b.id,s.role,now());
   await log(db,s,'Aceite de política','policies',b.id);return reply({ok:true});
  }
  if(p[1]==='versions'){
   const k=p[2],id=p[3];if(!['documents','policies','incidents','requests','permissions','alerts','credentials','retention'].includes(k)||!canRead(s,k))fail(403,'Acesso negado.');
   if(k==='documents')await checkDocument(db,s,id);
   return reply({rows:await read(db,'SELECT id,at,data FROM versions WHERE workspace=? AND org=? AND kind=? AND target=? ORDER BY at DESC',s.workspace,s.org,k,id)});
  }
  if(p[1]==='records'){
   const k=p[2],id=p[3];if(!modules[k]||!canRead(s,k)||k==='audit')fail(403,'Acesso negado.');
   if(req.method==='GET'){
    let rr=await filterRows(db,s,k,await rows(db,s,k));
    if(k==='documents'&&id)await log(db,s,'Consulta','documents',id);
    if(id){const r=rr.find(x=>x.id===id);if(!r)fail(404,'Registro não encontrado.');return reply(r)}
    return reply({rows:rr});
   }
   if(!canWrite(s,k))fail(403,'Somente leitura.');
   if(req.method==='POST'||req.method==='PUT'){
    const b=await body();
    if(k==='documents'&&s.role==='employee')fail(403,'Acesso negado.');
    if(k==='permissions'&&s.role==='employee'&&b.status!=='Solicitado')fail(403,'Solicite acesso ao gestor.');
    if(k==='requests'&&s.role==='employee'&&b.status!=='Recebida')fail(403,'Solicitação inválida.');
    const previous=req.method==='PUT'?await item(db,s,k,id):null;
    if(req.method==='PUT'&&!previous)fail(404,'Registro não encontrado.');
    if(s.role==='employee'&&req.method==='PUT')fail(403,'Alteração não autorizada.');
    if(k==='documents'&&id&&await one(db,'SELECT id FROM disposals WHERE workspace=? AND org=? AND kind=? AND id=?',s.workspace,s.org,k,id))fail(409,'Documento descartado.');
    if(previous&&['documents','policies','incidents','requests','permissions','alerts','credentials','retention'].includes(k))await run(db,'INSERT INTO versions VALUES (?,?,?,?,?,?,?)',crypto.randomUUID(),s.workspace,s.org,k,id,JSON.stringify(previous),now());
    const rid=req.method==='PUT'?id:crypto.randomUUID(),d=validate(k,b);
    if(s.role==='employee'&&k==='permissions'){d.subject='Colaborador';d.status='Solicitado'}
    await put(db,s,k,rid,d);await log(db,s,req.method==='PUT'?'Alteração':'Cadastro',k,rid);return reply({id:rid});
   }
   if(req.method==='DELETE'){
    if(!['platform','admin','dpo'].includes(s.role))fail(403,'Acesso negado.');
    if(!await item(db,s,k,id))fail(404,'Registro não encontrado.');
    if(k==='documents')fail(409,'Use o fluxo de descarte autorizado.');
    await put(db,s,k,id,{},1);await log(db,s,'Exclusão',k,id);return reply({ok:true});
   }
  }
  if(p[1]==='export'&&req.method==='POST'){
   const b=await body(),k=b.kind;if(!modules[k]||!canRead(s,k))fail(403,'Acesso negado.');
   await log(db,s,'Exportação',k,'relatório');return reply({ok:true});
  }
  fail(404,'Rota não encontrada.');
 }catch(e){return reply({error:e.status?e.message:'Falha interna. Tente novamente.'},e.status||500)}
}};
