import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
export function makeDB(seed=true){
 const db=new DatabaseSync(':memory:');
 db.exec(readFileSync(new URL('../worker/schema.sql',import.meta.url),'utf8'));
 if(seed){
  const dir=new URL('../worker/seed-batches/',import.meta.url);
  for(const f of readdirSync(dir).filter(x=>x.startsWith('compact-')).sort())db.exec(readFileSync(new URL(f,dir),'utf8'));
 }
 const wrapper={prepare(sql){return {bind(...args){const stmt=db.prepare(sql);return {
  async first(){return stmt.get(...args)||null},
  async all(){return {results:stmt.all(...args)}},
  async run(){return stmt.run(...args)}
 }}}},async batch(stmts){db.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}},close(){db.close()}};
 return wrapper;
}
