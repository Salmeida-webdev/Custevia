(()=>{
const {roles,orgs,modules,labels,options,flows,usernames,demoPassword}=(()=>{
const usernames = {platform:'plataforma@custevia.demo',admin:'empresa@custevia.demo',dpo:'dpo@custevia.demo',security:'seguranca@custevia.demo',employee:'colaborador@custevia.demo',auditor:'auditor@custevia.demo'};
const demoPassword = 'Custevia@2026';
const roles = {
 platform:'Administrador da plataforma', admin:'Administrador da empresa', dpo:'Encarregado de dados · DPO',
 security:'Analista de segurança', employee:'Colaborador', auditor:'Auditor'
};
const orgs = { '1':'Aurora Saúde', '2':'Nexo Contabilidade', '3':'Vértice Logística' };
const modules = {
 assets:{name:'Inventário',singular:'Ativo de informação',icon:'layers',group:'Governança',fields:['department','owner','origin','location','purpose','category','subjects','sharing','retention','classification','personal','sensitive','critical','controls','reviewer','status']},
 map:{name:'Mapa de dados',singular:'Componente',icon:'network',group:'Governança',fields:['type','department','description','links','risks','controls','status','x','y']},
 processing:{name:'Tratamentos',singular:'Operação de tratamento',icon:'shield',group:'Governança',fields:['department','purpose','legal','operator','controls','status']},
 consents:{name:'Consentimentos',singular:'Consentimento',icon:'check',group:'Governança',fields:['subject','purpose','date','status']},
 requests:{name:'Titulares',singular:'Solicitação',icon:'inbox',group:'Governança',fields:['type','subject','owner','due','notes','status']},
 permissions:{name:'Acessos',singular:'Permissão',icon:'key',group:'Proteção',fields:['subject','document','department','classification','reason','expires','status']},
 documents:{name:'Documentos',singular:'Documento',icon:'file',group:'Proteção',fields:['department','classification','owner','location','retention','version','content','status']},
 retention:{name:'Retenção e descarte',singular:'Política de retenção',icon:'clock',group:'Proteção',fields:['document','due','reason','owner','status']},
 events:{name:'Eventos',singular:'Evento',icon:'activity',group:'Segurança',fields:['type','department','severity','date','description','status']},
 alerts:{name:'Alertas',singular:'Alerta',icon:'bell',group:'Segurança',fields:['type','severity','owner','notes','status']},
 rules:{name:'Regras de monitoramento',singular:'Regra de monitoramento',icon:'sliders',group:'Segurança',fields:['type','severity','description','status']},
 incidents:{name:'Incidentes',singular:'Incidente',icon:'alert',group:'Segurança',fields:['type','department','date','origin','quantity','severity','owner','plan','evidence','decisions','status']},
 credentials:{name:'Credenciais',singular:'Credencial demonstrativa',icon:'lock',group:'Segurança',fields:['location','owner','expires','reason','status']},
 backup:{name:'Recuperação',singular:'Política de backup',icon:'database',group:'Continuidade',fields:['owner','rto','rpo','expires','status']},
 continuity:{name:'Continuidade',singular:'Plano de continuidade',icon:'repeat',group:'Continuidade',fields:['owner','department','location','severity','plan','controls','date','status']},
 policies:{name:'Políticas',singular:'Política interna',icon:'book',group:'Conformidade',fields:['owner','department','version','content','expires','status']},
 controls:{name:'Controles',singular:'Controle',icon:'target',group:'Conformidade',fields:['type','owner','department','evidence','plan','status']},
 members:{name:'Equipe',singular:'Colaborador',icon:'users',group:'Administração',fields:['department','role','status']},
 departments:{name:'Departamentos',singular:'Departamento',icon:'grid',group:'Administração',fields:['owner','description','status']},
 plans:{name:'Planos',singular:'Plano',icon:'book',group:'Administração',fields:['description','status']},
 audit:{name:'Auditoria',singular:'Registro de auditoria',icon:'history',group:'Conformidade',fields:[]}
};
const labels = {department:'Departamento',owner:'Responsável',origin:'Origem',location:'Local de armazenamento',purpose:'Finalidade',category:'Categoria',subjects:'Grupos envolvidos',sharing:'Compartilhamentos',retention:'Prazo de retenção',classification:'Classificação',personal:'Dados pessoais',sensitive:'Dados sensíveis',critical:'Informação crítica',controls:'Controles',reviewer:'Revisor',status:'Status',type:'Tipo',description:'Descrição',links:'Conexões (IDs separados por vírgula)',risks:'Riscos',legal:'Base legal informada',operator:'Operador',subject:'Titular ou colaborador',date:'Data',due:'Prazo',notes:'Observações',document:'Documento',reason:'Justificativa',expires:'Vencimento',version:'Versão',content:'Conteúdo demonstrativo',severity:'Severidade',quantity:'Quantidade',plan:'Plano de ação',evidence:'Evidências',decisions:'Decisões',rto:'RTO (minutos)',rpo:'RPO (minutos)',role:'Perfil'};
const options = {classification:['Público','Interno','Confidencial','Restrito'],severity:['Baixa','Média','Alta','Crítica'],personal:['Sim','Não'],sensitive:['Sim','Não'],critical:['Sim','Não'],status:['Ativo','Em análise','Pendente','Aprovado','Publicado','Em andamento','Concluído','Arquivado','Revogado','Encerrado']};
const flows = {
 requests:['Recebida','Verificação de identidade simulada','Em análise','Aguardando providências','Respondida','Encerrada'],
 incidents:['Identificação','Triagem','Contenção','Investigação','Recuperação','Revisão','Encerramento'],
 alerts:['Novo','Reconhecido','Em investigação','Procedente','Falso positivo','Concluído'],
 permissions:['Solicitado','Aprovado','Revogado'],
 policies:['Rascunho','Em análise','Aprovado','Publicado'],
 retention:['Pendente','Em análise','Aprovado','Descartado']
};

return {roles,orgs,modules,labels,options,flows,usernames,demoPassword};
})();
const {icon,brand}=(()=>{
const paths={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/>',
 shield:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4Z"/><path d="m8 12 3 3 5-6"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 inbox:'<path d="M3 13 6 4h12l3 9v7H3v-7Zm0 0h6l2 3h2l2-3h6"/>',
 key:'<circle cx="8" cy="9" r="5"/><path d="m12 13 8 8m-4-4 3-3m-5 1 2-2"/>',
 file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
 activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
 bell:'<path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4l-2 4Zm5 3h4"/>',
 alert:'<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3h.01"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v3"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
 repeat:'<path d="M20 8a8 8 0 0 0-14-2L3 9m0-5v5h5m-4 7a8 8 0 0 0 14 2l3-3m0 5v-5h-5"/>',
 book:'<path d="M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2V4Zm9 2v15"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 users:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m1-17a4 4 0 0 1 0 8m1 3a6 6 0 0 1 4 6"/>',
 history:'<path d="M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5m4-2v6l4 3"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 download:'<path d="M12 2v14m-5-5 5 5 5-5M3 18v4h18v-4"/>',
 sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="9" cy="18" r="2" fill="currentColor"/>',
 building:'<path d="M4 22V4h12v18m0-13h4v13M2 22h20M8 8h4m-4 4h4m-4 4h4"/>',
 logout:'<path d="M10 3H4v18h6m4-14 5 5-5 5m-6-5h11"/>',
 chart:'<path d="M3 3v18h19M7 16l4-5 4 3 6-9"/>',
 edit:'<path d="m4 16 12-12 4 4L8 20l-5 1 1-5Zm10-10 4 4"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 refresh:'<path d="M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5m-4 7a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/>'
};
function icon(name,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.grid)+'</svg>'}
const brand=(small=false)=>'<span class="brand '+(small?'small':'')+'"><img src="/assets/custevia-logo.png" alt="Custevia" width="900" height="209"></span>';

return {icon,brand};
})();
const {downloadReport,parseCSV}=(()=>{

const enc=new TextEncoder();
const xml=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
function save(bytes,type,name){const u=URL.createObjectURL(new Blob([bytes],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function parseCSV(text){
 text=text.replace(/^\uFEFF/,'');const first=text.split(/\r?\n/)[0],sep=first.includes(';')?';':',';
 const rows=[];let row=[],val='',quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){val+='"';i++}else quoted=!quoted}
  else if(c===sep&&!quoted){row.push(val);val=''}
  else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(val);if(row.some(Boolean))rows.push(row);row=[];val=''}
  else val+=c;
 }
 if(quoted)throw Error('CSV com aspas não fechadas.');
 row.push(val);if(row.some(Boolean))rows.push(row);
 const head=rows.shift()?.map(x=>x.trim())||[];return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]||''])));
}
function crc32(a){let c=-1;for(const b of a){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^-1)>>>0}
function zip(files){
 let offset=0,parts=[],central=[];
 const header=(size,fields)=>{const a=new Uint8Array(size),v=new DataView(a.buffer);for(const [p,n,w] of fields){if(w===2)v.setUint16(p,n,true);else v.setUint32(p,n,true)}return a};
 for(const [name,body] of Object.entries(files)){
  const n=enc.encode(name),b=enc.encode(body),crc=crc32(b);
  const h=header(30,[[0,0x04034b50,4],[4,20,2],[14,crc,4],[18,b.length,4],[22,b.length,4],[26,n.length,2]]);
  parts.push(h,n,b);
  const c=header(46,[[0,0x02014b50,4],[4,20,2],[6,20,2],[16,crc,4],[20,b.length,4],[24,b.length,4],[28,n.length,2],[42,offset,4]]);
  central.push(c,n);offset+=h.length+n.length+b.length;
 }
 const size=central.reduce((a,b)=>a+b.length,0),end=header(22,[[0,0x06054b50,4],[8,Object.keys(files).length,2],[10,Object.keys(files).length,2],[12,size,4],[16,offset,4]]);
 return new Blob([...parts,...central,end]);
}
function col(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
function xlsx(grid){
 const sheet='<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+grid.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+col(j)+(i+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>';
 return zip({
 '[Content_Types].xml':'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
 '_rels/.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
 'xl/workbook.xml':'<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Relatório" sheetId="1" r:id="rId1"/></sheets></workbook>',
 'xl/_rels/workbook.xml.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
 'xl/worksheets/sheet1.xml':sheet
 });
}
function pdf(title,records){
 const ascii=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,' ').replace(/[\\()]/g,'\\$&');
 const lines=[title,'Custevia - Relatorio demonstrativo',new Date().toLocaleString('pt-BR'),''];
 for(const r of records){
  const entries=Object.entries(r).filter(([k,v])=>v!==null&&v!==undefined&&v!=='');
  for(const [k,v] of entries){
   const words=((labels[k]||k)+': '+String(v)).replace(/[\r\n]+/g,' ').split(' ');
   let line='';for(const word of words){
    const chunks=word.match(/.{1,85}/g)||[''];
    for(const w of chunks){if((line+' '+w).length>90){lines.push(line);line=''}line+=(line?' ':'')+w}
   }if(line)lines.push(line);
  }
  lines.push('');
 }
 const pages=[];for(let i=0;i<lines.length;i+=48)pages.push(lines.slice(i,i+48));
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
 const ids=[];for(const page of pages){
  const id=objs.length+1,streamId=id+1;ids.push(id);
  const stream='BT /F1 10 Tf 40 800 Td 15 TL '+page.map(l=>'('+ascii(l)+') Tj T*').join(' ')+' ET';
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents '+streamId+' 0 R >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream');
 }
 objs[1]='<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+ids.length+' >>';
 let out='%PDF-1.4\n',offsets=[0];objs.forEach((o,i)=>{offsets.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 const x=out.length;out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF';
 return out;
}
function downloadReport(k,rs,format){
 const fields=[...new Set(['id','name',...(modules[k]?.fields||['action','kind','actor','at'])])];
 const grid=[fields.map(f=>labels[f]||f),...rs.map(r=>fields.map(f=>r[f]??''))];
 if(format==='xlsx')save(xlsx(grid),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',k+'.xlsx');
 else if(format==='pdf')save(pdf(modules[k]?.name||k,rs),'application/pdf',k+'.pdf');
 else{
  const safe=v=>{let s=String(v??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
  save('\uFEFF'+grid.map(r=>r.map(safe).join(';')).join('\r\n'),'text/csv;charset=utf-8',k+'.csv');
 }
}

return {downloadReport,parseCSV};
})();



const API=['localhost','127.0.0.1'].includes(location.hostname)?'/api':'https://custevia-api.treinador-jhonysmariani-941.workers.dev/api';
const root=document.querySelector('#app'),overlay=document.querySelector('#overlay'),toast=document.querySelector('#toast');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeStorage={getItem(k){try{return sessionStorage.getItem(k)}catch{return null}},setItem(k,v){try{sessionStorage.setItem(k,v)}catch{}},removeItem(k){try{sessionStorage.removeItem(k)}catch{}}};
const state={token:safeStorage.getItem('custevia-token')||'',session:null,page:'home',records:[],filter:'',status:'',offset:0,selected:null,menu:false,dashboard:null};
const selectedAssets=new Set();
const baseOrgs={...orgs};
const mergeCompanies=c=>{for(const k of Object.keys(orgs))delete orgs[k];Object.assign(orgs,baseOrgs,c||{})};
const access={
 platform:Object.keys(modules),admin:Object.keys(modules).filter(k=>k!=='plans'),
 dpo:['assets','map','processing','consents','requests','permissions','documents','retention','incidents','policies','controls','audit','departments','continuity'],
 security:['assets','map','permissions','documents','events','alerts','rules','incidents','credentials','backup','continuity','controls','audit','retention'],
 employee:['assets','map','documents','permissions','requests','policies','consents','incidents'],
 auditor:['assets','map','processing','consents','requests','permissions','documents','retention','events','alerts','rules','incidents','credentials','backup','continuity','policies','controls','audit','departments']
};
const writable={platform:Object.keys(modules),admin:Object.keys(modules).filter(k=>!['plans','audit','events'].includes(k)),dpo:['assets','map','processing','consents','requests','permissions','documents','retention','incidents','policies','controls'],security:['map','permissions','events','alerts','rules','incidents','credentials','backup','continuity','controls'],employee:['assets','permissions','requests','consents','incidents'],auditor:[]};
const can=k=>writable[state.session?.role]?.includes(k);
const fmt=n=>Number(n||0).toLocaleString('pt-BR');
const footer=()=>'<footer class="footer"><span>Desenvolvido por LMX Soluções Digitais/Segundo Almeida</span><span>Custevia · DEMO</span></footer>';
const btn=(label,act,ico='',cls='',extra='')=>'<button type="button" class="btn '+cls+'" data-action="'+act+'" '+extra+'>'+(ico?icon(ico,18):'')+esc(label)+'</button>';
const pill=v=>'<span class="pill '+(/Crítica|Restrito|Revogado|Descartado/.test(v)?'bad':/Pendente|análise|Novo|Recebida|Alta|Solicitado/.test(v)?'warn':'')+'"><i class="dot"></i>'+esc(v||'Sem status')+'</span>';
let timer;function tell(s){toast.textContent=s;clearTimeout(timer);timer=setTimeout(()=>toast.textContent='',4000)}
const responseCache=new Map(),inflight=new Map();let cacheGeneration=0;
async function api(path,method='GET',body){
 const cacheable=method==='GET'&&(path==='dashboard'||/^records\/[a-z]+$/.test(path));
 const generation=cacheGeneration,key=state.token+'|'+path,entry=responseCache.get(key);
 if(cacheable&&entry&&Date.now()-entry.at<30000)return entry.data;
 if(cacheable&&inflight.has(key))return inflight.get(key);
 const task=requestAPI(path,method,body).then(data=>{
  if(method!=='GET'){cacheGeneration++;responseCache.clear();inflight.clear()}
  if(cacheable&&generation===cacheGeneration&&key.startsWith(state.token+'|')){if(responseCache.size>=12)responseCache.delete(responseCache.keys().next().value);responseCache.set(key,{at:Date.now(),data})}
  return data;
 }).finally(()=>{if(inflight.get(key)===task)inflight.delete(key)});
 if(cacheable)inflight.set(key,task);return task;
}
async function requestAPI(path,method='GET',body){
 const r=await fetch(API+'/'+path,{method,signal:AbortSignal.timeout(path==='login'?20000:12000),headers:{...(state.token?{Authorization:'Bearer '+state.token}:{}),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 let data;try{data=await r.json()}catch{throw Error('Resposta inválida da API.')}
 if(!r.ok){if(r.status===401&&state.session){state.token='';state.session=null;safeStorage.removeItem('custevia-token');location.hash='#login'}throw Error(data.error||'Falha na operação.')}return data;
}
function modal(title,body){overlay.innerHTML='<div class="overlay"><section class="modal" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modal-head"><h3>'+esc(title)+'</h3><button class="iconbtn" data-action="close" aria-label="Fechar">'+icon('close')+'</button></div>'+body+'</section></div>';overlay.querySelectorAll('form').forEach(f=>f.method='post');overlay.querySelector('input,select,button')?.focus()}
function close(){overlay.innerHTML=''}
function go(page){close();state.menu=false;location.hash='#'+page}
const photo=n=>'/assets/editorial-'+n+'.webp';
const roleInfo={
 platform:['01','Gestão de empresas e planos'],
 admin:['02','Equipe, departamentos e aprovações'],
 dpo:['03','Privacidade e direitos dos titulares'],
 security:['04','Eventos, riscos e recuperação'],
 employee:['05','Documentos e solicitações'],
 auditor:['06','Consulta de evidências e relatórios']
};
const modulesForRole={platform:'Plataforma',admin:'Empresa',dpo:'Privacidade',security:'Segurança',employee:'Operação',auditor:'Auditoria'};
function publicHeader(){
 return '<header class="public-nav"><a href="#home" aria-label="Custevia · Início">'+brand()+'</a><nav class="navlinks" aria-label="Navegação principal"><a href="#recursos">Soluções</a><a href="#fluxo">Como funciona</a><a href="#explorador">Módulos</a><a href="#setores">Setores</a><a href="#portal">Portal do titular</a></nav><div class="actions">'+btn('Acessar plataforma','login','lock','primary')+'</div></header>';
}
function landing(){
 root.innerHTML='<div class="landing">'+publicHeader()+'<main><section class="hero"><div class="hero-copy"><div class="eyebrow"><i class="live-dot"></i> Governança corporativa</div><h1>Seus dados sob <span>controle.</span></h1><p>Centralize a proteção de informações, a privacidade e a continuidade da operação em uma plataforma para toda a empresa.</p><div class="actions">'+btn('Acessar plataforma','login','lock','primary')+'<a class="btn ghost" href="#recursos">Explorar soluções <span aria-hidden="true">↗</span></a></div><div class="hero-caption"><span>01 / 03</span><i></i><span>Privacidade · Segurança · Continuidade</span></div></div><div class="hero-media"><img src="/assets/datacenter.webp" alt="Corredor de servidores com iluminação esmeralda" fetchpriority="high"><div class="hero-image-label"><span class="live-dot"></span> Infraestrutura de informação</div></div></section>'+
 '<section class="section intro"><div class="eyebrow">A plataforma</div><h2>Uma visão completa da informação</h2><p>Da origem ao descarte, conecte responsáveis, controles e evidências em cada etapa do ciclo de vida dos dados.</p></section>'+
 '<section class="section solutions" id="recursos"><div class="section-head"><div><div class="eyebrow">Soluções integradas</div><h2>Três frentes de atuação</h2></div></div><div class="feature-grid">'+[
 ['glass.webp','01','Governança e privacidade','Classifique ativos, mapeie fluxos e acompanhe as solicitações de titulares.'],
 ['operations.webp','02','Segurança e acesso','Investigue eventos, revise permissões e registre a resposta a incidentes.'],
 ['archive.webp','03','Continuidade e evidências','Organize políticas, execute exercícios e acompanhe cópias de segurança.']
 ].map(([img,n,title,desc])=>'<article class="feature"><img src="/assets/'+img+'" alt="" loading="lazy"><div class="feature-content"><div class="eyebrow">'+n+' / Solução</div><h3>'+title+'</h3><p>'+desc+'</p></div></article>').join('')+'</div></section>'+
 '<section class="section process-section" id="fluxo"><div><div class="eyebrow">Como funciona</div><h2>Do inventário à recuperação</h2><p>Equipes trabalham sobre registros relacionados e mantêm o histórico das decisões.</p></div><div class="process-list">'+[
 ['01','Mapear','Cadastre ativos, origens, finalidades e responsáveis.'],
 ['02','Proteger','Revise acessos, políticas, prazos e controles.'],
 ['03','Responder','Registre incidentes, acompanhe alertas e teste a recuperação.']
 ].map(([n,t,d])=>'<article><span>'+n+'</span><div><h3>'+t+'</h3><p>'+d+'</p></div></article>').join('')+'</div></section>'+
 '<section class="section sectors" id="setores"><div class="section-head"><div><div class="eyebrow">Aplicações</div><h2>Para diferentes operações</h2></div></div><div class="sector-grid">'+[
 [9,'Jurídico e conformidade'],[18,'Saúde e clínicas'],[22,'Tecnologia e operações'],[24,'Empresas e consultorias']
 ].map(([n,t])=>'<article class="sector"><img src="'+photo(n)+'" alt="" loading="lazy"><h3>'+t+'</h3></article>').join('')+'</div></section>'+
 '<section class="section explorer" id="explorador"><div class="section-head"><div><div class="eyebrow">Recursos em detalhe</div><h2>Explore os módulos</h2><p>Veja como cada frente apoia a rotina da equipe.</p></div></div><div class="explorer-tabs" role="tablist" aria-label="Frentes da plataforma">'+[['governance','Governança'],['security','Segurança'],['continuity','Continuidade']].map(([k,t],i)=>'<button role="tab" aria-controls="explorer-panel" aria-selected="'+(!i)+'" data-action="explore" data-kind="'+k+'">'+t+'</button>').join('')+'</div><div id="explorer-panel" role="tabpanel">'+explorerContent('governance')+'</div></section>'+
 '<section class="section audience"><div class="section-head"><div><div class="eyebrow">Pessoas e responsabilidades</div><h2>Encontre seu espaço de trabalho</h2></div></div><div class="audience-grid">'+Object.entries(roles).map(([k,v])=>'<button class="audience-card" data-action="role-login" data-role="'+k+'"><span class="role-number">'+roleInfo[k][0]+' / '+esc(modulesForRole[k])+'</span><strong>'+esc(v)+'</strong><span>'+esc(roleInfo[k][1])+' <b aria-hidden="true">↗</b></span></button>').join('')+'</div></section>'+
 '<section class="section faq" id="perguntas"><div><div class="eyebrow">Dúvidas frequentes</div><h2>Antes de acessar</h2><p>Informações sobre a operação da plataforma.</p></div><div class="faq-list">'+[
 ['Como os dados são organizados?','Cada empresa possui seu espaço de trabalho. Os registros e as permissões são consultados conforme a organização e o perfil selecionados.'],
 ['Como acompanhar solicitações de titulares?','O portal recebe solicitações mediante convite da organização e gera protocolo e código de acompanhamento. A equipe responsável acompanha o andamento no módulo Titulares.'],
 ['É possível revisar acessos e incidentes?','Os módulos de Acessos, Eventos, Alertas e Incidentes concentram as revisões, o histórico e os registros de resposta.'],
 ['Como funciona a recuperação?','A área de Recuperação permite criar cópias criptografadas, testar a recuperação e restaurar registros selecionados conforme as permissões.'],
 ['Posso usar dados reais neste ambiente?','Este ambiente utiliza credenciais compartilhadas para homologação. Use apenas dados fictícios até a implantação de identidade individual e a revisão de segurança para produção.']
 ].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div></section>'+
 '<section class="section"><div class="closing"><div><div class="eyebrow">Acesso à plataforma</div><h2>Conheça os seis perfis de trabalho</h2><p>Explore os recursos disponíveis para cada responsabilidade.</p></div>'+btn('Escolher perfil','login','users','primary')+'</div></section></main>'+footer()+'</div>';
}
const explorerData={
 governance:[['Inventário','Classificação, origem, finalidade e responsáveis.'],['Mapa de dados','Conexões entre sistemas e departamentos.'],['Titulares','Protocolos e andamento das solicitações.']],
 security:[['Acessos','Permissões, justificativas e vencimentos.'],['Alertas','Triagem e investigação de eventos.'],['Incidentes','Registro de medidas e evidências.']],
 continuity:[['Recuperação','Cópias criptografadas e testes de recuperação.'],['Continuidade','Planos e exercícios por cenário.'],['Políticas','Revisão e aceite de políticas internas.']]
};
function explorerContent(k){
 return '<div class="explorer-grid">'+explorerData[k].map(([t,d],i)=>'<article><span class="role-number">0'+(i+1)+'</span><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></article>').join('')+'</div>';
}
function login(){
 const resume=!!state.session,chosen=state.preferredRole||'platform';state.preferredRole=null;
 root.innerHTML='<div class="login-page"><header class="public-nav login-nav"><a href="#home" aria-label="Custevia · Início">'+brand()+'</a><a class="btn ghost" href="#home">Voltar ao início</a></header><main class="login-layout"><div class="login-intro"><div class="eyebrow">Acesso à plataforma</div><h1>Escolha seu perfil</h1><p>Selecione sua área de atuação e entre no espaço de trabalho.</p></div><form method="post" id="login-form" class="login-form"><fieldset><legend>Perfil de acesso</legend><div class="role-grid">'+Object.entries(roles).map(([k,v])=>'<label class="role-card"><input type="radio" name="role" value="'+k+'" '+(k===chosen?'checked':'')+' required><span class="role-number">'+roleInfo[k][0]+' / '+esc(modulesForRole[k])+'</span><strong>'+esc(v)+'</strong><small>'+esc(roleInfo[k][1])+'</small></label>').join('')+'</div></fieldset><div class="login-settings"><label class="field">Organização<select name="org">'+Object.entries(orgs).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+'</select></label><label class="field">Login de acesso<input name="username" type="email" autocomplete="username" value="'+esc(usernames[chosen])+'" required></label><label class="field">Senha de acesso<input name="password" type="password" autocomplete="current-password" value="'+esc(demoPassword)+'" required></label><button class="btn primary login-button" type="submit">'+icon('lock')+' Entrar no painel</button></div>'+(resume?'<label class="resume"><input type="checkbox" name="resume" checked> Manter o espaço atual</label>':'')+'<p id="login-error" class="login-message" role="alert">Use apenas dados fictícios neste ambiente.</p></form></main>'+footer()+'</div>';
}
function portal(){
 const invite=new URLSearchParams(location.hash.split('?')[1]||'').get('convite')||state.session?.invite||'';
 root.innerHTML='<div class="public-nav"><a href="#home">'+brand()+'</a>'+btn('Início','home','grid','ghost')+'</div><main class="portal-wrap"><div class="page-head"><div><div class="eyebrow">Atendimento de privacidade</div><h2>Portal do titular</h2><p>Abra uma solicitação ou acompanhe seu protocolo.</p></div></div><div class="tabs">'+btn('Nova solicitação','portal-new','plus',state.portalTab!=='track'?'active':'')+btn('Acompanhar','portal-track','history',state.portalTab==='track'?'active':'')+'</div><div class="panel">'+(state.portalTab==='track'?'<form method="post" id="track-form" class="stack"><label class="field">Protocolo<input name="protocol" required></label><label class="field">Código de acompanhamento<input name="token" required></label><button class="btn primary">Consultar protocolo</button></form>':'<form method="post" id="portal-form" class="stack"><label class="field">Código de convite da organização<input name="invite" value="'+esc(invite)+'" required></label><label class="field">Organização<select name="org">'+Object.entries(orgs).map(([k,v])=>'<option value="'+k+'" '+(state.session?.org===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label class="field">Tipo de solicitação<select name="type">'+['Confirmação','Consulta','Correção','Exclusão','Revogação','Portabilidade','Compartilhamento'].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label class="field">Descrição demonstrativa<textarea name="notes" maxlength="2000"></textarea></label><button class="btn primary">Gerar protocolo</button></form>')+'</div><p class="notice">Use apenas informações fictícias. A verificação de identidade é simulada.</p></main>'+footer();
}
function shell(){
 const s=state.session,groups={};for(const k of access[s.role]){const g=modules[k].group||'Continuidade';(groups[g]??=[]).push(k)}
 const nav=(s.role==='platform'?'<button class="side-link '+(state.page==='companies'?'active':'')+'" data-action="navigate" data-page="companies">'+icon('building')+' Empresas</button>':'')+'<button class="side-link '+(state.page==='dashboard'?'active':'')+'" data-action="navigate" data-page="dashboard">'+icon('grid')+' Visão geral</button>'+Object.entries(groups).map(([g,ks])=>'<div class="side-label">'+esc(g)+'</div>'+ks.map(k=>'<button class="side-link '+(state.page===k?'active':'')+'" data-action="navigate" data-page="'+k+'">'+icon(modules[k].icon,18)+esc(modules[k].name)+'</button>').join('')).join('')+'<div class="side-label">Análise</div><button class="side-link '+(state.page==='reports'?'active':'')+'" data-action="navigate" data-page="reports">'+icon('chart')+' Relatórios</button><button class="side-link" data-action="portal">'+icon('inbox')+' Portal do titular</button>';
 root.innerHTML='<div class="shell '+(state.menu?'menu-open':'')+'"><div class="scrim" data-action="menu"></div><aside class="sidebar"><a href="#app/dashboard">'+brand(true)+'</a><nav>'+nav+'</nav></aside><div class="main"><header class="topbar"><button class="iconbtn mobile-menu" data-action="menu" aria-label="Abrir menu">'+icon('menu')+'</button><div class="crumb">Workspace / '+esc(state.page==='dashboard'?'Visão geral':modules[state.page]?.name||(state.page==='companies'?'Empresas':'Relatórios'))+'</div><div class="top-actions">'+(s.role==='platform'?'<select id="org-switch" aria-label="Organização">'+Object.entries(orgs).map(([k,v])=>'<option value="'+k+'" '+(s.org===k?'selected':'')+'>'+v+'</option>').join('')+'</select>':'<span class="pill neutral">'+icon('building',15)+esc(orgs[s.org])+'</span>')+'<button class="iconbtn" data-action="notifications" aria-label="Notificações">'+icon('bell')+'</button><button class="iconbtn" data-action="account" aria-label="Perfil">'+icon('users')+'</button></div></header><main class="content" id="content"><div class="loading-skeleton" role="status" aria-label="Atualizando indicadores"><div class="skeleton-banner"></div><div class="skeleton-grid"><i></i><i></i><i></i><i></i></div><span class="sr-only">Atualizando dados</span></div></main>'+footer()+'</div></div>';
}
function content(html){const el=document.querySelector('#content');if(el)el.innerHTML=html}
function miniRing(n,total){
 const p=total?Math.min(100,100*n/total):0;
 return '<svg class="spark" viewBox="0 0 50 36" aria-hidden="true"><circle cx="32" cy="18" r="13" fill="none" stroke="#34483b" stroke-width="4"/><circle cx="32" cy="18" r="13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(p*.817)+' 81.7" transform="rotate(-90 32 18)"/></svg>';
}
async function dashboard(){
 const d=await api('dashboard');if(state.page!=='dashboard'||!state.session)return;state.dashboard=d;const s=state.session;
 const metrics=[['assets','Ativos classificados',d.counts.assets,'layers'],['requests','Solicitações pendentes',d.pendingRequests,'inbox'],['incidents','Incidentes em aberto',d.openIncidents,'alert'],['alerts','Alertas novos',d.alerts,'bell']].filter(([k])=>k in d.counts);
 const risk=Object.entries(d.risk||{}),total=risk.reduce((a,[,v])=>a+v,0)||1,colors={'Baixa':'#50ce93','Média':'#e3b165','Alta':'#e88a57','Crítica':'#ec736b'};
 let pos=0;const gradient=risk.map(([k,v])=>{let start=pos;pos+=100*v/total;return (colors[k]||'#72b9a5')+' '+start+'% '+pos+'%'}).join(',');
 const deps=Object.entries(d.departments||{}).sort((a,b)=>b[1]-a[1]);const max=Math.max(1,...deps.map(x=>x[1]));
 content('<div class="page-head"><div><div class="eyebrow">Workspace corporativo</div><h1>Visão geral</h1><p>'+esc(orgs[s.org])+' · '+esc(roles[s.role])+'</p></div>'+btn('Atualizar','refresh','refresh')+'</div><section class="dashboard-banner"><img class="banner-photo" src="/assets/editorial-10.webp" alt="" fetchpriority="low"><div class="eyebrow">Governança de dados</div><h2>Panorama da organização</h2><p>Indicadores atualizados a partir dos registros disponíveis para seu perfil.</p></section><div class="metric-grid">'+metrics.map(([k,l,n,i])=>'<button class="metric" data-action="navigate" data-page="'+k+'"><div class="metric-top"><span class="ico">'+icon(i)+'</span>'+miniRing(n,d.counts[k])+'</div><strong>'+fmt(n)+'</strong><label>'+l+'</label></button>').join('')+'</div><div class="dash-grid"><section class="panel"><div class="panel-head"><h3>Ativos por departamento</h3>'+icon('chart')+'</div>'+(deps.length?deps.map(([k,v])=>'<button class="bar-row bar-button" data-action="filter-nav" data-page="assets" data-filter="'+esc(k)+'"><span>'+esc(k)+'</span><div class="track"><i style="width:'+100*v/max+'%"></i></div><b>'+v+'</b></button>').join(''):'<p>Sem dados disponíveis para este perfil.</p>')+'</section><section class="panel"><div class="panel-head"><h3>Severidade dos incidentes</h3>'+btn('Ver','navigate','target','ghost','data-page="incidents"')+'</div><div class="ring-wrap"><div class="ring" style="background:'+(gradient?'conic-gradient('+gradient+')':'#29372f')+'"><div class="ring-inner"><strong>'+fmt(risk.reduce((a,x)=>a+x[1],0))+'</strong><span class="muted">Registros</span></div></div><div class="legend">'+risk.map(([k,v])=>'<span><i class="dot" style="color:'+colors[k]+'"></i>'+esc(k)+' · '+v+'</span>').join('')+'</div></div></section></div><div class="dash-grid"><section class="panel"><div class="panel-head"><h3>Incidentes recentes</h3>'+(access[s.role].includes('incidents')?btn('Ver todos','navigate','activity','ghost','data-page="incidents"'):'')+'</div>'+activity(d.incidents,'incidents')+'</section><section class="panel"><div class="panel-head"><h3>Controles e privacidade</h3>'+((access[s.role].includes('controls'))?btn('Ver','navigate','shield','ghost','data-page="controls"'):'')+'</div><div class="ring-wrap"><div class="ring" style="background:conic-gradient(#35d493 '+d.controlRate+'%,#29372f 0)"><div class="ring-inner"><strong>'+d.controlRate+'%</strong><span class="muted">Controles</span></div></div><div class="legend"><span>'+fmt(d.personal)+' ativos pessoais</span><span>'+fmt(d.sensitive)+' ativos sensíveis</span><span>'+fmt(d.pendingPolicies)+' políticas pendentes</span></div></div></section></div>');
}
function activity(rs,k){return rs?.length?rs.map((r,i)=>'<div class="activity-row"><img class="activity-photo" src="'+photo(13+i%8)+'" alt="" loading="lazy"><div><strong>'+esc(r.name)+'</strong><p>'+esc(r.department||'Organização')+'</p></div><button class="iconbtn" data-action="navigate" data-page="'+k+'" aria-label="Abrir módulo">'+icon('eye',17)+'</button></div>').join(''):'<p>Sem registros disponíveis.</p>'}
async function modulePage(k){
 selectedAssets.clear();
 if(k==='audit'){const d=await api('audit');if(state.page!==k)return;state.records=d.rows.map(r=>({id:r.id,name:r.action,department:modules[r.kind]?.name||r.kind,status:'Registrado',date:new Date(r.at).toLocaleString('pt-BR'),owner:roles[r.actor]||r.actor,description:r.target}));}
 else {const d=await api('records/'+k);if(state.page!==k)return;state.records=d.rows;}
 state.filter=state.pendingFilter?.kind===k?state.pendingFilter.value:'';state.pendingFilter=null;state.status='';state.offset=0;renderModule(k);
}
function renderModule(k){
 const m=modules[k],actions=(can(k)&&k!=='audit'?btn('Novo registro','create','plus','primary'):'')+(k==='assets'&&can(k)?btn('Importar CSV','import','download')+(state.session.role!=='employee'?btn('Editar em lote','bulk','edit'):''):'')+(k==='retention'&&['platform','admin','dpo'].includes(state.session.role)?btn('Verificar vencimentos','retention-check','clock'):'')+(['alerts','events'].includes(k)&&can('alerts')?btn('Simular evento','simulate','activity'):'')+(k==='backup'&&can(k)?btn('Criar backup','backup-create','database','primary')+btn('Cópias e exercícios','backup-list','history')+btn('Agendamento','schedule','clock'):'')+(k==='permissions'?btn('Consultar acessos','access-view','key'):'')+(k==='map'?btn('Mapa visual','map-view','network'):'');
 content('<div class="page-head"><div><div class="eyebrow">'+esc(m.group)+'</div><h1>'+esc(m.name)+'</h1><p>'+fmt(state.records.length)+' registros disponíveis</p></div><div class="actions">'+actions+'</div></div>'+(k==='backup'?'<div class="notice">As cópias são criptografadas e verificadas na recuperação. Exercícios são registrados em Continuidade.</div>':'')+'<div class="toolbar"><label class="search">'+icon('search',19)+'<input id="filter" placeholder="Pesquisar registros" aria-label="Pesquisar registros" value="'+esc(state.filter)+'"></label><select id="status-filter" aria-label="Filtrar status"><option value="">Todos os status</option>'+[...new Set(state.records.map(r=>r.status).filter(Boolean))].sort().map(v=>'<option>'+esc(v)+'</option>').join('')+'</select>'+btn('Exportar','export','download')+'</div><div id="module-results"></div>');renderCards(k);
}
function cardDescription(r,k){
 const v=r.description||r.purpose||r.reason||r.notes||'';
 if(typeof v!=='string'||v.trim().startsWith('{')||/^Registro fictício de /i.test(v.trim())||v===r.name)return '';
 return v.trim().replace(/\s+/g,' ');
}
function cardMeta(r){
 return [...new Set([r.department,r.classification,r.severity,r.due||r.expires].filter(Boolean))].slice(0,2);
}
const modulePhoto={assets:0,map:11,processing:3,consents:12,requests:13,permissions:4,documents:9,retention:15,events:6,alerts:16,rules:7,incidents:20,credentials:19,backup:1,continuity:18,policies:5,controls:8,members:2,departments:23,plans:10,audit:14};
function renderCards(k){
 let rs=state.records.filter(r=>(!state.status||r.status===state.status)&&JSON.stringify(r).toLocaleLowerCase().includes(state.filter.toLocaleLowerCase()));
 const total=rs.length;rs=rs.slice(state.offset,state.offset+24);
 const el=document.querySelector('#module-results');if(!el)return;
 el.innerHTML=rs.length?'<div class="record-grid">'+rs.map((r,i)=>'<article class="record visual-record"><div class="record-image"><img src="'+photo(((modulePhoto[k]||0)+i)%24+1)+'" alt="" loading="lazy"></div><div class="record-body"><div class="record-top">'+pill(r.status)+(k==='assets'&&can(k)&&state.session.role!=='employee'?'<input type="checkbox" aria-label="Selecionar ativo" data-asset-check="'+esc(r.id)+'" '+(selectedAssets.has(r.id)?'checked':'')+'>':'')+'</div><h3>'+esc(r.name)+'</h3>'+(cardDescription(r,k)?'<p class="card-summary">'+esc(cardDescription(r,k))+'</p>':'')+'<div class="record-meta">'+cardMeta(r).map(v=>'<span class="tag">'+esc(v)+'</span>').join('')+'</div><div class="record-bottom"><span class="muted" style="font-size:13px">'+esc(r.owner||'')+'</span>'+btn('Abrir','detail','eye','ghost','data-id="'+esc(r.id)+'"')+'</div></div></article>').join('')+'</div>'+((total>24)?'<div class="actions pagination">'+(state.offset?btn('Anterior','previous','refresh'):'')+'<span class="muted">'+(state.offset+1)+'–'+Math.min(state.offset+24,total)+' de '+total+'</span>'+(total>state.offset+24?btn('Próxima página','more','plus'):'')+'</div>':''):'<div class="empty"><h3>Nenhum registro encontrado</h3><p>Ajuste os filtros ou crie um registro, se autorizado.</p></div>';
}
function formField(f,v='',k=''){
 let opts=f==='status'&&flows[k]?flows[k]:f==='role'?Object.keys(roles):options[f];
 const attr=' name="'+esc(f)+'"';
 let input=opts?'<select'+attr+'>'+['',...opts].map(x=>'<option value="'+esc(x)+'" '+(String(v)===String(x)?'selected':'')+'>'+esc(f==='role'?(roles[x]||'Selecione'):x||'Selecione')+'</option>').join('')+'</select>':['content','description','notes','plan','evidence','decisions','reason','controls','risks'].includes(f)?'<textarea'+attr+' maxlength="6000">'+esc(v)+'</textarea>':'<input'+attr+' '+(['due','expires','date'].includes(f)?'type="date"':'type="text"')+' value="'+esc(String(v).match(/^\d{4}-\d{2}-\d{2}T/)?String(v).slice(0,10):v)+'">';
 return '<label class="field '+(['content','description','notes','plan','evidence'].includes(f)?'full':'')+'">'+esc(labels[f]||f)+input+'</label>';
}
function editor(k,r={}){
 const fields=modules[k].fields.filter(f=>!['x','y'].includes(f));
 modal((r.id?'Editar ':'Cadastrar ')+modules[k].singular,'<form id="record-form" data-kind="'+k+'" data-id="'+esc(r.id||'')+'"><div class="form-grid"><label class="field full">Nome<input name="name" required maxlength="160" value="'+esc(r.name||'')+'"></label>'+fields.map(f=>formField(f,r[f]??(f==='status'?(flows[k]?.[0]||'Ativo'):''),k)).join('')+'</div><div class="modal-actions">'+btn('Cancelar','close','','ghost')+'<button class="btn primary" type="submit">Salvar registro</button></div></form>');
}
async function detail(k,id){
 let r=state.records.find(x=>x.id===id);if(!r)return;
 if(k==='documents')r=await api('records/'+k+'/'+encodeURIComponent(id));
 state.selected=r;
 const fields=modules[k].fields.length?modules[k].fields:['description','owner','date','status','department'];
 let actions=(can(k)&&k!=='audit'&&state.session.role!=='employee'?btn('Editar','edit','edit','primary'):'');
 if(k==='continuity'&&can(k))actions+=btn('Simular indisponibilidade','continuity-test','repeat');
 if(k==='retention'&&can(k))actions+=btn('Executar descarte','dispose','clock');
 if(k==='credentials'&&can(k))actions+=btn('Rotacionar','rotate','refresh');
 if(k==='policies'&&state.session.role!=='auditor'&&r.status==='Publicado')actions+=btn('Registrar aceite','accept','check');
 if(['documents','policies','incidents','requests','permissions','alerts','credentials','retention'].includes(k))actions+=btn('Histórico','versions','history');
 if(['platform','admin','dpo'].includes(state.session.role)&&!['documents','audit'].includes(k)&&can(k))actions+=btn('Excluir','delete','close','danger');
 modal(r.name,'<div class="details">'+fields.filter(f=>r[f]).map(f=>'<div class="detail"><span>'+esc(labels[f]||f)+'</span><strong>'+esc(r[f])+'</strong></div>').join('')+'</div><div class="modal-actions">'+actions+'</div>');
}
function mapView(){
 const cols=innerWidth<600?2:3;
 const rs=state.records.slice(0,12),positions=rs.map((r,i)=>({x:r.x!==undefined?Number(r.x):5+(i%cols)*(cols===2?48:32),y:r.y!==undefined?Number(r.y):5+Math.floor(i/cols)*(cols===2?15:23)}));
 const edges=rs.map((r,i)=>String(r.links||'').split(',').map(id=>rs.findIndex(v=>v.id===id.trim())).filter(j=>j>=0).map(j=>'<line x1="'+(positions[i].x+6)+'%" y1="'+(positions[i].y+6)+'%" x2="'+(positions[j].x+6)+'%" y2="'+(positions[j].y+6)+'%" stroke="#43ba7d" stroke-width="2"/>').join('')).join('');
 modal('Mapa visual de dados','<p>Arraste os componentes para reorganizar. Selecione uma conexão para vincular componentes.</p><div class="map-board" id="map-board" style="margin-top:12px;min-height:'+(cols===2?640:420)+'px"><svg>'+edges+'</svg>'+rs.map((r,i)=>'<button class="map-node" data-node="'+esc(r.id)+'" style="left:'+positions[i].x+'%;top:'+positions[i].y+'%">'+icon('network',16)+' '+esc(r.name)+'</button>').join('')+'</div><div class="modal-actions">'+(can('map')?btn('Conectar componentes','connect','network','primary'):'')+btn('Fechar','close','','ghost')+'</div>');
 const board=overlay.querySelector('#map-board');
 board.querySelectorAll('[data-node]').forEach(el=>{
  let start=null,moved=false;el.addEventListener('pointerdown',e=>{if(!can('map'))return;start={x:e.clientX,y:e.clientY,l:el.offsetLeft,t:el.offsetTop};moved=false;el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;if(moved){el.style.left=Math.max(0,Math.min(board.clientWidth-el.offsetWidth,start.l+dx))+'px';el.style.top=Math.max(0,Math.min(board.clientHeight-el.offsetHeight,start.t+dy))+'px'}});
  el.addEventListener('pointerup',async()=>{if(!start)return;start=null;if(!moved)return;try{const r=state.records.find(x=>x.id===el.dataset.node);await api('records/map/'+encodeURIComponent(r.id),'PUT',{...r,x:String(100*el.offsetLeft/board.clientWidth),y:String(100*el.offsetTop/board.clientHeight)});r.x=String(100*el.offsetLeft/board.clientWidth);r.y=String(100*el.offsetTop/board.clientHeight);tell('Posição salva.');mapView()}catch(e){tell(e.message)}});
  el.addEventListener('click',()=>{if(!moved){close();detail('map',el.dataset.node)}moved=false});
 });
}
function connect(){
 const opts=state.records.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.name)+'</option>').join('');
 modal('Conectar componentes','<form id="connect-form" class="stack"><label class="field">Origem<select name="source">'+opts+'</select></label><label class="field">Destino<select name="target">'+opts+'</select></label><button class="btn primary">Salvar conexão</button></form>');
}
function accessView(){
 modal('Consulta de acessos','<form id="access-form" class="stack"><label class="field">Pesquisar colaborador ou ID do documento<input name="q" required placeholder="Colaborador ou documents-1-0"></label><button class="btn primary">Consultar</button></form><div id="access-results"></div>');
}
function exportModal(k=state.page){
 modal('Exportar relatório','<form id="export-form" class="stack"><label class="field">Módulo<select name="kind">'+access[state.session.role].map(x=>'<option value="'+x+'" '+(x===k?'selected':'')+'>'+esc(modules[x].name)+'</option>').join('')+'</select></label><label class="field">Formato<select name="format"><option value="pdf">PDF</option><option value="xlsx">Excel</option><option value="csv">CSV</option></select></label><button class="btn primary">Baixar relatório</button></form>');
}
async function companiesPage(){
 const r=await api('companies');mergeCompanies(r.companies);state.companies=Object.entries(r.companies).map(([id,name])=>({id,name,plan:r.details.find(x=>x.id===id)?.plan||'Profissional'}));
 content('<div class="page-head"><div><div class="eyebrow">Administração</div><h1>Empresas</h1><p>Organizações isoladas neste espaço.</p></div>'+btn('Nova empresa','company-new','plus','primary')+'</div><div class="record-grid">'+state.companies.map((c,i)=>'<article class="record visual-record"><div class="record-image"><img src="'+photo(3+i%6)+'" alt="" loading="lazy"></div><div class="record-body"><span class="eyebrow">Empresa</span><h3>'+esc(c.name)+'</h3><p>Plano '+esc(c.plan)+'</p><div class="record-bottom">'+btn('Editar','company-edit','edit','ghost','data-id="'+esc(c.id)+'"')+'</div></div></article>').join('')+'</div>');
}
function companyForm(c={}){
 modal(c.id?'Editar empresa':'Nova empresa','<form id="company-form" class="stack"><input type="hidden" name="id" value="'+esc(c.id||'')+'"><label class="field">Nome<input name="name" required value="'+esc(c.name||'')+'"></label><label class="field">Plano<select name="plan">'+['Essencial','Profissional','Corporativo'].map(x=>'<option '+(c.plan===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><button class="btn primary">Salvar empresa</button></form>');
}
async function portalCompanies(invite){
 if(!invite)return;
 try{const r=await api('portal-info?invite='+encodeURIComponent(invite));const el=document.querySelector('#portal-form select[name="org"]');if(el)el.innerHTML=Object.entries(r.companies).map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('')}catch{}
}
function reports(){
 content('<div class="page-head"><div><div class="eyebrow">Análise</div><h1>Relatórios</h1><p>Exporte evidências conforme seu perfil de acesso.</p></div></div><div class="record-grid">'+access[state.session.role].map((k,i)=>'<article class="record visual-record"><div class="record-image"><img src="'+photo(i%24+1)+'" alt="" loading="lazy"></div><div class="record-body"><span class="eyebrow">'+esc(modules[k].group||'Continuidade')+'</span><h3>'+esc(modules[k].name)+'</h3><div class="record-bottom">'+btn('Exportar','export-kind','download','ghost','data-kind="'+k+'"')+'</div></div></article>').join('')+'</div>');
}
async function refresh(){
 const p=location.hash.slice(1)||'home';
 if(['home','recursos','fluxo','setores','explorador','perguntas'].includes(p)){state.page='home';landing();if(p!=='home')document.getElementById(p)?.scrollIntoView();else window.scrollTo(0,0);return}
 if(p==='login'){state.page='login';login();return}
 if(p.startsWith('portal')){state.page='portal';portal();portalCompanies(document.querySelector('#portal-form [name=invite]')?.value);return}
 if(p.startsWith('app/')){
  if(!state.session){go('login');return}
  let k=p.split('/')[1]||'dashboard';if(!['dashboard','reports',...(state.session.role==='platform'?['companies']:[]),...access[state.session.role]].includes(k))k='dashboard';
  state.page=k;state.menu=false;shell();
  try{if(k==='dashboard')await dashboard();else if(k==='reports')reports();else if(k==='companies')await companiesPage();else await modulePage(k)}catch(e){content('<div class="notice">'+esc(e.message)+'</div>'+btn('Tentar novamente','refresh','refresh'))}
  return
 }
}
window.addEventListener('hashchange',()=>refresh());
document.addEventListener('input',e=>{if(e.target.id==='filter'){state.filter=e.target.value;state.offset=0;renderCards(state.page)}});
document.addEventListener('change',async e=>{
 if(e.target.name==='role'&&e.target.closest('#login-form')){
  const f=e.target.closest('form');f.elements.username.value=usernames[e.target.value];f.elements.password.value=demoPassword;
 }
 if(e.target.dataset.assetCheck){const id=e.target.dataset.assetCheck;if(e.target.checked)selectedAssets.add(id);else selectedAssets.delete(id)}
 if(e.target.id==='status-filter'){state.status=e.target.value;state.offset=0;renderCards(state.page)}
 if(e.target.id==='org-switch'){try{await api('switch','POST',{org:e.target.value});state.session.org=e.target.value;await refresh();tell('Organização alterada.')}catch(err){tell(err.message)}}
 if(e.target.id==='csv-file')await importCSV(e.target.files[0]);
 if(e.target.name==='invite')await portalCompanies(e.target.value);
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,k=state.page;
 try{
  if(a==='close')close();
  else if(a==='home')go('home');
  else if(a==='login')go('login');
  else if(a==='role-login'){state.preferredRole=b.dataset.role;go('login')}
  else if(a==='explore'){
   document.querySelectorAll('.explorer-tabs [role=tab]').forEach(t=>t.setAttribute('aria-selected',String(t===b)));
   document.querySelector('#explorer-panel').innerHTML=explorerContent(b.dataset.kind);
  }
  else if(a==='portal'){state.portalTab='new';go('portal');if(location.hash==='#portal')portal()}
  else if(a==='features')location.hash='#recursos';
  else if(a==='portal-new'||a==='portal-track'){state.portalTab=a==='portal-track'?'track':'new';portal()}
  else if(a==='navigate')go('app/'+b.dataset.page);
  else if(a==='filter-nav'){state.pendingFilter={kind:b.dataset.page,value:b.dataset.filter};go('app/'+b.dataset.page)}
  else if(a==='menu'){state.menu=!state.menu;document.querySelector('.shell')?.classList.toggle('menu-open',state.menu)}
  else if(a==='refresh'){responseCache.clear();await refresh();}
  else if(a==='more'){state.offset+=24;renderCards(k);document.querySelector('#module-results')?.scrollIntoView()}
  else if(a==='previous'){state.offset=Math.max(0,state.offset-24);renderCards(k);document.querySelector('#module-results')?.scrollIntoView()}
  else if(a==='create')editor(k);
  else if(a==='detail')await detail(k,b.dataset.id);
  else if(a==='edit')editor(k,state.selected);
  else if(a==='delete'){if(confirm('Excluir este registro demonstrativo?')){await api('records/'+k+'/'+encodeURIComponent(state.selected.id),'DELETE');close();await modulePage(k);tell('Registro excluído.')}}
  else if(a==='dispose'){if(confirm('Executar o descarte autorizado deste documento?')){await api('dispose','POST',{id:state.selected.id});close();await modulePage(k);tell('Descarte registrado.')}}
  else if(a==='rotate'){await api('rotate','POST',{id:state.selected.id});close();await modulePage(k);tell('Rotação registrada.')}
  else if(a==='accept'){await api('accept','POST',{id:state.selected.id});close();tell('Aceite registrado.')}
  else if(a==='versions'){const d=await api('versions/'+k+'/'+encodeURIComponent(state.selected.id));modal('Histórico de versões',d.rows.length?d.rows.map(r=>'<div class="detail"><span>'+new Date(r.at).toLocaleString('pt-BR')+'</span><strong>'+esc(JSON.parse(r.data).status||'Versão anterior')+'</strong><details><summary>Ver registro</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(JSON.parse(r.data),null,2))+'</pre></details></div>').join(''):'<p>Sem versões anteriores registradas.</p>')}
  else if(a==='bulk'){
   if(!selectedAssets.size)throw Error('Selecione ativos nos cartões primeiro.');
   modal('Editar ativos selecionados','<form id="bulk-form" class="stack"><p>'+selectedAssets.size+' ativos selecionados.</p><label class="field">Campo<select name="field"><option value="classification">Classificação</option><option value="department">Departamento</option><option value="status">Status</option></select></label><label class="field">Novo valor<input name="value" required></label><button class="btn primary">Aplicar alteração</button></form>');
  }
  else if(a==='retention-check'){const r=await api('retention-check','POST',{});tell(r.archived+' documentos arquivados.');await modulePage('retention')}
  else if(a==='simulate'){const r=await api('simulate','POST',{});tell(r.alert?'Evento e alerta sintéticos criados.':'Evento criado sem alerta conforme as regras.');await refresh()}
  else if(a==='continuity-test'){
   const checks=['Responsáveis','Dependências','Procedimento','Comunicação'];
   modal('Exercício de continuidade','<form id="continuity-form" class="stack" data-id="'+esc(state.selected.id)+'"><label class="field">Cenário<select name="scenario">'+['Sistema indisponível','Fornecedor indisponível','Falha de acesso'].map(x=>'<option>'+x+'</option>').join('')+'</select></label>'+checks.map(x=>'<label class="field">'+x+'<select name="'+x+'"><option>Pendente</option><option>Validado</option><option>Falhou</option></select></label>').join('')+'<button class="btn primary">Registrar exercício</button></form>');
  }
  else if(a==='backup-create'){const d=await api('backup','POST',{action:'create'});tell('Backup criptografado criado.');await backupModal(d.id);await modulePage('backup')}
  else if(a==='backup-list')await backupModal();
  else if(a==='schedule'){
   const j=await api('schedule');modal('Agendamento de backups','<form id="schedule-form" class="stack"><label class="field">Situação<select name="enabled"><option value="0" '+(!j.enabled?'selected':'')+'>Desativado</option><option value="1" '+(j.enabled?'selected':'')+'>Ativado</option></select></label><label class="field">Intervalo<select name="interval_hours"><option value="24" '+(j.interval_hours===24?'selected':'')+'>Diário</option><option value="168" '+(j.interval_hours===168?'selected':'')+'>Semanal</option></select></label><p class="muted">Última execução '+(j.last?new Date(j.last).toLocaleString('pt-BR'):'ainda não realizada')+'</p><button class="btn primary">Salvar agendamento</button></form>');
  }
  else if(a==='company-new')companyForm();
  else if(a==='company-edit')companyForm(state.companies?.find(c=>c.id===b.dataset.id));
  else if(a==='restore-select'){
   const index=await api('backup-index','POST',{id:b.dataset.id});state.restoreIndex=index;
   modal('Restauração seletiva','<form id="restore-form" class="stack" data-backup="'+esc(b.dataset.id)+'"><label class="field">Módulo<select name="kind" id="restore-kind">'+Object.keys(index).map(k=>'<option value="'+k+'">'+esc(modules[k].name)+'</option>').join('')+'</select></label><label class="field">Registro<select name="recordId" id="restore-record"></select></label><p class="notice">A restauração substitui o registro selecionado. Documentos descartados permanecem bloqueados.</p><button class="btn primary">Restaurar selecionado</button></form>');
   restoreOptions();
  }
  else if(a==='restore'){const d=await api('backup','POST',{id:b.dataset.id});modal('Resultado da recuperação','<div class="details">'+Object.entries(d).map(([f,v])=>'<div class="detail"><span>'+esc(({elapsedMs:'Tempo em ms',dataGapMs:'Intervalo em ms',recovered:'Recuperados',skipped:'Descartados preservados',inconsistent:'Inconsistências',mode:'Modo',status:'Status',date:'Data',backup:'Backup'})[f]||f)+'</span><strong>'+esc(v)+'</strong></div>').join('')+'</div>')}
  else if(a==='map-view')mapView();
  else if(a==='connect')connect();
  else if(a==='access-view')accessView();
  else if(a==='export'||a==='export-kind')exportModal(b.dataset.kind||k);
  else if(a==='import')modal('Importar inventário CSV','<p>Use cabeçalhos name, department, classification e os demais campos do inventário.</p><label class="field">Arquivo CSV<input type="file" id="csv-file" accept=".csv,text/csv"></label>');
  else if(a==='notifications'){const d=await api('dashboard');modal('Notificações internas','<div class="stack">'+[['requests','Solicitações pendentes',d.pendingRequests],['incidents','Incidentes em aberto',d.openIncidents],['alerts','Alertas novos',d.alerts]].filter(([x])=>x in d.counts).map(([x,l,n])=>'<button class="btn" data-action="navigate" data-page="'+x+'">'+icon(modules[x].icon)+' '+l+' · '+fmt(n)+'</button>').join('')+'</div>')}
  else if(a==='account')modal('Seu perfil','<div class="stack"><h3>'+esc(roles[state.session.role])+'</h3><p>'+esc(orgs[state.session.org])+'</p><div class="notice">Convite do portal para este espaço<br><strong>'+esc(state.session.invite)+'</strong></div><div class="actions">'+btn('Trocar perfil','login','users')+(['platform','admin'].includes(state.session.role)?btn('Restaurar demonstração','reset','refresh','danger'):'')+btn('Sair','logout','logout')+'</div></div>');
  else if(a==='reset'){if(confirm('Restaurar os dados fictícios desta organização no seu espaço? As alterações locais serão removidas.')){await api('reset','POST',{});close();go('app/dashboard');tell('Demonstração restaurada.')}}
  else if(a==='logout'){await api('logout','POST',{});state.token='';state.session=null;safeStorage.removeItem('custevia-token');go('home')}
  else if(a==='copy-token'){await navigator.clipboard.writeText(b.dataset.value);tell('Copiado.')}
 }catch(err){tell(err.message)}
});
async function backupModal(id){
 const d=await api('backups');modal('Cópias de segurança',d.rows.length?'<div class="stack">'+d.rows.map(r=>'<div class="detail"><strong>'+new Date(r.created).toLocaleString('pt-BR')+'</strong><span>'+esc(r.id)+'</span><div class="actions">'+btn('Testar recuperação','restore','repeat','','data-id="'+esc(r.id)+'"')+btn('Restaurar registro','restore-select','database','','data-id="'+esc(r.id)+'"')+'</div></div>').join('')+'</div>':'<p>Nenhuma cópia criada neste espaço.</p>');
}
function restoreOptions(){
 const kind=overlay.querySelector('#restore-kind')?.value,select=overlay.querySelector('#restore-record');
 if(select)select.innerHTML=(state.restoreIndex?.[kind]||[]).map(r=>'<option value="'+esc(r.id)+'">'+esc(r.name)+'</option>').join('');
}
document.addEventListener('change',e=>{if(e.target.id==='restore-kind')restoreOptions()});
document.addEventListener('submit',async e=>{
 const f=e.target;if(!['login-form','record-form','portal-form','track-form','connect-form','access-form','export-form','restore-form','bulk-form','schedule-form','company-form','continuity-form'].includes(f.getAttribute('id')))return;e.preventDefault();
 const data=Object.fromEntries(new FormData(f));const submit=f.querySelector('[type=submit],button:not([type])');if(submit)submit.disabled=true;
 try{
  if(f.getAttribute('id')==='login-form'){
   if(data.resume&&state.token)data.resume=state.token;else delete data.resume;
   const error=document.querySelector('#login-error');if(error)error.textContent='Conectando ao painel…';
   const r=await api('login','POST',data);state.token=r.token;safeStorage.setItem('custevia-token',r.token);state.session={role:r.role,org:r.org,invite:r.invite,companies:r.companies};mergeCompanies(r.companies);api('dashboard').catch(()=>{});go('app/dashboard');
  }else if(f.getAttribute('id')==='record-form'){
   const k=f.dataset.kind,id=f.dataset.id;if(id&&k==='map'){data.x=state.selected?.x;data.y=state.selected?.y}await api('records/'+k+(id?'/'+encodeURIComponent(id):''),id?'PUT':'POST',data);close();await modulePage(k);tell('Registro salvo.');
  }else if(f.getAttribute('id')==='portal-form'){
   const r=await api('portal','POST',data);modal('Solicitação recebida','<p>Guarde o protocolo e o código para consultar o andamento.</p><div class="notice"><strong>'+esc(r.protocol)+'</strong><br><span style="overflow-wrap:anywhere">'+esc(r.token)+'</span></div>'+btn('Copiar dados','copy-token','file','','data-value="'+esc(r.protocol+' '+r.token)+'"'));f.reset();
  }else if(f.getAttribute('id')==='track-form'){
   const r=await api('track','POST',data);modal('Acompanhamento','<div class="notice">'+esc(r.protocol)+' · '+pill(r.status)+'</div><p>'+esc(r.response)+'</p>');
  }else if(f.getAttribute('id')==='connect-form'){
   if(data.source===data.target)throw Error('Escolha dois componentes diferentes.');
   const r=state.records.find(x=>x.id===data.source);await api('records/map/'+encodeURIComponent(r.id),'PUT',{...r,links:[...new Set([...(r.links||'').split(',').filter(Boolean),data.target])].join(',')});close();await modulePage('map');mapView();tell('Conexão salva.');
  }else if(f.getAttribute('id')==='access-form'){
   const q=data.q.toLowerCase(),rs=state.records.filter(r=>[r.subject,r.document].some(v=>String(v||'').toLowerCase().includes(q)));overlay.querySelector('#access-results').innerHTML='<div class="stack" style="margin-top:12px">'+rs.slice(0,50).map(r=>'<div class="detail"><strong>'+esc(r.subject)+'</strong><span>'+esc(r.document)+' · '+esc(r.reason)+'</span>'+pill(r.status)+'</div>').join('')+'</div>';
  }else if(f.getAttribute('id')==='continuity-form'){
   const {scenario,...checks}=data;const r=await api('continuity-test','POST',{id:f.dataset.id,scenario,checks});close();await modulePage('continuity');modal('Resultado do exercício','<div class="notice">'+esc(r.status)+' · '+esc(r.scenario)+'</div><div class="details">'+Object.entries(r.checks).map(([k,v])=>'<div class="detail"><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>').join('')+'</div>');
  }else if(f.getAttribute('id')==='schedule-form'){
   await api('schedule','POST',{enabled:data.enabled==='1',interval_hours:Number(data.interval_hours)});close();tell('Agendamento salvo.');
  }else if(f.getAttribute('id')==='company-form'){
   await api('companies',data.id?'PUT':'POST',data);close();await companiesPage();tell('Empresa salva.');
  }else if(f.getAttribute('id')==='bulk-form'){
   const rows=state.records.filter(r=>selectedAssets.has(r.id)).map(r=>({...r,[data.field]:data.value}));
   const result=await api('bulk-assets','POST',{rows});close();await modulePage('assets');tell(result.count+' ativos atualizados.');
  }else if(f.getAttribute('id')==='restore-form'){
   if(!data.recordId)throw Error('Selecione um registro.');
   const r=await api('backup','POST',{id:f.dataset.backup,apply:true,kind:data.kind,recordId:data.recordId});close();tell('Registro restaurado em '+r.elapsedMs+' ms.');
  }else if(f.getAttribute('id')==='export-form'){
   const k=data.kind;const rs=k==='audit'?(await api('audit')).rows:(await api('records/'+k)).rows;await api('export','POST',{kind:k});downloadReport(k,rs,data.format);close();tell('Relatório exportado.');
  }
 }catch(err){if(f.getAttribute('id')==='login-form'){const el=document.querySelector('#login-error');if(el)el.textContent=err.name==='TimeoutError'?'A conexão demorou. Tente entrar novamente.':err.message;}tell(err.message)}finally{if(submit)submit.disabled=false}
});
async function importCSV(file){
 if(!file)return;
 try{
  const rs=parseCSV(await file.text());if(!rs.length||rs.length>100)throw Error('Importe de 1 a 100 registros por vez.');
  if(rs.some(r=>!r.name?.trim()))throw Error('Todos os registros precisam do campo name.');
  const result=await api('bulk-assets','POST',{rows:rs});const done=result.count;
  close();await modulePage('assets');tell(done+' registros importados.');
 }catch(e){tell(e.message+' Confira os registros já importados antes de repetir.')}
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')close();
 const tab=e.target.closest?.('.explorer-tabs [role=tab]');
 if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const tabs=[...document.querySelectorAll('.explorer-tabs [role=tab]')],i=tabs.indexOf(tab);
 const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
 e.preventDefault();tabs[next].focus();tabs[next].click();
});
async function init(){
 const route=location.hash.slice(1)||'home';
 if(state.token&&route.startsWith('app/')){
  root.innerHTML='<main class="startup"><div class="eyebrow">Custevia</div><h2>Restaurando seu espaço</h2><p>Validando a sessão com segurança.</p></main>';
  try{state.session=await api('session');mergeCompanies(state.session.companies)}
  catch{state.token='';safeStorage.removeItem('custevia-token');location.hash='#login'}
 }else if(state.token){state.token='';safeStorage.removeItem('custevia-token')}
 await refresh();
}
init().then(()=>{document.documentElement.dataset.ready='true'}).catch(e=>{console.error(e);window.dispatchEvent(new Event('custevia-init-error'))});

})();
