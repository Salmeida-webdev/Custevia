export const usernames = {platform:'plataforma@custevia.demo',admin:'empresa@custevia.demo',dpo:'dpo@custevia.demo',security:'seguranca@custevia.demo',employee:'colaborador@custevia.demo',auditor:'auditor@custevia.demo'};
export const demoPassword = 'Custevia@2026';
export const roles = {
 platform:'Administrador da plataforma', admin:'Administrador da empresa', dpo:'Encarregado de dados · DPO',
 security:'Analista de segurança', employee:'Colaborador', auditor:'Auditor'
};
export const orgs = { '1':'Aurora Saúde', '2':'Nexo Contabilidade', '3':'Vértice Logística' };
export const modules = {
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
export const labels = {department:'Departamento',owner:'Responsável',origin:'Origem',location:'Local de armazenamento',purpose:'Finalidade',category:'Categoria',subjects:'Grupos envolvidos',sharing:'Compartilhamentos',retention:'Prazo de retenção',classification:'Classificação',personal:'Dados pessoais',sensitive:'Dados sensíveis',critical:'Informação crítica',controls:'Controles',reviewer:'Revisor',status:'Status',type:'Tipo',description:'Descrição',links:'Conexões (IDs separados por vírgula)',risks:'Riscos',legal:'Base legal informada',operator:'Operador',subject:'Titular ou colaborador',date:'Data',due:'Prazo',notes:'Observações',document:'Documento',reason:'Justificativa',expires:'Vencimento',version:'Versão',content:'Conteúdo demonstrativo',severity:'Severidade',quantity:'Quantidade',plan:'Plano de ação',evidence:'Evidências',decisions:'Decisões',rto:'RTO (minutos)',rpo:'RPO (minutos)',role:'Perfil'};
export const options = {classification:['Público','Interno','Confidencial','Restrito'],severity:['Baixa','Média','Alta','Crítica'],personal:['Sim','Não'],sensitive:['Sim','Não'],critical:['Sim','Não'],status:['Ativo','Em análise','Pendente','Aprovado','Publicado','Em andamento','Concluído','Arquivado','Revogado','Encerrado']};
export const flows = {
 requests:['Recebida','Verificação de identidade simulada','Em análise','Aguardando providências','Respondida','Encerrada'],
 incidents:['Identificação','Triagem','Contenção','Investigação','Recuperação','Revisão','Encerramento'],
 alerts:['Novo','Reconhecido','Em investigação','Procedente','Falso positivo','Concluído'],
 permissions:['Solicitado','Aprovado','Revogado'],
 policies:['Rascunho','Em análise','Aprovado','Publicado'],
 retention:['Pendente','Em análise','Aprovado','Descartado']
};
