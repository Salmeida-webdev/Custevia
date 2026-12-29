import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
const bundle=readFileSync(new URL('../dist/bundle-v9.js',import.meta.url),'utf8').replace(/^\(\(\)=>\{\n/,'').replace(/\n\}\)\(\);\n$/,'');
function environment(hash){
 const nodes=new Map();
 const document={documentElement:{dataset:{}},querySelector(sel){if(!nodes.has(sel))nodes.set(sel,{innerHTML:'',textContent:'',scrollIntoView(){}});return nodes.get(sel)},addEventListener(){}};
 const ctx=createContext({document,window:{addEventListener(){},scrollTo(){},dispatchEvent(){}},location:{hash},sessionStorage:{getItem(){return null},removeItem(){}},setTimeout,clearTimeout,AbortSignal,TextEncoder,console});
 runInContext(bundle,ctx);return {ctx,nodes,run:s=>runInContext(s,ctx)};
}
test('landing oferece conteúdo e explorador navegável',()=>{
 const {nodes}=environment('#home'),html=nodes.get('#app').innerHTML;
 for(const id of ['recursos','fluxo','explorador','setores','perguntas'])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/role="tablist"/);assert.match(html,/<details>/);
});
test('acesso renderiza seis perfis e usa logo PNG',()=>{
 const {nodes}=environment('#login'),html=nodes.get('#app').innerHTML;
 assert.equal((html.match(/type="radio" name="role"/g)||[]).length,6);
 assert.match(html,/custevia-logo\.png/);assert.match(html,/login-page/);
});
test('cartões limitam metadados e preservam detalhes fora do resumo',()=>{
 const {nodes,run}=environment('#home');
 run(`state.session={role:'admin'};state.page='assets';state.records=[{id:'1',name:'Ativo',status:'Ativo',department:'Tecnologia',classification:'Restrito',severity:'Alta',description:'Registro fictício de inventário'}];renderCards('assets')`);
 const html=nodes.get('#module-results').innerHTML;
 assert.match(html,/Ativo/);assert.match(html,/Abrir/);assert.doesNotMatch(html,/Registro fictício|class="tag">Alta/);
});
