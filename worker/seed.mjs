import {modules,orgs,flows} from '../dist/config-v5.js';
import {writeFileSync,mkdirSync} from 'node:fs';
const counts={assets:80,documents:120,processing:40,consents:100,requests:35,permissions:180,policies:25,incidents:20,events:1500,alerts:40,backup:20,continuity:10,departments:18,members:60,map:30,credentials:24,retention:35,controls:30,plans:3};
const names={assets:'Cadastro corporativo',documents:'Documento empresarial',processing:'Operação de tratamento',consents:'Consentimento',requests:'Solicitação de titular',permissions:'Acesso temporário',policies:'Política interna',incidents:'Incidente de privacidade',events:'Evento de acesso',alerts:'Alerta de segurança',backup:'Política de backup',continuity:'Plano operacional',departments:'Departamento',members:'Colaborador',map:'Sistema corporativo',credentials:'Credencial demonstrativa',retention:'Retenção documental',controls:'Controle de proteção',plans:'Plano'};
const depts=['Tecnologia','Financeiro','Jurídico','Operações','Recursos Humanos','Comercial'];
const statuses={requests:['Recebida','Em análise','Respondida','Encerrada'],permissions:['Aprovado','Solicitado','Revogado'],policies:['Publicado','Em análise','Aprovado'],incidents:['Identificação','Triagem','Investigação','Encerramento'],alerts:['Novo','Reconhecido','Concluído'],retention:['Pendente','Aprovado','Em análise']};
const quote=s=>"'"+String(s).replaceAll("'","''")+"'";
const batches=[];
for(const org of Object.keys(orgs)){
 const oi=Number(org)-1;
 for(const [kind,total] of Object.entries(counts)){
  const n=Math.floor(total/3)+(oi<total%3?1:0),status=statuses[kind]||['Ativo','Aprovado','Em análise'];
  const choose=a=>'CASE '+a.map((v,i)=>'WHEN '+i+' THEN '+quote(v)).join(' ')+' END';
  const mod=(a,v)=>'(n % '+v+')';
  const statusSql=choose(status).replaceAll('WHEN ', 'WHEN ');
  const caseExpr=(a,div)=>'CASE '+mod('n',div)+' '+a.map((v,i)=>'WHEN '+i+' THEN '+quote(v)).join(' ')+' END';
  const dept=caseExpr(depts,6);
  const fields={
   name:quote(names[kind]+' · ')+" || printf('%03d',n+1)",status:caseExpr(status,status.length),department:dept,owner:"'Equipe de ' || "+dept,
   description:quote('Registro fictício de '+modules[kind].name.toLowerCase()),origin:"'Cadastro corporativo'",location:"'Repositório de ' || "+dept,
   purpose:"'Operação e atendimento'",category:"'Dados corporativos'",subjects:"'Clientes e colaboradores'",sharing:"'Equipes autorizadas'",retention:"'24 meses'",
   classification:caseExpr(['Interno','Confidencial','Restrito','Público'],4),personal:caseExpr(['Não','Sim','Sim'],3),sensitive:"CASE WHEN n%7=0 THEN 'Sim' ELSE 'Não' END",
   critical:"CASE WHEN n%4=0 THEN 'Sim' ELSE 'Não' END",controls:"'Controle de acesso e revisão periódica'",reviewer:"'Governança'",
   type:caseExpr(['Consulta','Acesso','Operação'],3),severity:caseExpr(['Baixa','Média','Alta','Crítica'],4),
   date:"date('now','-' || (n%30) || ' days')",due:"date('now', ((n%15)-7) || ' days')",expires:"date('now','+' || ((n%90)+1) || ' days')",
   reason:"'Necessidade operacional registrada'",notes:"'Acompanhamento demonstrativo.'",legal:"'Base informada pelo responsável'",operator:"'Fornecedor demonstrativo'",
   subject:kind==='permissions'?"'Colaborador'":"'Titular fictício ' || (n+1)",
   document:quote('documents-'+org+'-')+" || (n % "+(Math.floor(120/3))+")",
   version:"'1.0'",content:"'Conteúdo fictício para demonstração. Sem dados pessoais reais.'",plan:"'Validar responsáveis e registrar medidas de recuperação.'",
   evidence:"'Evidência demonstrativa registrada'",decisions:"'Em avaliação'",rto:"'120'",rpo:"'30'",role:"'employee'",links:quote('map-'+org+'-')+" || ((n+1)%10)"
  };
  const json='json_object('+Object.entries(fields).map(([k,v])=>quote(k)+','+v).join(',')+')';
  const sql="WITH RECURSIVE seq(n) AS (SELECT 0 UNION ALL SELECT n+1 FROM seq WHERE n+1<"+n+") INSERT OR IGNORE INTO records SELECT '*',"+quote(org)+","+quote(kind)+","+quote(kind+'-'+org+'-')+" || n,"+json+",0,unixepoch('now')*1000-n*60000 FROM seq;";
  batches.push(sql);
 }
}
mkdirSync('worker/seed-batches',{recursive:true});
for(let i=0;i<batches.length;i+=9)writeFileSync('worker/seed-batches/compact-'+String(i/9).padStart(2,'0')+'.sql',batches.slice(i,i+9).join('\n'));
console.log(batches.length+' instruções preparadas');
